import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Volume2, VolumeX, Mail, BookOpen, Star, Sparkles, Home } from "lucide-react";

import HeartCanvas from "./components/HeartCanvas";
import Hero from "./components/Hero";
import DiaryPage from "./components/DiaryPage";
import OurStory from "./components/OurStory";
import Forever from "./components/Forever";

type SectionId = "home" | "letter" | "story" | "forever";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Unlocking Our Sacred Space...");
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isMuted, setIsMuted] = useState(true);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Loading text sequences for scrapbook feeling
  useEffect(() => {
    const textSequence = [
      "Gathering floating hearts...",
      "Perfuming pages with rose petals...",
      "A Letter from Sudhanshu is ready...",
      "Opening Pihul ❤️ Sudhanshu's Scrapbook..."
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < textSequence.length) {
        setLoadingText(textSequence[currentIdx]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setLoading(false);
      }
    }, 700);

    return () => clearInterval(interval);
  }, []);

  // Set up background romantic music (using SoundHelix Synth/Piano relaxing track)
  useEffect(() => {
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  // Update mute state on HTML Audio element
  useEffect(() => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((err) => {
          console.log("Audio play blocked by browser autoplay rules:", err);
          setIsMuted(true);
        });
      }
    }
  }, [isMuted]);

  // Scroll spy to highlight bottom navbar according to active viewport section
  useEffect(() => {
    const sections: { id: SectionId; el: HTMLElement | null }[] = [
      { id: "home", el: document.getElementById("hero-section") },
      { id: "letter", el: document.getElementById("love-letter-section") },
      { id: "story", el: document.getElementById("our-story-section") },
      { id: "forever", el: document.getElementById("ending-screen") },
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        if (section.el) {
          const top = section.el.offsetTop;
          const height = section.el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  const scrollToSection = (id: string, sectionId: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-red-900 selection:text-white">
      
      {/* 1. CINEMATIC PREMIUM LOADING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-center items-center select-none"
          >
            {/* Background red soft pulse glow */}
            <div className="absolute w-[250px] h-[250px] bg-red-900/10 rounded-full blur-[80px] animate-pulse-glow" />

            <div className="relative text-center max-w-sm px-6">
              
              {/* Spinning / Beating loader heart */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="mb-8 flex justify-center"
              >
                <div className="p-4 rounded-full bg-red-950/30 border border-red-500/20 shadow-[0_0_25px_rgba(179,0,0,0.3)]">
                  <Heart className="w-12 h-12 text-red-500 fill-red-500 drop-shadow-[0_0_12px_rgba(179,0,0,0.9)]" />
                </div>
              </motion.div>

              {/* Loader couples heading */}
              <h1 className="font-serif text-3xl font-extrabold tracking-[0.2em] text-white text-glow-red uppercase">
                Pihul <span className="text-red-600">❤️</span> Sudhanshu
              </h1>

              {/* Status sequence description */}
              <motion.p
                key={loadingText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="mt-4 font-handwritten text-xl text-stone-300 italic min-h-[30px]"
              >
                {loadingText}
              </motion.p>

              {/* Tiny romantic line */}
              <p className="mt-8 font-mono text-[9px] tracking-widest text-stone-500 uppercase">
                Est. 23 June 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN APPLICATION CONTENT */}
      {!loading && (
        <>
          {/* Beautiful performance-optimized floating canvas backdrop */}
          <HeartCanvas />

          {/* BACKGROUND TEXTURE FOR WHOLE SCRAPBOOK & IMMERSIVE GLOW */}
          <div className="absolute inset-0 z-0 opacity-40 immersive-ambient-glow filter blur-[100px] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none z-0" />

          {/* UPPER RIGHT GLOBAL CONTROLS (Romantic Music Player toggle) */}
          <div className="fixed top-6 right-6 z-40">
            <motion.button
              onClick={toggleMute}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3.5 rounded-full bg-black/45 backdrop-blur-md border border-white/5 text-stone-200 hover:text-red-400 cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(179,0,0,0.2)] transition-all duration-300"
              title={isMuted ? "Play Romantic Ambient Music" : "Mute Music"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <div className="relative flex items-center justify-center">
                  <Volume2 className="w-4 h-4 animate-pulse-glow text-red-500" />
                  {/* Miniature audio wave lines beating */}
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                </div>
              )}
            </motion.button>
          </div>

          {/* LOWER CENTER LUXURY DOCK BOTTOM NAVBAR */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-auto max-w-[90vw] z-40 px-2">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 18 }}
              className="px-6 py-3 rounded-full bg-black/60 backdrop-blur-xl border border-white/5 flex items-center justify-center gap-4 md:gap-6 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.8)]"
            >
              {[
                { id: "home", target: "hero-section", label: "Home", icon: Home },
                { id: "letter", target: "love-letter-section", label: "Letter", icon: Mail },
                { id: "story", target: "our-story-section", label: "Our Story", icon: BookOpen },
                { id: "forever", target: "ending-screen", label: "Forever", icon: Star },
              ].map((tab) => {
                const isActive = activeSection === tab.id;
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => scrollToSection(tab.target, tab.id as SectionId)}
                    className="relative px-3 py-1.5 flex flex-col items-center justify-center cursor-pointer group"
                  >
                    <Icon 
                      className={`w-4 h-4 transition-all duration-300 ${
                        isActive ? "text-red-500 scale-110 drop-shadow-[0_0_5px_rgba(255,50,50,0.6)]" : "text-stone-400 group-hover:text-stone-200 group-hover:scale-105"
                      }`} 
                    />
                    <span 
                      className={`font-mono text-[9px] tracking-widest mt-1 uppercase transition-colors duration-300 ${
                        isActive ? "text-red-500 font-bold" : "text-stone-400 group-hover:text-stone-200"
                      }`}
                    >
                      {tab.label}
                    </span>

                    {/* Active Bottom Glow bar */}
                    {isActive && (
                      <motion.div
                        layoutId="active-tab-indicator"
                        className="absolute bottom-0 w-6 h-[2px] bg-red-500 rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* PAGE MODULES */}
          <main className="relative z-10 space-y-16">
            {/* Page 1: Hero view */}
            <Hero onExplore={() => scrollToSection("love-letter-section", "letter")} />

            {/* Page 2: Love Letter diary page */}
            <div className="radial-glow py-10 md:py-16">
              <DiaryPage />
            </div>

            {/* Page 3: Our Story timeline & Reasons Why I Chose You cards */}
            <OurStory />

            {/* Page 4: Forever anniversary countdown, Promises sticky notes, final panel */}
            <Forever />
          </main>
        </>
      )}

    </div>
  );
}
