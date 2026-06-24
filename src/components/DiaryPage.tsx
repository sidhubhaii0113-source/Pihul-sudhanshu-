import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Pin, Send, Trash2 } from "lucide-react";

export default function DiaryPage() {
  const [replyText, setReplyText] = useState("");
  const [savedReply, setSavedReply] = useState("");

  useEffect(() => {
    const localVal = localStorage.getItem("pihul_reply");
    if (localVal) {
      setSavedReply(localVal);
    }
  }, []);

  const handleSaveReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    localStorage.setItem("pihul_reply", replyText);
    setSavedReply(replyText);
    setReplyText("");
  };

  const handleDeleteReply = () => {
    localStorage.removeItem("pihul_reply");
    setSavedReply("");
  };

  const letters = [
    { text: "Dear Pihul,", type: "salutation" },
    { text: "Kal se hamari story officially start hui hai, aur sach bolu to abhi bhi mujhe yakeen nahi hota ki tum meri ho.", type: "body" },
    { text: "Hamari journey abhi bas shuru hui hai, lekin main chahta hoon ki har naya din tumhare liye ek special memory ban jaye.", type: "body" },
    { text: "Main perfect nahi hoon, mistakes bhi hongi, par ek baat ka promise hai — main hamesha tumhari respect karunga, tumhari feelings ko samajhne ki koshish karunga, aur har situation mein tumhare saath khada rahunga.", type: "body", highlight: true },
    { text: "Tumhari smile mere din ko better bana deti hai aur tumhara naam hi mere face par smile le aata hai.", type: "body" },
    { text: "23 June 2026 sirf ek date nahi hai. Ye meri life ke sabse beautiful chapter ki beginning hai.", type: "body", highlight: true },
    { text: "Thank you for choosing me.", type: "body" },
    { text: "Forever Yours,", type: "valediction" },
    { text: "Sudhanshu ❤️", type: "signature" }
  ];

  return (
    <div 
      id="love-letter-section" 
      className="relative w-full max-w-4xl mx-auto px-4 py-12 md:py-16 z-10 space-y-12"
    >
      <div className="relative">
        {/* Notebook Outer Shadow & Backing */}
        <div className="absolute inset-0 bg-[#ebd9be] rounded-2xl rotate-1 opacity-80 translate-y-2 translate-x-1 blur-sm pointer-events-none" />
        <div className="absolute inset-0 bg-[#0f0e0d] rounded-2xl border border-white/5 pointer-events-none" />

        {/* Main Journal Page */}
        <div className="relative bg-[#faf8f2] rounded-2xl border border-[#ebdcb9] shadow-2xl overflow-hidden pl-10 md:pl-16 pr-6 md:pr-10 py-10 md:py-14 select-none">
          
          {/* Binder Rings / Spiral Binding Left Edge */}
          <div className="absolute left-3 md:left-5 top-0 bottom-0 flex flex-col justify-around py-6 pointer-events-none z-20">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="relative flex items-center">
                {/* The punched page hole */}
                <div className="w-3.5 h-3.5 bg-zinc-800 rounded-full border border-zinc-900 shadow-inner" />
                {/* The metal spiral wire */}
                <div 
                  className="absolute left-1/2 -translate-x-1/2 w-8 h-4 border-2 border-zinc-400 rounded-full"
                  style={{
                    background: "linear-gradient(to bottom, #d1d5db, #9ca3af, #4b5563)",
                    boxShadow: "-2px 2px 4px rgba(0,0,0,0.3)",
                    transform: "rotate(25deg)"
                  }}
                />
              </div>
            ))}
          </div>

          {/* Lined paper margin line (red) */}
          <div className="absolute left-10 md:left-14 top-0 bottom-0 w-[1.5px] bg-red-400/50 pointer-events-none z-10" />

          {/* Handwritten text content */}
          <div className="relative font-handwritten text-[#3a2f1d] leading-loose text-lg md:text-xl md:leading-[2.2rem] pl-2">
            
            {/* Header Title */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8 pl-1 md:pl-2"
            >
              <h2 className="font-script text-4xl md:text-5xl text-red-800 tracking-wide font-bold inline-block border-b border-red-200 pb-1">
                A Letter For Pihul <span className="inline-block animate-heartbeat text-red-600">❤️</span>
              </h2>
            </motion.div>

            {/* Letter Paragraphs with Staggered Anim */}
            <div className="space-y-6">
              {letters.map((item, index) => {
                if (item.type === "salutation") {
                  return (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="font-bold text-2xl text-[#2a2010]"
                    >
                      {item.text}
                    </motion.p>
                  );
                }

                if (item.type === "valediction") {
                  return (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-right pr-6 md:pr-12 mt-10 font-medium italic text-lg text-amber-900"
                    >
                      {item.text}
                    </motion.p>
                  );
                }

                if (item.type === "signature") {
                  return (
                    <motion.p
                      key={index}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 150, damping: 15, delay: index * 0.1 }}
                      className="text-right pr-6 md:pr-12 font-script text-3xl md:text-4xl font-bold text-red-700 tracking-widest"
                    >
                      {item.text}
                    </motion.p>
                  );
                }

                // Body Paragraphs
                return (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`indent-6 md:indent-10 text-justify tracking-wide leading-relaxed font-semibold ${
                      item.highlight 
                        ? "text-red-900 bg-red-50/75 px-2 py-0.5 rounded-sm border-l-2 border-red-400" 
                        : "text-[#3e3423]"
                    }`}
                  >
                    {item.text}
                  </motion.p>
                );
              })}
            </div>

            {/* Diary Doodles and Scribbles */}
            <div className="absolute right-4 bottom-24 opacity-30 select-none pointer-events-none">
              <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-red-600 animate-pulse-glow">
                <path d="M50 85C50 85 85 55 85 32.5C85 20.1 74.9 10 62.5 10C55.1 10 48.6 13.6 44.5 19.1C40.4 13.6 33.9 10 26.5 10C14.1 10 4 20.1 4 32.5C4 55 39 85 39 85" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M35 50C35 50 42 45 50 50C58 55 65 50 65 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>

            <div className="absolute left-12 bottom-6 opacity-40 select-none pointer-events-none">
              <p className="font-handwritten text-sm text-red-600 font-bold tracking-widest rotate-[-5deg]">
                I Love You Pihul!
              </p>
            </div>

            {/* Jagged ripped paper bottom edge from design spec */}
            <div 
              className="absolute bottom-0 left-0 right-0 h-4 bg-[#EBE8E3] z-10" 
              style={{
                clipPath: "polygon(0% 100%, 5% 85%, 10% 100%, 15% 90%, 20% 100%, 25% 85%, 30% 100%, 35% 90%, 40% 100%, 45% 85%, 50% 100%, 55% 90%, 60% 100%, 65% 85%, 70% 100%, 75% 90%, 80% 100%, 85% 85%, 90% 100%, 95% 90%, 100% 100%)"
              }}
            />

          </div>

          {/* Paper Grain Texture Overlay */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none mix-blend-multiply opacity-[0.05] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
        </div>
      </div>

      {/* PIHUL'S INTERACTIVE REPLY NOTEBOARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-6">
        
        {/* Reply input sheet (designed like a smaller note block) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#fffdf5] border border-[#e8dfc7] p-6 rounded-xl polaroid-shadow"
        >
          {/* Small binder hole at top */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-stone-900 border border-stone-800 shadow-inner flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-stone-700 rounded-full" />
          </div>

          <h3 className="font-serif text-lg font-bold text-stone-800 mb-3 text-center mt-2 flex items-center justify-center gap-1.5">
            Leave a Reply 🌸
          </h3>

          <form onSubmit={handleSaveReply} className="space-y-4">
            <div className="relative">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your love thoughts, feelings, or a message here..."
                maxLength={400}
                className="w-full h-32 bg-[#FAF8F2] border border-[#e1dcd1] rounded-md p-3 font-handwritten text-lg leading-relaxed text-stone-800 focus:outline-none focus:ring-1 focus:ring-red-300 resize-none"
              />
              <div className="absolute right-2 bottom-2 font-mono text-[9px] text-stone-400">
                {replyText.length}/400
              </div>
            </div>

            <button
              type="submit"
              disabled={!replyText.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-red-950 via-[#B30000] to-red-950 hover:from-[#B30000] hover:to-red-900 text-white rounded-md font-sans font-bold text-xs tracking-widest uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" /> Pin My Reply 📌
            </button>
          </form>

          {/* Paper texture overlay */}
          <div className="absolute inset-0 rounded-xl pointer-events-none mix-blend-multiply opacity-[0.05] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
        </motion.div>

        {/* Pinned Reply Display sticky note */}
        <div className="relative min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {savedReply ? (
              <motion.div
                key="saved-reply"
                initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, rotate: -2, scale: 1 }}
                exit={{ opacity: 0, rotate: 6, scale: 0.9 }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                className="relative w-full bg-[#fcf5ff] border border-[#ebd6ff] p-6 pb-8 rounded-sm polaroid-shadow"
              >
                {/* Pinned visual decorator */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-15 flex flex-col items-center">
                  <Pin className="w-5 h-5 text-purple-700 fill-purple-700 -rotate-12" />
                </div>

                <div className="flex justify-between items-start border-b border-dashed border-purple-200 pb-2 mb-3 mt-1">
                  <h4 className="font-serif text-sm font-bold text-purple-950 tracking-wider flex items-center gap-1">
                    🌸 Pihul's Sticky Note
                  </h4>
                  <button
                    onClick={handleDeleteReply}
                    className="p-1 text-stone-400 hover:text-red-500 hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
                    title="Remove Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="font-handwritten text-xl leading-relaxed text-purple-950 font-semibold text-justify">
                  "{savedReply}"
                </p>

                <p className="font-script text-2xl text-right text-purple-800 font-bold mt-4 pr-2">
                  Forever Yours, Pihul ❤️
                </p>

                {/* Paper texture overlay */}
                <div className="absolute inset-0 rounded-sm pointer-events-none mix-blend-multiply opacity-[0.05] bg-[radial-gradient(rgba(0,0,0,0.15)_1px,transparent_1px)] [background-size:4px_4px]" />
              </motion.div>
            ) : (
              <motion.div
                key="empty-reply"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                className="text-center text-stone-500 max-w-xs font-sans text-xs uppercase tracking-widest border border-dashed border-stone-800 p-8 rounded-lg"
              >
                Your pinned thoughts will appear here once saved 🌸
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}

