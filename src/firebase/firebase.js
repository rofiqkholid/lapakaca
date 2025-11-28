import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyAOuCzNBjl_kt8aP4rX26-iqKLeJB0IB5Y",
  authDomain: "lapakaca-c8dc4.firebaseapp.com",
  projectId: "lapakaca-c8dc4",
  storageBucket: "lapakaca-c8dc4.firebasestorage.app",
  messagingSenderId: "645650010794",
  appId: "1:645650010794:web:41429fd9ded8e7311ff6d3",
  measurementId: "G-03EC3NVNZV"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
