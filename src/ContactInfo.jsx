import React, { useState } from 'react';
import { motion } from 'motion/react';

const ContactInfo = () => {
    const [isChecked, setIsChecked] = useState(false);
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        number: "",
        message: ""
    });

    // handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleCheckboxChange = () => {
        setIsChecked(prev => !prev);
    }

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <motion.div
        initial={{opacity: 0, y: 50, x: -20}}
        whileInView={{opacity: 1, y: 0, x: 0}}
        transition={{duration: 0.60}}
        className="pt-35 bg-[#E0E4F0] pb-10">
            <div className="text-center px-3">
                <h3 className="text-2xl lg:text-4xl text-[#006DBE] font-bold pb-2">Contact Us</h3>
                <p className="text-lg lg:text-xl text-gray-500 font-light pb-5">Any question or remarks? Just write us a message!</p>
            </div>
            <div className="md:flex lg:justify-center lg:px-22 lg:py-5">
                {/* Contact Information */}
                <div className="bg-[#006DBE] md:w-1/2 lg:w-1/3 md:h-fit mx-4 md:mx-0 md:ml-5 rounded-t-lg md:rounded-bl-lg md:rounded-tr-none py-7 md:py-12 text-white">
                    <h5 className="text-xl font-semibold px-9">Contact Information</h5>
                    <p className="text-md font-light pt-2 px-9">Say Something to start a live chat!</p>
                    <div className="px-7">
                        <div className="flex gap-3 pt-3">
                            <img src="/attachments/contactcall.png" className="w-14 h-14" />
                            <div className=" ">
                                <p className="text-lg font-semibold">Call Us</p>
                                <p className="text-sm font-light">09019735780 OR 08107601570</p>
                            </div>
                        </div>
                        <div className="flex gap-3 pt-3">
                            <img src="/attachments/contactemail.png" className="w-14 h-14" />
                            <div className="">
                                <p className="text-lg font-semibold">Email Now</p>
                                <p className="text-sm font-light">Blinkcleanservice@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex gap-3 pt-3">
                            <img src="/attachments/contactaddress.png" className="w-14 h-14" />
                            <div className="">
                                <p className="text-lg font-semibold">Address</p>
                                <p className="text-sm font-light">Akilo Street Shomolu Lagos.</p>
                            </div>
                        </div>
                        <div className=" ">
                            <div className="">
                                <p className="text-lg pt-5">Socials</p>
                                <div className="flex gap-5 pt-3">
                                    <a href=""><img src="/attachments/contactfb.png" className="w-6 h-6"/></a>
                                    <a href=""><img src="/attachments/contacttw.png" className="w-6 h-6"/></a>
                                    <a href=""><img src="/attachments/contactig.png" className="w-6 h-6"/></a>
                                    <a href=""><img src="/attachments/contactin.png" className="w-6 h-6"/></a>
                                </div>
                            </div>
                        </div>
                    </div>
                        <div className="flex gap-45 md:gap-40">
                            <img src="/attachments/contacttouch.png" className="w-13 h-13 pl-7 pt-3"/>
                            <div className="lg:ml-10">
                                <img src="/attachments/contactcircle1.png" className="w-20 h-20 absolute bottom-4 right-4.5 "/>
                                <img src="/attachments/contactcircle2.png" className="w-28 h-25 absolute "/>
                                
                            </div>       
                        </div>
               </div>
               {/* Contact form */}
                <div className="">
                    <form onSubmit={handleSubmit} className="bg-white mx-4 md:mx-0 md:rounded-tr-lg md:rounded-br-lg md:mr-5 p-7 lg:w-2xl">
                        <div className="md:flex gap-5 lg:gap-8">
                            <div className="">
                                <label className="text-md text-gray-700 ">First Name</label>
                                <input
                                    type="text"
                                    name="firstname"
                                    value={formData.firstname}
                                    placeholder="Firstname here"
                                    onChange={handleChange}
                                    className="block py-3 border-b-1 border-b-gray-400 w-full lg:w-72 outline-0 pb-2 text-lg mb-5 placeholder-gray-400 font-light"
                                />
                            </div>
                            <div className="">
                                <label className="text-md text-gray-700">Last Name</label>
                                <input
                                    type="text"
                                    name="lastname"
                                    value={formData.lastname}
                                    placeholder="Lastname here"
                                    onChange={handleChange}
                                    className="block py-3 border-b-1 border-b-gray-400 w-full lg:w-72 outline-0 pb-2 text-lg mb-5 placeholder-gray-400 font-light"
                                />
                            </div>
                        </div>
                        <div className="md:flex gap-5 lg:gap-8">
                            <div>
                                <label className="text-md text-gray-700">Email</label>
                                <input
                                    type="Email"
                                    name="email"
                                    value={formData.email}
                                    placeholder="Email here"
                                    onChange={handleChange}
                                    className="block py-3 border-b-1 border-b-gray-400 w-full lg:w-72 outline-0 pb-2 text-lg mb-5 placeholder-gray-400 font-light"
                                />
                            </div>
                            <div>
                                <label className="text-md text-gray-700">Phone Number</label>
                                <input
                                    type="number"
                                    name="number"
                                    value={formData.number}
                                    placeholder="+1 012 3456 789"
                                    onChange={handleChange}
                                    className="block py-3 border-b-1 border-b-gray-400 w-full lg:w-72 outline-0 pb-2 text-lg mb-5 placeholder-gray-400 font-light"
                                />
                            </div>
                        </div>
                        <div className="">
                            <p className="text-lg text-gray-700">Select Subject?</p>
                            <div className="space-x-3 lg:space-x-4 space-y-4 text-gray-700 text-lg">
                                <input
                                    type="checkbox"
                                    name="subject"
                                    checked={isChecked.subject}
                                    onChange={handleCheckboxChange}
                                    className="w-4 h-4 accent-gray-800 rounded-full"
                                />
                                <label className="font-extralight">General Inquiry</label>
                                <input
                                    type="checkbox"
                                    name="booking"
                                    checked={isChecked.booking}
                                    onChange={handleCheckboxChange}
                                    className="w-4 h-4 accent-gray-800"
                                />
                                <label className="font-extralight">Booking</label>
                                <input
                                    type="checkbox"
                                    name="pricing"
                                    checked={isChecked.pricing}
                                    onChange={handleCheckboxChange}
                                    className="w-4 h-4 accent-gray-800"
                                />
                                <label className="font-extralight">Pricing</label>
                                <input
                                    type="checkbox"
                                    name="compliant"
                                    checked={isChecked.complaint}
                                    onChange={handleCheckboxChange}
                                    className="w-4 h-4 accent-gray-800"
                                />
                                <label className="font-extralight">Complaint</label>
                            </div>
                        </div>
                        <label className="text-md text-gray-700">Message</label>
                        <input
                            name="message"
                            value={formData.message}
                            placeholder="Write your message..."
                            onChange={handleChange}
                            className="block pb-15 md:pb-13 pt-3 border-b-1 border-b-gray-600 w-full outline-0 text-lg mb-5 placeholder-gray-400 font-light"
                        />
                        <div className="flex justify-end">
                            <button className="  mt-3 bg-blue-600 text-white px-10 py-2 rounded-lg font-semibold text-md cursor-pointer hover:bg-blue-700">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </motion.div>
    )
}

export default ContactInfo;