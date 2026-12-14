import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsU-poNthdEBDyR0i96rdHeQEb8fbrHkE",
  authDomain: "nosa-3rod.firebaseapp.com",
  projectId: "nosa-3rod",
  storageBucket: "nosa-3rod.firebasestorage.app",
  messagingSenderId: "108658127110",
  appId: "1:108658127110:web:7edfc0d5b9915bff4f2e87"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
