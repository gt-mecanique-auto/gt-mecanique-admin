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
firebase.messaging();

// FCM affiche les messages contenant un payload de notification en arrière-plan.
// Le lien de clic est fourni dans webpush.fcmOptions.link par la fonction Supabase.
