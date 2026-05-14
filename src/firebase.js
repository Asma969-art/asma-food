import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByfLiVU5w4fgtaiiXtmskAhGJkJvTCUAs",
  authDomain: "asma-food.firebaseapp.com",
  projectId: "asma-food",
  storageBucket: "asma-food.firebasestorage.app",
  messagingSenderId: "331052661302",
  appId: "1:331052661302:web:132d4aeeab2de654fa3697"
};

const app = initializeApp(firebaseConfig);

// 🔥 Firestore (base de données)
export const db = getFirestore(app);