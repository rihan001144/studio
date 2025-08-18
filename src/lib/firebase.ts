'use client';
import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAl38zz4lN17X7k6iIUVqmWevwDZBkmBqQ",
  authDomain: "swap-connect.firebaseapp.com",
  projectId: "swap-connect",
  storageBucket: "swap-connect.firebasestorage.app",
  messagingSenderId: "565518657631",
  appId: "1:565518657631:web:568768726deb8ba268d3ea",
};

// Initialize Firebase
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const storage: FirebaseStorage = getStorage(app);

export { app, auth, storage };
