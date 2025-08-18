'use client';
import { initializeApp, getApps, getApp } from 'firebase/app';

// This configuration is public and safe to expose on the client-side.
// Security is enforced by Firebase Security Rules.
const firebaseConfig = {
  apiKey: "AIzaSyAl38zz4lN17X7k6iIUVqmWevwDZBkmBqQ",
  authDomain: "swap-connect.firebaseapp.com",
  projectId: "swap-connect",
  storageBucket: "swap-connect.firebasestorage.app",
  messagingSenderId: "565518657631",
  appId: "1:565518657631:web:568768726deb8ba268d3ea",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
