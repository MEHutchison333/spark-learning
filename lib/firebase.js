// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAPX1Xb_aNBe5a0XXkMFGoclK_wSnPuf5o", // Gemini API key
  authDomain: "studio-475b2.firebaseapp.com",
  projectId: "studio-475b2",
  storageBucket: "studio-475b2.appspot.com",
  messagingSenderId: "124152590068",
  appId: "1:124152590068:web:6c2ed6f2f8f3e6f2f8f3e6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const functions = getFunctions(app);

export { db, functions, httpsCallable };


