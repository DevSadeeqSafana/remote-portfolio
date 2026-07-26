import Link from 'next/link';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "HomeLink Ecosystem",
      type: "PropTech Startup",
      description: "A multi-platform property technology ecosystem designed to simplify property discovery, management, and transactions. I designed a multi-sided B2B+B2C architecture combining technology with real business strategy.",
      features: [
        "Marketplace Platform: Search, filtering, property listings, inquiries.",
        "Customer App: Interactive UI, saved properties, recommendations.",
        "Admin Dashboard: Property & user management, subscription tracking, analytics."
      ],
      tech: ["Next.js", "Tailwind CSS", "Node.js", "Firebase", "Vercel"],
      liveLink: "https://market.homelinkng.com",
      githubLink: "#",
      featured: true,
      imagePlaceholder: "bg-gradient-to-tr from-slate-800 to-primary-900"
    },
    {
      title: "Cosmopolitan University Memo Tracker",
      type: "Enterprise System",
      description: "An internal secured communication and memo tracking system built for Cosmopolitan University Abuja. It enforces a paperless communication protocol streamlining administrative workflow.",
      features: [
        "Secured Internal Communication",
        "Digital Memo Tracking & Status Updates",
        "Algorithmic Problem Solving for Routing",
        "Role-based Access Control"
      ],
      tech: ["React (Vite)", "Node.js", "Express.js", "MySQL"],
      liveLink: "https://cua-memotracker.vercel.app/",
      githubLink: "#",
      featured: false,
      imagePlaceholder: "bg-gradient-to-tr from-slate-800 to-accent/40"
    }
  ];

  // TODO: replace placeholder descriptions/tech with real details.
  const otherProjects = [
    {
      title: "Cosmopolitan University Abuja",
      description: "Official website for Cosmopolitan University Abuja.",
      tech: ["Web Development"],
      liveLink: "https://www.cosmopolitan.edu.ng",
    },
    {
      title: "Yimza Consult",
      description: "Website for Yimza Consult.",
      tech: ["Web Development"],
      liveLink: "https://www.yimzaconsult.com.ng",
    },
    {
      title: "SSENG",
      description: "Website project (SSENG).",
      tech: ["Web Development"],
      liveLink: "https://ssengwebsite.vercel.app",
    },
    {
      title: "GLU",
      description: "Official website for GLU.",
      tech: ["Web Development"],
      liveLink: "https://glu.edu.ng",
    },
    {
      title: "Tripple AM",
      description: "Website project (Tripple AM).",
      tech: ["Web Development"],
      liveLink: "https://tripple-am.vercel.app",
    },
  ];

  return (
    <section id="projects" className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-24 mx-auto">
      <div className="flex flex-col items-center mb-16 relative">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent mt-4 rounded-full"></div>
      </div>

      <div className="space-y-16">
        {projects.map((project, index) => (
          <div key={index} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            {/* Project Website Live Demo Preview Bar */}
            <div className="w-full lg:w-1/2 h-64 sm:h-80 lg:h-[400px] rounded-2xl border border-slate-700/50 shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden relative group bg-slate-900 flex flex-col">
              {/* Browser Header Bar */}
              <div className="w-full h-10 bg-slate-800 border-b border-slate-700 flex items-center px-4 flex-shrink-0 relative">
                {/* Mac OS Window Controls */}
                <div className="flex gap-2 relative z-10">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                </div>
                {/* Mock Address Bar */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-slate-950/50 text-slate-400 text-xs px-4 sm:px-12 py-1 rounded-md font-mono flex items-center gap-2 border border-slate-700/50 opacity-80">
                    <FaExternalLinkAlt className="text-[10px]" /> {project.liveLink.replace('https://', '')}
                  </div>
                </div>
              </div>
              
              {/* Live Preview Iframe */}
              <div className={`w-full flex-1 relative ${project.imagePlaceholder}`}>
                <iframe
                  src={project.liveLink}
                  className="w-full h-full border-none opacity-60 group-hover:opacity-90 transition-opacity duration-700"
                  title={`${project.title} Live Preview`}
                  loading="lazy"
                />

                {/* Constant dark scrim so bright embedded sites don't flash too
                    harshly, especially on mobile where :hover can get "stuck" after a tap */}
                <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply pointer-events-none"></div>

                {/* Interactive Overlay to prevent scroll trapping and provide direct link */}
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-slate-950/30 backdrop-blur-sm cursor-pointer"
                >
                  <span className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Open Live Demo <FaExternalLinkAlt />
                  </span>
                </a>
              </div>
            </div>

            {/* Project Details */}
            <div className={`w-full lg:w-1/2 flex flex-col ${index % 2 !== 0 ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} space-y-5`}>
              <div>
                <span className="text-primary-500 font-mono text-sm tracking-widest uppercase">{project.type}</span>
                <h3 className="text-3xl font-heading font-bold text-white mt-1">{project.title}</h3>
              </div>
              
              <div className="glass-card p-6 rounded-xl w-full sm:-mx-6 sm:w-[calc(100%+3rem)] relative z-10">
                <p className="text-slate-300 leading-relaxed">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400 text-left">
                  {project.features.map((feature, idx) => (
                     <li key={idx} className="flex items-start gap-2">
                       <span className="text-primary-500 mt-1">▹</span>
                       {feature}
                     </li>
                  ))}
                </ul>
              </div>

              <div className={`flex flex-wrap gap-3 ${index % 2 !== 0 ? 'lg:justify-end' : ''}`}>
                {project.tech.map((t, idx) => (
                  <span key={idx} className="font-mono text-xs text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>

              <div className={`flex gap-4 pt-4 ${index % 2 !== 0 ? 'lg:justify-end' : ''}`}>
                {project.githubLink !== "#" && (
                  <Link href={project.githubLink} className="text-slate-400 hover:text-white transition-colors" target="_blank">
                    <FaGithub className="text-2xl" />
                  </Link>
                )}
                <Link href={project.liveLink} className="text-slate-400 hover:text-primary-500 transition-colors" target="_blank">
                  <FaExternalLinkAlt className="text-2xl" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Notable Work */}
      <div className="mt-24">
        <h3 className="text-2xl font-heading font-bold text-white text-center mb-10">
          Other Notable <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent">Work</span>
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-xl overflow-hidden group flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-full h-32 relative bg-slate-900 border-b border-slate-800 overflow-hidden">
                <iframe
                  src={project.liveLink}
                  className="w-full h-full border-none opacity-60 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none"
                  title={`${project.title} Preview`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply pointer-events-none"></div>
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-slate-950/40 backdrop-blur-sm cursor-pointer"
                >
                  <span className="text-white text-sm font-semibold flex items-center gap-2">
                    Visit Site <FaExternalLinkAlt />
                  </span>
                </a>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h4 className="text-lg font-heading font-semibold text-white">{project.title}</h4>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="font-mono text-[11px] text-slate-400 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  href={project.liveLink}
                  target="_blank"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary-500 hover:text-accent transition-colors font-medium"
                >
                  Visit Site <FaExternalLinkAlt className="text-xs" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
