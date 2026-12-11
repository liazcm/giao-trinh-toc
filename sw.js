/* ============================================================================
 * Service Worker — Giáo Trình Nghề Tóc Chuyên Nghiệp (PWA Offline-First)
 * Chiến lược: Cache-First + Stale-While-Revalidate cho toàn bộ tài nguyên cốt lõi
 * Tương thích đường dẫn tương đối (./) trên GitHub Pages, Cloudflare Pages, Vercel
 * ========================================================================== */

'use strict';

const CACHE_VERSION = 'v1';
const CACHE_NAME = `giao-trinh-toc-${CACHE_VERSION}`;
const FONT_CACHE_NAME = `giao-trinh-toc-fonts-${CACHE_VERSION}`;

const PRECACHE_ASSETS = [
  // Khung ứng dụng & cấu hình PWA
  './',
  './index.html',
  './manifest.json',
  './styles/main.css',
  './styles/print.css',
  './js/app.js',
  './data/curriculum.js',

  // Bộ icon PWA
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',

  // Toàn bộ 39 bài học (Phần 1 → Phần 10)
  './data/lessons/bai-01.js',
  './data/lessons/bai-02.js',
  './data/lessons/bai-03.js',
  './data/lessons/bai-04.js',
  './data/lessons/bai-05.js',
  './data/lessons/bai-06.js',
  './data/lessons/bai-07.js',
  './data/lessons/bai-08.js',
  './data/lessons/bai-09.js',
  './data/lessons/bai-10.js',
  './data/lessons/bai-11.js',
  './data/lessons/bai-12.js',
  './data/lessons/bai-13.js',
  './data/lessons/bai-14.js',
  './data/lessons/bai-15.js',
  './data/lessons/bai-16.js',
  './data/lessons/bai-17.js',
  './data/lessons/bai-18.js',
  './data/lessons/bai-19.js',
  './data/lessons/bai-20.js',
  './data/lessons/bai-21.js',
  './data/lessons/bai-22.js',
  './data/lessons/bai-23.js',
  './data/lessons/bai-24.js',
  './data/lessons/bai-25.js',
  './data/lessons/bai-26.js',
  './data/lessons/bai-27.js',
  './data/lessons/bai-28.js',
  './data/lessons/bai-29.js',
  './data/lessons/bai-30.js',
  './data/lessons/bai-31.js',
  './data/lessons/bai-32.js',
  './data/lessons/bai-33.js',
  './data/lessons/bai-34.js',
  './data/lessons/bai-35.js',
  './data/lessons/bai-36.js',
  './data/lessons/bai-37.js',
  './data/lessons/bai-38.js',
  './data/lessons/bai-39.js',

  // Toàn bộ 46 sơ đồ kỹ thuật SVG
  './assets/diagrams/bai-01-lo-trinh-nghe-toc.svg',
  './assets/diagrams/bai-01-van-hoa-salon.svg',
  './assets/diagrams/bai-02-cau-tao-soi-toc.svg',
  './assets/diagrams/bai-02-chu-ky-moc-toc.svg',
  './assets/diagrams/bai-03-benh-ly-da-dau.svg',
  './assets/diagrams/bai-03-thang-do-chat-toc.svg',
  './assets/diagrams/bai-04-cam-keo-luoc-may-say.svg',
  './assets/diagrams/bai-04-ergonomics-tu-the.svg',
  './assets/diagrams/bai-05-choang-khan-bao-ve.svg',
  './assets/diagrams/bai-06-vung-goi-va-luc-tay.svg',
  './assets/diagrams/bai-07-ky-thuat-say-tao-phom.svg',
  './assets/diagrams/bai-08-chia-khu-4-va-6.svg',
  './assets/diagrams/bai-08-kep-vit-bat-tep.svg',
  './assets/diagrams/bai-09-diem-moc-hop-so.svg',
  './assets/diagrams/bai-09-goc-nang-va-goc-cat.svg',
  './assets/diagrams/bai-10-cat-one-length-bob-bang.svg',
  './assets/diagrams/bai-11-cat-graduation-bob-om-gay.svg',
  './assets/diagrams/bai-12-cat-layer-tang-cao.svg',
  './assets/diagrams/bai-12-cat-mai-thua-mai-bay.svg',
  './assets/diagrams/bai-13-ky-thuat-tia-toc.svg',
  './assets/diagrams/bai-14-co-che-uon-duoi.svg',
  './assets/diagrams/bai-15-chia-lop-chai-thuoc.svg',
  './assets/diagrams/bai-16-kiem-tra-mem-hoa-khu-kiem.svg',
  './assets/diagrams/bai-17-quan-truc-uon-lanh-nong.svg',
  './assets/diagrams/bai-18-kep-la-duoi-tu-nhien.svg',
  './assets/diagrams/bai-19-vong-tron-mau-va-level.svg',
  './assets/diagrams/bai-20-co-che-oxy-pha-mau.svg',
  './assets/diagrams/bai-21-vao-thuoc-nhuom-dong-nhat.svg',
  './assets/diagrams/bai-22-nhuom-phu-bac-va-nang-tong.svg',
  './assets/diagrams/bai-23-thiet-ke-dang-mat-xu-ly-xoay.svg',
  './assets/diagrams/bai-24-uon-nang-cao-va-ha-nong-do.svg',
  './assets/diagrams/bai-25-tay-toc-va-xu-ly-loang-khuc.svg',
  './assets/diagrams/bai-26-su-co-hoa-chat-va-phuc-hoi.svg',
  './assets/diagrams/bai-27-tu-van-5-buoc-va-cham-soc.svg',
  './assets/diagrams/bai-28-cay-quyet-dinh-su-co-cat.svg',
  './assets/diagrams/bai-29-xu-ly-su-co-uon-duoi.svg',
  './assets/diagrams/bai-30-su-co-nhuom-va-xu-ly-khach.svg',
  './assets/diagrams/bai-31-phan-tang-hu-ton-toc.svg',
  './assets/diagrams/bai-32-can-bang-dam-am.svg',
  './assets/diagrams/bai-33-quy-trinh-hap-phuc-hoi.svg',
  './assets/diagrams/bai-34-tu-duy-nghe-ben-vung.svg',
  './assets/diagrams/bai-35-tu-duy-tho-chuyen-nghiep.svg',
  './assets/diagrams/bai-36-tu-duy-chu-he-thong-salon.svg',
  './assets/diagrams/bai-37-cau-truc-de-ly-thuyet.svg',
  './assets/diagrams/bai-38-de-thi-thuc-hanh.svg',
  './assets/diagrams/bai-39-thang-diem-thang-cap.svg'
];

function resolveScopedUrl(relativePath) {
  return new URL(relativePath, self.registration.scope).href;
}

function isFontOrigin(url) {
  return (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  );
}

// 1. INSTALL: Lưu toàn bộ tài nguyên cốt lõi vào cache phiên bản mới
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        const urls = PRECACHE_ASSETS.map(resolveScopedUrl);
        return cache.addAll(urls);
      })
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVATE: Tự động dọn cache cũ & thông báo "Sẵn sàng học Offline" tới các tab đang mở
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith('giao-trinh-toc-') &&
                key !== CACHE_NAME &&
                key !== FONT_CACHE_NAME
            )
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'SW_OFFLINE_READY',
            cacheName: CACHE_NAME,
            assetCount: PRECACHE_ASSETS.length
          });
        });
      })
  );
});

// 3. FETCH: Cache-First + Stale-While-Revalidate cho nội dung chính & Google Fonts
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.protocol !== 'http:' && requestUrl.protocol !== 'https:') return;

  // (a) Tài nguyên Google Fonts: Cache-First + cập nhật nền
  if (isFontOrigin(requestUrl)) {
    event.respondWith(
      caches.open(FONT_CACHE_NAME).then((fontCache) =>
        fontCache.match(request).then((cachedFont) => {
          const networkPromise = fetch(request)
            .then((networkRes) => {
              if (networkRes && (networkRes.ok || networkRes.type === 'opaque')) {
                fontCache.put(request, networkRes.clone());
              }
              return networkRes;
            })
            .catch(() => cachedFont);

          if (cachedFont) {
            event.waitUntil(networkPromise);
            return cachedFont;
          }
          return networkPromise;
        })
      )
    );
    return;
  }

  // Chỉ xử lý tài nguyên cùng origin
  if (requestUrl.origin !== self.location.origin) return;

  // (b) Điều hướng trang (HTML): trả bản cache ngay, cập nhật nền; fallback về index.html khi offline
  if (request.mode === 'navigate') {
    const indexUrl = resolveScopedUrl('./index.html');
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(indexUrl).then((cachedIndex) => {
          const networkFetch = fetch(request)
            .then((networkRes) => {
              if (networkRes && networkRes.ok && networkRes.status === 200) {
                cache.put(indexUrl, networkRes.clone());
              }
              return networkRes;
            })
            .catch(() => cachedIndex);

          if (cachedIndex) {
            event.waitUntil(networkFetch);
            return cachedIndex;
          }
          return networkFetch;
        })
      )
    );
    return;
  }

  // (c) Toàn bộ CSS, JS, JSON, bài học và 46 sơ đồ SVG: Cache-First + Stale-While-Revalidate
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request, { ignoreSearch: true }).then((cachedResponse) => {
        const networkUpdate = fetch(request)
          .then((networkRes) => {
            if (networkRes && networkRes.ok && networkRes.status === 200) {
              cache.put(request, networkRes.clone());
            }
            return networkRes;
          })
          .catch(() => cachedResponse);

        if (cachedResponse) {
          event.waitUntil(networkUpdate);
          return cachedResponse;
        }
        return networkUpdate;
      })
    )
  );
});

// 4. MESSAGE: Trả trạng thái cache cho giao diện & hỗ trợ cập nhật tức thì
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_OFFLINE_STATUS') {
    caches.has(CACHE_NAME).then((hasCache) => {
      const payload = {
        type: 'SW_OFFLINE_STATUS',
        ready: hasCache,
        cacheName: CACHE_NAME,
        assetCount: PRECACHE_ASSETS.length
      };
      if (event.source && typeof event.source.postMessage === 'function') {
        event.source.postMessage(payload);
      }
    });
  }
});
