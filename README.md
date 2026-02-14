<div align="center">
  <img src="public/icon.svg" alt="Lovify Logo" width="120" height="120">
  
  # 💕 Lovify
  
  ### Create Cinematic Valentine's Love Stories
  
  *Transform your photos and messages into stunning AI-powered videos with your favorite music*
  
  [![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
</div>

---

## 🎯 What's This For?

**Lovify** is designed for people who want to impress their partners with beautiful, cinematic Valentine's videos but don't have video editing skills or expensive software. 

### Perfect For:
- 💝 Creating romantic Valentine's Day surprises
- 🎁 Making personalized anniversary gifts
- 💑 Expressing love in a unique, memorable way
- 📱 Sharing heartfelt moments on social media
- ✨ Anyone who wants professional-looking videos without the hassle

**No video editing experience needed!** Just upload a photo, write your message, choose a template, and let Lovify create magic in seconds.

---

## ✨ Features

- 🎨 **6 Beautiful Templates** - Romantic Rose, Floating Hearts, Pastel Love, Dark Cinematic, Confetti Celebration, and Slideshow Reveal
- 🎵 **3 Romantic Music Tracks** - Cherry Stained Fingers, Piano Valentine, and Cinematic Love
- 📸 **Photo Upload** - Add your loved one's photo to personalize the video
- 💌 **Custom Messages** - Write heartfelt messages up to 300 characters
- 🎬 **20-Second Videos** - Perfect length for social media sharing
- 📱 **Fully Responsive** - Works beautifully on desktop, tablet, and mobile
- 🎭 **GSAP Animations** - Smooth, professional transitions and effects
- 💾 **Instant Download** - Download your video in MP4 format
- 🎨 **Clean, Modern UI** - Beautiful pink-themed romantic design
- 🎯 **Random Closing Quotes** - 25+ romantic quotes to end your video

---

## 📦 Packages Used

| Package | Version | Purpose |
|---------|---------|---------|
| **next** | 16.1.6 | React framework for production-grade applications |
| **react** | 19.2.3 | UI library for building component-based interfaces |
| **react-dom** | 19.2.3 | React rendering for web browsers |
| **typescript** | ^5 | Type-safe JavaScript for better development experience |
| **tailwindcss** | ^4 | Utility-first CSS framework for rapid UI development |
| **framer-motion** | ^12.34.0 | Animation library for smooth transitions and effects |
| **gsap** | ^3.14.2 | Professional-grade animation library for complex animations |
| **lucide-react** | ^0.564.0 | Beautiful, consistent icon library |
| **@fontsource/fredoka** | ^5.2.10 | Fredoka font for headings and titles |
| **@fontsource/quicksand** | ^5.2.10 | Quicksand font for body text and content |

### Dev Dependencies
| Package | Purpose |
|---------|---------|
| **@tailwindcss/postcss** | PostCSS plugin for Tailwind CSS |
| **eslint** | Code linting and quality checks |
| **eslint-config-next** | ESLint configuration for Next.js |

---

## 📁 File Structure

```
valentine/
├── public/
│   ├── icon.svg                    # Lovify logo
│   ├── loader.mp4                  # Initial loading video
│   ├── outro.mp4                   # Transition video when navigating
│   └── music/
│       ├── kaazoom-cherry-stained-fingers-*.mp3
│       ├── paulyudin-piano-valentine-*.mp3
│       └── sonican-music-for-valentine-*.mp3
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with fonts and metadata
│   │   ├── page.tsx                # Homepage with Hero section
│   │   ├── globals.css             # Global styles and animations
│   │   ├── create/
│   │   │   └── page.tsx            # Video creation form (2 steps)
│   │   └── preview/
│   │       └── page.tsx            # Video generation and preview
│   │
│   ├── components/
│   │   ├── SiteLoader.tsx          # Initial site loading component
│   │   ├── landing/
│   │   │   ├── Hero.tsx            # Homepage hero section
│   │   │   ├── FloatingHearts.tsx  # Animated background hearts
│   │   │   └── index.ts            # Landing exports
│   │   ├── form/
│   │   │   ├── DetailsForm.tsx     # Step 1: User details input
│   │   │   ├── TemplateSelector.tsx # Step 2: Template selection
│   │   │   └── index.ts            # Form exports
│   │   └── ui/
│   │       ├── Button.tsx          # Reusable button component
│   │       ├── Card.tsx            # Card container component
│   │       ├── Input.tsx           # Text input component
│   │       ├── Textarea.tsx        # Textarea component
│   │       ├── StepIndicator.tsx   # Progress indicator
│   │       ├── OutroTransition.tsx # Outro video transition
│   │       └── index.ts            # UI exports
│   │
│   ├── lib/
│   │   ├── video-generator.ts      # Core video generation logic
│   │   └── storage.ts              # LocalStorage utilities
│   │
│   ├── data/
│   │   └── quotes.json             # 25+ romantic closing quotes
│   │
│   └── types/
│       └── index.ts                # TypeScript type definitions
│
├── package.json                    # Project dependencies
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.ts              # Tailwind CSS configuration
├── next.config.ts                  # Next.js configuration
└── README.md                       # This file
```

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/NobinSijo7T/Lovify.git
   cd Lovify
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:3000
   ```

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

---

## 🎨 How to Use

1. **Visit the Homepage** - Click "Create Your Video" button
2. **Enter Details** (Step 1)
   - Add your loved one's name
   - Add your name
   - Write a custom message (optional)
   - Upload a photo (optional, max 5MB)
   - Select background music
3. **Choose Template** (Step 2)
   - Pick from 6 beautiful templates
   - Preview your video
   - Click "Generate Video"
4. **Download & Share**
   - Wait 20 seconds for video generation
   - Preview your video
   - Download and share with your loved one! 💕

---

## 🎬 Video Generation Process

The video generator creates a 20-second cinematic video with:
- **0-5s**: Intro with Valentine's greeting
- **5-10s**: Photo display with animations
- **10-15s**: Custom message reveal
- **15-20s**: Random romantic closing quote

All rendered at **1080x1920 (9:16)** resolution, perfect for mobile viewing and Instagram Stories!

---

## 🎯 Key Technologies

- **Canvas API** - For video frame rendering
- **MediaRecorder API** - For video recording
- **Web Audio API** - For background music integration
- **GSAP Timeline** - For precise animation sequencing
- **LocalStorage** - For form data persistence
- **Framer Motion** - For UI animations and transitions

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💖 Made with Love

Created with ❤️ for making Valentine's Day special for everyone, regardless of their video editing skills.

**Share the love!** If you create a beautiful video with Lovify, tag us on social media! 

---

<div align="center">
  <strong>⭐ Star this repo if you found it helpful!</strong>
  
  [Report Bug](https://github.com/NobinSijo7T/Lovify/issues) · [Request Feature](https://github.com/NobinSijo7T/Lovify/issues)
</div>
