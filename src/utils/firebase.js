import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDwjxiM2rdC0OWLFkQ9Fh0I5BzA39P5Hw",
  authDomain: "coder-house-ecommerce-7b581.firebaseapp.com",
  projectId: "coder-house-ecommerce-7b581",
  storageBucket: "coder-house-ecommerce-7b581.firebasestorage.app",
  messagingSenderId: "345271439061",
  appId: "1:345271439061:web:e22b389ac3900acd75dc5c",
  measurementId: "G-3KT8E3JN10"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
