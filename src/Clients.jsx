import React from 'react'
import { motion } from 'motion/react'

const Clients = () => {
    const container = {
        hidden: {
            opacity: 0,
            y: -50,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                ease: "easeInOut"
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
                duration: 1,
            },
        },
    };
  return (
    <motion.div 
    
    initial="hidden"
    whileInView="show"
    className="bg-[#006DBE]">
      <div className="p-5 md:p-15 md:flex gap-5 md:items-center ">
        <motion.div 
        initial={{opacity: 0, y: 50}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1, ease: "easeOut"}}
        className="md:w-1/3">
            <h2 className="text-gray-200 text-xl md:text-3xl lg:text-4xl font-semibold pb-15 md:text-center">Why Our Clients Choose Us.</h2>
        </motion.div>
        <div className="md:w-1/3">
            <motion.div 
            variants={item}
            className="">
                <span className="px-3 py-0.5 bg-gray-200 rounded-full"></span>
                <h5 className="text-gray-200 text-xl font-semibold pt-2 md:w-60">Expertise Specialization</h5>
                <p className="text-gray-200 text-md md:text-lg font-extralight pt-2 md:w-55 lg:w-85">We go beyond cleaning — comfortable spaces you can truly enjoy.</p>
            </motion.div>
            <motion.div 
            variants={container}
            className="pt-6">
                <span className="px-3 py-0.5 bg-gray-200 rounded-full"></span>
                <h5 className="text-gray-200 text-xl font-semibold pt-2">Tailored Service Experience</h5>
                <p className="text-gray-200 text-md md:text-lg font-extralight pt-2 pb- md:w-55 lg:w-80">Every space is unique. We customize our approach to match your needs and style.</p>
            </motion.div>
        </div>
        <div className="md:w-1/3">
            <motion.div 
            variants={item}
            className="">
                <span className="mt-5 px-3 py-0.5 bg-gray-200 rounded-full"></span>
                <h5 className="text-gray-200 text-xl font-semibold pt-2">Reliable 24/7 Support</h5>
                <p className="text-gray-200 text-md md:text-lg font-extralight pt-2 pb-5">Real people, real help — anytime you need us, we’re just a call away.</p>
            </motion.div>
            <motion.div 
            variants={container}
            className="pt-5">
                <span className="px-3 py-0.5 bg-gray-200 rounded-full"></span>
                <h5 className="text-gray-200 text-xl font-semibold pt-2">Trust & Transparency</h5>
                <p className="text-gray-200 text-md md:text-lg font-extralight pt-2 pb-5">No hidden fees, no surprises — just honest service you can count on.</p>
            </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default Clients
