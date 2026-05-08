// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAiNzLiv4Z3Yf_URr9KSkiXey8wBS8pI38",                 // your api key
  authDomain: "mitsuka-276fd.firebaseapp.com",         // your auth domain e.g. your-app.firebaseapp.com
  databaseURL: "https://mitsuka-276fd-default-rtdb.firebaseio.com",      // e.g. https://your-app-default-rtdb.firebaseio.com
  projectId: "mitsuka-276fd",           // your firebase project id
  storageBucket: "mitsuka-276fd.firebasestorage.app",   // e.g. your-app.appspot.com
  messagingSenderId: "755670795390",
  appId: "1:755670795390:web:776e641503da23a7cfc42f",
  measurementId: "G-87KHM9WPJ9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };