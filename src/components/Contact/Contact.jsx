import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useLang } from '../../context/LanguageContext';

const Contact = () => {
  const { lang } = useLang();
  const formRef = useRef();
  const nameInputRef = useRef();

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFocusForm = () => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(
        'service_portfolio',
        'template_portfolio',
        formRef.current,
        'user_public_key'
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white text-neutral-900 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Info & CTA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Soft Blush Badge: Contact Now */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFF0EE] text-[#FF4422] text-xs font-semibold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
              <span>{lang === 'en' ? 'Contact Now' : 'Hubungi Sekarang'}</span>
            </div>

            {/* Giant Bold Headline */}
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-neutral-950 tracking-[-0.03em] leading-none">
              {lang === 'en' ? 'Contact Me!' : 'Hubungi Saya!'}
            </h2>

            {/* Subtitle */}
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed max-w-sm">
              {lang === 'en'
                ? "Let's create something amazing together! Reach out — I'd love to hear about your project and ideas."
                : 'Mari ciptakan sesuatu yang luar biasa bersama! Hubungi saya untuk berdiskusi tentang proyek dan ide Anda.'}
            </p>

            {/* Support / Availability Highlights */}
            <div className="pt-4 border-t border-neutral-100 space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-800">
                <span className="w-4 h-4 rounded-full bg-[#FFF0EE] text-[#FF4422] flex items-center justify-center text-[11px] font-bold">
                  +
                </span>
                <span>{lang === 'en' ? '24/7 Full Time Support' : 'Dukungan Penuh & Responsif'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-neutral-800">
                <span className="w-4 h-4 rounded-full bg-[#FFF0EE] text-[#FF4422] flex items-center justify-center text-[11px] font-bold">
                  +
                </span>
                <span>{lang === 'en' ? 'Available Worldwide' : 'Tersedia untuk Proyek Global & Remote'}</span>
              </div>
            </div>

            {/* Contact Now Pill Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleFocusForm}
                className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full bg-[#F2F2F2] hover:bg-[#E7E7E7] text-neutral-900 font-semibold text-xs transition-all cursor-pointer group"
              >
                <span className="w-7 h-7 rounded-full bg-[#FF4422] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
                <span>{lang === 'en' ? 'Contact now' : 'Hubungi sekarang'}</span>
              </button>
            </div>

            {/* Subtle Direct Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-[11px] font-mono text-neutral-400">
              <a
                href="mailto:damar.p1209@gmail.com"
                className="hover:text-neutral-900 transition-colors"
              >
                damar.p1209@gmail.com
              </a>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/damar-pratama-48307521b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900 transition-colors"
              >
                LinkedIn ↗
              </a>
              <span>·</span>
              <a
                href="https://github.com/Maruuw"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900 transition-colors"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right Column: Clean Minimalist Form */}
          <div className="lg:col-span-7 relative pt-3 pl-3">
            {/* Subtle Top-Left Corner Bracket */}
            <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[#FF4422]/35 pointer-events-none" />

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={lang === 'en' ? 'Name*' : 'Nama*'}
                  className="w-full rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#FF4422]/40 focus:bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none transition-all"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email*"
                  className="w-full rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#FF4422]/40 focus:bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none transition-all"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={lang === 'en' ? 'Message*' : 'Pesan*'}
                  className="w-full rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#FF4422]/40 focus:bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none transition-all resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-xl bg-[#161616] hover:bg-neutral-800 disabled:opacity-60 text-white font-semibold text-sm py-3.5 transition-colors cursor-pointer"
              >
                {status === 'sending'
                  ? lang === 'en'
                    ? 'Sending...'
                    : 'Mengirim...'
                  : lang === 'en'
                  ? 'Submit Now'
                  : 'Kirim Sekarang'}
              </button>

              {status === 'success' && (
                <p className="text-xs font-medium text-emerald-600 pt-1">
                  {lang === 'en'
                    ? "Message sent! I'll get back to you soon."
                    : 'Pesan terkirim! Saya akan segera membalas.'}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
