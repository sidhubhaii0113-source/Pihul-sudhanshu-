import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, ChevronDown } from "lucide-react";

interface TimeElapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const [timeElapsed, setTimeElapsed] = useState<TimeElapsed>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Relationship start date: 23 June 2026
    const startDate = new Date("2026-06-23T00:00:00");

    const updateCounter = () => {
      const now = new Date();
      const diffMs = now.getTime() - startDate.getTime();

      if (diffMs < 0) {
        setTimeElapsed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeElapsed({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  const counterItems = [
    { label: "Days Together", value: timeElapsed.days },
    { label: "Hours Together", value: timeElapsed.hours },
    { label: "Minutes Together", value: timeElapsed.minutes },
    { label: "Seconds Together", value: timeElapsed.seconds },
  ];

  return (
    <div 
      id="hero-section" 
      className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 py-16 text-center select-none"
    >
      {/* Glow Effect behind main header */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-red-950/20 blur-[120px] pointer-events-none z-0" />

      {/* Love Sparkles */}
      <div className="absolute inset-0 pointer-events-none radial-glow z-0" />

      {/* Main Content Area */}
      <div className="relative max-w-4xl w-full flex flex-col items-center z-10">
        
        {/* Animated Infinite Heartbeat Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: 1 }}
          transition={{
            scale: { repeat: Infinity, duration: 1.8, ease: "easeInOut" },
            opacity: { duration: 0.8 }
          }}
          className="mb-8"
        >
          <div className="relative p-4 rounded-full bg-red-950/40 border border-red-500/20 shadow-[0_0_30px_rgba(179,0,0,0.15)]">
            <Heart className="w-10 h-10 text-red-500 fill-red-500 drop-shadow-[0_0_10px_rgba(179,0,0,0.8)]" />
          </div>
        </motion.div>

        {/* Brand/Couple Title */}
        <motion.h1
          initial={{ letterSpacing: "0.1em", opacity: 0, y: -20 }}
          animate={{ letterSpacing: "0.25em", opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-8xl font-black text-white leading-none tracking-widest text-glow-red select-text"
        >
          PIHUL <span className="text-red-600 inline-block align-middle scale-90 mx-1 md:mx-4 animate-heartbeat">❤️</span> SUDHANSHU
        </motion.h1>

        {/* Romantic Tagline / Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 md:mt-8 font-sans text-stone-300 font-light text-base md:text-xl tracking-wider max-w-2xl px-4 leading-relaxed"
        >
          "The most beautiful chapter of my life started on{" "}
          <span className="font-semibold text-red-500 underline decoration-red-900/40 underline-offset-4 decoration-wavy">
            23 June 2026
          </span>
          ."
        </motion.p>

        {/* Live Relationship Counter Dashboard */}
        <div className="mt-12 md:mt-16 w-full max-w-3xl">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-2"
          >
            {counterItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1, type: "spring", stiffness: 120 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative overflow-hidden group p-5 md:p-6 rounded-2xl glass-card-red border border-red-950/50 hover:border-red-500/30 transition-all duration-300"
              >
                {/* Background decorative soft red glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating miniature hearts in cards */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-20 transition-opacity duration-300">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                </div>

                {/* Display Value */}
                <p className="font-serif text-3xl md:text-5xl font-bold text-white tracking-tight text-glow-red">
                  {item.value.toString().padStart(2, "0")}
                </p>

                {/* Separator Line */}
                <div className="w-10 h-[1.5px] bg-red-800/30 mx-auto my-3 group-hover:w-16 transition-all duration-500" />

                {/* Item Label */}
                <p className="font-mono text-xs md:text-sm font-semibold tracking-widest text-stone-400 uppercase group-hover:text-red-400 transition-colors duration-300 flex items-center justify-center gap-1.5">
                  <span className="text-red-700">❤️</span> {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Luxury CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-14"
        >
          <motion.button
            onClick={onExplore}
            whileHover={{ scale: 1.08, boxShadow: "0 0 35px rgba(179,0,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="relative px-8 py-4 bg-gradient-to-r from-red-950/80 via-[#B30000] to-red-950/80 hover:from-[#B30000] hover:to-red-900 border border-red-500/30 text-white rounded-full font-sans font-semibold text-sm tracking-[0.2em] uppercase cursor-pointer shadow-[0_0_20px_rgba(179,0,0,0.15)] transition-all duration-500 overflow-hidden group"
          >
            {/* Shimmer light reflection effect */}
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-25 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Open Our Story <Heart className="w-4 h-4 fill-white" />
            </span>
          </motion.button>
        </motion.div>

        {/* Down Arrow Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="absolute -bottom-16 opacity-30 text-stone-400 hover:opacity-75 transition-opacity cursor-pointer flex flex-col items-center gap-1"
          onClick={onExplore}
        >
          <span className="font-mono text-[9px] tracking-widest uppercase">Scroll Down</span>
          <ChevronDown className="w-5 h-5 text-red-500" />
        </motion.div>

      </div>
    </div>
  );
}
