
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCQ5BPUvlsR27T08BHE8JFFrTX1LV6jGMI",
  authDomain: "chat-only-95e95.firebaseapp.com",
  projectId: "chat-only-95e95",
  storageBucket: "chat-only-95e95.firebasestorage.app",
  messagingSenderId: "148243896419",
  appId: "1:148243896419:web:20436861dacf3acc8b4056"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "CHAT ONLY";

  self.registration.showNotification(title, {
    body: payload.notification?.body || "You have a new message!",
    icon: "./Neon Chat Only App Icon.png",
    badge: "./Neon Chat Only App Icon.png",
    data: payload.data || {}
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow('./')
  );
});
