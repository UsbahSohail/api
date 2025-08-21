// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXG237D0baczLgGPbcjaeY6Nv4rFuGR1A",
  authDomain: "usbah-46546.firebaseapp.com",
  projectId: "usbah-46546",
  storageBucket: "usbah-46546.firebasestorage.app",
  messagingSenderId: "360072269168",
  appId: "1:360072269168:web:a2b0f1990a4e24c1db13b5",
  measurementId: "G-JH3DXYG8EN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);