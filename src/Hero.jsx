import React from 'react'
import Navbar from './Component/Navbar';
import { motion } from 'motion/react';

const Hero = () => {
    return (
        <>
            <Navbar />
            <div className="h-screen bg-cover bg-center flex items-center w-full "
                style={{ backgroundImage: "url('/attachments/homehero.png')" }} id="header">
                <motion.div 
                initial= {{opacity: 0, y: 50}}
                whileInView= {{opacity: 1, y: 0}}
                transition= {{duration: 1}}
                viewport={{once: false}}
                className=" text-white pb-35 px-4 md:px-18">
                    <p className="text-10 py-5 font-extralight md:text-2xl pt-60">Cleaning Made Effortless </p>
                    <h1 className="text-2xl gap-4 font-bold md:max-w-3/5 lg:max-w-3/5 md:text-3xl lg:text-5xl lg:leading-15">Fast, realiable, and detail-oriented cleaning services for homes and businesses.</h1>
                    <p className="py-4 mb-6 font-extralight md:text-2xl md:max-w-2/3">We save you time, energy, and stress while delivering spotless results.</p>
                    <a href="" className="py-4 px-6 bg-[#006DBE] rounded-lg hover:bg-blue-600">Contact Us Now Today</a>
                </motion.div>
            </div>
        </>

    )
}

export default Hero;
