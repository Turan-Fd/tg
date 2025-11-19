// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA-UX0_NuEEwX66upUbRQZcUA9o2P7_pyc",
  authDomain: "tapget-79004.firebaseapp.com",
  projectId: "tapget-79004",
  storageBucket: "tapget-79004.firebasestorage.app",
  messagingSenderId: "526842206657",
  appId: "1:526842206657:web:b0356c0df6ed756358f740",
  measurementId: "G-FMTBFH8GDJ"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
