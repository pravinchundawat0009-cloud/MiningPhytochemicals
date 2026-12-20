/* Offline app-shell cache for the Mangiferin Virtual Lab and Research Studio. */
'use strict';

const CACHE_NAME = 'mangiferin-virtual-lab-v10';
const APP_SHELL = [
  './',
  './index.html',
  './story_mode.html',
  './story_mode_fx.js',
  './palak_research_studio.html',
  './palak_studio.js',
  './references.html',
  './reference_library.js',
  './references.js',
  './pwa.js',
  './manifest.webmanifest',
  './DOE_17run_BBD_20-30-40pct_water_randomized.csv',
  './DOE_17run_BBD_20-30-40pct_water_StdOrder.csv',
  './Confirmation_Run_Template.csv',
  './DPPH_pilot_sheet_template.csv',
  './Sample_Label_and_Prep_Log.csv',
  './LEGACY_DOE_NOTICE.md',
  './Project_Completion_Package.md',
  './Global_Literature_Dossier_Mangiferin_DES.md',
  './Protocol_DoE_Mangiferin_DES.md',
  './assets/bhumika-3d.png',
  './assets/palak-portrait-v2.png',
  './assets/palak-portrait-v2-correct.png',
  './assets/palak-portrait-v2-retry.png',
  './assets/palak-studio.png',
  './assets/palak-studio-caution.png',
  './assets/story-lab-world.jpg',
  './assets/icons/mangiferin-lab-mark.svg',
  './assets/icons/app-icon-192.png',
  './assets/icons/app-icon-512.png',
  './assets/icons/app-icon-512-maskable.png',
  './assets/icons/apple-touch-icon.png',
  './assets/voices/bhumika_intro.mp3',
  './assets/voices/bhumika_question.mp3',
  './assets/voices/bhumika_correct.mp3',
  './assets/voices/bhumika_retry.mp3',
  './assets/voices/bhumika_lab_des.mp3',
  './assets/voices/palak_intro.mp3',
  './assets/voices/palak_question.mp3',
  './assets/voices/palak_correct.mp3',
  './assets/voices/palak_retry.mp3',
  './assets/voices/palak_lab_des.mp3',
  './assets/voices/palak_course_01_orientation.mp3',
  './assets/voices/palak_course_02_solvent.mp3',
  './assets/voices/palak_course_03_doe.mp3',
  './assets/voices/palak_course_04_sample-handling.mp3',
  './assets/voices/palak_course_05_mangiferin.mp3',
  './assets/voices/palak_course_06_assays.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('mangiferin-') && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match(request)) || (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});
