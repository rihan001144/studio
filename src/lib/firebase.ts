'use client';
import { initializeApp, getApps, getApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getStorage, FirebaseStorage } from 'firebase/storage';

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyAl38zz4lN17X7k6iIUVqmWevwDZBkmBqQ",
  authDomain: "swap-connect.firebaseapp.com",
  projectId: "swap-connect",
  storageBucket: "swap-connect.appspot.com",
  messagingSenderId: "565518657631",
  appId: "1:565518657631:web:568768726deb8ba268d3ea",
};

let app: FirebaseApp;
let auth: Auth;
let storage: FirebaseStorage;

// This function ensures Firebase is initialized only once
function initializeFirebase() {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    storage = getStorage(app);
  } else {
    app = getApp();
    auth = getAuth(app);
    storage = getStorage(app);
  }
}

// Call the function to ensure Firebase is initialized
initializeFirebase();

export { app, auth, storage };
