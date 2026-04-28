import { FaCode, FaServer, FaCubes } from "react-icons/fa";

export default function About() {
  const specializations = [
    {
      title: "Backend Engine",
      description: "Architecting robust internal APIs, secure authentication flows, and scalable databases to power high-traffic applications.",
      icon: <FaServer className="text-3xl text-primary-500 mb-4" />
    },
    {
      title: "Frontend Engineering",
      description: "Transforming complex UI/UX designs into pixel-perfect, highly responsive interfaces using modern frameworks like React and Next.js.",
      icon: <FaCode className="text-3xl text-accent mb-4" />
    },
    {
      title: "Systems Architecture",
      description: "Bridging the gap between front and back end, connecting distributed microservices for seamless end-to-end data processing.",
      icon: <FaCubes className="text-3xl text-primary-600 mb-4" />
    }
  ];

  return (
    <section id="about" className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-24 mx-auto">
      <div className="flex flex-col items-center mb-16 relative">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent">Me</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent mt-4 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-lg text-slate-300 leading-relaxed max-w-2xl">
          <p>
            I am a <strong className="text-white font-medium">Software Developer</strong> driven by a passion for solving complex, real-world problems. From building scalable backend architectures to orchestrating a multi-platform property technology ecosystem from the ground up, I thrive in environments that require resilience and technical creativity.
          </p>
          <p>
            My journey in tech began with a deep curiosity for how dynamic systems operated under the hood. Fast forward to today, my specialization has evolved into building full-stack applications that are not only performant but intuitively designed to improve user retention and simplify business operations.
          </p>
          <p>
            <strong>My Mission:</strong> I seek to transform raw ideas into highly scalable digital products, leveraging modern tools to deliver measurable value and sustainable impact.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 gap-6">
          {specializations.map((spec, index) => (
            <div key={index} className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-slate-900/80 p-3 rounded-lg border border-slate-700/50">
                  {spec.icon}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-white mb-2">{spec.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{spec.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
