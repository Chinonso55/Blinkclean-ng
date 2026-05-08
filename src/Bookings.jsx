import React from 'react'
import { motion } from 'motion/react';

const Bookings = () => {
  return (
    <div className="bg-[#D9E0E5]">
        <div className="pt-15">
            <motion.div
            initial= {{ opacity: 0, y: -50}}
            whileInView={{opacity: 1, y: 0}} 
            transition={{duration: 1 }}
            className="text-center md:grid place-items-center"> 
                <h6 className="text-2xl ">Professional Care and Services</h6>
                <p className="font-extralight md:px-10">Advancing Cleaning & Outsourced Staff Service through Skilled Management, Cleaning, Driving And Security Service.</p>
            </motion.div>
            <motion.div 
            initial={{opacity: 0, y:50}}
            whileInView={{opacity:1, y: 0}}
            transition={{opacity:1}}
            className="md:grid grid-cols-2 lg:grid-cols-4 gap-5 p-10">
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl ">
                    <img src="/attachments/professional1.png" className="w-10 h-10" alt="Residencial" />
                    <h5 className="py-5 text-25">Residencial Cleaning</h5>
                    <p className="text-[#515854] max-w-96 pb-6">Enjoy spotless living spaces with our expert residential cleaning — tailored to your comfort. Your dedicated support agent is available 24/7 — real help, no machines, no delays.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional2.png" className="w-10 h-10" alt="commercial" />
                    <h6 className="py-5 text-25">Commercial Cleaning</h6>
                    <p className="text-[#515854] max-w-96">Keep your business spotless and welcoming with our expert cleaning solutions tailored for commercial spaces.Access real-time support from your assigned service coordinator — available 24/7, with no bots or hold music.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional3.png" className="w-10 h-10" alt="event" />
                    <h6 className="py-5 text-25">Event Cleanup</h6>
                    <p className="text-[#515854] max-w-96">From weddings to corporate gatherings, we handle the mess so you can enjoy the memories. Your cleanup coordinator is available around the clock — no machines, just real-time human support.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional4.png" className="w-10 h-10" alt="Window" />
                    <h6 className="py-5 text-25">Window Cleaning</h6>
                    <p className="text-[#515854] max-w-96">Let the sunshine in with streak-free, professional window cleaning for homes and businesses. Your service advisor is available 24/7 — no automated replies, just real-time human assistance.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional5.png" className="w-10 h-10" alt="furniture" />
                    <h6 className="py-5 text-25">Outdoor Furniture</h6>
                    <p className="text-[#515854] max-w-96">Restore the beauty of your patio and garden pieces with deep cleaning that handles dirt, mold, and weather stains.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional6.png" className="w-10 h-10" alt="" />
                    <h6 className="py-5 text-25">Laundry Service</h6>
                    <p className="text-[#515854] max-w-96 pb-5.5">From everyday wear to delicate fabrics, we handle your laundry with care and precision.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional7.png" className="w-10 h-10" alt="" />
                    <h6 className="py-5 text-25">Car Wash</h6>
                    <p className="text-[#515854] max-w-96">Give your vehicle the shine it deserves — inside and out — with our expert car detailing and wash solutions.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
                <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
                    <img src="/attachments/professional8.png" className="w-10 h-10" alt="" />
                    <h6 className="py-5 text-25">Sofa Cleaning</h6>
                    <p className="text-[#515854] max-w-96">Revive your furniture with deep-cleaning treatments that lift stains, eliminate odors, and restore comfort.</p>
                    <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600 
                    rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
                </div>
            </motion.div>
        </div>
    </div>
  )
}
export default Bookings;
