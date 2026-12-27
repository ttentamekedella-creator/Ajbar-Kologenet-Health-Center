import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA49jECbwS7GVZsAx7ev2Kwg6HyUbBqB6c",
  authDomain: "ajbar-kologenet-health-center.firebaseapp.com",
  projectId: "ajbar-kologenet-health-center",
  storageBucket: "ajbar-kologenet-health-center.firebasestorage.app",
  messagingSenderId: "52014529813",
  appId: "1:52014529813:web:aa88dfa0404dc45dd5fd1c",
  measurementId: "G-Y94XEZVNPQ"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;
