// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDaRJk30xSJjqqepYiV9Ti9vTGtgYtBQLU",
    authDomain: "todo-list-app-b18ad.firebaseapp.com",
    projectId: "todo-list-app-b18ad",
    storageBucket: "todo-list-app-b18ad.firebasestorage.app",
    messagingSenderId: "167098704714",
    appId: "1:167098704714:web:ccf9c1f3b5bf815b3197b3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and export it
export const db = getFirestore(app);