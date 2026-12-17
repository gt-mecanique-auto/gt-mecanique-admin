const ADMIN_URL = "https://gt-mecanique-auto.github.io/gt-mecanique-admin/";

// Keep this handler before importing Firebase Messaging so custom click handling
// remains active for the data-only notifications sent by older function versions.
self.addEventListener("notificationclick", (event) => {
  const notificationData = event.notification.data || {};
  const fcmMessage = notificationData.FCM_MSG || {};
  const messageData = fcmMessage.data || {};

  const targetUrl =
    messageData.url ||
    fcmMessage.fcmOptions?.link ||
    notificationData.url ||
    ADMIN_URL;

  event.notification.close();
  event.waitUntil(clients.openWindow(targetUrl));
});

importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyAZ8nT7-QRsHwlonTDk0seL5fSJ8xxt1nA",
  authDomain: "gt-mecanique-auto.firebaseapp.com",
  projectId: "gt-mecanique-auto",
  storageBucket: "gt-mecanique-auto.firebasestorage.app",
  messagingSenderId: "276788357004",
  appId: "1:276788357004:web:89b3fde167592c73c8d8a9"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  // FCM displays notification payloads automatically in the background.
  if (payload.notification) return;

  // Keep data-only messages working during rollout and for older senders.
  const title = payload.data?.title || "GT Mécanique Auto";
  return self.registration.showNotification(title, {
    body: payload.data?.body || "Une nouvelle demande de devis vient d'arriver.",
    icon: "/gt-mecanique-admin/icon-192.png",
    badge: "/gt-mecanique-admin/icon-192.png",
    data: {
      url: payload.data?.url || ADMIN_URL
    }
  });
});
