'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Music, X, Image as ImageIcon, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { Input, Textarea, Button, Card } from '@/components/ui';
import { ValentineData, MUSIC_OPTIONS, MusicTrack } from '@/types';
import { convertFileToBase64 } from '@/lib/storage';

interface DetailsFormProps {
  data: ValentineData;
  onUpdate: (data: Partial<ValentineData>) => void;
  onNext: () => void;
}

export function DetailsForm({ data, onUpdate, onNext }: DetailsFormProps) {
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      const ctx = gsap.context(() => {
        gsap.from('.form-field', {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        });
      }, formRef);

      return () => ctx.revert();
    }
  }, []);

  const togglePreview = (url: string) => {
    if (playingTrack === url) {
      audioRef.current?.pause();
      setPlayingTrack(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play().catch(e => {
          console.warn('Preview playback failed:', e);
          setPlayingTrack(null);
        });
      }
      setPlayingTrack(url);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, photo: 'Photo must be less than 5MB' });
        return;
      }
      try {
        const base64 = await convertFileToBase64(file);
        onUpdate({ photo: base64 });
        setErrors({ ...errors, photo: '' });
      } catch {
        setErrors({ ...errors, photo: 'Failed to upload photo' });
      }
    }
  };

  const removePhoto = () => {
    onUpdate({ photo: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!data.lovedOneName.trim()) {
      newErrors.lovedOneName = "Please enter your loved one's name";
    }
    if (!data.senderName.trim()) {
      newErrors.senderName = 'Please enter your name';
    }
    if (data.customMessage.length > 300) {
      newErrors.customMessage = 'Message must be 300 characters or less';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      onNext();
    }
  };

  return (
    <div ref={formRef}>
      <audio ref={audioRef} onEnded={() => setPlayingTrack(null)} />

      <Card className="space-y-6">
        <h2 className="form-field font-fredoka text-3xl font-semibold text-gray-800 mb-6">
          Enter Details
        </h2>

        <div className="form-field">
          <Input
            label="Loved One's Name *"
            placeholder="Enter their name"
            value={data.lovedOneName}
            onChange={(e) => onUpdate({ lovedOneName: e.target.value })}
            error={errors.lovedOneName}
          />
        </div>

        <div className="form-field">
          <Input
            label="Your Name *"
            placeholder="Enter your name"
            value={data.senderName}
            onChange={(e) => onUpdate({ senderName: e.target.value })}
            error={errors.senderName}
          />
        </div>

        <div className="form-field">
          <Textarea
            label="Your Message"
            placeholder="Write a heartfelt message... (optional)"
            value={data.customMessage}
            onChange={(e) => onUpdate({ customMessage: e.target.value })}
            rows={4}
            maxLength={300}
            currentLength={data.customMessage.length}
            error={errors.customMessage}
          />
        </div>

        {/* Photo Upload */}
        <div className="form-field space-y-3">
          <label className="block text-sm font-semibold text-gray-700">
            Add a Photo (optional)
          </label>

          {data.photo ? (
            <div className="relative w-32 h-32 rounded-2xl overflow-hidden group">
              <img
                src={data.photo}
                alt="Uploaded"
                className="w-full h-full object-cover"
              />
              <button
                onClick={removePhoto}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full p-8 border-2 border-dashed border-pink-200 rounded-2xl
                hover:border-pink-400 hover:bg-pink-50 transition-all flex flex-col items-center gap-3
                bg-white group"
            >
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                <Upload className="w-8 h-8 text-pink-500" />
              </div>
              <div className="text-center">
                <span className="text-gray-700 font-medium block">Click to upload a photo</span>
                <span className="text-sm text-gray-500">Max 5MB (JPG, PNG)</span>
              </div>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          {errors.photo && (
            <p className="text-sm text-red-500">{errors.photo}</p>
          )}
        </div>

        {/* Music Selection */}
        <div className="form-field space-y-4">
          <label className="block text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Music className="w-5 h-5 text-pink-500" />
            Background Music
          </label>

          <div className="grid gap-3">
            {MUSIC_OPTIONS.map((track) => (
              <div
                key={track.id}
                className={`
                  relative p-4 rounded-xl transition-all flex items-center justify-between cursor-pointer
                  ${data.musicTrack === track.id
                    ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg scale-[1.02]'
                    : 'bg-white text-gray-700 hover:bg-pink-50 border border-pink-100 hover:border-pink-200'
                  }
                `}
              >
                <div
                  onClick={() => onUpdate({ musicTrack: track.id as MusicTrack })}
                  className="flex-1"
                >
                  <p className="font-semibold">{track.name}</p>
                  <p className={`text-sm ${data.musicTrack === track.id ? 'text-white/90' : 'text-gray-500'}`}>
                    {track.description}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePreview(track.url);
                  }}
                  className={`
                    ml-4 p-3 rounded-full transition-all
                    ${data.musicTrack === track.id
                      ? 'bg-white/20 hover:bg-white/30'
                      : 'bg-pink-100 hover:bg-pink-200'
                    }
                  `}
                >
                  {playingTrack === track.url ? (
                    <span className="text-xl">⏸️</span>
                  ) : (
                    <span className="text-xl">▶️</span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="form-field flex justify-end mt-6">
        <Button onClick={handleNext} size="lg">
          Next: Choose Template
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
