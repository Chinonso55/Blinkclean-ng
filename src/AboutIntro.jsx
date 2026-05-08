import React from 'react'
import { motion } from 'motion/react'

const AboutIntro = () => {
  return (
    <motion.div
    initial={{opacity: 0, y: -50}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 0.40, ease: "easeInOut"}}
     className="bg-[#E0E4F0] pt-20 lg:pt-35">
      <div className="text-center ">
        <h1 className="text-3xl md:text-4xl font-bold lg:text-6xl py-4 px-3 md:px-25">We drive business growth to your business</h1>
        <p className="px-5 text-lg lg:text-2xl font-extralight md:text-2xl md:px-30">We go beyond cleaning. Creating safe, fresh and comfortable spaces you can truly enjoy.</p>
        <button className="text-white bg-[#006DBE] mt-5 px-8 py-2 md:px-12 md:py-4 rounded-md outline-none cursor-pointer">Contact Us</button>
      </div>
    </motion.div>
  )
}

export default AboutIntro
