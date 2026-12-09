// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLuFG-xM6El3xF7H8qHNXDqz7L-2goF6M",
  authDomain: "leafledger-fe1c2.firebaseapp.com",
  projectId: "leafledger-fe1c2",
  storageBucket: "leafledger-fe1c2.firebasestorage.app",
  messagingSenderId: "772686044574",
  appId: "1:772686044574:web:965a54e2f264f69a464a8f",
  measurementId: "G-4RXC2MGQ2M",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
