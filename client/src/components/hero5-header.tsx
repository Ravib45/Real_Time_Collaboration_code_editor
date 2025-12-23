'use client'
import Link from 'next/link'
import { Menu, X, Terminal, Cpu, Zap } from 'lucide-react'
import { Button } from "@/components/ui/moving-border";
import React from 'react'
import { cn } from '@/lib/utils'

export const HeroHeader = () => {
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header className="relative">
            <nav className="fixed top-0 z-50 w-full px-4 transition-all duration-500">
                <div
                    className={cn(
                        'mx-auto transition-all duration-500 ease-in-out',
                        isScrolled
                            ? 'mt-4 max-w-4xl rounded-full border border-white/10 bg-black/40 backdrop-blur-xl px-4 py-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]'
                            : 'mt-0 max-w-7xl px-6 py-6'
                    )}
                >
                    <div className="relative flex items-center justify-between">

                        {/* 1. BRANDING / LOGO */}
                        <Link
                            href="/"
                            className="group flex items-center gap-3 transition-opacity hover:opacity-80"
                        >
                            <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                                <Terminal className="size-5 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-500 leading-none">
                                    Sync Engine
                                </span>
                                <span className="text-sm font-bold tracking-tighter text-white sm:text-lg">
                                    REAL-TIME COLLAB
                                </span>
                            </div>
                        </Link>

                        {/* 2. CENTER DECORATION (Only visible when scrolled) */}
                        {isScrolled && (
                            <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                                <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Live</span>
                            </div>
                        )}

                        {/* 3. ACTIONS */}
                        <div className="flex items-center gap-4">
                            {/* <Link href="/docs" className="hidden sm:block text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-cyan-400 transition-colors">
                                Documentation
                            </Link> */}

                            <Button
                                borderRadius="1.75rem"
                                className="bg-[#050505] text-white border-neutral-800 font-bold text-xs uppercase tracking-widest"
                                containerClassName="h-10 w-36"
                            >
                                <Link href="/Collaborate" className="flex items-center gap-2">
                                    <Zap className="size-3 fill-cyan-400 text-cyan-400" />
                                    <span>Initialize</span>
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* 4. SCANNING EFFECT (Visible on scroll) */}
                    {isScrolled && (
                        <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                    )}
                </div>
            </nav>
        </header>
    )
}