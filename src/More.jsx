import React from 'react'
import { motion } from 'motion/react';

const More = () => {
  return (
    <div className="bg-[#E0E4F0]">
      <motion.div 
      initial={{opacity: 0, y: -50}}
      whileInView={{opacity: 1, y: 0}}
      transition={{ duration: 1, ease: 'easeOut'}}
      className="p-5 md:p-12 lg:p-17 md:flex gap-5 lg:gap-13">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold pb-5 lg:w-1/2">Get to know us a little more</h2>
        <p className="font-extralight md:text-xl">Our approach combines strategic thinking with innovative tactics to drive tangible results and achieve our client's goals. <br/> We are dedicated to delivering exceptional values and helping businesses thrive in the ever evolving marketplace.</p>
      </motion.div>
      <motion.div
      initial={{ opacity: 0, y: -50}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1}}
      className="max-w-7xl mx-auto px-5 md:flex gap-6 md:px-10 lg:px-15">
        <div className="overflow-hidden rounded-2xl md:w-1/2 lg:w-max">
            <img src="/attachments/getoknow.png" className="mb-10 bg-center rounded-2xl object-cover  md:min-h-full lg:min-h-80"/>
        </div>
        <div className="bg-[#006DBE] rounded-2xl p-5 space-y-4 lg:px-5 md:w-100 md:h-90 flex flex-col justify-around ">
            <h3 className="text-white text-2xl font-semibold">Our Mission</h3>
            <p className="text-white font-extralight text-md md:text-lg">We stand to create cleaner, healthier and more comfortable spaces by delivering reliable, eco-friendly, and detail-oriented cleaning services. We are committed to excellence, integrity and customer satisfaction, ensuring every environment we touch shines with care and professionalism</p>
            <div className="pt- flex gap-3">
                <div className="mt-3">
                <span className="px-4 py-1.5 bg-gray-300 rounded-full"></span>
                </div>
                <div>
                <h6 className="text-gray-100 text-xl font-semibold">Ali Chinonso</h6>
                <p className="text-gray-400">Co-Founder, Blink Clean agency</p>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  )
}

export default More;


{/* <div className="p-5 md:px-10 md:flex gap-4"></div> */}
{/* <img src="/attachments/getoknow.png" className="mb-10 md:min-h-full lg:min-w-200 bg-center rounded-2xl object-cover" /> */}