'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RefreshCw, Heart, ArrowLeft, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import Link from 'next/link';
import { FloatingHearts } from '@/components/landing';
import { Button, Card, OutroTransition } from '@/components/ui';
import { ValentineData, DEFAULT_VALENTINE_DATA } from '@/types';
import { getValentineData, clearValentineData, revokeVideoUrl } from '@/lib/storage';
import { generateVideo, downloadVideo } from '@/lib/video-generator';

type GenerationState = 'idle' | 'generating' | 'complete' | 'error' | 'transitioning';

const LOVE_MESSAGES = [
  "Rendering Your Love Story... 💖",
  "Adding a sprinkle of magic... ✨",
  "Crafting your romantic message... 💕",
  "Almost there, love is in the air... 🌹",
  "Finalizing your Valentine's wish... 💘"
];

export default function PreviewPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<ValentineData>(DEFAULT_VALENTINE_DATA);
  const [generationState, setGenerationState] = useState<GenerationState>('idle');
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [outroMessage, setOutroMessage] = useState("Creating New Memories...");

  // GSAP animations for loader
  useEffect(() => {
    if (generationState === 'generating' && loaderRef.current) {
      const ctx = gsap.context(() => {
        gsap.to('.loader-heart', {
          scale: 1.2,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }, loaderRef);

      return () => ctx.revert();
    }
  }, [generationState]);

  // Load data and start generation on mount
  useEffect(() => {
    const savedData = getValentineData();
    if (!savedData.lovedOneName || !savedData.senderName) {
      router.push('/create');
      return;
    }
    setData(savedData);
    startGeneration(savedData);
  }, [router]);

  // Cycle through loading messages
  useEffect(() => {
    if (generationState === 'generating') {
      const interval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % LOVE_MESSAGES.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [generationState]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (videoUrl) {
        revokeVideoUrl(videoUrl);
      }
    };
  }, [videoUrl]);

  const startGeneration = async (valentineData: ValentineData) => {
    setGenerationState('generating');
    setProgress(0);

    try {
      const blob = await generateVideo(valentineData, (p) => {
        setProgress(p);
      });

      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setVideoBlob(blob);
      setGenerationState('complete');
      setShowConfetti(true);

      // Hide confetti after animation
      setTimeout(() => setShowConfetti(false), 3000);
    } catch (error) {
      console.error('Video generation failed:', error);
      setGenerationState('error');
    }
  };

  const handleDownload = () => {
    if (videoBlob) {
      downloadVideo(videoBlob, `lovify-${data.lovedOneName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.mp4`);
      // Show outro after a brief delay to let download start
      setTimeout(() => {
        setOutroMessage("Thank you for using Lovify! 💕");
      }, 500);
    }
  };

  const handleNavigation = (path: string, message: string = "Creating New Memories...") => {
    setOutroMessage(message);
    setGenerationState('transitioning');

    setTimeout(() => {
      if (videoUrl) {
        revokeVideoUrl(videoUrl);
      }
      clearValentineData();
      router.push(path);
    }, 3000);
  };

  const handleCreateAnother = () => {
    handleNavigation('/create', 'Creating New Memories...');
  };

  const handleBack = () => {
    handleNavigation('/', 'See you soon! 💖');
  };

  return (
    <main ref={containerRef} className="relative min-h-screen py-8 px-4 bg-gradient-to-b from-pink-50 to-white">
      <FloatingHearts />

      {/* Confetti celebration */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50"
          >
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: '50vw',
                  y: '50vh',
                  scale: 0,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: [0, 1, 0.5],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  ease: 'easeOut',
                }}
                className="absolute text-3xl"
              >
                {['💖', '💕', '✨', '🎉', '💘', '❤️'][Math.floor(Math.random() * 6)]}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Outro Transition */}
      <AnimatePresence>
        {generationState === 'transitioning' && (
          <OutroTransition message={outroMessage} />
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        {generationState !== 'transitioning' && (
          <div className="flex items-center justify-between mb-8">
            <Button variant="secondary" size="sm" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <h1 className="font-fredoka text-3xl md:text-4xl font-bold text-gray-800 text-center">
              {generationState === 'complete' ? 'Your Video is Ready!' : 'Creating Magic...'}
            </h1>

            <div className="w-20" />
          </div>
        )}

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {/* Generating State */}
          {generationState === 'generating' && (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={loaderRef}
            >
              <Card className="text-center py-16">
                {/* Animated Heart Loader */}
                <div className="loader-heart mb-8 text-pink-500">
                  <Heart className="w-24 h-24 fill-current mx-auto" />
                </div>

                {/* Loading message */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMessage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl text-gray-700 font-fredoka font-medium mb-8"
                  >
                    {LOVE_MESSAGES[currentMessage]}
                  </motion.p>
                </AnimatePresence>

                {/* Progress bar */}
                <div className="w-full max-w-md mx-auto bg-pink-100 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-pink-500 to-pink-600 rounded-full"
                  />
                </div>
                <p className="mt-3 text-sm text-gray-600 font-semibold">
                  {Math.round(progress)}% complete
                </p>
              </Card>
            </motion.div>
          )}

          {/* Complete State */}
          {generationState === 'complete' && videoUrl && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Video Preview */}
              <Card className="overflow-hidden p-0">
                <div className="aspect-[9/16] max-h-[600px] bg-black rounded-2xl overflow-hidden mx-auto">
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full h-full object-contain"
                  />
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch">
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="flex-1 sm:flex-initial sm:min-w-[250px]"
                >
                  <Download className="w-5 h-5" />
                  Download Video
                  <span className="ml-2">🎬</span>
                </Button>

                <Button
                  variant="outline"
                  onClick={handleCreateAnother}
                  size="lg"
                  className="flex-1 sm:flex-initial sm:min-w-[250px]"
                >
                  <RefreshCw className="w-5 h-5" />
                  Create Another Valentine
                </Button>
              </div>

              {/* Tips */}
              <Card className="bg-pink-50 border-pink-200">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-pink-500 flex-shrink-0 mt-1" />
                  <p className="text-sm text-gray-700">
                    <strong className="text-pink-600">Tip:</strong> Download the video first, then share it on WhatsApp or Instagram Stories!
                  </p>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Error State */}
          {generationState === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Card className="text-center py-16">
                <p className="text-6xl mb-6">😢</p>
                <h2 className="text-2xl font-fredoka font-semibold text-gray-800 mb-3">
                  Oops! Something went wrong
                </h2>
                <p className="text-gray-600 mb-8">
                  We couldn't generate your video. Please try again.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button
                    variant="secondary"
                    onClick={() => startGeneration(data)}
                  >
                    <RefreshCw className="w-5 h-5" />
                    Try Again
                  </Button>
                  <Link href="/create">
                    <Button>
                      Go Back
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
