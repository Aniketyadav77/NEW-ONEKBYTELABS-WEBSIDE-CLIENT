"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function ProductVideoScroll() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="mb-4 max-w-4xl mx-auto">
            <p className="label-caps text-[#FF6B00] mb-3 tracking-widest text-xs font-semibold uppercase">
              OneKByte Labs Overview
            </p>
            <h2
              className="font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight mb-4"
              style={{ fontSize: "clamp(28px, 4.5vw, 56px)" }}
            >
              Bring <span className="text-[#FF6B00]">AI-Powered Intelligence</span> to any Security Camera
            </h2>
            <p className="text-[#5a4136] text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
              Transform your security installations into competitive advantages. At ONEKBYTE labs we deliver production-ready threat detection models, centralized multi-site management, and edge hardware that adds intelligence to any IP camera—letting you offer next-generation capabilities competitors can't match.
            </p>
          </div>
        }
      >
        {/* Native HTML5 video — no dependency, works with public/product.mp4 */}
        <div className="w-full h-full rounded-xl overflow-hidden">
          <video
            src="/product.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ display: "block", transform: "scale(1.15)", transformOrigin: "center center" }}
          />
        </div>
      </ContainerScroll>
    </div>
  );
}
