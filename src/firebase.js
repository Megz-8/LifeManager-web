import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7k1uLJKcXXCu6sqJefno0ORtgH6eYfJ4",
  authDomain: "lifemanagerai-d3fae.firebaseapp.com",
  projectId: "lifemanagerai-d3fae",
  storageBucket: "lifemanagerai-d3fae.firebasestorage.app",
  messagingSenderId: "38891664607",
  appId: "YOUR_WEB_APP_ID" // <--- GET THIS FROM FIREBASE PROJECT SETTINGS
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);