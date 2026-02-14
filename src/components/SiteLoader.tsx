'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function SiteLoader() {
    const [isLoading, setIsLoading] = useState(true);
    const [showVideo, setShowVideo] = useState(true);
    const loaderRef = useRef<HTMLDivElement>(null);
    const heartRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP animation for the heart
        if (heartRef.current) {
            gsap.to(heartRef.current, {
                scale: 1.2,
                duration: 0.8,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
            });
        }

        const videoTimer = setTimeout(() => {
            setShowVideo(false);
        }, 3000);

        const loadTimer = setTimeout(() => {
            if (loaderRef.current) {
                gsap.to(loaderRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => setIsLoading(false),
                });
            }
        }, 3500);

        return () => {
            clearTimeout(videoTimer);
            clearTimeout(loadTimer);
        };
    }, []);

    if (!isLoading) return null;

    return (
        <AnimatePresence>
            <motion.div
                ref={loaderRef}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center"
                style={{
                    background: 'linear-gradient(135deg, #FFF5F8 0%, #FFFFFF 100%)',
                }}
            >
                {showVideo ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                        <video
                            src="/loader.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-6">
                        <div ref={heartRef} className="text-pink-500">
                            <svg
                                width="80"
                                height="80"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <h2 className="font-fredoka text-3xl font-bold text-gray-800">Lovify</h2>
                            <p className="font-quicksand text-gray-600">Loading your love story...</p>
                        </div>
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
