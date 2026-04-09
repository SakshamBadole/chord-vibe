"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Music, Mic, Layers, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-[120px] dark:bg-purple-600/20" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl space-y-8"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white">
          The Ultimate <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
            Guitar Companion
          </span>
        </h1>
        
        <p className="text-xl text-neutral-600 dark:text-neutral-400">
          Upload an audio file or sing into your microphone. We'll instantly detect the song, fetch the lyrics and guitar chords, and even help you stay in tune.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link href="/signup" className="flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-xl font-bold text-lg hover:bg-purple-700 hover:scale-105 transition-all shadow-xl shadow-purple-600/30">
            Get Started Free <ArrowRight size={20} />
          </Link>
          <Link href="/login" className="px-8 py-4 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 rounded-xl font-bold text-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all shadow-xl">
            Sign In
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-5xl"
      >
        {[
          { icon: Mic, title: "Audio Recognition", desc: "Instantly identify songs using your microphone or audio files." },
          { icon: Layers, title: "Chords & Lyrics", desc: "Get synchronized lyrics with guitar chords and capo suggestions." },
          { icon: Music, title: "Real-time Tuner", desc: "Keep your guitar perfectly tuned with our precise online tuner." }
        ].map((feature, i) => (
          <div key={i} className="p-6 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 shadow-lg text-left">
            <feature.icon className="w-12 h-12 text-purple-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-neutral-600 dark:text-neutral-400">{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </main>
  );
}
