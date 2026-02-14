'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  title: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center w-full mb-12">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{
                scale: currentStep === step.id ? 1.1 : 1,
              }}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center
                font-semibold transition-all duration-300 shadow-lg
                ${currentStep >= step.id
                  ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white'
                  : 'bg-white text-gray-400 border-2 border-gray-200'
                }
              `}
            >
              {currentStep > step.id ? (
                <Check className="w-6 h-6" />
              ) : (
                <span className="text-lg">{step.id}</span>
              )}
            </motion.div>
            <span className={`
              mt-2 text-sm font-semibold transition-colors
              ${currentStep >= step.id ? 'text-pink-600' : 'text-gray-400'}
            `}>
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`
              w-20 md:w-32 h-1 mx-3 rounded-full transition-all duration-500
              ${currentStep > step.id
                ? 'bg-gradient-to-r from-pink-500 to-pink-600'
                : 'bg-gray-200'
              }
            `} />
          )}
        </div>
      ))}
    </div>
  );
}
