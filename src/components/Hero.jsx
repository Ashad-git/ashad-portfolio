import Typed from 'typed.js';
import { useEffect, useRef } from 'react';
import VideoBg from './VideoBg';
import SocialIcons from './SocialIcons';
import Navbar from './Navbar';
import Resume from "../assets/Ashad-Web.pdf"


export default function Hero() {

    const typedRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedRef.current, {
            strings: ["Frontend Developer", "Tech Explorer", "UI/UX enthusiast", "MERN Developer"],
            typeSpeed: 60,
            backSpeed: 30,
            loop: true,
        });

        return () => typed.destroy();
    }, []);

    return(
        <>
            <section id='main-wrapper' className='relative min-h-screen'>
                <Navbar />
                <VideoBg />
                    <section className='text-black pt-50 px-6 md:px-24 bg-cover bg-center'>
                        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-30">
                            {/**Left Content */}
                            <div className="flex-1 text-center md:text-left"> 
                                <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-100">
                                    Hi, I'm <span className="text-teal-300 drop-shadow-[0_0_10px_rgba(45,212,191,0.8)]">Ashad Ahmad</span>
                                </h1>
                                <p className="mt-4 text-xl md:text-2xl font-mono text-white">
                                    <span ref={typedRef} />
                                </p>

                                {/**Social Icons */}
                                <div className="w-full mt-6 flex justify-center pb-5">
                                        <SocialIcons />                                    
                                </div>

                                {/**Buttons updating hovering */}
                                <div className="flex justify-center md:justify-start gap-3 ">
                                    <a href={Resume} target="_blank" className="mt-5 text-white backdrop-blur-md border border-white/20  font-bold px-6 py-3 rounded-lg shadow hover:bg-teal-400/60 transition-colors duration-300"> 
                                    Download CV
                                    </a>

                                    <a href="#contact" target="" className="mt-5 text-white backdrop-blur-md border border-white/20 font-bold px-6 py-3 rounded-lg shadow hover:bg-teal-400/60 transition-colors duration-300"> 
                                    Contact Me
                                    </a>
                                </div>

                            {/**right image */}
                            </div>
                            <div className="flex-1 flex justify-center md:justify-end w-full">
                                <img src="https://res.cloudinary.com/drb4cw6ln/image/upload/v1772580365/Profile2_uv3wtx.png" alt="Ashad Ahmad" className="w-150 object-cover md:w-300" />
                            </div>
                        </div>
                        </section>
                    
                    {/* About section with Glass effect */}
                <section id='about' className='h-screen flex items-center justify-center'>
                    <div className="content flex flex-col justify-center items-center">
                        <div className="glass-box">
                        <h2 className="text-s md:text-3xl font-bold text-white mb-4">About Me</h2>
                            <p className="text-xs text-white md:text-base">
                                I'm <span className="text-teal-400 drop-shadow-[0_0_10px_rgba(45,212,191,0.8)] font-semibold">Ashad Ahmad</span>,
                                I’m a passionate Full-Stack Web Developer specializing in the MERN stack (MongoDB, Express, React, Node.js). I enjoy building modern, responsive, and user-friendly web applications that solve real-world problems.
                                <br/><br/>
                                I have experience developing projects like weather applications, expense trackers, salary management systems, and e-commerce interfaces, where I focus on writing clean code and creating smooth user experiences.
                                <br/><br/>
                                I’m always eager to learn new technologies, improve my problem-solving skills, and build impactful digital products. My goal is to grow as a developer while contributing to innovative and meaningful projects.
                            </p>
                        </div>
                    </div>
                </section>
            </section>
        </>
    )
}