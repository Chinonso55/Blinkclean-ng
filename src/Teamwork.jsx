import React from 'react'
import { motion } from 'motion/react';

const Teamwork = () => {
  return (
    <div className="bg-[#E0E4F0]">
      <motion.div
      initial={{opacity: 0, y: -50}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 1}}
       className="pt-30 text-center px-5">
        <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold lg:px-40">Make teamwork more productive.</h1>
        <p className="text-lg md:text-2xl lg:text-2xl lg:px-40 pt-5 font-extralight ">We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
      </motion.div>
    </div>
  )
}

export default Teamwork;
