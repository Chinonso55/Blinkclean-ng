import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './Home';
import Services from './Services';
import Pricing from './Pricing';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';



const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Services" element={<Services />} />
      <Route path="/Pricing" element={<Pricing />} />
      <Route path="/About Us" element={<AboutUs /> } />
      <Route path="/Contact Us" element={<ContactUs />} />
    </Routes>


  )
}

export default App;
