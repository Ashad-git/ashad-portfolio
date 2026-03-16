import ProjectCard from "./ProjectCard"

export default function ProjectSection({projects}) {
    return(
        <>
        <section id="projects" className="py-16 px-6 bg-gray-100">
            <h1 className="text-black text-3xl md:text-6xl font-bold text-center mb-16">
                My Projects
            </h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-8">
                {projects.map((project) => (
                   <ProjectCard key={project.id} project={project}/> 
                ))}
            </div>
        </section>
        </>
    )
}