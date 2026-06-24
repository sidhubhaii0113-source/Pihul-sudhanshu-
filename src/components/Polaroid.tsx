import { motion } from "motion/react";

interface PolaroidProps {
  src: string;
  caption: string;
  date?: string;
  angle?: number;
  id?: string;
}

export default function Polaroid({ src, caption, date, angle = 0, id }: PolaroidProps) {
  // We'll use the angle for static rotation, but on hover we can animate to a straight/gently scaled up card
  return (
    <motion.div
      id={id || `polaroid-${caption.replace(/\s+/g, "-").toLowerCase()}`}
      className="relative p-3 pb-6 bg-[#fdfbf7] border border-[#f0ebe0] polaroid-shadow rounded-sm max-w-[280px] select-none cursor-pointer"
      style={{ rotate: angle }}
      whileHover={{
        scale: 1.05,
        rotate: angle * 0.3,
        y: -10,
        zIndex: 20,
        transition: { type: "spring", stiffness: 260, damping: 20 }
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
    >
      {/* Tape Effect at Top */}
      <div 
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/25 backdrop-blur-[1.5px] border border-white/30 rotate-[-4deg] shadow-sm pointer-events-none"
        style={{
          boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
          backgroundImage: "radial-gradient(rgba(0,0,0,0.02) 20%, transparent 20%)",
          backgroundSize: "4px 4px"
        }}
      />

      {/* Decorative metal pin head */}
      <div className="absolute -top-1 left-4 w-3.5 h-3.5 bg-red-800 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.3),inset_0_-1px_3px_rgba(0,0,0,0.5)] z-10">
        <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/60 rounded-full" />
      </div>

      {/* Inner Photo Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#111] border border-[#ede7d9] rounded-xs shadow-inner">
        <img
          src={src}
          alt={caption}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Handwriting Caption Area */}
      <div className="mt-4 text-center">
        <p className="font-handwritten text-[#3a2f1d] text-2xl font-bold tracking-wide leading-tight drop-shadow-[0.5px_0.5px_0_rgba(255,255,255,0.8)]">
          {caption}
        </p>
        {date && (
          <p className="font-mono text-[#7a6f5d] text-[10px] tracking-wider uppercase mt-1">
            {date}
          </p>
        )}
      </div>

      {/* Beautiful paper grain overlay */}
      <div className="absolute inset-0 rounded-sm pointer-events-none mix-blend-multiply opacity-[0.06] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:3px_3px]" />
    </motion.div>
  );
}
