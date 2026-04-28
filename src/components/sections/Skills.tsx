export default function Skills() {
  const defaultSkillClass = "px-4 py-2 rounded-full border border-slate-700 bg-slate-900/50 text-slate-300 font-medium text-sm text-center hover:border-primary-500 hover:text-white transition-colors cursor-default shadow-sm";

  return (
    <section id="skills" className="w-full bg-slate-950/50 py-24 relative border-y border-slate-800">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary-500">Arsenal</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl">Building reliable, fast, and scalable systems using these technologies and tools.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Languages */}
          <div className="glass-card p-6 rounded-2xl border-t-4 border-t-primary-500">
            <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-500/20 text-primary-500 flex items-center justify-center text-sm font-bold">1</span>
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className={defaultSkillClass}>JavaScript</span>
              <span className={defaultSkillClass}>PHP</span>
              <span className={defaultSkillClass}>SQL</span>
              <span className={defaultSkillClass}>TypeScript (Learning)</span>
            </div>
          </div>

          {/* Frameworks */}
          <div className="glass-card p-6 rounded-2xl border-t-4 border-t-accent">
            <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">2</span>
              Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className={defaultSkillClass}>React (Vite)</span>
              <span className={defaultSkillClass}>Next.js</span>
              <span className={defaultSkillClass}>Node.js</span>
              <span className={defaultSkillClass}>Express.js</span>
              <span className={defaultSkillClass}>Bootstrap</span>
              <span className={defaultSkillClass}>Tailwind CSS</span>
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="glass-card p-6 rounded-2xl border-t-4 border-t-purple-500">
            <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center text-sm font-bold">3</span>
              Tools & Platforms
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className={defaultSkillClass}>Git & GitHub</span>
              <span className={defaultSkillClass}>MySQL</span>
              <span className={defaultSkillClass}>Firebase</span>
              <span className={defaultSkillClass}>Vercel</span>
              <span className={defaultSkillClass}>XAMPP</span>
              <span className={defaultSkillClass}>VS Code</span>
            </div>
          </div>

          {/* Core Competencies */}
          <div className="glass-card p-6 rounded-2xl border-t-4 border-t-emerald-500">
            <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-sm font-bold">4</span>
              Competencies
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className={defaultSkillClass}>REST API Development</span>
              <span className={defaultSkillClass}>Authentication Systems</span>
              <span className={defaultSkillClass}>UI/UX Design</span>
              <span className={defaultSkillClass}>Multi-Role Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
