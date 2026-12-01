// Androidで「ホーム画面に追加（インストール）」できるようにするためのファイル
// 何も保存しない（いつも最新のページを読み込む）
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request));
});
