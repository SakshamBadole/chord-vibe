"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function AnimatedWelcome({ username, onComplete }: { username: string, onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Web Speech API
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(`Welcome to Chord Vibe, ${username}`);
      msg.rate = 1.0;
      window.speechSynthesis.speak(msg);
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Wait for exit animation
    }, 3000);

    return () => clearTimeout(timer);
  }, [username, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
        >
          <motion.h1 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="text-5xl md:text-7xl font-bold bg-gradient-to-br from-purple-400 to-pink-600 bg-clip-text text-transparent"
          >
            Welcome, {username}
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
