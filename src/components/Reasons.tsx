import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, Smile, MessageCircleHeart } from "lucide-react";

interface Reason {
  id: number;
  title: string;
  emoji: string;
  shortDesc: string;
  longDesc: string;
  bgColor: string;
  textColor: string;
  tapeRotation: number;
}

export default function Reasons() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const reasonsList: Reason[] = [
    {
      id: 1,
      title: "Your Smile",
      emoji: "😊",
      shortDesc: "It brightens my entire world",
      longDesc: "Pihul, tumhari smile dekh kar lagta hai jaise duniya ki saari tension ek second mein khatam ho gayi ho. It's the brightest and most beautiful sight in the entire world, and I promise to do everything I can to keep that smile glowing forever.",
      bgColor: "bg-[#fff9e6] border-[#f5e6b3]",
      textColor: "text-amber-900",
      tapeRotation: -3,
    },
    {
      id: 2,
      title: "Your Caring Nature",
      emoji: "❤️",
      shortDesc: "The way you hold me in your heart",
      longDesc: "Jis tareeqe se tum meri parwah karti ho, meri choti choti baaton ka khyal rakhti ho... mujhe sach mein bahut special feel hota hai. Your warmth is my safest home, and I feel like the luckiest guy ever to be cared for by you.",
      bgColor: "bg-[#ffeef0] border-[#ffd1d7]",
      textColor: "text-rose-900",
      tapeRotation: 4,
    },
    {
      id: 3,
      title: "Your Honesty",
      emoji: "✨",
      shortDesc: "Beautiful transparency & trust",
      longDesc: "Hamare beech ki ye pure transparency aur tumhari honesty hi humein sabse alag banati hai. I can talk about anything with you without any fear or filter. Having this level of trust is the most premium feeling ever.",
      bgColor: "bg-[#f3f0ff] border-[#e2d5ff]",
      textColor: "text-indigo-900",
      tapeRotation: -2,
    },
    {
      id: 4,
      title: "Your Kind Heart",
      emoji: "🌹",
      shortDesc: "Pure, compassionate and lovely",
      longDesc: "Tum sabke liye kitni pure, selfless aur compassionate ho. Everyone around you gets warmed by your kindness. Your beautiful heart makes me fall for you more and more every single day.",
      bgColor: "bg-[#fff0f5] border-[#ffdae9]",
      textColor: "text-pink-900",
      tapeRotation: 3,
    },
    {
      id: 5,
      title: "Your Support",
      emoji: "🤍",
      shortDesc: "My ultimate pillar of strength",
      longDesc: "No matter what happens, knowing you believe in me is my biggest motivation. Tum mera sabse bada moral support ho. With you by my side, I feel like I can conquer any obstacle in life.",
      bgColor: "bg-[#f4fbf7] border-[#d8f3e5]",
      textColor: "text-teal-900",
      tapeRotation: -4,
    },
    {
      id: 6,
      title: "Your Presence",
      emoji: "💫",
      shortDesc: "Time stops when you are with me",
      longDesc: "Jab tum mere saath hoti ho, to waqt ka pata hi nahi chalta. Even simple silent moments feel incredibly warm, cozy, and comfortable with you. Your presence has a magical soothing effect on my soul.",
      bgColor: "bg-[#f0f9ff] border-[#cee8ff]",
      textColor: "text-sky-900",
      tapeRotation: 2,
    },
    {
      id: 7,
      title: "Your Personality",
      emoji: "❤️",
      shortDesc: "An absolute magical combination",
      longDesc: "Tum bilkul unique ho — cuteness, extreme maturity, fun and elegance ka ek perfect, magical combination. Your charm, wit, and how you carry yourself leaves me absolutely captivated.",
      bgColor: "bg-[#fff5f5] border-[#ffd6d6]",
      textColor: "text-red-950",
      tapeRotation: -3,
    },
    {
      id: 8,
      title: "Your Understanding",
      emoji: "🌷",
      shortDesc: "You know me better than anyone",
      longDesc: "Bina kahe bhi tum meri baaton ko aur mere khamosh dil ko samajh leti ho. It feels so simple, natural, and beautiful to just be myself around you. There's no pretending, just pure us.",
      bgColor: "bg-[#f9fef5] border-[#e2f7cf]",
      textColor: "text-lime-900",
      tapeRotation: 3,
    },
    {
      id: 9,
      title: "How You Make Me Feel",
      emoji: "✨",
      shortDesc: "Like the happiest boy alive",
      longDesc: "Mujhe lagta hai jaise main dunya ka sabse special aur prized insaan hoon jab tum mere saath hoti ho. You make my heart flutter with just a single text, and your voice makes everything beautiful.",
      bgColor: "bg-[#fffff0] border-[#fefeb3]",
      textColor: "text-yellow-950",
      tapeRotation: -2,
    },
    {
      id: 10,
      title: "Because You're You",
      emoji: "❤️",
      shortDesc: "Perfect just the way you are",
      longDesc: "No conditions, no filters, just you as you are. I wouldn't change a single thing about you, your cute laugh, or your habits because you're absolutely perfect for me. You are my dream come true.",
      bgColor: "bg-[#fff0fa] border-[#ffd1f0]",
      textColor: "text-purple-900",
      tapeRotation: 4,
    }
  ];

  return (
    <div className="relative w-full py-16 px-4 z-10 max-w-6xl mx-auto select-none">
      
      {/* Decorative scrap pieces titles */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block relative p-2"
        >
          {/* Handwritten Style Heading */}
          <h2 className="font-script text-4xl md:text-5xl text-red-500 font-bold mb-2 tracking-wide text-glow-red">
            Reasons Why I Chose You ❤️
          </h2>
          <p className="font-sans text-xs md:text-sm text-stone-400 uppercase tracking-[0.25em] mt-1">
            Tap on each scrapbook note to read its secret
          </p>
        </motion.div>
      </div>

      {/* Grid of Scrapbook Note Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 justify-center">
        {reasonsList.map((reason, index) => (
          <motion.div
            key={reason.id}
            id={`reason-card-${reason.id}`}
            initial={{ opacity: 0, y: 30, rotate: reason.tapeRotation * 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: reason.tapeRotation }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{
              scale: 1.08,
              rotate: 0,
              y: -8,
              zIndex: 10,
              transition: { type: "spring", stiffness: 300, damping: 15 }
            }}
            onClick={() => setSelectedId(reason.id)}
            className={`relative p-5 pb-6 rounded-md border cursor-pointer polaroid-shadow ${reason.bgColor} h-[180px] flex flex-col justify-between items-center`}
          >
            {/* Scrapbook Tape effect on top */}
            <div 
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-white/40 border border-white/60 shadow-xs pointer-events-none"
              style={{ transform: `rotate(${reason.tapeRotation * -1.5}deg)` }}
            />

            {/* Top Row: Mini heart or sticker decoration */}
            <div className="absolute top-1 right-2 opacity-20">
              <Heart className={`w-3.5 h-3.5 fill-current ${reason.textColor}`} />
            </div>

            {/* Centered Emoji */}
            <div className="text-3.5xl md:text-4xl mt-3">{reason.emoji}</div>

            {/* Reason Title */}
            <div className="text-center mt-2 flex-grow flex flex-col justify-center">
              <h3 className={`font-serif text-lg md:text-xl font-extrabold tracking-tight ${reason.textColor}`}>
                {reason.title}
              </h3>
              <p className={`font-handwritten text-sm opacity-70 mt-0.5 leading-tight ${reason.textColor}`}>
                {reason.shortDesc}
              </p>
            </div>

            {/* Hand-drawn Page Number */}
            <div className={`font-mono text-[9px] font-bold tracking-widest uppercase opacity-40 ${reason.textColor}`}>
              Note #{reason.id.toString().padStart(2, "0")}
            </div>

            {/* Subtle paper grain texture overlay */}
            <div className="absolute inset-0 rounded-md pointer-events-none mix-blend-multiply opacity-[0.06] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:3px_3px]" />
          </motion.div>
        ))}
      </div>

      {/* Pop-up dialog overlay with Framer Motion for full reason letters */}
      <AnimatePresence>
        {selectedId !== null && (() => {
          const item = reasonsList.find(r => r.id === selectedId)!;
          return (
            <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
              {/* Backing wash overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-[#050505]"
              />

              {/* Realistic scrapbook letter container */}
              <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
                className={`relative w-full max-w-lg p-8 md:p-10 rounded-2xl border-2 shadow-2xl overflow-hidden text-center polaroid-shadow ${item.bgColor}`}
              >
                {/* Vintage Scrapbook Pins */}
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-zinc-700 rounded-full border border-zinc-800 shadow-md">
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/40 rounded-full" />
                </div>

                {/* Notebook red margin lines on the left side */}
                <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-400/40 pointer-events-none" />

                {/* Big Floating Emoji background */}
                <div className="absolute right-4 bottom-4 opacity-10 text-9xl pointer-events-none">
                  {item.emoji}
                </div>

                {/* Main Content inside pop-up */}
                <div className="relative pl-4 z-10">
                  <p className={`font-mono text-[10px] font-bold uppercase tracking-[0.3em] opacity-50 ${item.textColor}`}>
                    SCRAPBOOK NOTE #{item.id.toString().padStart(2, "0")}
                  </p>

                  <h3 className={`font-serif text-3xl md:text-4xl font-extrabold mt-2 text-glow-red ${item.textColor}`}>
                    {item.title} {item.emoji}
                  </h3>

                  {/* Cute Separator */}
                  <div className="flex justify-center items-center gap-2 my-5">
                    <div className="w-12 h-[1px] bg-stone-300" />
                    <Heart className={`w-4 h-4 fill-current ${item.textColor} animate-heartbeat`} />
                    <div className="w-12 h-[1px] bg-stone-300" />
                  </div>

                  {/* Handwriting text description */}
                  <p className={`font-handwritten text-2xl md:text-3xl leading-relaxed text-justify px-2 md:px-4 ${item.textColor}`}>
                    "{item.longDesc}"
                  </p>

                  {/* Signed Sudhanshu */}
                  <p className={`font-script text-3xl text-right pr-4 mt-8 font-bold ${item.textColor}`}>
                    For my Pihul ❤️
                  </p>

                  {/* Close button */}
                  <div className="mt-8">
                    <button
                      onClick={() => setSelectedId(null)}
                      className="px-6 py-2 bg-stone-900 text-white rounded-full font-mono text-xs font-bold tracking-widest uppercase hover:bg-red-700 cursor-pointer transition-colors duration-300 shadow-md"
                    >
                      Close Note
                    </button>
                  </div>
                </div>

                {/* Paper texture overlay */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-multiply opacity-[0.06] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
