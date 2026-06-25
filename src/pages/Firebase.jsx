// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdewp3daKlXHdwSpi43CSN9Jwfzj5L8UY",
  authDomain: "auth-17-05-2006.firebaseapp.com",
  projectId: "auth-17-05-2006",
  storageBucket: "auth-17-05-2006.firebasestorage.app",
  messagingSenderId: "518827956570",
  appId: "1:518827956570:web:edd5e4c5596088c8c87b63",
  measurementId: "G-YY2E4TN8S0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;