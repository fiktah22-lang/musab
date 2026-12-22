// وجوده يسمح بتثبيت الموقع على الشاشة الرئيسية. ولا يخزّن شيئاً: الموقع يُفتح من Google دائماً
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
