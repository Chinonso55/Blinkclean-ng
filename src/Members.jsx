import React from 'react'
import { motion } from 'motion/react';

const Members = () => {
  return (
    <div className="bg-[#E0E4F0] pt-5">
      <div className="p-8">
        <p className="text-blue-600 font-extralight lg:pl-6">Team Members</p>
        <h3 className="text-2xl font-semibold lg:pl-6">Our Expert members</h3>
        <motion.div 
        initial={{opacity: 0, x: -100}}
        whileInView={{opacity: 1, x: 0}}
        transition={{ duration: 1}}
        className="pt-8 md:flex">
            <div className="">
                <img src="/attachments/emeka.png" className="px-20 md:px-3 lg:px-6 md:h-60 lg:h-70 object-cover md:rounded-2xl"/>
                <div className="text-center">
                    <h5 className="text-lg font-semibold py-1">Emeka Onyeiwu</h5>
                    <div className="-space-y-1">
                    <p className="text-gray-500 text-sm font-extralight">CEO</p>
                    <p className="text-gray-500 text-sm font-extralight">FOUNDER</p>
                    </div>
                </div>
                <div className="flex gap-4 md:gap-2 py-2 justify-center">
                    <img src="/attachments/fb.png" />
                    <img src="/attachments/tw.png" />
                    <img src="/attachments/ig.png" />
                    <img src="/attachments/in.png" />
                </div>
            </div>
            <div className="pt-5 md:pt-0">
                <img src="/attachments/iheoma.png" className="px-20 md:px-3 lg:px-6 md:h-60 lg:h-70 object-cover md:rounded-2xl"/>
                <div className="text-center">
                    <h5 className="text-lg font-semibold py-1">Iheoma Charles</h5>
                    <div className="-space-y-1">
                    <p className="text-gray-500 text-sm font-extralight">FINANCIAL MANAGER</p>
                    <p className="text-gray-500 text-sm font-extralight">CO-FOUNDER</p>
                    </div>
                </div>
                <div className="flex gap-4 md:gap-2 py-2 justify-center">
                    <img src="/attachments/fb.png" />
                    <img src="/attachments/tw.png" />
                    <img src="/attachments/ig.png" />
                    <img src="/attachments/in.png" />
                </div>
            </div>
            <div className="pt-5 md:pt-0">
                <img src="/attachments/ali.png" className="px-20 md:px-3 lg:px-6 md:h-60 lg:h-70 object-cover md:rounded-2xl"/>
                <div className="text-center">
                    <h5 className="text-lg font-semibold py-1">Ali Chinonso</h5>
                    <div className="-space-y-1">
                    <p className="text-gray-500 text-sm font-extralight">GENERAL MANAGER</p>
                    <p className="text-gray-500 text-sm font-extralight">CO-FOUNDER</p>
                    </div>
                </div>
                <div className="flex gap-4 md:gap-2 py-2 justify-center">
                    <img src="/attachments/fb.png" />
                    <img src="/attachments/tw.png" />
                    <img src="/attachments/ig.png" />
                    <img src="/attachments/in.png" />
                </div>
            </div>
            <div className=" pt-5 md:pt-0">
                <img src="/attachments/blink.png" className="px-20 md:px-3 lg:px-6 md:h-60 lg:h-70 object-cover md:rounded-2xl"/>
                <div className="text-center">
                    <h5 className="text-lg font-semibold py-1">Blink Clean Team</h5>
                    <div className="-space-y-1">
                    <p className="text-gray-500 text-sm font-extralight">HOUSE CLEANER</p>
                    <p className="text-gray-500 text-sm font-extralight">CLEANING TEAM</p>
                    </div>
                </div>
                <div className="flex gap-4 md:gap-2 py-2 justify-center">
                    <img src="/attachments/fb.png" />
                    <img src="/attachments/tw.png" />
                    <img src="/attachments/ig.png" />
                    <img src="/attachments/in.png" />
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Members;
