// Service Worker — 離線快取策略
const CACHE_NAME = "exam-v20261223c";
const STATIC_ASSETS = [
    "./",
    "./index.html",
    "./exam.html",
    "./result.html",
    "./manifest.json",
    "./css/style.css?v=20261223c",
    "./js/config.js?v=20261223c",
    "./js/i18n.js?v=20261223c",
    "./js/utils.js?v=20261223c",
    "./js/data-loader.js?v=20261223c",
    "./js/app.js?v=20261223c",
    "./js/exam.js?v=20261223c",
    "./js/result.js?v=20261223c",
    "./query.html",
    "./css/query.css?v=20261223c",
    "./js/query.js?v=20261223c",
    "./exam-query.html",
    "./js/exam-query.js?v=20261223c",
];

// 安裝時避開 HTTP 舊快取，避免新 cache 收到引用舊版 CSS/JS 的 HTML。
self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            cache.addAll(STATIC_ASSETS.map((asset) => new Request(asset, { cache: 'reload' })))
        )
    );
    self.skipWaiting();
});

// 啟用：清理舊快取（只清本站的 exam- 快取，同網域還有其他專案頁面）
self.addEventListener("activate", (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k.startsWith('exam-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// 即時 API 由 data-loader 處理驗證與備援，避免把錯誤回應快取成題庫。
self.addEventListener("fetch", (e) => {
    const url = new URL(e.request.url);

    // GAS API 與 POST 直通，不把即時錯誤回應寫入快取。
    if (e.request.method !== 'GET' || url.hostname === 'script.google.com' ||
        url.hostname.endsWith('.googleusercontent.com')) {
        return;
    }

    // 快照索引每次更新，hash 題庫檔才使用固定內容快取。
    if (url.pathname.endsWith('/banks/manifest.json')) return;
    if (/\/banks\/[a-f0-9]{64}\.json$/.test(url.pathname)) {
        e.respondWith(caches.open(CACHE_NAME).then(async function(cache) {
            var cached = await cache.match(e.request);
            if (cached) return cached;
            var response = await fetch(e.request);
            if (response.ok) {
                try {
                    var data = await response.clone().json();
                    var bytes = await response.clone().arrayBuffer();
                    var digest = await crypto.subtle.digest('SHA-256', bytes);
                    var hash = Array.from(new Uint8Array(digest)).map(function(b) {
                        return b.toString(16).padStart(2, '0');
                    }).join('');
                    if (Array.isArray(data) && data.length && url.pathname.endsWith('/' + hash + '.json')) {
                        await cache.put(e.request, response.clone());
                    }
                } catch (_) { }
            }
            return response;
        }));
        return;
    }

    // AI 解析檔：Network-First（解析更新不用等版號），離線或抓不到才用上次成功的快取。
    if (/\/explanations\/[^/]+\.json$/.test(url.pathname)) {
        e.respondWith(fetch(e.request).then(function(response) {
            if (response.ok) {
                var copy = response.clone();
                var saving = caches.open(CACHE_NAME).then(function(cache) { return cache.put(e.request, copy); }).catch(function() { });
                // 個別瀏覽器若在這個時點不接受 waitUntil，就照樣存快取，不讓已拿到的解析因此失敗
                try { e.waitUntil(saving); } catch (_) { }
            }
            return response;
        }).catch(function() {
            return caches.match(e.request).then(function(cached) { return cached || Response.error(); });
        }));
        return;
    }

    // 帶查詢字串的頁面（exam.html?cat=…）對不上預快取：網路失敗時改用同一頁的預快取，離線才能續考
    if (e.request.mode === 'navigate') {
        e.respondWith(caches.match(e.request).then((cached) => cached || fetch(e.request).catch((error) =>
            caches.match(e.request, { ignoreSearch: true }).then((page) => {
                if (page) return page;
                throw error;
            })
        )));
        return;
    }

    // 靜態資源 → Cache-First
    e.respondWith(
        caches.match(e.request).then((cached) => cached || fetch(e.request))
    );
});
