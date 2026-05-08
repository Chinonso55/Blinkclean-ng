import React from 'react'
import { motion } from 'motion/react';

const Footer = () => {
  return (
    <motion.div 
    initial={{opacity: 0, y: 50}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 1}}
    className="bg-[#061019]">
        <div className=" md:flex p-10 gap-25 lg:gap-45 text-white">
            <div className="md:w-1/3">
                <img src="/attachments/navlogo.png" className="w-20 h-10 mx-auto mb-8" />
                <p>Stay updated with our latest cleaning tips, service updates, and helpful articles on maintaining a spotless home.</p>
            </div>
            <div className="leading-10 pt-7 ">
                <h3 className="text-xl font-semibold ">Company</h3>
                <div className="grid">
                    <a href="" className="text-md lg:text-lg font-extralight pt-2 lg:pt-4 hover:text-blue-600">About Us</a>
                    <a href="" className="text-md lg:text-lg font-extralight lg:pt-4 hover:text-blue-600">Services</a>
                </div>
                
            </div>
            <div>
                <h3 className="text-xl font-semibold pt-7">Know More</h3>
                <div className="grid">
                    <a href="" className="text-md lg:text-lg font-extralight pt-3 hover:text-blue-600">Privacy Policy</a>
                    <a href="" className="text-md lg:text-lg font-extralight pt-2 lg:pt-3 hover:text-blue-600">Terms and Condition</a>
                </div>
                <h3 className="text-xl font-semibold pt-8">Socials</h3>
                <div className="flex gap-4 pt-2">
                    <a href="www.facebook.com"><img src="/attachments/fb.png" className=""/></a>
                    <a href="www.twitter.com"><img src="/attachments/tw.png" className=""/></a>
                    <a href="https://www.instagram.com/blinkcleaningservice?igsh=OXJxejF5dmIyZjJq"><img src="/attachments/ig.png" className=""/></a>
                    <a href="www.Linkedin.com"><img src="/attachments/in.png" className=""/></a>
                </div>
            </div>
        </div>
            <div className="border-t border-gray-200 py-5 mx-4 text-center">
                <p className="text-green-100 text-md">© 2025 Blink Clean. All rights reserved.</p>
            </div>
    </motion.div>    
  ) 
};

export default Footer;

// border-t border-gray-700 py-4 mt-10 text-center