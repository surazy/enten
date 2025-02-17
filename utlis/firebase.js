
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCaImAzFbgHLFuTIwY2pAEc-ukEL93lNac",
  authDomain: "carbide-topic-423310-a6.firebaseapp.com",
  projectId: "carbide-topic-423310-a6",
  storageBucket: "carbide-topic-423310-a6.firebasestorage.app",
  messagingSenderId: "622746768641",
  appId: "1:622746768641:web:6381ebdc98c7beade5b700",
  measurementId: "G-8WQWY724S1"
};

const app = initializeApp(firebaseConfig);

// Firebase Analytics initialization - check if supported in the current environment
if (typeof window !== "undefined" && isSupported()) {
  const analytics = getAnalytics(app);
} else {
  console.log("Firebase Analytics is not supported in this environment.");
}
