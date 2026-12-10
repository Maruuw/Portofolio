import { useLang } from '../../context/LanguageContext';

const Footer = () => {
  const { lang } = useLang();

  return (
    <footer className="bg-[#141414] text-white/65 text-xs relative">
      {/* Top Orange-Red Accent Line */}
      <div className="h-[3px] bg-[#FF4422] w-full" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-0.5 font-display font-bold text-white text-base tracking-wider">
          <span>DAMAR</span>
          <span className="text-[#FF4422]">✳</span>
        </div>

        {/* Center: Direct Links */}
        <div className="flex items-center gap-5 font-mono text-[11px] text-white/55">
          <a
            href="mailto:damar.p1209@gmail.com"
            className="hover:text-white transition-colors"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/damar-pratama-48307521b/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Maruuw"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="font-mono text-[11px] text-white/55 text-center sm:text-right">
          © 2025 Damar Pratama.{' '}
          {lang === 'en' ? 'All rights reserved.' : 'Hak cipta dilindungi.'}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
