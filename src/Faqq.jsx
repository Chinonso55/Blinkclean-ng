import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { easeInOut, motion } from 'motion/react';

const Faqq = () => {
    const faqLists = [
        {
            question:"What types of spaces do you clean?",
            answer:"We provide residential, office, and commercial cleaning tailored to your specific needs.",
        },
        {
            question:"Do I need to provide cleaning supplies or equipment?",
            answer:"No. Our team arrives fully equipped with professional tools and eco-friendly cleaning products.",
        },
        {
            question:"How often can i schedule a cleaning?",
            answer:"You can book one-time cleanings, weekly, bi-weekly, or monthly plans depending on your lifestyle.",
        },
        {
            question:"Are your cleaners trained and background-checked?",
            answer:"Yes. Every staff members goes through background checks, training and ongoing performance reviews.",
        },
        {
            question:"What if I'm not satisfied with the service?",
            answer:"Customer satisfaction is gauranteed. If anything fall short, we'll re-clean the area at no extra cost.",
        },
        {
            question:"How do i book a cleaning service?",
            answer:"Reach out on our call lines or book online through our website. we'll confirm your appointment promptly.",
        },
    ];

    const [isOpen, setIsOpen] = useState(null);

   const toggleFaq = (index) => {
    setIsOpen(isOpen === index ? null : index);
   }

   const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.25,
        },
    },
   };

   const item = {
    hidden: {
        opacity: 0,
        y: 100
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
  return (
    <div className="bg-[#E0E4F0]">
      <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      className="text-center">
        <motion.h2
        variants={item}
         className="text-2xl md:text-3xl lg:text-4xl font-semibold py-5">FAQs</motion.h2>
        <motion.p
        variants={item}
        className="text-xl text-[#515854] p-4 md:px-50 lg:px-80 font-light">“Everything you need to know about our services, policies, and how we keep your space spotless.”</motion.p>
      </motion.div>
      <div className="px-4 py-8">
        <motion.div
        initial="hidden"
        whileInView="show"
        className="max-w-5xl mx-auto space-y-6">
            {faqLists.map((faqList, index) => (
                <motion.div
                variants={item}
                key={index} className=" ">
                    {/* Question */}
                    <button onClick={() => toggleFaq(index)} className="w-full flex justify-between text-sm md:text-lg px-5 text-left font-semibold text-gray-900 hover:bg-gray-400 py-4">
                        {faqList.question}
                        <span className={`transform transition-transform duration-300 ${
                            isOpen === index ? "-rotate-90" : " "
                        }`}>
                            <FontAwesomeIcon icon={faAngleDown} className="text-[#b40000] " />
                        </span>
                    </button>
                    {/* Answer */}
                    {isOpen === index && (
                        <div className="md:text-lg px-5 bg-gray-100 py-4 font-extralight">
                            {faqList.answer}
                        </div>
                    )}
                </motion.div>
            ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Faqq;
