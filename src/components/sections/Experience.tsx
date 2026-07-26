import { FaBriefcase, FaRocket, FaUniversity } from 'react-icons/fa';

export default function Experience() {
  const timeline = [
    {
      title: "Software Engineering Lead @ Cosmopolitan University Abuja",
      type: "Full-Time Role",
      date: "Present",
      description: "Grew from Intern to NYSC Corps Member to full staff, now leading software engineering efforts at the university — architecting and maintaining internal systems that streamline administrative operations.",
      icon: <FaUniversity className="text-white text-xl" />,
      color: "bg-emerald-500"
    },
    {
      title: "Founder & Developer @ HomeLink NG LTD",
      type: "Startup Experience",
      date: "Present",
      description: "Spearheading the technical strategy and development for HomeLink's PropTech ecosystem, overseeing architecture from marketplace applications to scalable admin dashboards.",
      icon: <FaRocket className="text-white text-xl" />,
      color: "bg-primary-500"
    },
    {
      title: "Freelance Full Stack Developer",
      type: "Professional Experience",
      date: "2021 - Present",
      description: "Collaborating with clients across diverse sectors to design, build, and deploy remote systems, landing pages, and complex backend APIs using modern JavaScript/PHP stacks.",
      icon: <FaBriefcase className="text-white text-xl" />,
      color: "bg-accent"
    }
  ];

  return (
    <section id="experience" className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-24 mx-auto">
      <div className="flex flex-col items-center mb-16 relative text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide">
          Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-accent">Achievements</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-accent mt-4 rounded-full"></div>
      </div>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:mx-auto space-y-12 pb-8">
        {timeline.map((item, index) => (
          <div key={index} className="relative pl-8 md:pl-0">
            {/* Timeline Dot */}
            <div className={`absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 top-0 w-12 h-12 rounded-full ${item.color} flex items-center justify-center border-4 border-slate-950 shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10`}>
              {item.icon}
            </div>

            {/* Content Container */}
            <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto md:text-left'} pt-2`}>
              <div className="glass-card p-6 rounded-2xl hover:border-slate-600 transition-colors duration-300">
                <span className={`text-xs font-bold tracking-wider uppercase mb-2 block ${item.color.replace('bg-', 'text-')}`}>
                  {item.date} • {item.type}
                </span>
                <h3 className="text-2xl font-heading font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
