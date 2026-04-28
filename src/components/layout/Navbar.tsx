import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card bg-slate-900/40 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-heading text-white tracking-wider">
              <span className="text-primary-500 font-bold">S.</span>Dev
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#about" className="text-slate-300 hover:text-white hover:text-glow transition-all duration-300 px-3 py-2 text-sm font-medium">About</Link>
              <Link href="#skills" className="text-slate-300 hover:text-white hover:text-glow transition-all duration-300 px-3 py-2 text-sm font-medium">Skills</Link>
              <Link href="#projects" className="text-slate-300 hover:text-white hover:text-glow transition-all duration-300 px-3 py-2 text-sm font-medium">Projects</Link>
              <Link href="#contact" className="text-slate-300 hover:text-white hover:text-glow transition-all duration-300 px-3 py-2 text-sm font-medium">Contact</Link>
              
              <a 
                href="/_resources/Sadeeq_Ibraheem_CV.docx" 
                download
                className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(14,165,233,0.6)]"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
