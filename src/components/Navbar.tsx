"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { cn } from "@/lib/utils"
import { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/", label: "Home", exact: true },
  { href: "/portfolio", label: "Products", exact: true },
  { href: "/team", label: "Team", exact: true },
  { href: "/careers", label: "Careers", exact: true },
] as const

export default function Navbar() {
  const pathname = usePathname()
  // The Argus product page and the careers page are dark, so they get the dark glass bar
  const isArgus = pathname === "/portfolio" || pathname === "/careers"
  const [navHidden, setNavHidden] = useState(false)

  // Track mouse coordinates for specular refraction effect
  const navRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isArgus) return
    let frame: number | undefined
    let lastY = window.scrollY
    const update = () => {
      frame = undefined
      const y = window.scrollY
      // Slide the bar away while scrolling down the page, bring it back on the way up
      if (Math.abs(y - lastY) > 4) {
        setNavHidden(y > lastY && y > 120)
        lastY = y
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [isArgus])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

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
            className="object-contain w-auto h-16 sm:h-20 md:h-24 drop-shadow-md relative z-10 -translate-x-2 sm:-translate-x-3"
            priority
          />
          <div className="flex flex-col items-center -mt-3 sm:-mt-4 md:-mt-5 relative z-20">
            <span
              className={cn(
                "font-bold text-[15px] sm:text-[18px] md:text-[22px] tracking-[0.15em] leading-[0.8] bg-clip-text text-transparent filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)] bg-gradient-to-r",
                isArgus ? "from-slate-200 via-white to-slate-300" : "from-slate-600 via-slate-400 to-slate-800"
              )}
            >
              ONEKBYTE
            </span>
            <div className="flex items-center gap-2 mt-1.5 opacity-90">
              <div className="w-5 sm:w-6 md:w-8 h-[1px] bg-gradient-to-r from-transparent to-gray-500"></div>
              <span className="text-[#FF6B00] font-bold text-[9px] sm:text-[11px] md:text-[13px] tracking-[0.3em] leading-none uppercase drop-shadow-sm">
                LABS
              </span>
              <div className="w-5 sm:w-6 md:w-8 h-[1px] bg-gradient-to-l from-transparent to-gray-500"></div>
            </div>
          </div>
        </Link>
      </div>

      <header className={cn(
        "fixed top-0 left-0 w-full z-50 flex items-center justify-center px-4 py-4 sm:px-6 sm:py-6 md:px-10 md:py-8 pointer-events-none transition-transform duration-500 ease-out",
        isArgus && navHidden && !mobileOpen ? "-translate-y-[130%]" : "translate-y-0"
      )}>

        {/* ── Desktop Capsule Navigation ────────────────────── */}
        <nav
          ref={navRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn("liquid-glass-nav rounded-full items-center gap-1.5 px-4 py-2.5 sm:px-6 sm:py-3.5 pointer-events-auto overflow-hidden group select-none hidden md:flex", isArgus && "is-dark")}
        >
          {/* Shifting background ambient glare shimmer — light theme only:
              the white sweep is too loud on the dark glass */}
          {!isArgus && <div className="shimmer-glare rounded-full" />}

          {/* Ambient colored dispersion spotlight (cursor tracked) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
            style={{
              background: `radial-gradient(130px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 107, 0, 0.12) 0%, rgba(255, 107, 0, 0.03) 60%, rgba(255, 255, 255, 0) 100%)`,
            }}
          />

          {/* Intense white highlight spot (cursor tracked) — light theme only:
              on the dark glass it reads as a white smear behind the links */}
          {!isArgus && (
            <div
              className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
              style={{
                background: `radial-gradient(90px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.40) 0%, rgba(255, 255, 255, 0) 80%)`,
              }}
            />
          )}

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
                    "relative flex flex-col items-center px-4 py-2.5 rounded-full text-[13.5px] font-semibold tracking-wide transition-colors duration-300",
                    isActive
                      ? "text-[#FF6B00]"
                      : isArgus
                        ? "text-[#e8e8e8]/80 hover:text-[#FF6B00]"
                        : "text-[#5a4136] hover:text-[#FF6B00]"
                  )}
                  style={{ fontFamily: "'Hanken Grotesk', sans-serif", letterSpacing: "0.04em" }}
                >
                  {/* Slidable active lens background */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-tab"
                      className={cn(
                        "absolute inset-0 rounded-full -z-10 border",
                        isArgus
                          ? "bg-white/10 border-white/20 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.25)]"
                          : "bg-white/70 border-[#FF6B00]/10 shadow-[0_2px_12px_rgba(255,107,0,0.06),inset_0_1.5px_1px_rgba(255,255,255,0.95)]"
                      )}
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
          <div className={cn("w-px h-6 mx-2 self-center opacity-60 relative z-10", isArgus ? "bg-white/25" : "bg-black/10")} />

          {/* ── Liquid Glass CTA Button ───────────────────── */}
          <div className="relative z-10 flex items-center">
            <Link href="/contact" className="flex items-center">
              <LiquidButton
                size="default"
                variant="default"
                className={cn(
                  "rounded-full px-5 py-2.5 text-[13px] font-bold tracking-wide shadow-[0_2px_8px_rgba(255,107,0,0.04)]",
                  "border hover:scale-105 transition-transform duration-300",
                  isArgus
                    ? "text-[#FF6B00] border-[#FF6B00]/45 hover:text-[#ffa05c] hover:border-[#FF6B00]/80"
                    : "text-[#FF6B00] border-[#FF6B00]/30 hover:text-[#a04100] hover:border-[#FF6B00]/60"
                )}
                style={{ fontFamily: "'Hanken Grotesk', sans-serif", letterSpacing: "0.04em" } as React.CSSProperties}
              >
                Get in Touch
              </LiquidButton>
            </Link>
          </div>
        </nav>

        {/* ── Mobile Hamburger Button ───────────────────────── */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={cn("md:hidden pointer-events-auto ml-auto fixed top-4 right-4 z-[60] w-11 h-11 rounded-full liquid-glass-nav flex items-center justify-center", isArgus && "is-dark")}
        >
          <span className="flex flex-col gap-[5px] items-center justify-center w-5">
            <span
              className={cn("block w-5 h-[2px] rounded-full transition-all duration-300 origin-center", isArgus ? "bg-[#e8e8e8]" : "bg-[#1A1A1A]")}
              style={mobileOpen ? { transform: "rotate(45deg) translateY(3.5px)" } : {}}
            />
            <span
              className={cn("block w-5 h-[2px] rounded-full transition-all duration-300", isArgus ? "bg-[#e8e8e8]" : "bg-[#1A1A1A]")}
              style={mobileOpen ? { opacity: 0, transform: "scaleX(0)" } : {}}
            />
            <span
              className={cn("block w-5 h-[2px] rounded-full transition-all duration-300 origin-center", isArgus ? "bg-[#e8e8e8]" : "bg-[#1A1A1A]")}
              style={mobileOpen ? { transform: "rotate(-45deg) translateY(-3.5px)" } : {}}
            />
          </span>
        </button>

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

      {/* ── Mobile Full-screen Menu Overlay ───────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={cn("fixed inset-0 z-[55] flex flex-col", !isArgus && "md:hidden")}
            style={{
              background: "rgba(250, 249, 246, 0.96)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
            }}
          >
            {/* Logo inside overlay */}
            <div className="flex flex-col items-center pt-20 pb-8">
              <Link href="/" className="flex flex-col items-center" onClick={() => setMobileOpen(false)}>
                <Image
                  src="/logo-transparent.png"
                  alt="OneKByte Labs Logo"
                  width={100}
                  height={100}
                  className="object-contain w-auto h-20 drop-shadow-md"
                  priority
                />
                <div className="flex flex-col items-center -mt-3">
                  <span className="font-bold text-[18px] tracking-[0.15em] leading-[0.8] bg-gradient-to-r from-slate-600 via-slate-400 to-slate-800 bg-clip-text text-transparent">
                    ONEKBYTE
                  </span>
                  <div className="flex items-center gap-2 mt-1.5 opacity-90">
                    <div className="w-6 h-[1px] bg-gradient-to-r from-transparent to-gray-500"></div>
                    <span className="text-[#FF6B00] font-bold text-[11px] tracking-[0.3em] leading-none uppercase">LABS</span>
                    <div className="w-6 h-[1px] bg-gradient-to-l from-transparent to-gray-500"></div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col items-center gap-2 flex-1 px-6">
              {navLinks.map(({ href, label, exact }, i) => {
                const isActive = exact ? pathname === href : pathname.startsWith(href)
                return (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.22, ease: "easeOut" }}
                    className="w-full"
                  >
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between w-full px-6 py-4 rounded-2xl text-lg font-semibold transition-all duration-200",
                        isActive
                          ? "bg-[rgba(255,107,0,0.08)] text-[#FF6B00] border border-[rgba(255,107,0,0.18)]"
                          : "text-[#1A1A1A] hover:bg-[rgba(255,107,0,0.06)] hover:text-[#FF6B00]"
                      )}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00]" />
                      )}
                    </Link>
                  </motion.div>
                )
              })}

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.23, duration: 0.22, ease: "easeOut" }}
                className="w-full mt-4"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full px-6 py-4 rounded-2xl bg-[#FF6B00] text-white font-bold text-lg tracking-wide hover:bg-[#a04100] transition-colors duration-200"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </nav>

            {/* Footer note */}
            <p className="text-center text-xs text-[#5a4136]/50 pb-8 px-6 font-medium">
              © {new Date().getFullYear()} OneKByte Labs PVT LTD
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
