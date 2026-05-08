import React from 'react'
import { motion } from 'motion/react';

const Pricings = () => {
    const services = [
        { type: "A Room Self Con", price: "30,000" },
        { type: "Room & Palour Self Con", price: "40,000" },
        { type: "Two Bedroom Flat", price: "80,000" },
        { type: "Three Bedroom Flat", price: "120,000" },
        { type: "Four Bedroom Flat", price: "160,000" },
        { type: "Four Bedroom Flat + Upstairs", price: "170,000" },
        { type: "Five Bedroom Flat", price: "200,000" },
        { type: "Three Bedroom Duplex", price: "250,000" },
        { type: "Four Bedroom Duplex", price: "350,000" },
        { type: "Five Bedroom Duplex", price: "450,000" },
        { type: "Six Bedroom Duplex", price: "550,000" },
    ]
    const items = [
        { type: "Monday-Friday", price: "70,000" },
        { type: "Monday-Saturday", price: "80,000" },
    ];
    return (
        <div className="w-full bg-cover bg-center min-h-full" 
        style={{ backgroundImage: "url('/attachments/pricing.png')"}}>
            <motion.div
            initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 1}}
             className="text-center pt-10 text-white">
                <h3 className="">Our Pricing</h3>
                <h2 className="text-[22px] p-3">Choose From Our Lowest Plans and Prices</h2>
            </motion.div>
            <motion.div 
            initial={{opacity: 0, y: 100}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 1}}
            className="md:grid md:grid-cols-2 lg:grid-cols-3 p-15 gap-5">
                <div className="bg-white p-5 mx-auto rounded-xl shadow-md mb-5">
                    <h3 className="font-bold text-lg text-center text-blue-600">RESIDENTIAL CLEANING SECTION</h3>
                    <div className=''>
                        <div className='flex justify-between pt-5'>
                            <span>Property Type</span>
                            <span>Price (&#8358;)</span>
                        </div> 
                    </div>
                    <div className="leading-9 flex flex-col divide-y-1 pt-3">
                        {services.map((service, index) => (
                            <div key={index} className="flex justify-between text-[15px] text-[#515854]" >
                                <span>{service.type}</span>
                                <span>{service.price}</span>
                            </div>
                        ))}
                        <button className="border-1 border-blue-600 rounded mt-5 text-blue-600
                        hover:bg-blue-600 hover:text-white">Book Now</button>
                    </div>
                </div>
                <div className=" bg-white mx-auto rounded-2xl text-center mb-5">
                    <div className="p-5 ">
                        <h2 className="font-bold text-blue-600">OFFICE CLEANING SECTION</h2>
                        <div className="flex justify-between pt-8">
                            <span>Schedule</span>
                            <span>Price(&#8358;)</span>
                        </div>
                        <div className="leading-9 flex flex-col ">
                           <div className="divide-y-1">
                                {items.map((item, index) => (
                                    <div key={index} className="flex justify-between 
                                    text-[15px] text-[#515854]">
                                        <span>{item.type}</span>
                                        <span>{item.price}</span>
                                    </div>
                                ))}
                                <h2 className="text-left pt-3 font-bold text-[20px]">Note:</h2>
                        </div>
                                <p className="text-left text-[19px] font-light">
                                    Cleaning Hours: 8:00AM - 5:00PM (Flexible)</p>
                                <button className="border-1 border-blue-600 
                                text-blue-600 rounded text-[20px] mt-5 md:mt-58 
                                hover:bg-blue-600 hover:text-white">Book Now</button>
                           </div> 
                    </div>   
                </div>
                <div className="bg-white rounded-xl shadow-md p-5 md:mb-5 flex flex-col">
                    <div className="">
                        <h2 className="text-center text-blue-600 font-bold mb-4">POST-CONSTRUCTION & BASIC CLEANING</h2>
                        <p className="text-[18px] mb-3">Post-Construction Cleaning</p>
                        <span className="font-bold">Note:</span>
                        <p className="text-sm leading-relaxed text-gray-800 md:mb-78">
                            Prices may vary based on floor type (laminate, vinyl, terrazo, etc) and location. Request a personalized quote.
                        </p>
                        <button className="border-1 border-blue-600
                        text-blue-600 rounded-md py-0.5 text-[20px] mt-6 md:items-end
                        hover:bg-blue-600 hover:text-white w-full">Book Now</button>
                    </div>
                </div>
            </motion.div>    
        </div>
    )
}
export default Pricings;
