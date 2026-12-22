const CACHE_NAME = "word-adventure-v3-cache-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./words.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// รับรายชื่อรูปภาพทั้งหมดจาก index.html มาแคชล่วงหน้า
self.addEventListener("message", event => {
  if (event.data?.type === "CACHE_ASSETS" && Array.isArray(event.data.urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(async cache => {
        for (const url of event.data.urls) {
          try {
            const match = await cache.match(url);
            if (!match) await cache.add(url);
          } catch (e) {
            // ข้ามไฟล์ที่ยังไม่มีในโฟลเดอร์ images
          }
        }
      })
    );
  }
});

// ดึงจากแคชก่อน (Cache-first) ถ้าไม่มีค่อยโหลดจากเน็ตแล้วเก็บลงแคช
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
