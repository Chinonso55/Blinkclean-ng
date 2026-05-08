import React from 'react'
import ContactInfo from './ContactInfo';
import Navbar from './Component/Navbar';
import Faqq from './Faqq';
import Footer from './Component/Footer';

const ContactUs = () => {
  return (
    <div id="ContactUs" className='bg-[#E0E4F0]'>
      <Navbar />
      <ContactInfo />
      <Faqq />
      <Footer />
    </div>
  )
}

export default ContactUs;
