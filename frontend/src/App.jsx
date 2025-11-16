import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState, useCallback } from 'react';
import Home from './components/Home.jsx';
import Navbar from './components/Nabvar.jsx';
import Footer from './components/Footer.jsx'; 
import About from './pages/About.jsx';


  


//Main App component wrapper
function App() {
  return (
    <Router>
      <Navbar />
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/about" element={<About />} />
      </Routes>

    
     </div>
     <Footer />
    </Router>
    
   
  );
}

export default App;
