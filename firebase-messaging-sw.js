importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

// Configuration Firebase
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

// Réception des notifications lorsque le site est en arrière-plan
messaging.onBackgroundMessage((payload) => {
  const title =
    payload.data?.title || "GT Mécanique Auto";

  const options = {
    body: payload.data?.body || "Une nouvelle demande de devis a été reçue.",
    icon: "/gt-mecanique-admin/icon-192.png",
    badge: "/gt-mecanique-admin/icon-192.png",
    data: {
      url: "https://gt-mecanique-auto.github.io/gt-mecanique-admin/"
    }
  };

  return self.registration.showNotification(title, options);
});

// Ouvrir le tableau de bord en cliquant sur la notification
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(
      event.notification.data.url
    )
  );
});
