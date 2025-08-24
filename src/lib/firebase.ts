// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration is now hardcoded to ensure it's always available.
const firebaseConfig = {
  apiKey: "AIzaSyAl38zz4lN17X7k6iIUVqmWevwDZBkmBqQ",
  authDomain: "swap-connect.firebaseapp.com",
  projectId: "swap-connect",
  storageBucket: "swap-connect.appspot.com",
  messagingSenderId: "565518657631",
  appId: "1:565518657631:web:568768726deb8ba268d3ea"
};

// Initialize Firebase for client side
const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, storage, googleProvider };
