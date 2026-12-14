// // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsU-poNthdEBDyR0i96rdHeQEb8fbrHkE",
  authDomain: "nosa-3rod.firebaseapp.com",
  projectId: "nosa-3rod",
  storageBucket: "nosa-3rod.firebasestorage.app",
  messagingSenderId: "108658127110",
  appId: "1:108658127110:web:7edfc0d5b9915bff4f2e87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); Firebase (Project settings > Your apps > Web app)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  projectId: "PASTE_HERE",
  storageBucket: "PASTE_HERE",
  messagingSenderId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
