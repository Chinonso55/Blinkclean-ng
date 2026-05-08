import React from 'react'
import Navbar from './Component/Navbar'
import Explore from './Explore'
import Faqs from './Faqs'
import Footer from './Component/Footer'

const Services = () => {
  return (
    <div id="Services" className='bg-[#E0E4F0]'>
      <Navbar />
      <Explore />
      <Faqs />
      <Footer />
    </div>
  )
}

export default Services;
