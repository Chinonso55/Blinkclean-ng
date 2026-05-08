import React from 'react'
import { easeIn, easeInOut, easeOut, motion } from 'motion/react';

const MyService = () => {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: -50,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7, ease: [0.22, 1, 0.36, 1],
        
      },
    },
  };
  return (
    <motion.div 
    initial={{opacity: 0, y: -50}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 0.50, ease: "easeInOut"}}
    className="bg-[#E0E4F0] py-20 px-5 lg:px-15">
      <div className="space-y-5 md:flex gap-4">
        <div className="bg-white rounded-2xl md:w-1/3">
            <h6 className="text-xl pl-4 py-3 font-semibold">Services</h6>
            <motion.div 
            variants={container}
            initial= "hidden"
            animate="show"
            viewport={{once: true, amount:1}}
            className="text-center space-y-2">
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Janitorial</motion.p>
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Offices Cleaning</motion.p>
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Fumigation</motion.p>
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Post event cleaning</motion.p>
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Resident Cleaning</motion.p>
                <motion.p variants={item} className="bg-blue-600 mx-25 md:mx-10 py-2 rounded-3xl text-white">Post Construction</motion.p>
            </motion.div>
        </div>
        <div className="space-y-5 md:w-1/3">
            <div className="bg-[#006DBE] rounded-2xl p-4">
                <h3 className="text-white text-xl">100+</h3>
                <p className="text-white font-extralight md:text-xl">Our certified clients that has made use of our services. Industry cleaning we have worked with.</p>
            </div>
            <div className="bg-white rounded-2xl p-4">
                <h3 className="text-xl font-extralight">100+</h3>
                <p className="text-lg font-extralight md:text-xl">Industry cleaning we have worked with.</p>
            </div>
        </div>
        <div className="bg-white p-4 rounded-2xl md:h-84 md:w-1/3">
            <span className="">"</span>
            <p className="text-lg py-7 font-extralight">The final cleaning exceeded my expectations. Impressed with the results!</p>
            <span className="bg-gray-300 text-blue-600 text-sm font-semibold py-1 border-1 border-blue-600 rounded-4xl">MA</span>
        </div>
      </div>
    </motion.div>
  )
}

export default MyService;
