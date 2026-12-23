import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, FastForward } from 'lucide-react';

interface IntroVideoOverlayProps {
  src: string;
  onFinish: () => void;
}

export function IntroVideoOverlay({ src, onFinish }: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientRef = useRef<HTMLVideoElement>(null);
  const hasDismissedRef = useRef(false);

  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismissIntro = useCallback(() => {
    if (hasDismissedRef.current) return;
    hasDismissedRef.current = true;

    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    const ambient = ambientRef.current;
    if (ambient) {
      ambient.pause();
    }

    setIsVisible(false);
  }, []);

  // Lock body scroll while overlay is active
  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  // Attempt immediate muted autoplay (compatible with browser policies)
  useEffect(() => {
    const video = videoRef.current;
    const ambient = ambientRef.current;
    if (!video) return;

    const startPlayback = async () => {
      try {
        video.muted = true;
        await video.play();
        if (ambient) {
          ambient.muted = true;
          ambient.play().catch(() => {
            // Ambient backdrop is decorative only
          });
        }
        setNeedsManualPlay(false);
      } catch {
        // Fallback if browser blocks autoplay completely
        setNeedsManualPlay(true);
      }
    };

    startPlayback();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Safety fallback so users are never stuck if playback stalls
    const safetyTimer = window.setTimeout(() => {
      if (video.paused && video.currentTime === 0) {
        setNeedsManualPlay(true);
      }
    }, 2500);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(safetyTimer);
    };
  }, [dismissIntro]);

  const handleToggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      try {
        await video.play();
        ambientRef.current?.play().catch(() => {});
        setNeedsManualPlay(false);
      } catch {
        // Ignore
      }
    }
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = false;
      setIsMuted(false);
      await video.play();
      ambientRef.current?.play().catch(() => {});
      setNeedsManualPlay(false);
    } catch {
      try {
        video.muted = true;
        setIsMuted(true);
        await video.play();
        ambientRef.current?.play().catch(() => {});
        setNeedsManualPlay(false);
      } catch {
        dismissIntro();
      }
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min((video.currentTime / video.duration) * 100, 100));
  };

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {isVisible && (
        <motion.div
          key="wildshark-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] bg-[#091626] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Video Opening Wildshark Muaythai"
        >
          {/* Ambient Blurred Backdrop for Widescreen Desktop Displays */}
          <video
            ref={ambientRef}
            src={src}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none select-none"
          />

          {/* Subtle Dark Navy & Crimson Radial Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, rgba(16,43,80,0.18) 0%, rgba(9,22,38,0.88) 78%, rgba(9,22,38,0.98) 100%)',
            }}
          />

          {/* Main 9:16 Opening Video (full frame visible on mobile & desktop) */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <video
              ref={videoRef}
              src={src}
              autoPlay
              muted
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={dismissIntro}
              onError={dismissIntro}
              className="w-full h-full max-w-full max-h-full object-contain shadow-[0_0_80px_rgba(0,0,0,0.8)] select-none"
            />
          </div>

          {/* Top Controls Bar: Sound Toggle & Skip Intro */}
          <div className="absolute top-0 inset-x-0 z-20 p-4 sm:p-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-2 bg-[#091626]/75 hover:bg-[#102B50] border border-white/25 text-white text-xs font-bold uppercase tracking-[0.14em] px-3.5 py-2.5 rounded-xs backdrop-blur-sm transition-colors cursor-pointer"
              aria-label={isMuted ? 'Aktifkan suara video opening' : 'Bisukan suara video opening'}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#E52535]" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span>Sound On</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={dismissIntro}
              className="inline-flex items-center gap-2 bg-[#E52535] hover:bg-[#c81d2c] text-white font-display font-bold uppercase tracking-wider text-sm px-4 sm:px-5 py-2.5 rounded-xs shadow-lg transition-colors cursor-pointer"
            >
              <span>Lewati Intro</span>
              <FastForward className="w-4 h-4" />
            </button>
          </div>

          {/* Manual Play Fallback Button (only if autoplay is blocked by browser) */}
          {needsManualPlay && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#091626]/55 backdrop-blur-xs gap-4">
              <button
                type="button"
                onClick={handleManualPlay}
                className="w-20 h-20 bg-[#E52535] hover:bg-[#c81d2c] text-white flex items-center justify-center rounded-full shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                aria-label="Putar video opening Wildshark Muaythai"
              >
                <Play className="w-9 h-9 fill-current ml-1" />
              </button>
              <p className="font-display text-lg uppercase tracking-widest text-white">
                Tap to Play Intro
              </p>
            </div>
          )}

          {/* Bottom Playback Progress Bar */}
          <div className="absolute bottom-0 inset-x-0 z-20 h-1 bg-white/15">
            <div
              className="h-full bg-[#E52535] transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
