import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

const XIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M18.9 2H22l-7.6 8.7L23.3 22H16.7l-5.2-6.8L5.5 22H2.4l8.1-9.3L1.7 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.7L7.4 4H5.6l12.1 16Z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 px-4 sm:px-8 pb-8">
      <div className="neo-card rounded-3xl md:rounded-[2.5rem] py-8 sm:py-10 px-6 md:px-16 border border-white/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-8">
          
          {/* Brand & Socials (Column 1) */}
          <div className="flex flex-col items-start gap-8">
            <Link href="/" className="flex flex-col items-center w-fit">
              <Image 
                src="/logo-transparent.png" 
                alt="OneKByte Labs Logo" 
                width={80}
                height={80}
                className="object-contain w-auto h-14 sm:h-16 drop-shadow-md relative z-10 -translate-x-1 sm:-translate-x-2"
              />
              <div className="flex flex-col items-center -mt-2 sm:-mt-3 relative z-20">
                <span 
                  className="font-bold text-[13px] sm:text-[15px] tracking-[0.15em] leading-[0.8] bg-gradient-to-r from-slate-600 via-slate-400 to-slate-800 bg-clip-text text-transparent filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                >
                  ONEKBYTE
                </span>
                <div className="flex items-center gap-2 mt-1 opacity-90">
                  <div className="w-4 sm:w-5 h-[1px] bg-gradient-to-r from-transparent to-gray-500"></div>
                  <span className="text-[#FF6B00] font-bold text-[8px] sm:text-[10px] tracking-[0.3em] leading-none uppercase drop-shadow-sm">
                    LABS
                  </span>
                  <div className="w-4 sm:w-5 h-[1px] bg-gradient-to-l from-transparent to-gray-500"></div>
                </div>
              </div>
            </Link>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { icon: XIcon, href: 'https://x.com/OnekByte_Labs' },
                { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/onekbyte-labs/' },
                { icon: InstagramIcon, href: '#' },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#5a4136] hover:text-[#FF6B00] transition-all duration-300 neo-card hover:scale-105"
                >
                  <social.icon size={18} strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>

          {/* Company (Column 2) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-[#1A1A1A] text-lg">Company</h4>
            <ul className="space-y-4">
              {[
                { label: 'Team', href: '/team' },
                { label: 'Products', href: '/portfolio' },
                { label: 'Careers', href: '/careers' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-[#5a4136] hover:text-[#FF6B00] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions (Column 3) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-[#1A1A1A] text-lg">Solutions</h4>
            <ul className="space-y-4">
              {['Research', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Contact' ? '/contact' : '/research'} className="text-sm text-[#5a4136] hover:text-[#FF6B00] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect (Column 4) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-[#1A1A1A] text-lg">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-[#5a4136]">
                <MapPin size={18} strokeWidth={1.5} className="shrink-0" />
                <span>Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#5a4136]">
                <Phone size={18} strokeWidth={1.5} className="shrink-0" />
                <span>+91 7987021642</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#5a4136]">
                <Mail size={18} strokeWidth={1.5} className="shrink-0" />
                <span>info@onekbyteslabs.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Copyright separator */}
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-[#5a4136]/10 flex flex-col md:flex-row items-center justify-between gap-4">
           <p className="text-xs text-[#5a4136]/60">
              © {new Date().getFullYear()} OneKByte Labs PVT LTD. All rights reserved.
           </p>
           <nav aria-label="Legal">
             <ul className="flex items-center gap-6">
               <li>
                 <Link
                   href="/privacy"
                   className="text-sm text-[#5a4136] hover:text-[#FF6B00] transition-colors"
                 >
                   Privacy Policy
                 </Link>
               </li>
             </ul>
           </nav>
        </div>
      </div>
    </footer>
  );
}
