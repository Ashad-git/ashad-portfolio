import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGithub } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa6";
import { SiExpress, SiMongodb } from "react-icons/si";
import FigmaIcon from "../assets/figma-icon.svg?react";
import RestIcon from "../assets/rest-api-icon.svg?react"
import CanvaIcon from "../assets/canva-icon.svg?react"

export default function Skills() {
    const skills = [
        {icon: FaHtml5 , color: "text-orange-400", name: "HTML"},
        {icon: FaCss3Alt , color: "text-blue-400", name: "CSS"},
        {icon: FaJsSquare , color: "text-yellow-400", name: "Javascript"},
        {icon: RiTailwindCssFill , color: "text-blue-500", name:"Tailwind"},
        {icon: FaReact , color: "text-cyan-400", name:"React"},
        {icon: FaNodeJs , color: "text-lime-600", name: "Node.js"},
        {icon: SiMongodb , color: "text-lime-800", name: "MongoDB"},
        {icon: SiExpress , color: "text-yellow-400", name: "Javascript"},
        {icon: RestIcon , color: "text-blue-400", name:"RestAPI"},
        {icon: FaGithub , color: "text-white", name:"GitHub"},
        {icon: CanvaIcon , color: "text-violet-500", name:"Tailwind"},
        {icon: FigmaIcon , color: "text-blue-400", name:"Figma"},
    ]
    return (
        <>
            <section id="skills" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
                    <div className='relative z-10 w-full max-w-6xl px-6 py-16'>
                        <h2 className='text-white text-3xl md:text-6xl font-bold text-center mb-16'>My Skills</h2>
                        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 place-items-center'>
                            {skills.map((skill, index) => {
                                const Icon = skill.icon
                                return (
                                    <div key={index} className='flex flex-col items-center gap-3 group'>
                                        <Icon className={`text-5xl sm:text-6xl md:text-7xl transition-transform duration-300 group-hover:scale-110 ${skill.color}`}/>
                                        <p className='text-white text-sm sm:text-base opacity-80 group-hover:opacity-100 transition'>{skill.name}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
            </section>
        </>
    )
}