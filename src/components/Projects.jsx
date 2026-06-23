import projects from "../data/projects";

function Projects() {
  return (
    <section className="py-24" id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Featured Projects
        </h2>

        <p className="mt-3 text-slate-400 max-w-2xl">
          Some of the projects I have built using modern web technologies.
        </p>

       <div className="mt-10 space-y-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="
    rounded-2xl
    border
    border-slate-800
    bg-slate-900
    p-6
    transition-all
    duration-300
    hover:-translate-y-2
    hover:border-blue-500
    hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]
  "
            >
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>

              <p className="mt-4 text-slate-300 leading-7">
                {project.description}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className=" rounded-lg bg-blue-600 px-5 py-3 text-center font-medium text-white transition-all duration-300 hover:bg-blue-700 hover:scale-105 "
                >
                  Live Demo
                </a>

                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="
rounded-lg
border
border-slate-700
px-5
py-3
text-center
font-medium
text-white
transition-all
duration-300
hover:bg-slate-800
hover:scale-105
"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
