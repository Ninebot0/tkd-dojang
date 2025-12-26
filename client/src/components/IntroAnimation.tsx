import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function IntroAnimation() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide animation after it completes to allow interaction with the page
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#fcfbf9] pointer-events-none"
      >
        <div className="relative w-64 h-64 md:w-96 md:h-96">
          {/* SVG Stick Fighter - Head */}
          <motion.svg
            viewBox="0 0 200 200"
            className="w-full h-full absolute inset-0 stroke-black stroke-2 fill-none"
          >
            {/* Head */}
            <motion.circle
              cx="100" cy="50" r="15"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            
            {/* Body */}
            <motion.path
              d="M100 65 L100 120"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.4, ease: "easeOut" }}
            />

            {/* Arms - High block pose */}
            <motion.path
              d="M100 75 L60 60 L40 30"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            />
             <motion.path
              d="M100 75 L140 60 L160 30"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            />

            {/* Legs - Kicking pose */}
            <motion.path
              d="M100 120 L80 170" // Standing leg
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.9, ease: "easeOut" }}
            />
            
            {/* Kicking leg animation */}
            <motion.path
              d="M100 120 L130 110 L180 90" // Kick
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 1.1, type: "spring", stiffness: 200 }}
            />
            
            {/* Motion lines (Simulated brush stroke impact) */}
            <motion.path
              d="M185 85 L200 75 M185 95 L200 105"
              className="stroke-red-600 stroke-[3px]"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.1, delay: 1.4 }}
            />
          </motion.svg>

          {/* Watercolor splash effect appearing behind */}
          <motion.div
            className="absolute inset-0 bg-red-500/10 rounded-full blur-3xl -z-10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
           <motion.div
            className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl -z-10 translate-x-10 translate-y-10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          />
          
          <motion.div
             className="absolute bottom-10 left-0 right-0 text-center font-display text-4xl text-foreground"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 1.8 }}
          >
            US Taekwondo
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
