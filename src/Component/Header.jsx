// import React from 'react'
// import Navbar from '../Navbar';
// import checkicon from '/attachments/good.png'


// const Header = () => {
//     const quants = ['Vetted Professionals', 'Next day Availability', 'Standard Cleaning Tasks', 'Afordable Prices', 'Best Quality', 'Affordable Prices'];
//   return (
//     <>
//             <Navbar/>
//     <div className="h-screen bg-cover bg-center flex items-center w-full "
//     style= {{backgroundImage: "url('/attachments/homehero.png')"}} id="header">
//         <div className=" text-white pb-35 px-4 md:px-18">
//             <p className="text-10 py-5 font-extralight md:text-2xl pt-60">Cleaning Made Effortless </p>
//             <h1 className="text-2xl gap-4 font-bold md:max-w-3/5 lg:max-w-3/5 md:text-3xl lg:text-5xl lg:leading-15">Fast, realiable, and detail-oriented cleaning services for homes and businesses.</h1>
//             <p className="py-4 mb-6 font-extralight md:text-2xl md:max-w-2/3">We save you time, energy, and stress while delivering spotless results.</p>
//             <a href="" className="py-4 px-6 bg-[#006DBE] rounded-lg hover:bg-blue-600">Contact Us Now Today</a>
//         </div>
//     </div>
//         <div className="bg-[#E0E4F0] py-16 md:flex gap-6 md:pl-23 ">
//             <div className="p-6 text-[23px] md:max-w-1/2">
//                 <p className="font-extralight md:text-2xl">Smart Cleaning. Fair Pricing</p>
//                 <h6 className="font-bold text-2xl py-5 md:text-5xl">High-quality, reliable cleaning services designed for homes and businesses.</h6>
//                 <p className="font-extralight  pb-5 md:text-2xl">From residential to commercial space, we deliver spotless results tailored to your needs.</p>
//                 <button className="px-8 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white">Book Now</button>
//             </div>
//             <div>
//                 <img src="/attachments/smart.png" className="mx-auto md:max-w-120 p-5" alt="smart"/>
//             </div>
//         </div>
//         <div className="bg-[#D9E0E5]">
//             <div className="pt-15">
//                 <div className="text-center md:grid place-items-center">
//                     <h6 className="text-2xl ">Professional Care and Services</h6>
//                     <p className="font-extralight">Advancing Cleaning & Outsourced Staff Service through Skilled Management, Cleaning, Driving And Security Service.</p>
//                 </div>
//                 <div className="md:grid grid-cols-2 lg:grid-cols-4 gap-5 p-10">
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl ">
//                         <img src="/attachments/professional1.png" className="w-10 h-10" alt="Residencial" />
//                         <h5 className="py-5 text-25">Residencial Cleaning</h5>
//                         <p className="text-[#515854] max-w-96 pb-6">Enjoy spotless living spaces with our expert residential cleaning — tailored to your comfort. Your dedicated support agent is available 24/7 — real help, no machines, no delays.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional2.png" className="w-10 h-10" alt="commercial" />
//                         <h6 className="py-5 text-25">Commercial Cleaning</h6>
//                         <p className="text-[#515854] max-w-96">Keep your business spotless and welcoming with our expert cleaning solutions tailored for commercial spaces.Access real-time support from your assigned service coordinator — available 24/7, with no bots or hold music.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional3.png" className="w-10 h-10" alt="event" />
//                         <h6 className="py-5 text-25">Event Cleanup</h6>
//                         <p className="text-[#515854] max-w-96">From weddings to corporate gatherings, we handle the mess so you can enjoy the memories. Your cleanup coordinator is available around the clock — no machines, just real-time human support.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional4.png" className="w-10 h-10" alt="Window" />
//                         <h6 className="py-5 text-25">Window Cleaning</h6>
//                         <p className="text-[#515854] max-w-96">Let the sunshine in with streak-free, professional window cleaning for homes and businesses. Your service advisor is available 24/7 — no automated replies, just real-time human assistance.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional5.png" className="w-10 h-10" alt="furniture" />
//                         <h6 className="py-5 text-25">Outdoor Furniture</h6>
//                         <p className="text-[#515854] max-w-96">Restore the beauty of your patio and garden pieces with deep cleaning that handles dirt, mold, and weather stains.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional6.png" className="w-10 h-10" alt="" />
//                         <h6 className="py-5 text-25">Laundry Service</h6>
//                         <p className="text-[#515854] max-w-96 pb-5.5">From everyday wear to delicate fabrics, we handle your laundry with care and precision.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional7.png" className="w-10 h-10" alt="" />
//                         <h6 className="py-5 text-25">Car Wash</h6>
//                         <p className="text-[#515854] max-w-96">Give your vehicle the shine it deserves — inside and out — with our expert car detailing and wash solutions.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                     <div className="max-w-fit bg-[#F4F5F8] mx-auto mt-5 p-5 rounded-2xl">
//                         <img src="/attachments/professional8.png" className="w-10 h-10" alt="" />
//                         <h6 className="py-5 text-25">Sofa Cleaning</h6>
//                         <p className="text-[#515854] max-w-96">Revive your furniture with deep-cleaning treatments that lift stains, eliminate odors, and restore comfort.</p>
//                         <button className="px-8 py-2 mt-12 border text-blue-600 border-blue-600
//                         rounded-lg hover:text-white hover:bg-blue-600">Book Now</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//         <div className="bg-[#E0E4F0] w-full flex flex-col md:flex-row gap-5">
//             <div className='flex w-full md:w-1/2'>
//                     <img src="/attachments/welcome.png" className="p-5" alt="" />
//                 </div>
//                 <div className='flex flex-col w-full md:w-1/2 p-5'>
//                     <h2 className=" text-[27px] text-center leading-8 pb-3">Welcome To Our<br/> Pro-cleaning Company!</h2>
//                     <p className="text-[20px] text-[#515854] text-center">We make your space shine! Professional and reliable cleaning service company providing top-notch solutions for homes and businesses. Satisfaction guaranteed!</p>
//                         <div className="pt-5">
//                             <div className='grid grid-cols-2 gap-5'>
//                                 {quants.map((quant, index) => (
//                                     <div className='bg-white px-3 py-2' key={index}><img src='/attachments/good.png' className='inline-block pr-2'/><span className='text-[10px] ms:text-base'>{quant}</span></div>
//                                 ))}
//                             </div>
//                         </div>
//                         <button className="mr-auto mt-5 bg-blue-500 px-2 py-2 rounded">Book Now</button>
//                 </div>
//         </div>
//     </>
//   )
// }

// export default Header;
