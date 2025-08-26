// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage';

const firebaseConfig = {

  apiKey: "AIzaSyAzXrySzWweGbaolBGoc9ANcgKQ2cCEAwA",

  authDomain: "fresh-steps-fd49c.firebaseapp.com",

  projectId: "fresh-steps-fd49c",

  storageBucket: "fresh-steps-fd49c.firebasestorage.app",

  messagingSenderId: "716917962506",

  appId: "1:716917962506:web:ff2e7146aef300952decf3",

  measurementId: "G-X0W69QVPMF"

};


const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const auth = getAuth(app)
const storage = getStorage(app)

export { db, auth, storage }
