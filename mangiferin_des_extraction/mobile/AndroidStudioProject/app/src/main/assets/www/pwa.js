/* Shared PWA registration and mobile installation help for Safari/Chrome. */
(() => {
  'use strict';

  const installButton = document.getElementById('pwaInstallBtn');
  const nativeAndroid = Boolean(window.AndroidDownloads && typeof window.AndroidDownloads.saveTextFile === 'function');
  const userAgent = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(userAgent);
  const isStandalone = Boolean(navigator.standalone) || Boolean(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  let deferredPrompt = null;
  let installDialog;
  let previousFocus;

  if ('serviceWorker' in navigator && !nativeAndroid && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .catch((error) => console.warn('Offline support could not be registered:', error));
    }, { once: true });
  }

  function ensureInstallDialog() {
    if (installDialog) return installDialog;
    const style = document.createElement('style');
    style.textContent = `
      .pwa-help-backdrop{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:calc(18px + env(safe-area-inset-top,0px)) calc(18px + env(safe-area-inset-right,0px)) calc(18px + env(safe-area-inset-bottom,0px)) calc(18px + env(safe-area-inset-left,0px));background:#071d17b8;backdrop-filter:blur(7px)}
      .pwa-help-backdrop[hidden]{display:none}
      .pwa-help-card{width:min(430px,100%);padding:22px;border:1px solid #cfe2d5;border-radius:20px;background:#fff;color:#1f332b;box-shadow:0 24px 70px #06150f66;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
      .pwa-help-card h2{margin:0 0 9px;color:#174b3b;font-size:22px;line-height:1.15}
      .pwa-help-card p{margin:8px 0;color:#52675d;font-size:14px}
      .pwa-help-card ol{margin:12px 0;padding-left:22px;color:#355447;font-size:14px}
      .pwa-help-card li{padding:3px 0}
      .pwa-help-close{min-height:44px;margin-top:9px;padding:9px 14px;border:0;border-radius:11px;background:#174b3b;color:#fff;font:800 14px system-ui,-apple-system,"Segoe UI",sans-serif;touch-action:manipulation}
      @media(prefers-reduced-motion:reduce){.pwa-help-backdrop{backdrop-filter:none}}
    `;
    document.head.appendChild(style);
    installDialog = document.createElement('div');
    installDialog.className = 'pwa-help-backdrop';
    installDialog.hidden = true;
    installDialog.innerHTML = `
      <section class="pwa-help-card" role="dialog" aria-modal="true" aria-labelledby="pwaHelpTitle" tabindex="-1">
        <h2 id="pwaHelpTitle">Add Mangiferin Lab to your Home Screen</h2>
        <p class="pwa-help-intro"></p>
        <ol class="pwa-help-steps"></ol>
        <p class="pwa-help-note">For offline use, open the app once while online and allow the offline files to finish caching.</p>
        <button class="pwa-help-close" type="button">Got it</button>
      </section>`;
    installDialog.addEventListener('click', (event) => {
      if (event.target === installDialog || event.target.closest('.pwa-help-close')) closeInstallHelp();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !installDialog.hidden) closeInstallHelp();
    });
    document.body.appendChild(installDialog);
    return installDialog;
  }

  function openInstallHelp() {
    const dialog = ensureInstallDialog();
    const heading = dialog.querySelector('#pwaHelpTitle');
    const intro = dialog.querySelector('.pwa-help-intro');
    const list = dialog.querySelector('.pwa-help-steps');
    if (isIOS) {
      heading.textContent = 'Add Mangiferin Lab to your Home Screen';
      intro.textContent = 'On iPhone or iPad, install this web app from Safari. APK files are Android-only.';
      list.innerHTML = '<li>Open this page in Safari (not an in-app browser).</li><li>Tap the Share button.</li><li>Choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</li>';
    } else {
      heading.textContent = 'Install Mangiferin Lab';
      intro.textContent = 'Use your browser’s install prompt to add this offline-capable training app to the device.';
      list.innerHTML = '<li>In Chrome, choose <strong>Install app</strong> when prompted, or open the browser menu.</li><li>Select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li><li>Confirm the install prompt.</li>';
    }
    previousFocus = document.activeElement;
    dialog.hidden = false;
    dialog.querySelector('.pwa-help-card').focus();
  }

  function closeInstallHelp() {
    if (!installDialog || installDialog.hidden) return;
    installDialog.hidden = true;
    previousFocus?.focus?.();
  }

  if (!installButton) return;
  if (!nativeAndroid && (isIOS || isAndroid) && !isStandalone) {
    installButton.hidden = false;
    installButton.textContent = isIOS ? 'Add to Home Screen' : 'Install app';
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installButton.hidden = false;
    installButton.textContent = 'Install app';
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installButton.hidden = true;
  });

  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) {
      openInstallHelp();
      return;
    }
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice.catch(() => null);
    if (choice?.outcome === 'accepted') installButton.hidden = true;
    deferredPrompt = null;
  });
})();
