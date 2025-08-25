// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration is now hardcoded with the correct project details.
const firebaseConfig = {
  apiKey: "AIzaSyAACkS412yuVg3mVKSFNp_Jkc-brXtGjkg",
  authDomain: "swaporiaa.firebaseapp.com",
  databaseURL: "https://swaporiaa-default-rtdb.firebaseio.com",
  projectId: "swaporiaa",
  storageBucket: "swaporiaa.appspot.com",
  messagingSenderId: "331735880402",
  appId: "1:331735880402:web:f07af3e4a07a00201d930b",
};

// Initialize Firebase for client side
const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, storage, googleProvider };
