
const projects = [
  {
    title: "ACADS",
    category: "Web Development",
    description:
      "A Centralized College Management System designed to simplify academic administration and student management.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    github: "#",
    
  },
  {
    title: "Farm2Market",
    category: "Mobile Application",
    description:
      "A smart agricultural platform connecting farmers and buyers with crop recommendations and marketplace features.",
    tech: ["Flutter", "Dart", "Firebase", "Flask"],
    github: "#",
    
  },
  {
    title: "Osteosarcoma Detection",
    category: "Machine Learning",
    description:
      "An explainable deep learning approach for detecting osteosarcoma from histopathology images.",
    tech: ["Python", "Deep Learning", "CNN", "Grad-CAM"],
    github: "#",
    
  },
];

function Projects() {
  return (
    <section
      id="works"
      className="min-h-screen bg-[#fff6f3] text-[#582b39] px-6 sm:px-10 lg:px-20 py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.3em] text-[#9b6575]">
            My Work
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Featured Projects<span className="text-red-700">.</span>
          </h2>

          <p className="mt-4 text-[#79515d] max-w-2xl">
            A collection of projects where I explore software development,
            machine learning and creative problem solving.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white border border-[#ead9d9] rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              <p className="text-sm text-[#a16b7b] font-medium">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold mt-4 mb-4">
                {project.title}
              </h3>

              <p className="text-[#79515d] leading-relaxed min-h-24">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-[#fff0ed] text-[#582b39] px-3 py-2 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-5 mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sm hover:text-red-700 transition"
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
