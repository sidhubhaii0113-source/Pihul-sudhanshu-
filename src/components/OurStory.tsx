import { motion } from "motion/react";
import Polaroid from "./Polaroid";
import Reasons from "./Reasons";
import { Sparkles, Calendar, BookOpen, MapPin } from "lucide-react";

// Paths to our generated assets (from previous turn generate_image responses)
const silhouetteImg = "/src/assets/images/romantic_couple_silhouette_1782296724300.jpg";
const holdingHandsImg = "/src/assets/images/couple_holding_hands_1782296737938.jpg";

export default function OurStory() {
  return (
    <div 
      id="our-story-section" 
      className="relative w-full py-16 px-4 z-10 select-none max-w-6xl mx-auto"
    >
      {/* 1. SCRAPBOOK TIMELINE HEADER */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block relative"
        >
          <div className="absolute -top-6 -left-8 text-glow-red animate-pulse-glow">
            <Sparkles className="w-6 h-6 text-yellow-500" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-2 tracking-wide text-glow-red">
            Our Love Story <span className="inline-block animate-heartbeat text-red-500">❤️</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-stone-400 uppercase tracking-[0.2em] mt-1">
            Flipping through the pages of our beautiful scrapbook
          </p>
        </motion.div>
      </div>

      {/* 2. PREMIUM SCRAPBOOK TIMELINE ENTRY */}
      <div className="relative max-w-4xl mx-auto mb-20 pl-6 md:pl-0">
        
        {/* Timeline center line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-red-950/30 md:-translate-x-1/2 z-0" />

        {/* Timeline Entry 1: 23 June 2026 */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-16">
          
          {/* Left Block: Narrative Journal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 relative p-6 md:p-8 bg-[#FAF8F5] border border-[#e1dcd1] rounded-2xl polaroid-shadow flex flex-col justify-between"
          >
            {/* Scrapbook pin decoration at corner */}
            <div className="absolute -top-1.5 -left-1.5 z-10">
              <div className="w-4 h-4 bg-zinc-600 rounded-full border border-zinc-700 shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full" />
              </div>
            </div>

            {/* Custom Paper Tape Decoration */}
            <div className="absolute -top-3 right-6 w-16 h-5 bg-yellow-100/30 border border-yellow-200/40 rotate-[5deg] shadow-xs pointer-events-none" />

            <div className="space-y-4">
              {/* Event Date stamp */}
              <div className="flex items-center gap-1.5 text-red-700 font-semibold font-mono text-xs md:text-sm tracking-widest uppercase">
                <Calendar className="w-4 h-4" /> 23 June 2026
              </div>

              {/* Event Heading */}
              <h3 className="font-serif text-2xl md:text-3xl font-extrabold text-[#3a2f1d]">
                ❤️ The Day We Became Us
              </h3>

              {/* Event Narrative Body */}
              <p className="font-handwritten text-xl leading-relaxed text-[#4e4231] font-semibold text-justify">
                "Today our story officially started. Two completely different paths, guided by destiny, finally crossed. Kal se hamari story officially start hui hai, aur yeh meri life ka sabse magical, sabse special mod hai. I knew from the moment we started talking that you are the one I've been waiting for my entire life."
              </p>
            </div>

            {/* Event footer details */}
            <div className="mt-6 pt-4 border-t border-dashed border-[#e6decb] flex justify-between items-center text-xs text-stone-500 font-mono">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Page #01
              </span>
              <span className="flex items-center gap-1 text-red-700 font-bold">
                <MapPin className="w-3.5 h-3.5" /> Destination: Heart
              </span>
            </div>

            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-multiply opacity-[0.05] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
          </motion.div>

          {/* Timeline Center Bullet Pin */}
          <div className="absolute left-0 md:left-1/2 top-4 w-4 h-4 rounded-full bg-[#B30000] border-4 border-[#050505] md:-translate-x-1/2 z-10 shadow-[0_0_10px_#B30000]" />

          {/* Right Block: Polaroid photo of Silhouette */}
          <div className="order-1 md:order-2 flex justify-center md:pl-10">
            <Polaroid
              src={silhouetteImg}
              caption="The Day We Met ❤️"
              date="23 June 2026"
              angle={3}
            />
          </div>
        </div>

        {/* Timeline Entry 2: Future Placeholder */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          
          {/* Left Block: Polaroid of holding hands */}
          <div className="flex justify-center md:pr-10">
            <Polaroid
              src={holdingHandsImg}
              caption="Intertwined Hearts"
              date="Always & Forever"
              angle={-2}
            />
          </div>

          {/* Timeline Center Bullet Pin */}
          <div className="absolute left-0 md:left-1/2 top-4 w-4 h-4 rounded-full bg-stone-700 border-4 border-[#050505] md:-translate-x-1/2 z-10" />

          {/* Right Block: Future Narrative Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="relative p-8 bg-[#FAF8FAF2] border border-dashed border-[#cbd5e1]/40 rounded-2xl polaroid-shadow flex flex-col justify-center items-center text-center py-10"
          >
            {/* Scrapbook Tape Decoration */}
            <div className="absolute -top-3 left-10 w-16 h-5 bg-white/20 border border-white/30 rotate-[-5deg] shadow-xs pointer-events-none" />

            <div className="space-y-4">
              <span className="text-3xl animate-pulse-glow block">✨</span>
              
              <h4 className="font-serif text-xl md:text-2xl font-bold text-[#475569] tracking-wide">
                More Beautiful Memories Coming Soon...
              </h4>

              <p className="font-handwritten text-lg leading-relaxed text-[#64748b] max-w-xs font-semibold">
                "Our journal is just beginning. Every single day with you is a new page we'll write together with laughter, care, dreams, and endless love."
              </p>
            </div>

            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-multiply opacity-[0.04] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
          </motion.div>
        </div>

      </div>

      {/* 3. EMBED REASONS WHY I CHOSE YOU SECTION */}
      <div className="border-t border-red-950/20 pt-10">
        <Reasons />
      </div>

    </div>
  );
}
