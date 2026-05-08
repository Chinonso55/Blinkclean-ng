import React from 'react'
import Teamwork from './Teamwork';
import Navbar from './Component/Navbar';
import Pricelist from './Pricelist';
import Faqq from './Faqq';
import Footer from './Component/Footer';

const Pricing = () => {
  return (
    <div id="Pricing" className='bg-[#E0E4F0]'>
      <Navbar />
      <Teamwork />
      <Pricelist />
      <Faqq />
      <Footer />
    </div>
  )
}

export default Pricing;
