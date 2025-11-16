import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {

    const navLinkStyle = ({ isActive }) => {
        return {
            fontWeight: isActive ? '700' : '500',
            color: isActive ? '#1F2937' : '#111827', // black shades
            transition: 'color 0.3s',
        };
    };

    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/sign-in');
    };

    const [isMobNav, setIsMobNav] = useState(false);
    const handleNav = () => {
        setIsMobNav(!isMobNav);
    };

    return (
        <div className='bg-white shadow-lg h-[80px] w-full fixed z-20'>
            <div className='flex max-w-7xl items-center justify-between mx-auto h-full px-6 md:px-0'>
                <div className='text-4xl md:text-5xl font-extrabold text-black tracking-wide'>MedConnect</div>
                
                {/* Desktop Menu */}
                <div className='hidden md:flex justify-center items-center gap-8 text-lg'>
                    <NavLink 
                        style={navLinkStyle} 
                        to="/" 
                        className="hover:text-pink-600 transition-colors duration-300"
                    >
                        Home
                    </NavLink>
                    <NavLink 
                        style={navLinkStyle} 
                        to="/appointment" 
                        className="hover:text-blue-600 transition-colors duration-300"
                    >
                        Appointment
                    </NavLink>
                    <NavLink 
                        style={navLinkStyle} 
                        to="/about-us" 
                        className="hover:text-pink-500 transition-colors duration-300"
                    >
                        About Us
                    </NavLink>
                    <NavLink 
                        style={navLinkStyle} 
                        to="/contact-us" 
                        className="hover:text-blue-500 transition-colors duration-300"
                    >
                        Contact Us
                    </NavLink>
                    <button 
                        className='bg-black text-white px-4 py-2 rounded-full hover:bg-pink-600 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300'
                        onClick={handleClick}
                    >
                        Log In
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <svg  
                    className={`w-10 h-10 md:hidden cursor-pointer z-50 text-black`} 
                    onClick={handleNav} 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                >
                    <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path>
                </svg>

                {/* Mobile Menu */}
                <div className={`${!isMobNav ? 'hidden' : 'flex'} flex-col absolute top-0 left-0 h-screen w-screen text-black text-2xl justify-center items-center bg-white gap-6 md:hidden`}>
                    <NavLink className="py-4 text-3xl hover:text-pink-600 transition-colors duration-300"  style={navLinkStyle} to="/">Home</NavLink>
                    <NavLink className="py-4 text-3xl hover:text-blue-600 transition-colors duration-300" style={navLinkStyle} to="/appointment">Appointment</NavLink>
                    <NavLink className="py-4 text-3xl hover:text-pink-700 transition-colors duration-300"  style={navLinkStyle} to="/about-us">About Us</NavLink>
                    <NavLink className="py-4 text-3xl hover:text-blue-700 transition-colors duration-300"  style={navLinkStyle} to="/contact-us">Contact Us</NavLink>
                    <NavLink className="py-4 text-3xl hover:text-black transition-colors duration-300"  style={navLinkStyle} to="/sign-in">Sign In</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Navbar;
