'use client';

import { motion } from 'framer-motion';

interface OutroTransitionProps {
    message?: string;
}

export function OutroTransition({ message = "Creating New Memories..." }: OutroTransitionProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
            <div className="relative w-full h-full">
                <video
                    src="/outro.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-white font-fredoka text-2xl md:text-3xl animate-pulse px-4 text-center"
                    >
                        {message}
                    </motion.p>
                </div>
            </div>
        </motion.div>
    );
}
