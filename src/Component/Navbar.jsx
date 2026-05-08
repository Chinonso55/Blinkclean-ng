import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { IoMenu } from "react-icons/io5";
import { MdMenuOpen } from "react-icons/md";

 const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  
  return (
    <nav className="w-full bg-[#E0E4F0] py-4 fixed">
      <div className="flex mx-auto justify-between md:flex items-center px-6">
        <img src ="/attachments/navlogo.png" className="w-20 h-10" alt="Logo"/>
        <ul className="hidden lg:flex md:text-lg md:ml-25 gap-10">
            <NavLink to="/" className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : " hover:text-blue-600"
            } 
            >Home</NavLink>
            <NavLink to="/Services" className={({ isActive }) =>
            isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600"
            }
            >Services</NavLink>
            <NavLink to="/Pricing" className={({ isActive}) => 
            isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600"
            }>Pricing</NavLink>
            <NavLink to="/About Us" className={({ isActive }) => 
            isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600"
            }
            >About Us</NavLink>
            <NavLink to="/Contact Us" className={({ isActive }) => 
            isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600"
            }
            >Contact Us</NavLink>  
        </ul>
        <button className="hidden lg:block py-2 px-10 text-white text-lg bg-[#006DBE] rounded-lg 
        hover:bg-white hover:text-blue-500 ml-36 cursor-pointer">Book Now</button>
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#006DBE] text-4xl cursor-pointer ">
          {isOpen ? <MdMenuOpen /> : <IoMenu />}
        </button> 
      </div>
      {/*---- Mobile Menu ----*/}
      <div className={`${
        isOpen ? "block" : "hidden"
        } sm:hidden bg-[#E0E4F0] text-center text-lg text-gray-800`}>  
        <ul className="flex flex-col space-y-8 py-4 ">
          <NavLink to="/" onClick={()=> setIsOpen(false)} className={({ isActive }) =>
            isActive ? "block text-blue-600 font-semibold" : "hover:text-blue-600"
            } 
            >Home</NavLink>
            <NavLink to="/Services" onClick={()=> setIsOpen(false)} className={({ isActive }) =>
            isActive ? " text-blue-600 font-semibold" : "block hover:text-blue-600"
            }
            >Services</NavLink>
            <NavLink to="/Pricing" onClick={()=> setIsOpen(false)} className={({ isActive}) => 
            isActive ? " text-blue-600 font-semibold" : "block hover:text-blue-600"
            }>Pricing</NavLink>
            <NavLink to="/About Us" onClick={()=> setIsOpen(false)} className={({ isActive }) => 
            isActive ? "text-blue-600 font-semibold" : "block hover:text-blue-600"
            }
            >About Us</NavLink>
            <NavLink to="/Contact Us" onClick={()=> setIsOpen(false)} className={({ isActive }) => 
            isActive ? "text-blue-600 font-semibold" : "block hover:text-blue-600"
            }
            >Contact Us</NavLink>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar;
