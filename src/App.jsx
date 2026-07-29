import React from 'react';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Register from './pages/Register';
import StartupIdeas from "./pages/StartupIdeas"
import Mentors from "./pages/Mentors"
import FeaturesSchemes from './pages/FeaturesSchemes';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



const App = () => {
  return (
    <>

      <Router>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/startup-ideas" element={<StartupIdeas />} />
          <Route path="/mentorship" element={<Mentors />} />
          <Route path="/government-schemes" element={<FeaturesSchemes />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />


        </Routes>


      </Router>

    </>
  )
}

export default App
