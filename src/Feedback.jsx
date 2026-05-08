import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const Feedback = () => {
  const stars = Array(5).fill(0)

  const Slides = [
    {
      id: 1,
      image: "/attachments/rick.png",
      name: "Richard Joe",
      title: "Business man",
      images: "/attachments/star-solid.svg",
      text: "The cleaning team were fast and thorough with their work. I will always employ their services.",
    },
    {
      id: 2,
      image: "/attachments/mabel.png",
      name: "Mabel Faustina",
      title: "Banker",
      images: "/attachments/star-solid.svg",
      text: "I had an amazing experience with Blink Cleaning Service. Their team was professional, efficient, and left my home spotless. Highly recommend!"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Slides.length);
    resetAutoSlide();
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Slides.length) % Slides.length);
    resetAutoSlide();
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide()
  }, [currentIndex])

  let autoSlide;

  const startAutoSlide = () => {
    autoSlide = setTimeout(() => {
      setCurrentIndex((prev) =>
        prev===Slides.length - 1 ? 0 : prev + 1
      );
    }, 4000);
  };

  const stopAutoSlide = () => {
    clearTimeout(autoSlide);
  }

  const resetAutoSlide = () => {
    stopAutoSlide()
    startAutoSlide();
  };

  const {image, name, title, images, text } = Slides[currentIndex];

  return (
    <div className="bg-[#D9E0E5] p-4 md:p-10 lg:p-18 ">
      <div className="md:flex flex-row gap-1 md:gap-6">
        <motion.div
        initial={{opacity: 0, x: -50}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1}}
        className="py-5 text-center md:text-left md:w-1/2">
          <h3 className="text-lg font-bold md:text-[30px] leading-8 md:w-100 lg:w-120">FeedBack About Their Experience With Us</h3>
          <p className="pt-4 text-[#515854] md:text-xl lg:text-lg">Read testimonials from our satisfied clients. See how our cleaning services have made a difference in their lives and homes</p>
        </motion.div>
        <motion.div
        initial={{opacity: 0, x: 50}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1}}
         className=" bg-white border-t-5 leading-3 border-r-5 border-blue-500 
          rounded-xl flex flex-row md:w-1/2">
          <div className="p-5 ">
            <img src={Slides[currentIndex].image}
              alt={Slides[currentIndex].name}
              className="w-36 min-h-48 rounded-lg object-cover"
            />
          </div>
          <div className="pt-7 ">
            <h3 className="text-lg lg:text-2xl font-bold text-[#061C3D]">
              {Slides[currentIndex].name}      
            </h3>
            <p className="text-gray-900 pb-2 font-light">{Slides[currentIndex].title}</p>
            <div className="flex gap-2 pb-2">
              {stars.map((star, index) => (
                <img
                  key={index}
                  src="/attachments/star-solid.svg"
                  alt="Star"
                  className="w-4 h-4"
                />
              ))}
            </div>
            <p className="w-40 md:w-50 lg:w-80 text-sm text-gray-500 font-light leading-4.5 md:text-lg">
              {Slides[currentIndex].text}
            </p>
          </div>
          
            <div className="invisible md:visible absolute right-10 md:right-4 top-4 bg-blue-600 w-18 h-16 
            text-white text-7xl rounded-md flex justify-center">
              <span className=" ">"</span>
            </div>
          
        </motion.div>
      </div>
      <motion.div 
      initial={{opacity: 0, x: 50}}
      whileInView={{opacity: 1, x: 0}}
      transition={{duration: 1}}
      className="flex flex-row gap-2 mt-4 justify-end ">
        <img src="/attachments/testimonyleft.png" onClick={nextSlide} className="h-10 md:h-12 cursor-pointer" alt="Arrowleft" />
        <img src="/attachments/testimonyright.png" onClick={prevSlide} className="h-10 md:h-12 cursor-pointer" alt="Arrowright" />
      </motion.div>
    </div>

  )
}

export default Feedback
