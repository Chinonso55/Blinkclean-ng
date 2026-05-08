import React from 'react'
import { motion } from 'motion/react';

const Pricelist = () => {
    const priceTag = [
        {type: "A Room Self Con", price: "30,000"},
        {type: "Room & Parlour Self Con", price: "40,000"},
        {type: "Two Bedroom Flat", price: "80,000"},
        {type: "Three Bedroom Flat", price: "120,000"},
        {type: "Four Bedroom Flat", price: "160,000"},
        {type: "Four Bedroom Flat + Stairs", price: "170,000"},
        {type: "Five Bedroom Flat", price: "200,000"},
        {type: "Three Bedroom Duplex", price: "250,000"},
        {type: "Four Bedroom Dup[lex", price: "350,000"},
        {type: "Five Bedroom Duplex", price:"450,000"},
        {type: "Six Bedroom Duplex", price: "500,000"},
    ]
    const itemList = [
        {type: "Monday-Friday", price: "70,000"},
        {type: "Monday-Saturday", price: "80,000"},
    ];
  return (
    <div className="bg-[#E0E4F0] p-3 md:p-10 lg:p-15">
        <motion.div
        initial={{opacity: 0, y: 50}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1}}
         className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 ">
            <div className="bg-white rounded-2xl p-3 ">
                <h2 className="pb-4 text-lg text-center text-blue-600 font-bold">RESIDENTIAL CLEANING SECTION</h2>
                <div className="flex justify-between px-5">
                    <span className="text-xl">Property</span>
                    <span className="text-xl">Price (&#8358;)</span>
                </div>
                <div className="divide-y-1">
                    {priceTag.map((prices, index) => (
                        <div key={index} className="flex justify-between px-3 py-2 text-md font-light text-[#515854]">
                            <span className="">{prices.type}</span>
                            <span className="">{prices.price}</span>
                        </div>
                    ))}
                    <button className="border-1 text-center border-blue-500 my-5 w-full py-1 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white outline-none">Book Now</button> 
                </div>
            </div>
            <div className="bg-white px-3 rounded-2xl">
                <h2 className="text-center text-blue-600 font-bold text-lg py-4">OFFICE CLEANING SECTION</h2>
                <div className="flex justify-between text-lg">
                    <span className="">Schedule</span>
                    <span className="">Price (&#8358;)</span>
                </div>
                <div className="divide-y-1">
                    {itemList.map((item, index) => (
                        <div key={index} className="flex justify-between py-2 text-[#515854]">
                            <span>{item.type}</span>
                            <span>{item.price}</span>
                        </div>
                    ))}
                    <h4 className="text-xl font-bold pt-4">Note:</h4>
                </div>
                <p className="text-xl font-light ">Cleaning Hours: 8:00AM - 5:00PM (Flexible)</p>
                <button className="text-center text-blue-500 border-1 border-blue-500 py-1 w-full my-5 rounded-md hover:bg-blue-500 hover:text-white md:mt-71 outline-none">Book Now</button>
            </div>
            <div className="bg-white px-4 rounded-2xl">
                <div className="">
                    <h2 className="text-center text-blue-600 font-bold text-lg py-4">POST-CONSTRUCTION & BASIC CLEANING</h2>
                    <p className="text-xl font-light">Post-Construction Cleaning</p>
                    <h4 className="text-xl font-bold pt-4">Note:</h4>
                    <p className="text-xl font-light">Prices may vary based on floor type (laminate, vinyl, terrazo, etc) and location. Request a personalized quote.</p>
                </div>
                <button className="text-center text-blue-500 border-1 border-blue-500 py-1 w-full my-5 rounded-md hover:bg-blue-500 hover:text-white lg:mt-71 outline-none">Book Now</button>
            </div>
        </motion.div>
    </div>
  )
}

export default Pricelist;
