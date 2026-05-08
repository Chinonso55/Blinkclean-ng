import React from 'react'
import AboutIntro from './Aboutintro';
import Navbar from './Component/Navbar';
import MyService from './MyService';
import Clients from './Clients';
import More from './More';
import Members from './Members';
import Faqq from './Faqq';
import Footer from './Component/Footer';

const AboutUs = () => {
  return (
    <div id="AboutUs" className='bg-[#E0E4F0]'>
      <Navbar />
      <AboutIntro />
      <MyService />
      <Clients />
      <More />
      <Members />
      <Faqq />
      <Footer />
    </div>
  )
}

export default AboutUs;

