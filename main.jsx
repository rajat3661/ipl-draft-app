import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBG8AU-uXKDDKqwxlqxEIp9AuhsaxsPsCQ",
  authDomain: "ipl-draft-game.firebaseapp.com",
  projectId: "ipl-draft-game",
  storageBucket: "ipl-draft-game.firebasestorage.app",
  messagingSenderId: "716796518082",
  appId: "1:716796518082:web:5f0f89267046062885655b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
