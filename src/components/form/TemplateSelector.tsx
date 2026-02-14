'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowLeft, Wand2 } from 'lucide-react';
import gsap from 'gsap';
import { Button, Card } from '@/components/ui';
import { TEMPLATES, TemplateType, ValentineData } from '@/types';

interface TemplateSelectorProps {
  data: ValentineData;
  onUpdate: (data: Partial<ValentineData>) => void;
  onBack: () => void;
  onGenerate: () => void;
}

export function TemplateSelector({ data, onUpdate, onBack, onGenerate }: TemplateSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from('.template-card', {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        });

        gsap.from('.preview-card', {
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: 0.3,
          ease: 'power2.out',
        });
      }, containerRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <div ref={containerRef} className="space-y-6">
      <Card>
        <h2 className="font-fredoka text-3xl font-semibold text-gray-800 mb-6">
          Choose Your Template
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEMPLATES.map((template, index) => (
            <motion.button
              key={template.id}
              className="template-card"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onUpdate({ template: template.id as TemplateType })}
            >
              <div
                className={`
                  relative p-6 rounded-2xl text-left transition-all duration-300
                  ${data.template === template.id
                    ? 'ring-4 ring-pink-400 shadow-xl bg-white'
                    : 'bg-white hover:shadow-lg border border-pink-100'
                  }
                `}
              >
                {/* Selection indicator */}
                {data.template === template.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Check className="w-5 h-5 text-white" />
                  </motion.div>
                )}

                {/* Template preview */}
                <div
                  className="w-full aspect-video rounded-xl mb-4 flex items-center justify-center overflow-hidden shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${template.primaryColor} 0%, ${template.secondaryColor} 100%)`,
                  }}
                >
                  <motion.span
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 3, -3, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl"
                  >
                    {template.icon}
                  </motion.span>
                </div>

                {/* Template info */}
                <h3 className="font-fredoka text-lg font-semibold text-gray-800 mb-1">
                  {template.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {template.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Preview panel */}
      <Card className="preview-card overflow-hidden">
        <h3 className="font-fredoka text-xl font-semibold text-gray-800 mb-4">Preview</h3>
        <div
          className="w-full aspect-[9/16] max-w-[280px] mx-auto rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${TEMPLATES.find(t => t.id === data.template)?.primaryColor || '#FF6B9D'} 0%, ${TEMPLATES.find(t => t.id === data.template)?.secondaryColor || '#FFB4D1'} 100%)`,
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            {TEMPLATES.find(t => t.id === data.template)?.icon || '💕'}
          </motion.span>

          {data.photo && (
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/50 mb-4 shadow-lg">
              <img src={data.photo} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}

          <p className="text-white font-fredoka text-2xl font-semibold mb-2 drop-shadow-lg">
            {data.lovedOneName || 'Your Love'}
          </p>

          <p className="text-white/95 text-sm line-clamp-3 mb-4 drop-shadow">
            {data.customMessage || 'Your heartfelt message will appear here...'}
          </p>

          <p className="text-white/90 text-xs drop-shadow">
            With love, {data.senderName || 'You'}
          </p>
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
          Back
        </Button>

        <Button onClick={onGenerate} size="lg">
          <Wand2 className="w-5 h-5" />
          Generate Video
          <span className="ml-1">✨</span>
        </Button>
      </div>
    </div>
  );
}
