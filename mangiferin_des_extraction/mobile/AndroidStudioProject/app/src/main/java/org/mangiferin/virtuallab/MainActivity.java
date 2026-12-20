package org.mangiferin.virtuallab;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.webkit.WebViewAssetLoader;

import java.io.ByteArrayInputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Offline WebView shell for the bundled Mangiferin Virtual Lab. */
public final class MainActivity extends Activity {
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_URL = "https://" + APP_HOST + "/assets/www/index.html";

    private static final int REQUEST_REFERENCE_IMPORT = 4102;

    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private ValueCallback<Uri[]> pendingFileChooser;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(22, 61, 50));
        getWindow().setNavigationBarColor(Color.rgb(15, 51, 41));
        getWindow().getDecorView().setSystemUiVisibility(0);

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(244, 248, 246));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true); // Android's system file picker supplies the user's selected JSON backup.
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);

        webView.addJavascriptInterface(new DownloadBridge(), "AndroidDownloads");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri.getHost() == null) return null;
                if (APP_HOST.equals(uri.getHost())) {
                    android.webkit.WebResourceResponse local = assetLoader.shouldInterceptRequest(uri);
                    return local != null ? local : blockedResponse();
                }
                // Keep all WebView subresources inside the bundled, offline app.
                return blockedResponse();
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return routeUrl(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return routeUrl(Uri.parse(url));
            }
        });
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view,
                    ValueCallback<Uri[]> filePathCallback,
                    WebChromeClient.FileChooserParams fileChooserParams) {
                if (pendingFileChooser != null) pendingFileChooser.onReceiveValue(null);
                pendingFileChooser = filePathCallback;
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                picker.addCategory(Intent.CATEGORY_OPENABLE);
                picker.setType("application/json");
                picker.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                try {
                    startActivityForResult(picker, REQUEST_REFERENCE_IMPORT);
                    return true;
                } catch (Exception error) {
                    pendingFileChooser = null;
                    filePathCallback.onReceiveValue(null);
                    Toast.makeText(MainActivity.this, "Could not open the reference backup picker.", Toast.LENGTH_LONG).show();
                    return false;
                }
            }
        });
        setContentView(webView);
        if (savedInstanceState == null) {
            webView.loadUrl(APP_URL);
        } else {
            webView.restoreState(savedInstanceState);
        }
    }

    private android.webkit.WebResourceResponse blockedResponse() {
        return new android.webkit.WebResourceResponse(
                "text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
    }

    private boolean routeUrl(@NonNull Uri uri) {
        if (APP_HOST.equals(uri.getHost())) return false;
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        if ("blob".equals(scheme) || "data".equals(scheme) || "about".equals(scheme)) return false;
        if ("http".equals(scheme) || "https".equals(scheme) || "mailto".equals(scheme)) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception ignored) {
                Toast.makeText(this, "No app is available to open that link.", Toast.LENGTH_SHORT).show();
            }
            return true;
        }
        return true;
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != REQUEST_REFERENCE_IMPORT) return;

        ValueCallback<Uri[]> callback = pendingFileChooser;
        pendingFileChooser = null;
        if (callback == null) return;
        Uri[] results = null;
        if (resultCode == Activity.RESULT_OK && data != null && data.getData() != null) {
            results = new Uri[] { data.getData() };
        }
        callback.onReceiveValue(results);
    }

    @Override
    protected void onSaveInstanceState(@NonNull Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (pendingFileChooser != null) {
            pendingFileChooser.onReceiveValue(null);
            pendingFileChooser = null;
        }
        if (webView != null) {
            webView.removeJavascriptInterface("AndroidDownloads");
            webView.stopLoading();
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    /** Saves Story Mode, Research Studio, and Reference Library text/CSV/JSON exports into Downloads. */
    public final class DownloadBridge {
        @JavascriptInterface
        public void saveTextFile(String fileName, String mimeType, String text) {
            runOnUiThread(() -> saveToDownloads(fileName, mimeType, text));
        }
    }

    private void saveToDownloads(String fileName, String mimeType, String text) {
        Uri inserted = null;
        try {
            String safeName = fileName == null ? "Mangiferin_Lab.txt" : fileName.replaceAll("[^A-Za-z0-9._-]", "_");
            String safeMime;
            if (mimeType != null && mimeType.toLowerCase(java.util.Locale.ROOT).startsWith("text/csv")) {
                safeMime = "text/csv";
            } else if ("application/json".equalsIgnoreCase(mimeType)) {
                safeMime = "application/json";
            } else if ("text/markdown".equalsIgnoreCase(mimeType)) {
                safeMime = "text/markdown";
            } else {
                safeMime = "text/plain";
            }
            ContentValues values = new ContentValues();
            values.put(MediaStore.MediaColumns.DISPLAY_NAME, safeName);
            values.put(MediaStore.MediaColumns.MIME_TYPE, safeMime);
            values.put(MediaStore.MediaColumns.RELATIVE_PATH,
                    Environment.DIRECTORY_DOWNLOADS + "/MangiferinLab");
            values.put(MediaStore.MediaColumns.IS_PENDING, 1);
            inserted = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
            if (inserted == null) throw new IllegalStateException("Could not create a Downloads entry");

            try (OutputStream output = getContentResolver().openOutputStream(inserted, "w")) {
                if (output == null) throw new IllegalStateException("Could not open the Downloads entry");
                output.write((text == null ? "" : text).getBytes(StandardCharsets.UTF_8));
                output.flush();
            }

            ContentValues ready = new ContentValues();
            ready.put(MediaStore.MediaColumns.IS_PENDING, 0);
            getContentResolver().update(inserted, ready, null, null);
            Toast.makeText(this, "Saved to Downloads/MangiferinLab", Toast.LENGTH_LONG).show();
        } catch (Exception error) {
            if (inserted != null) getContentResolver().delete(inserted, null, null);
            Toast.makeText(this, "Could not save the file. Please try again.", Toast.LENGTH_LONG).show();
        }
    }
}
