import { useState } from 'react';
import React from 'react'
import { BsGithub, BsInstagram } from 'react-icons/bs';
import { BiMenu } from 'react-icons/bi';
import { BiX } from 'react-icons/bi';
import image from '/public/Group 17.svg';
import image2 from '/public/logo-kodein-flat.png'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const menuOpen = () => {
        setIsOpen(!isOpen);
    }




    return (
        <nav className='fixed top-0 z-10 flex w-full items-center justify-between border-b border-b-gray-700 bg-black/70 px-6 py-3 text-white backdrop-blur-md md:justify-evenly'>
            <a href='#home' className='cursor-pointer transition-all duration-300'>
                <img src={image} className='w-14 h-auto ' />
            </a>
            <ul className='hidden md:flex gap-10'>
                <a href='#home' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                    <li>Home</li>
                </a>
                <a href='#skill' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                    <li>Skill</li>
                </a>
                <a href='#projects' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                    <li>Projects</li>
                </a>
                <a href='#contact' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                    <li>Contact</li>
                </a>
            </ul>

            <div className='hidden md:flex gap-5 '>
                <a className='cursor-pointer text-xl opacity-70 transition-all duration-300 hover:text-gray-200 hover:opacity-100' href='https://www.instagram.com/chanieku_/'>
                    <BsInstagram />
                </a>
                <a className='cursor-pointer text-xl opacity-70 transition-all duration-300 hover:text-gray-200 hover:opacity-100' href='https://github.com/MuhammadRpr'>
                    <BsGithub />
                </a>
                <a href='http://kodein.sch.id' target='_blank'>
                    <img src={image2} className='cursor-pointer opacity-70 transition-all w-9 h-auto duration-300 hover:text-red-500 hover:opacity-100' />
                </a>
            </div>

            {isOpen ? (
                <BiX className="block md:hidden text-4xl cursor-pointer" onClick={menuOpen} />
            ) : (
                <BiMenu className="block md:hidden text-4xl cursor-pointer" onClick={menuOpen} />
            )}

            {isOpen && (
                <div className={`fixed right-0 top-[84px] flex h-screen w-1/2 flex-col items-start justify-start gap-10 border-1 border-gray-800 bg-black/90 p-12 ${isOpen ? "block" : "hidden"}`}>

                    <ul className='flex flex-col gap-8'>
                        <a href='#home' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                            <li>Home</li>
                        </a>

                        <a href='#skill' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                            <li>Skill</li>
                        </a>

                        <a href='#projects' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                            <li>Projects</li>
                        </a>

                        <a href='#contact' className='cursor-pointer opacity-70 transition-all duration-300 hover:opacity-100'>
                            <li>Contact</li>
                        </a>
                    </ul>

                    <ul className='flex flex-wrap gap-5 '>
                        <li className='cursor-pointer text-xl opacity-70 transition-all duration-300 hover:text-gray-200 hover:opacity-100'>
                            <BsInstagram />
                        </li>
                        <li className='cursor-pointer text-xl opacity-70 transition-all duration-300 hover:text-gray-200 hover:opacity-100'>
                            <BsGithub />
                        </li>
                        <li className='cursor-pointer text-xl opacity-70 transition-all duration-300 hover:text-gray-200 hover:opacity-100'>
                            <a href='http://kodein.sch.id' target='_blank'>
                                <img src={image2} className='cursor-pointer opacity-70 transition-all w-9 h-auto duration-300 hover:opacity-100' />
                            </a>
                        </li>
                    </ul>

                </div>
            )}

        </nav>
    )
}

export default Navbar