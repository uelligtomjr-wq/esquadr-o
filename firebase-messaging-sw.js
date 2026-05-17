// ═══════════════════════════════════════════════
// ESQUADRÃO TEAM — Service Worker
// Firebase Cloud Messaging
// ═══════════════════════════════════════════════

importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBHcDMkNVfckisq8SJaWEAZmlr_GDUiNcs",
  authDomain: "app-esquadao.firebaseapp.com",
  projectId: "app-esquadao",
  storageBucket: "app-esquadao.firebasestorage.app",
  messagingSenderId: "487740970514",
  appId: "1:487740970514:web:4d29bddd24bc416670eacb"
});

const messaging = firebase.messaging();

// Notificação em background (app fechado ou em segundo plano)
messaging.onBackgroundMessage(payload => {
  const { title, body, icon, data } = payload.notification || {};

  const options = {
    body: body || 'Nova notificação do Esquadrão Team',
    icon: icon || '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [200, 100, 200],
    data: data || {},
    actions: [
      { action: 'abrir', title: 'Abrir app' },
      { action: 'fechar', title: 'Fechar' }
    ]
  };

  self.registration.showNotification(
    title || 'Esquadrão Team 💪',
    options
  );
});

// Ao clicar na notificação — abre o app
self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'fechar') return;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      // Se o app já está aberto, foca nele
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      // Se não, abre uma nova janela
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
