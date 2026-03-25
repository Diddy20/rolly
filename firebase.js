import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDrC9tJ2rFHNgEx5gm-TrQoHKJ9QRANk_A",
  authDomain: "rolly-app-e7cbc.firebaseapp.com",
  projectId: "rolly-app-e7cbc",
  storageBucket: "rolly-app-e7cbc.firebasestorage.app",
  messagingSenderId: "1087667329119",
  appId: "1:1087667329119:web:f81bdd4a939eb4a018a3ea",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);