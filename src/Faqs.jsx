import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { easeInOut, motion } from 'motion/react';

const Faqs = () => {
    const faqs = [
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

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
       setActiveIndex(activeIndex === index ? null : index);
    };
    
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
      y: 100,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="bg-[#E0E4F0]">
      <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
       className="text-center pt-6">
        <motion.h1
        variants={item}
         className="text-2xl md:text-3xl lg:text-4xl font-bold">FAQS</motion.h1>
        <motion.p
        variants={item}
        className="text-xl text-[#515854] p-5 font-extralight">“Everything you need to know about our services, policies, and how we keep your space spotless.”</motion.p>
      </motion.div>
        <div className="px-4 pb-12">
            <motion.div
            initial="hidden"
            whileInView="show"
            className="max-w-5xl mx-auto space-y-5">
                {faqs.map((faq, index) => (
                    <motion.div
                    variants= {item}
                    key={index}
                    className=" overflow-hidden "
                    >
                    {/* Question */}
                    <button onClick ={() => toggleFAQ(index)}
                    className="w-full flex justify-between font-semibold text-sm text-left md:text-xl text-gray-800 py-4 px-5 hover:bg-gray-400"
                    >
                    {faq.question}
                    <span className={`transform transition-transform duration-300 ${
                        activeIndex === index ? "-rotate-90" : ""
                    }`}>
                        <FontAwesomeIcon icon={faAngleDown} className="text-[#b40000] " />
                    </span>
                    </button>

                    {/* Answers */}
                    {activeIndex === index && (
                        <div className="bg-gray-100 py-4 px-5 text-md md:text-lg font-extralight">
                            {faq.answer}
                        </div>
                    )}
                    </motion.div>
                ))}
           </motion.div>
        </div>   
    </div>
  );
}

export default Faqs;
