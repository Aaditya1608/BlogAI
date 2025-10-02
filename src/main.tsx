import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Login from './components/Login.tsx'
import Signup from './components/Signup.tsx'
import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import { initializeApp } from "firebase/app";
import AuthRoute from './components/AuthRoute.tsx'
import Dashboard from './components/Dashboard.tsx'

const firebaseConfig = {
  apiKey: "AIzaSyBa0fxOyRIRhoCkGVPWMuw_B-FSpmT11KI",
  authDomain: "authentication-76851.firebaseapp.com",
  projectId: "authentication-76851",
  storageBucket: "authentication-76851.firebasestorage.app",
  messagingSenderId: "1015861837401",
  appId: "1:1015861837401:web:2d7708d30688e8834fbb48",
  measurementId: "G-FBJE9CV55T"
};

// Initialize Firebase
initializeApp(firebaseConfig);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App/>}/>
        <Route path="/dashboard" element={<AuthRoute><Dashboard/></AuthRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="*" element={<Navigate to="/"/>}/>
      </Routes>
    </Router>
  </StrictMode>
)
