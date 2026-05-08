import React from 'react'
import { motion } from 'motion/react';

const Cleaning = () => {
    return (
        <div className="bg-[#E0E4F0] py-16 md:flex gap- md:pl-8 lg:pl-23 ">
            <motion.div 
            initial= {{opacity: 0, x:-50}}
            whileInView= {{opacity: 1, x:0}}
            transition= {{duration: 1}}
            // viewport={{once: false}}
            className="p-6 text-[23px] md:max-w-1/2">
                <p className="font-extralight md:text-md lg:text-2xl">Smart Cleaning. Fair Pricing</p>
                <h6 className="font-bold text-2xl py-4 md:text-2xl lg:text-5xl">High-quality, reliable cleaning services designed for homes and businesses.</h6>
                <p className="font-extralight  pb-5 md:text-lg lg:text-2xl">From residential to commercial space, we deliver spotless results tailored to your needs.</p>
                <button className="px-8 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white">Book Now</button>
            </motion.div>
            <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{duration: 1}}
            // viewport={{once: false}}
            >
                <img src="/attachments/smart.png" className="mx-auto lg:max-w-120 p-5 md:pr-10" alt="smart" />
            </motion.div>
        </div>
        
    )
}

export default Cleaning;
