'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';
import { FloatingHearts } from '@/components/landing';
import { StepIndicator, Button } from '@/components/ui';
import { DetailsForm, TemplateSelector } from '@/components/form';
import { ValentineData, DEFAULT_VALENTINE_DATA } from '@/types';
import { saveValentineData, getValentineData } from '@/lib/storage';

const STEPS = [
  { id: 1, title: 'Details' },
  { id: 2, title: 'Template' },
];

export default function CreatePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<ValentineData>(DEFAULT_VALENTINE_DATA);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = getValentineData();
    setData(savedData);
    setIsLoaded(true);
  }, []);

  // GSAP entrance animation
  useEffect(() => {
    if (isLoaded && headerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from(headerRef.current, {
          y: -30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      }, containerRef);

      return () => ctx.revert();
    }
  }, [isLoaded]);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      saveValentineData(data);
    }
  }, [data, isLoaded]);

  const updateData = (updates: Partial<ValentineData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const handleGenerate = () => {
    saveValentineData(data);
    router.push('/preview');
  };

  const handleStepChange = (newStep: number) => {
    // GSAP transition animation
    if (containerRef.current) {
      gsap.to('.form-content', {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
          setCurrentStep(newStep);
          gsap.fromTo('.form-content',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
          );
        },
      });
    } else {
      setCurrentStep(newStep);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-50 to-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Heart className="w-12 h-12 text-pink-500 fill-pink-500" />
        </motion.div>
      </div>
    );
  }

  return (
    <main ref={containerRef} className="relative min-h-screen py-8 px-4 bg-gradient-to-b from-pink-50 to-white">
      <FloatingHearts />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="flex items-center justify-between mb-8">
          <Link href="/">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>

          <h1 className="font-fredoka text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Create Your Video
          </h1>

          <div className="w-20" /> {/* Spacer for centering */}
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={STEPS} currentStep={currentStep} />

        {/* Form Content */}
        <div className="form-content">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <DetailsForm
                key="details"
                data={data}
                onUpdate={updateData}
                onNext={() => handleStepChange(2)}
              />
            )}

            {currentStep === 2 && (
              <TemplateSelector
                key="template"
                data={data}
                onUpdate={updateData}
                onBack={() => handleStepChange(1)}
                onGenerate={handleGenerate}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
