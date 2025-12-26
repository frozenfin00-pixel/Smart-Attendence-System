"use client";
import React from 'react';
import { Button, Icon } from '@gravity-ui/uikit';
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { ShieldCheck, Presentation, Rocket } from '@gravity-ui/icons';

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] pointer-events-none"></div>

            <div className="z-10 text-center max-w-4xl space-y-8">
                <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono mb-4 tracking-widest uppercase">
                    v1.0 Production Release
                </div>

                <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-600 mb-6 drop-shadow-2xl">
                    SMART <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">PRESENCE</span>
                </h1>

                <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    The world's most advanced attendance system. Powered by Computer Vision, refined by Design.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button size="xl" view="action" className="!bg-white !text-black !font-bold hover:!bg-gray-200 scale-110">
                                Get Started
                            </Button>
                        </SignInButton>
                    </SignedOut>

                    <SignedIn>
                        <div className="flex gap-4">
                            <Link href="/dashboard/student">
                                <Button size="xl" view="action" className="!bg-primary !text-black shadow-neon-cyan">
                                    <Icon data={ShieldCheck} className="mr-2" /> Student Portal
                                </Button>
                            </Link>
                            <Link href="/dashboard/professor">
                                <Button size="xl" view="outlined" className="border-secondary !text-secondary hover:!bg-secondary/10 shadow-neon-magenta">
                                    <Icon data={Presentation} className="mr-2" /> Professor Deck
                                </Button>
                            </Link>
                        </div>
                        <div className="mt-8">
                            <UserButton afterSignOutUrl="/" />
                        </div>
                    </SignedIn>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left">
                    <div className="glass-panel p-6 rounded-xl hover:-translate-y-1 transition-transform">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-4 text-primary">
                            <Icon data={ShieldCheck} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">99.9% Accuracy</h3>
                        <p className="text-sm text-gray-500">Enterprise-grade face recognition with liveness detection.</p>
                    </div>
                    <div className="glass-panel p-6 rounded-xl hover:-translate-y-1 transition-transform">
                        <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 text-secondary">
                            <Icon data={Rocket} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Instant Sync</h3>
                        <p className="text-sm text-gray-500">Real-time WebSocket connection between students and faculty.</p>
                    </div>
                    <div className="glass-panel p-6 rounded-xl hover:-translate-y-1 transition-transform">
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-4 text-white">
                            <Icon data={Presentation} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Beautiful Analytics</h3>
                        <p className="text-sm text-gray-500">Data visualization that actually makes sense.</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
