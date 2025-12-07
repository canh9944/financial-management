// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADtvgZC7Kz8j6yZHeb9YTBLr_WotaWrlQ",
  authDomain: "financial-management-718ad.firebaseapp.com",
  projectId: "financial-management-718ad",
  storageBucket: "financial-management-718ad.firebasestorage.app",
  messagingSenderId: "297558879728",
  appId: "1:297558879728:web:8ae50659f655649c6bc135",
  measurementId: "G-8RFPPMPRDT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);