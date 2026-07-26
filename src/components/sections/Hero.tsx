import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between py-20 lg:py-32">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl -z-10 mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10 mix-blend-screen pointer-events-none"></div>

      <div className="flex-1 text-center md:text-left mt-12 md:mt-0 z-10 space-y-6">
        <div className="inline-block px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-500 font-medium text-sm mb-4">
          Available for remote opportunities
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading text-white leading-tight">
          Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent text-glow">Sadeeq S Ibraheem</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-slate-300 font-medium">
          Full Stack Developer
        </h2>
        
        <p className="max-w-2xl text-lg text-slate-400 leading-relaxed mx-auto md:mx-0">
          I build scalable web applications and solve real-world problems. With expertise in React, Node.js, and complex system architectures, my mission is to deliver intuitive, high-performance solutions that drive business value.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
          <Link 
            href="#projects" 
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] text-center"
          >
            View Projects
          </Link>
          <Link 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-slate-700 bg-slate-900/50 hover:bg-slate-800 text-white font-semibold transition-all text-center"
          >
            Contact Me
          </Link>
        </div>
      </div>

      <div className="flex-1 flex justify-center md:justify-end z-10 w-full relative">
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <div className="absolute inset-0 rounded-full border-2 border-primary-500/50 animate-[spin_10s_linear_infinite]" border-dashed="true"></div>
          <div className="absolute inset-4 rounded-full border border-accent/40 animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute inset-8 rounded-full overflow-hidden bg-slate-800 glass-card">
            <Image
              src="/images/profile.jpeg"
              alt="Sadeeq S Ibraheem"
              fill
              sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 256px"
              className="object-cover relative z-10 transition-transform duration-500 hover:scale-105"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
