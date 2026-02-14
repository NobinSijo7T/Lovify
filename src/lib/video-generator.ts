import { ValentineData, TEMPLATES, MUSIC_OPTIONS } from '@/types';
import gsap from 'gsap';
import quotes from '@/data/quotes.json';

// Define slide duration and total video length
const TOTAL_DURATION = 20000; // 20 seconds total

export const downloadVideo = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

interface Particle {
    x: number;
    y: number;
    size: number;
    speedY: number;
    speedX: number;
    rotation: number;
    rotationSpeed: number;
    opacity: number;
    icon: string;
}

const createParticles = (count: number, canvasWidth: number, canvasHeight: number, templateId: string): Particle[] => {
    const particles: Particle[] = [];
    const icons = {
        'romantic-rose': ['🌹', '🥀', '✨'],
        'floating-hearts': ['❤️', '💕', '💗', '💖'],
        'pastel-love': ['🌸', '💮', '🧁'],
        'dark-cinematic': ['✨', '⭐', '🌟'],
        'confetti-celebration': ['🎉', '🎊', '🎈', '✨'],
        'slideshow-reveal': ['✨', '💫', '⚡']
    };
    const templateIcons = icons[templateId as keyof typeof icons] || ['✨'];

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            size: Math.random() * 20 + 10,
            speedY: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 1,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 2,
            opacity: Math.random() * 0.5 + 0.3,
            icon: templateIcons[Math.floor(Math.random() * templateIcons.length)]
        });
    }
    return particles;
};

export const generateVideo = async (
    data: ValentineData,
    onProgress: (progress: number) => void
): Promise<Blob> => {
    // 0. Pick a random quote
    const allQuotes = Object.values(quotes).flat();
    const closingQuote = allQuotes[Math.floor(Math.random() * allQuotes.length)];

    // 1. Preparation
    onProgress(10);
    const template = TEMPLATES.find(t => t.id === data.template) || TEMPLATES[0];

    // Background video generation removed (Bytez integration)
    let backgroundVideoUrl: string | null = null;

    onProgress(30);

    // 2. Setup Canvas and Recording
    const canvas = document.createElement('canvas');
    canvas.width = 1080; // Portrait mode resolution (9:16 approx or just HD)
    canvas.height = 1920;
    const ctx = canvas.getContext('2d')!;

    // Setup MediaRecorder
    const stream = canvas.captureStream(30); // 30 FPS

    // 3. Audio Setup
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const dest = audioContext.createMediaStreamDestination();
    const gainNode = audioContext.createGain();

    // Connect gain to destination (volume control)
    gainNode.connect(dest);

    // Fetch and prepare audio
    let sourceNode: AudioBufferSourceNode | null = null;

    const selectedMusic = MUSIC_OPTIONS.find(m => m.id === data.musicTrack) || MUSIC_OPTIONS[0];

    if (selectedMusic?.url) {
        try {
            console.log(`Fetching audio: ${selectedMusic.url}`);
            const response = await fetch(selectedMusic.url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

            sourceNode = audioContext.createBufferSource();
            sourceNode.buffer = audioBuffer;
            // Loop the audio for the duration of the video
            sourceNode.loop = true;
            sourceNode.connect(gainNode);

            // Set volume (0.5 for background music)
            gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
        } catch (error) {
            console.warn('Failed to load audio track:', error);
        }
    }

    // Add audio track to stream
    const audioTrack = dest.stream.getAudioTracks()[0];
    if (audioTrack) {
        stream.addTrack(audioTrack);
    }

    const chunks: BlobPart[] = [];

    // Helper to find supported mime type
    const getSupportedMimeType = () => {
        const types = [
            'video/mp4',
            'video/webm;codecs=vp9,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm'
        ];
        return types.find(type => MediaRecorder.isTypeSupported(type));
    };

    const mimeType = getSupportedMimeType();

    console.log(`Using mimeType: ${mimeType || 'default'}`);

    // If mimeType is undefined, MediaRecorder uses browser default
    const options = mimeType ? { mimeType } : undefined;
    const mediaRecorder = new MediaRecorder(stream, options);

    mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
    };

    // 4. Load Assets (Video, Image)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true; // We add our own audio

    if (backgroundVideoUrl) {
        video.src = backgroundVideoUrl;
        await new Promise((resolve, reject) => {
            video.onloadedmetadata = resolve;
            video.onerror = reject;
        }).catch(() => {
            console.warn('Failed to load generated video, using fallback');
            backgroundVideoUrl = null;
        });
    }

    // Load User Photo
    let userPhoto: HTMLImageElement | null = null;
    if (data.photo) {
        userPhoto = new Image();
        userPhoto.src = data.photo;
        await new Promise((resolve) => {
            userPhoto!.onload = resolve;
            userPhoto!.onerror = resolve; // Continue even if photo fails
        });
    }

    // GSAP Animation State (The Scene Graph)
    const scene = {
        intro: { opacity: 0, y: 50, scale: 0.8 },
        photo: { opacity: 0, scale: 0.5, rotation: 10, border: 0 },
        message: { opacity: 0, y: 100 },
        closing: { opacity: 0, scale: 0.9, y: 20 },
        particles: createParticles(50, canvas.width, canvas.height, template.id)
    };

    // Construct GSAP Timeline
    const tl = gsap.timeline({ paused: true });

    // 0-5s: Intro
    tl.to(scene.intro, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "back.out(1.7)" }, 0.5)
        .to(scene.intro, { opacity: 0, y: -50, duration: 1, ease: "power2.in" }, 4.0);

    // 5-10s: Photo
    tl.to(scene.photo, { opacity: 1, scale: 1, rotation: 0, border: 20, duration: 2, ease: "elastic.out(1, 0.5)" }, 5.0)
        .to(scene.photo, { scale: 1.05, duration: 3, ease: "sine.inOut", yoyo: true, repeat: 1 }, 7.0)
        .to(scene.photo, { opacity: 0, scale: 0.8, rotation: -10, duration: 1, ease: "power2.in" }, 9.5);

    // 10-15s: Message
    tl.to(scene.message, { opacity: 1, y: 0, duration: 2, ease: "power3.out" }, 10.0)
        .to(scene.message, { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, 14.0);

    // 15-20s: Closing Quote
    tl.to(scene.closing, { opacity: 1, scale: 1, y: 0, duration: 2, ease: "power2.out" }, 15.0);

    // 5. Start Recording and Animation Loop
    return new Promise((resolve, reject) => {
        mediaRecorder.onstop = () => {
            const blob = new Blob(chunks, { type: mimeType || mediaRecorder.mimeType });
            // Clean up
            if (sourceNode) {
                try { sourceNode.stop(); } catch (e) { }
            }
            audioContext.close();
            // Kill GSAP timeline to free memory
            tl.kill();
            resolve(blob);
        };

        mediaRecorder.start();
        if (sourceNode) sourceNode.start();
        if (backgroundVideoUrl) {
            video.play().catch(e => {
                console.warn('Background video playback failed, using fallback:', e);
                backgroundVideoUrl = null;
            });
        }

        let startTime = performance.now();

        const animate = (time: number) => {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / TOTAL_DURATION, 1);

            // Sync GSAP timeline to elapsed time
            tl.seek(elapsed / 1000); // GSAP uses seconds

            onProgress(30 + (progress * 70)); // Scale progress from 30% to 100%

            // Clear Screen / Draw Background
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (backgroundVideoUrl) {
                // Draw video cover
                const scale = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
                const x = (canvas.width - video.videoWidth * scale) / 2;
                const y = (canvas.height - video.videoHeight * scale) / 2;
                ctx.drawImage(video, x, y, video.videoWidth * scale, video.videoHeight * scale);
            } else {
                // Fallback Gradient
                const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                gradient.addColorStop(0, template.primaryColor);
                gradient.addColorStop(1, template.secondaryColor);
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            // Draw Particles (Themed Confetti)
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            scene.particles.forEach(p => {
                // Update position
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;

                // Reset if out of bounds
                if (p.y > canvas.height) {
                    p.y = -50;
                    p.x = Math.random() * canvas.width;
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = p.opacity;
                ctx.font = `${p.size}px serif`;
                ctx.fillText(p.icon, 0, 0);
                ctx.restore();
            });

            // Draw Scene Elements based on GSAP State
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            // Intro Text
            if (scene.intro.opacity > 0) {
                ctx.save();
                ctx.globalAlpha = scene.intro.opacity;
                ctx.translate(centerX, centerY + scene.intro.y);
                ctx.scale(scene.intro.scale, scene.intro.scale);

                ctx.fillStyle = '#fff';
                ctx.font = 'bold 80px "Fredoka", sans-serif';
                ctx.fillText("Happy Valentine's Day", 0, -50);

                ctx.font = '60px "Fredoka", sans-serif';
                ctx.fillText(data.lovedOneName, 0, 50);
                ctx.restore();
            }

            // Photo
            if (scene.photo.opacity > 0) {
                ctx.save();
                ctx.globalAlpha = scene.photo.opacity;
                ctx.translate(centerX, centerY);
                ctx.rotate((scene.photo.rotation * Math.PI) / 180);
                ctx.scale(scene.photo.scale, scene.photo.scale);

                if (userPhoto) {
                    const size = 600;
                    // Clip Circle
                    ctx.beginPath();
                    ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
                    ctx.closePath();
                    ctx.clip();

                    ctx.drawImage(userPhoto, -size / 2, -size / 2, size, size);

                    // Border (animated width)
                    if (scene.photo.border > 0) {
                        ctx.strokeStyle = '#fff';
                        ctx.lineWidth = scene.photo.border;
                        ctx.stroke();
                    }
                } else {
                    // Fallback
                    ctx.fillStyle = '#fff';
                    ctx.font = '150px serif';
                    ctx.fillText("❤️", 0, 0);
                }
                ctx.restore();
            }

            // Message
            if (scene.message.opacity > 0) {
                ctx.save();
                ctx.globalAlpha = scene.message.opacity;
                ctx.translate(centerX, centerY + scene.message.y);

                ctx.fillStyle = '#fff';
                // Wrap text
                const text = data.customMessage || "I Love You!";
                ctx.font = '50px "Quicksand", sans-serif';
                wrapText(ctx, text, 0, -100, 800, 70);

                ctx.font = '40px "Quicksand", sans-serif';
                ctx.fillText(`With love, ${data.senderName}`, 0, 200);
                ctx.restore();
            }

            // Closing Quote
            if (scene.closing.opacity > 0) {
                ctx.save();
                ctx.globalAlpha = scene.closing.opacity;
                ctx.translate(centerX, centerY + scene.closing.y);
                ctx.scale(scene.closing.scale, scene.closing.scale);

                ctx.fillStyle = '#fff';
                ctx.font = '50px "Quicksand", sans-serif';
                wrapText(ctx, closingQuote, 0, 0, 900, 70);

                // Add a small heart below the quote
                ctx.font = '60px serif';
                ctx.fillText("❤️", 0, 150);

                ctx.restore();
            }


            if (elapsed < TOTAL_DURATION) {
                requestAnimationFrame(animate);
            } else {
                mediaRecorder.stop();
            }
        };

        requestAnimationFrame(animate);
    });
};

// Helper for wrapping text
function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n] + ' ';
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, currentY);
}
