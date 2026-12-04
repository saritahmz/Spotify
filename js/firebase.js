import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyArumwznpoX5H-xdi_DPImFOw_wQeWh3LE",
    authDomain: "site-turma-2026-dd06d.firebaseapp.com",
    projectId: "site-turma-2026-dd06d",
    storageBucket: "site-turma-2026-dd06d.firebasestorage.app",
    messagingSenderId: "47456978593",
    appId: "1:47456978593:web:d472996666f582110b12e0"
};

const app = initializeApp(firebaseConfig); export const db = getFirestore(app);