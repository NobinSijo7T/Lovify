'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Play } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(titleRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.3,
      })
        .from(subtitleRef.current, {
          y: 40,
          opacity: 0,
          duration: 1,
        }, '-=0.6')
        .from(ctaRef.current, {
          y: 30,
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
        }, '-=0.4');

      // Floating animation for decorative elements
      gsap.to('.floating-heart', {
        y: -20,
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Decorative floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-heart absolute top-20 left-[10%] text-pink-200 opacity-20">
          <Heart className="w-16 h-16 fill-current" />
        </div>
        <div className="floating-heart absolute top-40 right-[15%] text-pink-300 opacity-15">
          <Heart className="w-12 h-12 fill-current" />
        </div>
        <div className="floating-heart absolute bottom-32 left-[20%] text-pink-200 opacity-10">
          <Heart className="w-20 h-20 fill-current" />
        </div>
        <div className="floating-heart absolute bottom-20 right-[10%] text-pink-300 opacity-20">
          <Heart className="w-14 h-14 fill-current" />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Main Title */}
        <h1
          ref={titleRef}
          className="font-fredoka text-7xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #FF6B9D 0%, #FF8FAB 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Lovify
        </h1>

        {/* Subtitle */}
        <h2
          ref={subtitleRef}
          className="font-quicksand text-2xl md:text-3xl lg:text-4xl text-gray-700 mb-4 font-light max-w-3xl mx-auto"
        >
          Create Cinematic{' '}
          <span className="relative inline-block font-semibold text-pink-600">
            Valentine's
            <Sparkles className="absolute -top-2 -right-6 w-5 h-5 text-yellow-400 animate-pulse" />
          </span>{' '}
          Love Stories
        </h2>

        <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto font-light">
          Transform your photos and messages into stunning AI-powered videos with your favorite music
        </p>

        {/* CTA Button */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/create">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-3">
              <Heart className="w-5 h-5 fill-current group-hover:animate-heart-beat" />
              Create Your Video
              <Play className="w-5 h-5 fill-current" />
            </button>
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {[
            { icon: '✨', text: '6 Beautiful Templates' },
            { icon: '🎵', text: 'Romantic Music' },
            { icon: '📱', text: 'Easy Sharing' },
          ].map((feature, index) => (
            <motion.div
              key={feature.text}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
              className="px-6 py-3 bg-white rounded-full shadow-md border border-pink-100 flex items-center gap-2"
            >
              <span className="text-2xl">{feature.icon}</span>
              <span className="text-gray-700 font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
