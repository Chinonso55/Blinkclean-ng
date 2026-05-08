import React from 'react'
import Hero from './Hero';
import Cleaning from './Cleaning';
import Bookings from './Bookings';
import Welcome from './Welcome';
import Pricings from './Pricings';
import Feedback from './Feedback';
import Contact from './Contact';
import Footer from './Component/Footer';

const Home = () => {
    return (
        <div id="Home" className='bg-[#E0E4F0]'>
            <Hero />
            <Cleaning />
            <Bookings />
            <Welcome />
            <Pricings />
            <Feedback />
            <Contact />
            <Footer />
        </div>
    )
}

export default Home;
