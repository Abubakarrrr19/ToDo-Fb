import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, deleteDoc, doc, updateDoc} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6VOqCTp7q-XuhQDmXIrhbnk5u0rjqxiw",
  authDomain: "todolist-firebase-517db.firebaseapp.com",
  projectId: "todolist-firebase-517db",
  storageBucket: "todolist-firebase-517db.firebasestorage.app",
  messagingSenderId: "891806357093",
  appId: "1:891806357093:web:c9b8234855ab13ffac988c",
  measurementId: "G-G2RQ1DMX0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export{
    db,
    addDoc,
    collection,
    onSnapshot,
    query,
    deleteDoc,
    doc,
    updateDoc
}