// config/firebaseConfig.js

// Import required Firebase SDK modules
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; // ✅ Import Firestore

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIKy_DcSbxAHs0lFIzreoXaG7FxPFlEk8",
  authDomain: "suraksha-c8454.firebaseapp.com",
  projectId: "suraksha-c8454",
  storageBucket: "suraksha-c8454.appspot.com",
  messagingSenderId: "534558817653",
  appId: "1:534558817653:web:419a4c62ce768e33dd273c"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth & Firestore
const auth = getAuth(app);
const db = getFirestore(app); // ✅ Add this line

// Export both for use in other files
export { auth, db }; // ✅ Export db
