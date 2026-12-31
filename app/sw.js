// 학생용 앱의 휴대폰 알림만 맡는다 (화면은 저장하지 않음)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'김홍보 국어',{body:d.body||'새 소식이 있습니다.',icon:'/app/icon-192.png',badge:'/app/badge.png',tag:d.tag||undefined,data:{go:d.go==='news'?'news':'me'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go||'me';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>/^\/app\/(index\.html)?$/.test(new URL(x.url).pathname));if(c){c.postMessage({go});return c.focus()}return self.clients.openWindow('/app/?go='+go)}))});
