// This file handles the connection to Google Firebase
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

export const sameOriginLogin = location.hostname === 'hsb-accounting-website.vercel.app'
const firebaseConfig = {
  apiKey: "AIzaSyAtrzxCdhUibXb4z3qgAGA2_vVEz7lGAQ0",
  authDomain: sameOriginLogin ? location.hostname : "hsb-accounting-and-advisory.firebaseapp.com",
  projectId: "hsb-accounting-and-advisory",
  storageBucket: "hsb-accounting-and-advisory.firebasestorage.app",
  messagingSenderId: "1021904183924",
  appId: "1:1021904183924:web:1130e994ef26f01ceb6721",
  measurementId: "G-C4RQ7LSYQQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;