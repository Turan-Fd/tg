import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Qeydiyyat
const signupBtn = document.getElementById("signupBtn");
signupBtn.addEventListener("click", async () => {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const role = document.querySelector('input[name="role"]:checked').value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    localStorage.setItem("userRole", role);
    alert("Qeydiyyat uğurla tamamlandı!");
    window.location.href = "../index.html";
  } catch (error) {
    alert("Xəta: " + error.message);
  }
});

// Login
const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const role = document.querySelector('input[name="role"]:checked').value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem("userRole", role);
    alert("Giriş uğurlu oldu!");
    window.location.href = "../index.html";
  } catch (error) {
    alert("Xəta: " + error.message);
  }
});
