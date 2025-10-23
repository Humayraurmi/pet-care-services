// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgnJVl6V2LQ9F4GOHIeBKo4ciaAlh90Xw",
  authDomain: "pet-care-services-4b7a9.firebaseapp.com",
  projectId: "pet-care-services-4b7a9",
  storageBucket: "pet-care-services-4b7a9.firebasestorage.app",
  messagingSenderId: "873315614021",
  appId: "1:873315614021:web:a79ba6c9f559e9ab69522c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;