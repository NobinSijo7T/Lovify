export interface ValentineData {
  lovedOneName: string;
  senderName: string;
  customMessage: string;
  photo: string | null; // base64 encoded
  musicTrack: MusicTrack;
  template: TemplateType;
}

export type TemplateType =
  | 'romantic-rose'
  | 'floating-hearts'
  | 'pastel-love'
  | 'dark-cinematic'
  | 'confetti-celebration'
  | 'slideshow-reveal';

export interface Template {
  id: TemplateType;
  name: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  icon: string;
}

export type MusicTrack = string;

export interface MusicOption {
  id: MusicTrack;
  name: string;
  description: string;
  duration: string;
  url: string;
}

export const TEMPLATES: Template[] = [
  {
    id: 'romantic-rose',
    name: 'Romantic Rose',
    description: 'Elegant roses with soft petals falling',
    primaryColor: '#DC143C',
    secondaryColor: '#FFB6C1',
    icon: '🌹',
  },
  {
    id: 'floating-hearts',
    name: 'Floating Hearts',
    description: 'Cute hearts floating across the screen',
    primaryColor: '#FF69B4',
    secondaryColor: '#FFC0CB',
    icon: '💕',
  },
  {
    id: 'pastel-love',
    name: 'Soft Pastel Love',
    description: 'Gentle pastel colors with soft glow',
    primaryColor: '#FFB5BA',
    secondaryColor: '#FFEEF0',
    icon: '🌸',
  },
  {
    id: 'dark-cinematic',
    name: 'Dark Elegant',
    description: 'Cinematic dark theme with gold accents',
    primaryColor: '#1a1a2e',
    secondaryColor: '#FFD700',
    icon: '🖤',
  },
  {
    id: 'confetti-celebration',
    name: 'Confetti Celebration',
    description: 'Festive confetti explosion of love',
    primaryColor: '#FF1493',
    secondaryColor: '#FFD700',
    icon: '🎉',
  },
  {
    id: 'slideshow-reveal',
    name: 'Slideshow Reveal',
    description: 'Smooth transitions revealing your message',
    primaryColor: '#E91E63',
    secondaryColor: '#FFFFFF',
    icon: '✨',
  },
];

export const MUSIC_OPTIONS: MusicOption[] = [
  {
    id: 'cherry-stained-fingers',
    name: 'Cherry Stained Fingers',
    description: 'Female Vocal, Romantic',
    duration: '2:30',
    url: "/music/kaazoom-cherry-stained-fingers-valentinex27s-day-song-female-vocal-459988.mp3"
  },
  {
    id: 'piano-valentine',
    name: 'Piano Valentine',
    description: 'Wedding, Elegant',
    duration: '2:00',
    url: "/music/paulyudin-piano-valentine-wedding-164824.mp3"
  },
  {
    id: 'cinematic-love',
    name: 'Cinematic Love',
    description: 'Emotional, Soundtrack',
    duration: '3:15',
    url: "/music/sonican-music-for-valentine-cinematic-love-462815.mp3"
  },
];

export const DEFAULT_VALENTINE_DATA: ValentineData = {
  lovedOneName: '',
  senderName: '',
  customMessage: '',
  photo: null,
  musicTrack: 'piano-valentine',
  template: 'romantic-rose',
};
