// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth, GoogleAuthProvider } from "firebase/auth";
import { getStorage, type FirebaseStorage } from "firebase/storage";

// Your web app's Firebase configuration is now hardcoded to ensure it's always available.
const firebaseConfig = {
  apiKey: "AIzaSyAl38zz4lN17X7k6iIUVqmWevwDZBkmBqQ",
  authDomain: "swap-connect.firebaseapp.com",
  projectId: "swap-connect",
  storageBucket: "swap-connect.appspot.com",
  messagingSenderId: "565518657631",
  appId: "1:565518657631:web:568768726deb8ba268d3ea"
};

// Check if all required environment variables are set
if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  throw new Error("Firebase config is not set. Please add your Firebase project credentials to the .env file.");
}

// Initialize Firebase for client side
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth: Auth = getAuth(app);
const storage: FirebaseStorage = getStorage(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, storage, googleProvider };
