import React from 'react'
import { motion } from 'motion/react';

const Explore = () => {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };
  return (
    <div className="bg-[#E0E4F0] p-5 md:p-13">
      <motion.div 
      initial={{opacity: 0, y: -50}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1}}
      className="pt-16 ">
        <div className="md:flex gap-5">
          <h1 className="font-bold text-[22px] p-4 text-center leading-7 md:w-1/2 md:leading-9 md:text-[33px] md:text-left">All We Do is Clean; Explore What We Do Best</h1>
          <p className="text-[#515854] text-center p- leading-5 pb-10 font-extralight md:w-1/2 md:text-xl md:text-left md:p-5 md:leading-7">With proven expertise and attention to detail, we make every space shine.</p>
        </div>
        <div className="md:flex gap-5">
          <img src="/attachments/getoknow.png" className="mb-10 md:w-1/2 md:h-85 object-cover bg-center rounded-3xl" />
          <img src="/attachments/cleaners.png" className="mb-10 md:w-1/2 md:h-85 object-cover bg-center rounded-3xl" />
        </div>
      </motion.div>
      <motion.div 
      initial={{opacity: 0, y: -50}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1}}
      className="">
        <h3 className="text-center text-[#515854] md:pt-2">Our Capabilities</h3>
        <p className="text-center text-2xl p-1 lg:text-4xl md:pt-5 lg:px-30">From deep detail work to <span className="text-blue-600">long-lasting shine</span>, out expertise guarantees a cleaner, <span className="text-blue-600">fresher space every time.</span></p>
      </motion.div>
      <div className="">
        <div className="pt-3 md:pt-10">
          <h4 className="text-[#515854]">Our Services</h4>
          <div className="md:flex gap-10">
            <h2 className="text-2xl font-bold md:text-2xl pb-4 lg:text-4xl md:w-1/2">Whether at home or at work, our team ensures every corner shines with detail.</h2>
            <p className="text-[#515854] font-extralight w-90 md:text-lg md:w-1/2">We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
          </div>
        </div>
        <motion.div
        variants={container}
        initial='hidden'
        whileInView='show'
         className="lg:flex">
          <div className="p-5 md:grid md:grid-cols-3 gap-5 lg:grid-cols-2">
            <motion.div
            variants={item}>
              <img src="/attachments/residential.png" className="pb-3 lg:h-50 lg:w-100 rounded-4xl"/>
              <h5 className="text-[#515854] font-extralight">Residential Cleaning</h5>
              <p className="font-bold text-md pb-3 md:text-sm">Clean your spaces with our package</p>
            </motion.div>
            <motion.div
            variants={item}>
              <img src="/attachments/postcon.png" className="pb-3 lg:h-50 lg:w-100 rounded-4xl" />
              <h5 className="text-[#515854] font-extralight">Post-Construction</h5>
              <p className="font-bold text-md pb-3 md:text-sm">Clean your spaces with our package</p>
            </motion.div>
            <motion.div
            variants={item}>
              <img src="/attachments/janitorial.png" className="pb-3 lg:h-50 lg:w-100 rounded-4xl" />
              <h5 className="text-[#515854] font-extralight">Janitorial</h5>
              <p className="font-bold text-md pb-3 md:text-sm">Clean your spaces with our package</p>
            </motion.div>
            <motion.div
            variants={item}
            className="hidden lg:block">
              <img src="/attachments/officecleaning.png" className="pb-3 lg:h-50 lg:w-100 bg-center bg-auto  rounded-4xl object-cover" />
              <h5 className="text-[#515854] font-extralight">Office Cleaning</h5>
              <p className="font-bold text-md pb-3 md:text-sm">Clean your spaces with our package</p>
            </motion.div>
          </div>
          <div className="pt-5">
            <img src="/attachments/video.png" className="h-100 lg:h-120 object-cover bg-center rounded-4xl" />
          </div>
        </motion.div>  
      </div>
    </div>
  )
}
export default Explore;
