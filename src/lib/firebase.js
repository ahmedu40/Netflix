// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCMNcM_I8r6rpn8Hp1AWWRE32IJlBW_4V4",
  authDomain: "netflix-f1c24.firebaseapp.com",
  projectId: "netflix-f1c24",
  storageBucket: "netflix-f1c24.firebasestorage.app",
  messagingSenderId: "809986263155",
  appId: "1:809986263155:web:07335e0f32a9ece3f3c206",
  measurementId: "G-7V768RF7VT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();