import React from 'react'
import { motion } from 'motion/react';

const Welcome = () => {
    const quants = ['Vetted Professionals', 'Next day Availability', 'Standard Cleaning Tasks', 'Afordable Prices', 'Best Quality', 'Affordable Prices'];
    return (
        <div className="bg-[#E0E4F0] w-full flex lg:flex-row flex-col md:p-10">
            <motion.div 
            initial={{ opacity: 0, x: -50}}
            whileInView={{opacity: 1, x: 0}}
            transition={{duration: 1}}
            className='flex w-full lg:w-1/2'>
                <img src="/attachments/welcome.png" className="p-5 " alt="" />
            </motion.div>
            <motion.div
            initial={{opacity: 0, y: -100}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 1}}
            className='flex flex-col w-full lg:w-1/2 p-5'>
                <h2 className=" text-[27px] leading-8 pb-3 md:text-3xl">Welcome To Our<br /> Pro-cleaning Company!</h2>
                <p className="text-[20px] text-[#515854] md:w-150">We make your space shine! Professional and reliable cleaning service company providing top-notch solutions for homes and businesses. Satisfaction guaranteed!</p>
                <div className="pt-5">
                    <motion.div 
                    initial={{opacity: 0, y: -100}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 1}}
                    className='grid grid-cols-2 gap-5'>
                        {quants.map((quant, index) => (
                            <div className='bg-white px-3 py-2' key={index}><img src='/attachments/good.png' className='inline-block pr-2' /><span className='text-[10px] md:text-base'>{quant}</span></div>
                        ))}
                    </motion.div>
                </div>
                <button className="mr-auto mt-5 bg-blue-500 px-8 py-2 rounded text-white 
                md:text-[20px] font-light">Book Now</button>
            </motion.div>
        </div>
    )
}

export default Welcome;



{/* <div className="bg-[#E0E4F0] p-5 ">
    <h3 className="text-2xl md:text-3xl font-medium mb-8">Find Us</h3>
        <div className="md:flex flex-row gap-12">
            <div className="">
                <div className="flex items-center w-full md:h-20 bg-[#F4F5F8] mb-4 rounded-md ">
                    <img src="/attachments/call.png" className="w-16 h-16" />
                    <div className="">
                        <h4 className="text-lg md:text-xl font-medium">Call Us</h4>
                        <p className="text-sm text-[#515854]">09163775870 OR 08107601570</p>
                    </div>
                </div>
                <div className="flex items-center w-full h-20 bg-[#F4F5F8] mb-4 rounded-md">
                    <img src="/attachments/email.png" className="w-16 h-16" />
                    <div className="">
                        <h4 className="text-lg md:text-xl font-medium">Email Now</h4>
                        <p className="text-sm text-[#515854]">blinkcleanservice@gmail.com</p>
                    </div>
                </div>
                <div className="flex items-center w-full h-20 bg-[#F4F5F8] rounded-md">
                    <img src="/attachments/address.png" className="w-16 h-16" />
                    <div>
                        <h4 className="text-lg md:text-xl font-medium">Address</h4>
                        <p className="text-sm text-[#515854]">22 Akilo Street Shomolu, Lagos</p>
                    </div>
                </div>
            </div>
            <div className="mt-12 md:mt-[-70px]">
                <p className="text-lg font-light mb-3 ">Contact Info</p>
                <h4 className="text-xl font-medium mb-3">Keep In Touch</h4>
                <p className="leading-5 text-[#515854] mb-5">We prioritize responding to your inquiries promptly to ensure you receive the assistance you need in a timely manner</p>
                <div className=''>
                    <form onSubmit={handleSubmit} className="">
                    <div className="">
                        <input 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-[#F4F5F8] w-full pl-3 md:h-10 rounded-md mb-5"
                        placeholder="Full Name"
                        />
                    </div>
                        
                    <div>
                        <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-[#F4F5F8] w-full md:h-10 pl-3 rounded-md mb-5"
                        placeholder="Email Address"
                        />
                    </div>
                    <div >
                        <textarea
                        text="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-[#F4F5F8] pl-3 w-full h-20 rounded-md mb-5"
                        placeholder="Your Message"
                        />
                    </div>
                        <button
                        type="submit"
                        className="bg-blue-600 text-white px-10 py-3 rounded-md mb-20">Send Message</button>

                    </form>
                </div>
            </div>
        </div>
    </div> */}