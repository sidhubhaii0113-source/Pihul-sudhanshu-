import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Pin, HeartHandshake, CheckCircle2 } from "lucide-react";

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isAnniversary: boolean;
}

export default function Forever() {
  const [countdown, setCountdown] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isAnniversary: false,
  });

  // Keep track of which promises have been clicked/sealed with a heart stamp
  const [sealedPromises, setSealedPromises] = useState<Record<number, boolean>>({});

  useEffect(() => {
    // Target Date: 23 June 2027
    const targetDate = new Date("2027-06-23T00:00:00");

    const updateCountdown = () => {
      const now = new Date();
      const diffMs = targetDate.getTime() - now.getTime();

      if (diffMs <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isAnniversary: true });
        return;
      }

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds, isAnniversary: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const promises = [
    { id: 1, text: "I'll always respect you.", desc: "Your feelings, opinions, and choices will always matter to me more than anything." },
    { id: 2, text: "I'll always support you.", desc: "Whatever dreams you chase, I'll be your biggest fan and your strongest anchor." },
    { id: 3, text: "I'll always listen to you.", desc: "Whether it's your happiest gossip or your deepest worries, I am always here to hear." },
    { id: 4, text: "I'll always stay honest with you.", desc: "Pure trust is the bedrock of our story, and I promise total transparency, always." },
    { id: 5, text: "I'll always try to make you smile.", desc: "Your happiness is the goal of my day, and your beautiful laughter is my music." },
    { id: 6, text: "I'll always stand beside you.", desc: "In every high and every low, through storms and sunshine, I will hold your hand." },
  ];

  const handleSealPromise = (id: number) => {
    setSealedPromises((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const countdownUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <div className="relative w-full py-16 px-4 z-10 max-w-6xl mx-auto select-none">
      
      {/* 1. ANNIVERSARY COUNTDOWN PANEL */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-2 tracking-wide text-glow-red">
            Forever Starts Here <span className="inline-block animate-heartbeat text-red-500">❤️</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-stone-400 uppercase tracking-[0.2em] mt-1">
            Countdown to Our First Anniversary (23 June 2027)
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl glass-card-red border border-red-950/40 max-w-2xl w-full"
          >
            {countdown.isAnniversary ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-6"
              >
                <h3 className="font-script text-4xl md:text-5xl text-red-500 font-bold mb-4">
                  Happy 1st Anniversary My Love! ❤️
                </h3>
                <p className="font-sans text-stone-300">
                  One entire year of beautiful memories, laughs, growth and absolute pure love.
                </p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-4 gap-3 md:gap-6">
                {countdownUnits.map((unit, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <p className="font-serif text-2xl md:text-5xl font-extrabold text-white tracking-tight text-glow-red">
                      {unit.value.toString().padStart(2, "0")}
                    </p>
                    <div className="w-8 h-[1px] bg-red-900/30 my-2" />
                    <p className="font-mono text-[9px] md:text-xs font-semibold tracking-wider text-stone-400 uppercase">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* 2. INTERACTIVE PROMISE WALL */}
      <div className="mb-24">
        <div className="text-center mb-10">
          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-stone-200 tracking-wide flex items-center justify-center gap-2">
            <HeartHandshake className="w-6 h-6 text-red-500" /> My Promises To You
          </h3>
          <p className="font-sans text-xs text-stone-400 uppercase tracking-[0.2em] mt-1">
            Tap a note to seal our sacred commitment with a heart stamp
          </p>
        </div>

        {/* Post-it Notes / Scrap Paper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-2">
          {promises.map((promise, index) => {
            const isSealed = sealedPromises[promise.id];
            // Give each post-it sticky a unique light warm scrapbook rotation
            const rotateDeg = index % 3 === 0 ? -2 : index % 3 === 1 ? 1.5 : -1;
            
            return (
              <motion.div
                key={promise.id}
                initial={{ opacity: 0, y: 30, rotate: rotateDeg * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: rotateDeg }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  rotate: 0,
                  y: -5,
                  transition: { type: "spring", stiffness: 260, damping: 15 }
                }}
                onClick={() => handleSealPromise(promise.id)}
                className={`relative p-6 pb-8 rounded-sm polaroid-shadow cursor-pointer transition-all duration-300 select-none ${
                  isSealed 
                    ? "bg-[#fff2f3] border-[#ffccd1] shadow-inner" 
                    : "bg-[#fcfbf9] border-[#edeae1]"
                }`}
              >
                {/* Vintage tape pin at top center */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-red-950/20 rotate-[-8deg] border border-white/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-zinc-600 shadow-xs" />
                </div>

                <div className="flex flex-col h-full justify-between mt-2">
                  <div>
                    {/* Header line */}
                    <div className="flex items-center gap-1.5 mb-2.5">
                      <span className="text-red-700 text-sm">❤️</span>
                      <h4 className="font-serif text-lg font-bold text-stone-850 tracking-tight leading-tight">
                        {promise.text}
                      </h4>
                    </div>

                    {/* Description detail */}
                    <p className="font-handwritten text-xl leading-relaxed text-stone-700 font-semibold pl-4 text-justify">
                      {promise.desc}
                    </p>
                  </div>

                  {/* Stamp Area */}
                  <div className="mt-5 flex justify-between items-center pl-4">
                    <span className="font-mono text-[8px] font-bold text-stone-400 tracking-wider uppercase">
                      Commitment #{promise.id}
                    </span>

                    {/* Live Heart Stamp */}
                    <AnimatePresence>
                      {isSealed ? (
                        <motion.div
                          initial={{ scale: 3, opacity: 0, rotate: -45 }}
                          animate={{ scale: 1, opacity: 1, rotate: -15 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          className="text-red-600 font-bold font-script text-2xl flex items-center gap-1 drop-shadow-sm select-none"
                        >
                          <Heart className="w-5 h-5 fill-red-500 animate-pulse-glow" /> 
                          <span className="text-red-700 font-bold uppercase tracking-wider text-xs border border-dashed border-red-500/40 p-1 rounded-xs">
                            Sealed
                          </span>
                        </motion.div>
                      ) : (
                        <span className="font-mono text-[9px] text-stone-400 hover:text-red-500 font-bold transition-colors uppercase tracking-widest flex items-center gap-1">
                          Click to seal
                        </span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Notebook paper line decoration */}
                <div className="absolute left-0 right-0 bottom-12 h-[1px] bg-dashed bg-[#ebdcb9] opacity-30" />
                <div className="absolute inset-0 rounded-sm pointer-events-none mix-blend-multiply opacity-[0.05] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 3. FINAL FULL-SCREEN ENDING */}
      <div 
        id="ending-screen" 
        className="relative min-h-[70vh] flex flex-col justify-center items-center py-16 px-4 text-center border-t border-red-950/30 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-red-900/10 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="relative max-w-3xl z-10 space-y-10"
        >
          {/* Heart icon */}
          <div className="flex justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="p-3.5 rounded-full bg-red-950/20 border border-red-500/10"
            >
              <Heart className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-[0_0_10px_rgba(179,0,0,0.7)]" />
            </motion.div>
          </div>

          <p className="font-serif text-2xl md:text-4xl text-stone-200 font-light tracking-wide leading-relaxed max-w-2xl mx-auto italic">
            "Out of all the people in the world, I am grateful that our paths crossed."
          </p>

          <div className="space-y-2">
            <h4 className="font-serif text-3xl md:text-5xl font-black text-white tracking-widest text-glow-red">
              ❤️ PIHUL & SUDHANSHU ❤️
            </h4>
            <p className="font-mono text-xs md:text-sm text-stone-400 font-semibold uppercase tracking-[0.4em] mt-3">
              23 June 2026 — Forever
            </p>
          </div>

          <div className="pt-6">
            <p className="font-handwritten text-2xl text-red-400 font-bold tracking-widest rotate-[-2deg]">
              I Love You Pihul, to the moon and back.
            </p>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
