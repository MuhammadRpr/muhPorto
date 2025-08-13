import React from 'react'
import image1 from '/public/htmlcss.png'
import image2 from '/public/htmlcssjs.png'
import image3 from '/public/react.png'
import image4 from '/public/nextjs.png'
import image5 from '/public/5.png'
import image6 from '/public/6.png'
import image7 from '/public/7.png'
import image8 from '/public/8.png'
import image9 from '/public/9.png'
import image10 from '/public/10.png'
import { useState } from "react";


import { BiLogoCss3, BiLogoHtml5, BiLogoJavascript, BiLogoReact, BiLogoTailwindCss, } from 'react-icons/bi'
import { SiNextdotjs } from 'react-icons/si';
import { motion } from 'framer-motion'

const projectsData = [
    {
        image: image1,
        title: 'Bike of The 90s',
        description: '"Bike of the 90s" is a retro-themed static website built with HTML and CSS. This project displays information and images of classic 90s bikes with a simple, responsive, and vintage design.',
        skill: [<BiLogoHtml5 className='text-orange-600 w-10 h-10' />, <BiLogoCss3 className='text-blue-600 w-10 h-10' />],
        link: 'https://muhammad-a-tugas-10.vercel.app/'

    },
    {
        image: image2,
        title: 'Sign-Up',
        description: 'This Web Sign Up is made using HTML, CSS, and JavaScript. HTML is used to build the registration form, CSS to beautify the appearance to be more responsive and modern, and JavaScript to validate input so that the data sent is in accordance with the format.',
        skill: [<BiLogoHtml5 className='text-orange-600 w-10 h-10' />, <BiLogoCss3 className='text-blue-600 w-10 h-10' />, <BiLogoJavascript className='text-yellow-500 w-10 h-10' />],
        link: 'https://sign-up-flax-chi.vercel.app/'

    },
    {
        image: image3,
        title: 'Searching a Products',
        description: 'Web Searching a Products is built with React and Tailwind CSS. This app allows users to search for products dynamically with responsive search input and display.',
        skill: [<BiLogoReact className='text-sky-500 w-10 h-10' />, <BiLogoTailwindCss className='text-sky-500 w-10 h-10' />],
        link: 'https://challenge-10-snowy.vercel.app/'

    },
    {
        image: image4,
        title: 'Space Tourism',
        description: 'Web Space Tourism is built using Next.js and Tailwind CSS. This project displays space tourism information with responsive design, fast page navigation, and modern component-based style.',
        skill: [<SiNextdotjs className='text-gray-900 w-10 h-10' />, <BiLogoTailwindCss className='text-sky-500 w-10 h-10' />],
        link: 'https://tugas-frontend-7.vercel.app/'

    },
    {
        image: image5,
        title: 'Walk Star Trainer',
        description: 'Walk Star Trainer is a React-based app that helps users track walking and workout activities. It uses React components and hooks to manage user data, with a clean and responsive UI styled using Tailwind CSS.',
        skill: [<BiLogoReact className='text-sky-500 w-10 h-10' />, <BiLogoTailwindCss className='text-sky-500 w-10 h-10' />],
        link: 'https://challenge-11-nu.vercel.app/'

    },
    {
        image: image6,
        title: 'Tic-Tac-Toe',
        description: 'Tic Tac Toe is a simple game built with React using functional components and hooks. It features interactive gameplay, turn tracking, and win detection, all rendered dynamically with state updates.',
        skill: [<BiLogoReact className='text-sky-500 w-10 h-10' />, <BiLogoTailwindCss className='text-sky-500 w-10 h-10' />],
        link: 'https://challenge-13.vercel.app/'

    },
    {
        image: image7,
        title: 'My Personal Contact Book',
        description: 'My Personal Contact Book is a React app that allows users to add, view, edit, and delete contact information. It uses state management for dynamic data handling and Tailwind CSS for a clean, responsive design.',
        skill: [<BiLogoReact className='text-sky-500 w-10 h-10' />, <BiLogoTailwindCss className='text-sky-500 w-10 h-10' />],
        link: 'https://mhmmd-frontend-5.vercel.app/'

    },
    {
        image: image8,
        title: 'Malang trxvl',
        description: 'Malang Trxvl is a static travel website built with HTML and CSS, showcasing tourist destinations with a clean and responsive design.',
        skill: [<BiLogoHtml5 className='text-orange-600 w-10 h-10' />, <BiLogoCss3 className='text-blue-600 w-10 h-10' />],
        link: 'https://muhammad-tugas9.vercel.app/'

    },
    {
        image: image9,
        title: 'Icon Sets',
        description: 'Add to Cart is a simple shopping cart feature built with HTML, CSS, and JavaScript. It allows users to add, view, and remove items dynamically.',
        skill: [<BiLogoHtml5 className='text-orange-600 w-10 h-10' />, <BiLogoCss3 className='text-blue-600 w-10 h-10' />, <BiLogoJavascript className='text-yellow-500 w-10 h-10' />],
        link: 'https://muhammad-tugas-frontend-2.vercel.app/'

    },
    {
        image: image10,
        title: 'Wolven Outdoor',
        description: 'Wolven Outdoor is a static website built with HTML and CSS, designed to showcase outdoor gear with a clean and responsive layout.',
        skill: [<BiLogoHtml5 className='text-orange-600 w-10 h-10' />, <BiLogoCss3 className='text-blue-600 w-10 h-10' />],
        link: 'https://html-css-js-1-muhammad.vercel.app/'

    },


]

const ScrollReveal = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {children}
        </motion.div>
    )
}

const ProjectCard = ({ project }) => {
    return (


        <ScrollReveal>
            <div className='flex flex-col items-center gap-8 md:flex-row md:gap-24'>
                <a href={project.link}>
                    <img src={project.image} alt='' className='w-full max-w-md h-auto rounded-xl hover:scale-105 transition-transform duration-300 md:w-[300px]' />
                </a>
                <div className='flex flex-col gap-5'>

                    <div className='flex flex-col gap-3 '>
                        <div className='text-xl font-semibold'>{project.title}</div>
                        <p className='text-gray-400'>{project.description}</p>
                    </div>

                    <div className='flex'>
                        {project.skill.map((skill, index) => (
                            <span key={index} className='p-1'>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </ScrollReveal>
    )
}


const Projects = () => {
    return (
        <div id='projects' className='flex min-h-screen w-full flex-col items-center justify-center gap-16 p-4 md:px-14 md:py-24'>

            <ScrollReveal>
                <h1 className='text-4xl font-light text-white md:text-6xl'>My Project</h1>
            </ScrollReveal>
            <div className='flex w-full max-w-[1000px] flex-col gap-16 text-white'>
                {
                    projectsData.map((project, index) => (
                        <ProjectCard key={index} project={project} />)
                    )
                }



            </div>
        </div>
    )
}

export default Projects