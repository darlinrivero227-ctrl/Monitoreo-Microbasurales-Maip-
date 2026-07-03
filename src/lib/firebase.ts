import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAnRotAHjX627m2Q6xyOeK7q6gjyw0zsWw",
  authDomain: "terrasenser.firebaseapp.com",
  databaseURL: "https://terrasenser-default-rtdb.firebaseio.com",
  projectId: "terrasenser",
  storageBucket: "terrasenser.firebasestorage.app",
  messagingSenderId: "910924131169",
  appId: "1:910924131169:web:6ce515aeb21fe1ed253320",
  measurementId: "G-3DBK2M21D9"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
