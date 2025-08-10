// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDlQeZuKNdecyx_xjki_CGQnlgNJZUglLw",
  authDomain: "fewdot-coin.firebaseapp.com",
  projectId: "fewdot-coin",
  storageBucket: "fewdot-coin.firebasestorage.app",
  messagingSenderId: "828720371115",
  appId: "1:828720371115:web:545e7ed7cb602cdb39eeee",
  measurementId: "G-HCKBWSPCBC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
