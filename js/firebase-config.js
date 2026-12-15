import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCWUqnFSZU5NHqNUrX_eXf13rmcynM83Bk",
  authDomain: "swami-shri-developers.firebaseapp.com",
  projectId: "swami-shri-developers",
  storageBucket: "swami-shri-developers.firebasestorage.app",
  messagingSenderId: "887373090663",
  appId: "1:887373090663:web:a03b8ba9dfceba928369c2",
  measurementId: "G-Q1KW09DMX4"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);