"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal, Zap, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { TextEffect } from '@/components/ui/text-effect';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { HeroHeader } from '@/components/hero5-header';
import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect";

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="relative overflow-hidden bg-[#050505] min-h-screen flex flex-col items-center justify-center">

                {/* 1. Cyber Background Layer */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-[#020202]">
                    {/* 1. Primary Perspective Grid */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: `
        linear-gradient(to right, #22d3ee 1px, transparent 1px),
        linear-gradient(to bottom, #22d3ee 1px, transparent 1px)
      `,
                            backgroundSize: '60px 60px',
                            maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black, transparent)',
                            transform: 'perspective(1000px) rotateX(60deg) translateY(-100px) scale(2)',
                        }}
                    />

                    {/* 2. Secondary Static Micro-Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

                    {/* 3. The "Core" Glow - Animated Pulse */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full animate-pulse transition-opacity duration-1000" />

                    {/* 4. Scanning Horizon Line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent blur-sm animate-[scan_4s_ease-in-out_infinite]" />

                    {/* 5. Grain/Noise Overlay for Texture */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none brightness-100 contrast-150 [filter:url(#noiseFilter)]" />

                    {/* SVG Filter for the Grain (Add this anywhere in your file) */}
                    <svg className="hidden">
                        <filter id="noiseFilter">
                            <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
                        </filter>
                    </svg>
                </div>

                {/* Add this to your global CSS or a style tag */}
                <style jsx>{`
  @keyframes scan {
    0% { transform: translateY(0vh); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateY(100vh); opacity: 0; }
  }
`}</style>

                <section className="relative z-10 w-full pt-32 pb-20">
                    <div className="container mx-auto px-6 flex flex-col items-center text-center">

                        {/* 2. "Coming Soon" Badge - Modernized */}


                        {/* 3. Main Headline */}
                        <div className="max-w-4xl space-y-4">
                            <TextEffect
                                preset="fade-in-blur"
                                speedSegment={0.3}
                                as="h1"
                                className="text-5xl font-extrabold tracking-tight text-white sm:text-8xl"
                            >
                                CODE TOGETHER.
                            </TextEffect>
                            <div className="flex items-center justify-center gap-4">
                                <div className="hidden h-px w-12 bg-cyan-500/50 md:block" />
                                <TextEffect
                                    preset="fade-in-blur"
                                    speedSegment={0.5}
                                    as="h2"
                                    className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-3xl font-bold text-transparent sm:text-6xl"
                                >
                                    ANYWHERE.
                                </TextEffect>
                                <div className="hidden h-px w-12 bg-cyan-500/50 md:block" />
                            </div>
                        </div>

                        {/* 4. Subtext / Description */}
                        <div className="mt-8 max-w-2xl">
                            <TextEffect
                                preset="fade-in-blur"
                                as="p"
                                className="text-lg leading-relaxed text-gray-400"
                            >
                                Break the barriers of remote development. A high-performance, real-time synchronization engine designed for modern engineering teams.
                            </TextEffect>
                        </div>

                        {/* 5. Primary Actions */}
                        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                            <Button size="lg" className="h-12 rounded-full bg-white px-8 text-sm font-bold text-black hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                <Zap className="mr-2 size-4 fill-current" />
                                Start Collaborating
                            </Button>
                            <Button size="lg" variant="outline" className="h-12 rounded-full border-white/10 bg-white/5 px-8 text-sm font-bold text-white hover:bg-white/10 backdrop-blur-sm">
                                <Terminal className="mr-2 size-4 text-cyan-500" />
                                View Documentation
                            </Button>
                        </div>


                    </div>
                </section>
            </main>
        </>
    );
}

// Helper icons needed for the bottom specs
function ShieldCheck(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></svg>
    )
}

function Globe(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
    )
}