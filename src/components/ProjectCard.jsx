import portfolio from "../assets/portfolio.png"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({project}) {
    return (
        <>
            <div className="max-w-2xl ">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                    <img src={project.image} alt="Project-screentshot" className="w-full brightness-60"/>
                    <div className=" absolute bottom-0 bg-black/10 backdrop-blur-sm w-full h-1/2 sm:h-2/5 md:h-1/2 overflow-hidden">
                        <div className="px-4 pt-2 flex flex-row gap-2 items-center">
                            <h1 className="text-white font-bold md:text-2xl sm:text-xl text-lg">{project.title}</h1>
                            <a href={project.gitHub} target="_blank" rel="noopener noreferrer">
                                <FaGithub className="text-white md:text-3xl sm:text-2xl cursor-pointer" />
                            </a>
                            <a href={project.live} target="_blank" rel="noopener noreferrer" className="ml-auto">
                                <FaExternalLinkAlt className="text-white md:text-3xl sm:text-2xl cursor-pointer" href={project.live} />
                            </a>
                        </div>
                        <div className="px-4 "> 
                            <p className="text-white text-xs sm:text-base">{project.description}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}