import React, { useState } from 'react';
import { motion } from 'motion/react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    // handles input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.Value
        });
    };

    // handles form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        (formData)
        alert("Form Submitted!");
    };

  return (
    <div className="md:flex md:gap-10 justify-between p-5 bg-[#D9E0E5]">
        {/* Find Us section */}
        <motion.div 
        initial={{opacity: 0, x: -50}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1}}   
        className="md:w-1/2 rounded-md">
            <h2 className="text-md md:text-2xl md:font-semibold mb-9">Find Us</h2>
            <div className="mb-4 bg-[#F4F5F8] pl-2 py-3 flex items-center">
                <span className="mr-1 text-xl">
                    <img src="/attachments/call.png" className="w-15 h-15" />
                </span>
                <div className="">
                    <h2 className="font-semibold">Call Us</h2>
                    <p className="text-[#515854] text-sm">09163775870 OR 08107601570</p>
                </div>
            </div>
            <div className="mb-4 bg-[#F4F5F8] pl-2 py-3 flex items-center">
                <span className="text-xl mr-1">
                    <img src="/attachments/email.png" className="w-15 h-15" />
                </span>
                <div className="">
                    <h2 className="font-semibold">Email Now</h2>
                    <p className="text-[#515854] text-sm">blinkcleanservice@gmail.com</p>
                </div>
            </div>
            <div className="mb-4 bg-[#F4F5F8] pl-2 py-3 flex items-center">
                <span className="text-xl mr-1">
                    <img src="/attachments/address.png" className="w-15 h-15" />
                </span>
                <div className="">
                    <h2 className="font-semibold">Address</h2>
                    <p className="text-[#515854] text-sm">22 Akilo Street Shomolu, Lagos</p>
                </div>
            </div>
        </motion.div>
        {/* Contact form section */}
        <motion.div 
        initial={{opacity: 0, y: -100}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1}}
        className="md:w-1/2 lg:p-">
            <p className="font-extralight pb-4">Contact Info</p>
            <h2 className="text-md lg:text-2xl font-semibold mb-3 lg:mb-5">Keep In Touch</h2>
            <p className="leading-4.5 mb-4 text-[#515854]">We prioritize responding to your inquiries promptly to ensure you receive the assistance you need in a timely manner</p>
            <form>
                <div className="mb-4">
                    {/* <label className="">Full Name</label> */}
                    <input 
                    type="text"
                    id="fullName"
                    name="fullName"
                    className="w-full p-2 lg:p-3 border border-gray-300 bg-[#F4F5F8] rounded-md focus:outline-none
                    focus:border-blue-500"
                    placeholder="Full Name"
                    />
                </div>
                <div className="mb-4">
                    {/* <label className="">Email Address</label> */}
                    <input 
                    type="email"
                    id="email"
                    name="email"
                    className="w-full p-2 lg:p-3 border bg-[#F4F5F8] border-gray-300 rounded-md focus:outline-none
                    focus:border-blue-500"
                    placeholder="Email Address"
                    />
                </div>
                <div>
                    {/* <label className="">Your Message</label> */}
                    <textarea 
                    type="message"
                    id="message"
                    name="message"
                    className="w-full p-2 lg:p-3 border bg-[#F4F5F8] border-gray-300 rounded-md focus:outline-none
                    focus:border-blue-500"
                    placeholder="Your Message"
                    ></textarea>
                </div>
                <button type="submit" className="mt-2 p-3 py-2 px-8 lg:px-10 bg-blue-600 text-white rounded-md hover:bg-blue-700">Send Message</button>
            </form>
        </motion.div>
    </div>
  )
}

export default Contact;
