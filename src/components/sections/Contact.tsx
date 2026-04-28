import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-slate-950/80 py-24 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wide mb-6">
          Let&apos;s Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent">Together</span>
        </h2>
        
        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          Currently open to remote opportunities, freelance projects, and exciting startup collaborations. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
        </p>

        <a 
          href="mailto:sadeeqs@homelinkng.com"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] text-lg mb-16"
        >
          <FaEnvelope />
          Say Hello
        </a>

        <div className="flex justify-center flex-wrap gap-8">
          <Link href="https://github.com/DevSadeeqSafana" target="_blank" className="text-slate-400 hover:text-white hover:-translate-y-1 transition-all duration-300">
            <span className="sr-only">GitHub</span>
            <FaGithub className="text-3xl" />
          </Link>
          <Link href="https://www.linkedin.com/in/sadeeq-s-ibraheem-06ba41341" target="_blank" className="text-slate-400 hover:text-[#0a66c2] hover:-translate-y-1 transition-all duration-300">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin className="text-3xl" />
          </Link>
          <Link href="https://x.com/safanaDev" target="_blank" className="text-slate-400 hover:text-white hover:-translate-y-1 transition-all duration-300">
            <span className="sr-only">X (Twitter)</span>
            <FaTwitter className="text-3xl" />
          </Link>
          <Link href="https://wa.me/2349161862340" target="_blank" className="text-slate-400 hover:text-[#25D366] hover:-translate-y-1 transition-all duration-300">
            <span className="sr-only">WhatsApp</span>
            <FaWhatsapp className="text-3xl" />
          </Link>
        </div>

        <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>Designed and built by Sadeeq S Ibraheem.</p>
          <p className="mt-2 md:mt-0">&copy; {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </div>
    </section>
  );
}
