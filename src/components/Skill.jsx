import React from 'react'
import { BiLogoCss3, BiLogoHtml5, BiLogoJavascript, BiLogoReact, BiLogoTailwindCss, } from 'react-icons/bi'
import { SiNextdotjs } from 'react-icons/si';
import { motion } from 'motion/react'

const Skill = () => {

    const variants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
    }

    return (
        <div id='skill' className='flex min-h-[70vh] w-full flex-col items-center justify-center gap-16 md:gap-32'>


            <motion.h1
                variants={variants}
                initial='hidden'
                whileInView='visible'
                transition={{ duratio: 0.5 }}


                className='text-4xl font-light text-white md:text-6xl'>My Skills</motion.h1>

            <div className='flex flex-wrap items-center justify-center gap-10 p-5'>
                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <BiLogoHtml5 className='cursor-pointer text-[80px] text-orange-600 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>

                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <BiLogoCss3 className='cursor-pointer text-[80px] text-blue-600 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>
                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <BiLogoJavascript className='cursor-pointer text-[80px] text-yellow-500 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>
                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <BiLogoReact className='cursor-pointer text-[80px] text-sky-500 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>
                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <BiLogoTailwindCss className='cursor-pointer text-[80px] text-sky-500 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>
                <motion.div
                    variants={variants}
                    initial='hidden'
                    whileInView='visible'
                    transition={{ duratio: 0.5 }}>
                    <SiNextdotjs className='cursor-pointer text-[80px] text-gray-900 transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px]' />
                </motion.div>
            </div>
        </div>
    )
}

export default Skill