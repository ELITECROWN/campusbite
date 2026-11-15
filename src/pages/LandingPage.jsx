import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, 
  LogIn,
  Sparkles,
  ChefHat
} from 'lucide-react';

const PUNCHLINES = [
  "Order Ahead, Pick Up Hot.",
  "Skip the Lines, Save 15 Mins.",
  "Collect with 4-Digit Token.",
  "Hot Meals, Zero Waiting."
];

export function LandingPage() {
  const { 
    currentUser, 
    setIsSignInOpen,
    navigate
  } = useApp();

  const [punchlineIndex, setPunchlineIndex] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPunchlineIndex((prev) => (prev + 1) % PUNCHLINES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Set video start timestamp to 10 seconds (skipping intro) and loop from 10s
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const START_TIME = 10; // 0:10 seconds

    const handleLoadedMetadata = () => {
      video.currentTime = START_TIME;
      video.play().catch(() => {});
    };

    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 0.5) {
        video.currentTime = START_TIME;
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);

    if (video.readyState >= 1) {
      if (video.currentTime < START_TIME) {
        video.currentTime = START_TIME;
      }
      video.play().catch(() => {});
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] min-h-[calc(100dvh-4rem)] lg:h-[calc(100vh-4rem)] overflow-hidden flex flex-col justify-between bg-white dark:bg-slate-900 transition-colors">
      
      {/* Background Drone Video (Crystal Clear, Zero Blur, starts from 0:10, zoomed to hide watermark) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-120 origin-center"
        >
          <source src="/campus-drone-bg.mp4#t=10" type="video/mp4" />
        </video>
        {/* Subtle, non-blurry cinematic dark scrim so video is 100% crisp and clearly visible */}
        <div className="absolute inset-0 bg-black/35 dark:bg-black/50 transition-colors" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
      </div>

      {/* Main Hero Container (Centered, Airy & Non-Scrolling) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-12 text-center space-y-6 sm:space-y-8">
        
        {/* Main Headline & Subtitle with Sleek Animations */}
        <div className="space-y-4 sm:space-y-5 max-w-2xl relative">
          
          {/* Animated Main Headline */}
          <h1 className="relative text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.2] sm:leading-[1.15] animate-fade-in-up drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)]">
            <span className="block mb-1 sm:mb-2">Skip the Food Court Queue.</span>
            <span className="inline-block relative overflow-hidden align-bottom">
              <span 
                key={punchlineIndex}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-300 animate-shimmer-text transition-all duration-500 ease-out transform drop-shadow-[0_3px_10px_rgba(0,0,0,0.8)]"
                style={{
                  animation: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both'
                }}
              >
                {PUNCHLINES[punchlineIndex]}
              </span>
            </span>
          </h1>
        </div>

        {/* Actions: Explore and (only if not signed in) Sign In */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 w-full max-w-sm sm:max-w-md animate-fade-in-up-delay-2">
          <a
            href="/student"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                e.preventDefault();
                navigate('/student');
              }
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center space-x-2.5 cursor-pointer ring-1 ring-white/20"
            title="Explore Food Court (Ctrl+click or right click to open in another tab)"
          >
            <Compass className="w-5 h-5" />
            <span>Explore</span>
          </a>

          {!currentUser?.isSignedIn && (
            <a
              href="/signin"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                  e.preventDefault();
                  setIsSignInOpen(true);
                }
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/95 hover:bg-white text-slate-800 font-bold text-base shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center space-x-2.5 cursor-pointer border border-white"
              title="Sign In (Ctrl+click or right click to open in another tab)"
            >
              <LogIn className="w-5 h-5" />
              <span>Sign In</span>
            </a>
          )}
        </div>

      </div>

    </div>
  );
}