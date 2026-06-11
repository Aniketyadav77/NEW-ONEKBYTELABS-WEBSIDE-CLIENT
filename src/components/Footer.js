import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

const FacebookIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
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
                { icon: FacebookIcon, href: '#' },
                { icon: TwitterIcon, href: '#' },
                { icon: YoutubeIcon, href: '#' },
                { icon: LinkedinIcon, href: '#' },
                { icon: InstagramIcon, href: '#' },
              ].map((social, i) => (
                <Link 
                  key={i}
                  href={social.href}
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
              {['About', 'Services', 'Technology'].map((item) => (
                <li key={item}>
                  <Link href={item === 'About' ? '/about' : '#'} className="text-sm text-[#5a4136] hover:text-[#FF6B00] transition-colors">
                    {item}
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
                  <Link href={item === 'Contact' ? '/contact' : '#'} className="text-sm text-[#5a4136] hover:text-[#FF6B00] transition-colors">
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
        </div>
      </div>
    </footer>
  );
}
