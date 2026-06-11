"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { cn } from "@/lib/utils"
import { useRef, useState } from "react"
import { motion } from "framer-motion"

const navLinks = [
  { href: "/", label: "Home", exact: true },
  { href: "/about", label: "About", exact: true },
  { href: "/solutions", label: "Our Solutions", exact: false },
] as const

export default function Navbar() {
  const pathname = usePathname()

  // Track mouse coordinates for specular refraction effect
  const navRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navRef.current) return
    const rect = navRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <>
      {/* ── Brand Logo (top-left) - Scrolls with page ─────────────────────────── */}
      <div className={cn(
        "absolute top-0 left-0 w-full z-40 pointer-events-none px-6 py-6 sm:px-10 sm:py-8",
        pathname.startsWith('/solutions/') && pathname !== '/solutions' ? "hidden" : "block"
      )}>
        <Link
          href="/"
          className="absolute top-5 left-6 sm:left-10 pointer-events-auto flex flex-col items-center"
          aria-label="OneKByte Labs home"
        >
          <Image
            src="/logo-transparent.png"
            alt="OneKByte Labs Logo"
            width={120}
            height={120}
            className="object-contain w-auto h-20 sm:h-24 drop-shadow-md relative z-10 -translate-x-2 sm:-translate-x-3"
            priority
          />
          <div className="flex flex-col items-center -mt-4 sm:-mt-5 relative z-20">
            <span
              className="font-bold text-[18px] sm:text-[22px] tracking-[0.15em] leading-[0.8] bg-gradient-to-r from-slate-600 via-slate-400 to-slate-800 bg-clip-text text-transparent filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
            >
              ONEKBYTE
            </span>
            <div className="flex items-center gap-2 mt-1.5 opacity-90">
              <div className="w-6 sm:w-8 h-[1px] bg-gradient-to-r from-transparent to-gray-500"></div>
              <span className="text-[#FF6B00] font-bold text-[11px] sm:text-[13px] tracking-[0.3em] leading-none uppercase drop-shadow-sm">
                LABS
              </span>
              <div className="w-6 sm:w-8 h-[1px] bg-gradient-to-l from-transparent to-gray-500"></div>
            </div>
          </div>
        </Link>
      </div>

      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-center px-6 py-6 sm:px-10 sm:py-8 pointer-events-none">
        {/* ── Centered Capsule Navigation with Liquid Glass Effects ─────────────────── */}
        <nav
          ref={navRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="liquid-glass-nav rounded-full flex items-center gap-1.5 px-5 py-3 sm:px-6 sm:py-3.5 pointer-events-auto overflow-hidden group select-none"
        >
          {/* Shifting background ambient glare shimmer */}
          <div className="shimmer-glare rounded-full" />

          {/* Ambient colored dispersion spotlight (cursor tracked) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
            style={{
              background: `radial-gradient(130px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 107, 0, 0.12) 0%, rgba(255, 107, 0, 0.03) 60%, rgba(255, 255, 255, 0) 100%)`,
            }}
          />

          {/* Intense white highlight spot (cursor tracked) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
            style={{
              background: `radial-gradient(90px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0) 80%)`,
            }}
          />

          {/* SVG-distorted Backdrop blur distortion layer */}
          <div
            className="absolute inset-0 isolate -z-20 h-full w-full overflow-hidden rounded-full"
            style={{ backdropFilter: 'url("#navbar-liquid-glass")' }}
          />

          {/* ── Nav Links ──────────────────────────────────── */}
          <div className="flex items-center gap-1.5 relative z-10">
            {navLinks.map(({ href, label, exact }) => {
              const isActive = exact ? pathname === href : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative flex flex-col items-center px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold tracking-wide transition-colors duration-300",
                    isActive
                      ? "text-[#FF6B00]"
                      : "text-[#5a4136] hover:text-[#FF6B00]"
                  )}
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif", letterSpacing: "0.04em" }}
                >
                  {/* Slidable active lens background */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-tab"
                      className="absolute inset-0 bg-white/70 shadow-[0_2px_12px_rgba(255,107,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,0.95)] border border-[#FF6B00]/10 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}

                  <span className="relative z-10">{label}</span>

                  {/* Active dot indicator */}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00]" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* ── Divider ────────────────────────────────────── */}
          <div className="w-px h-6 bg-black/10 mx-2 self-center opacity-60 relative z-10" />

          {/* ── Liquid Glass CTA Button ───────────────────── */}
          <div className="relative z-10 flex items-center">
            <Link href="/contact" className="flex items-center">
              <LiquidButton
                size="default"
                variant="default"
                className={cn(
                  "rounded-full px-6 py-2.5 text-[13px] font-bold tracking-wide shadow-[0_2px_8px_rgba(255,107,0,0.04)]",
                  "text-[#FF6B00] border border-[#FF6B00]/30 hover:scale-105 transition-transform duration-300",
                  "hover:text-[#a04100] hover:border-[#FF6B00]/60"
                )}
                style={{ fontFamily: "'Hanken Grotesk', sans-serif", letterSpacing: "0.04em" } as React.CSSProperties}
              >
                Get in Touch
              </LiquidButton>
            </Link>
          </div>
        </nav>

        {/* SVG Liquid Refraction Filter */}
        <svg className="hidden" aria-hidden="true">
          <defs>
            <filter
              id="navbar-liquid-glass"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.04 0.04"
                numOctaves={1}
                seed={2}
                result="noise"
              />
              <feGaussianBlur in="noise" stdDeviation={1.5} result="blurred" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="blurred"
                scale={35}
                xChannelSelector="R"
                yChannelSelector="B"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation={2.5} result="final" />
              <feComposite in="final" in2="final" operator="over" />
            </filter>
          </defs>
        </svg>
      </header>
    </>
  )
}

