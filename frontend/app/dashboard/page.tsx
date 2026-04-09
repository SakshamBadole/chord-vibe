"use client";

import { useEffect, useState } from "react";
import { AnimatedWelcome } from "@/components/AnimatedWelcome";
import { AudioRecorder } from "@/components/AudioRecorder";
import { UploadBox } from "@/components/UploadBox";
import { LyricsViewer } from "@/components/LyricsViewer";
import { Tuner } from "@/components/Tuner";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [username, setUsername] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const [songResult, setSongResult] = useState<any>(null);
  
  // Tabs: 'detect' | 'tuner'
  const [activeTab, setActiveTab] = useState<'detect' | 'tuner'>('detect');

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
      // Show welcome once per session
      if (!sessionStorage.getItem("welcomed")) {
        setShowWelcome(true);
        sessionStorage.setItem("welcomed", "true");
      }
    }
  }, []);

  const handleAudioUpload = async (fileOrBlob: File | Blob) => {
    // In a real app, this posts to FastAPI `/songs/detect` endpoint using FormData.
    // We simulate API response.
    console.log("Processing audio...");
    setTimeout(() => {
      setSongResult({
        title: "Wonderwall",
        artist: "Oasis",
        lyrics: "[Verse 1]\nToday is gonna be the day\nThat they're gonna throw it back to you\nBy now you should've somehow\nRealized what you gotta do\nI don't believe that anybody\nFeels the way I do about you now",
        chords: "Capo 2\n\n[Verse 1]\n  Em7     G          Dsus4         A7sus4\nToday is gonna be the day\n           Em7          G               Dsus4   A7sus4\nThat they're gonna throw it back to you\nEm7          G               Dsus4   A7sus4\nBy now you should've somehow\nEm7          G               Dsus4   A7sus4\nRealized what you gotta do\nC                D               Em7\nI don't believe that anybody\n                 C        D      Em7\nFeels the way I do about you now",
        capo: "Capo 2",
        strumming: "D D U U D U"
      });
    }, 2000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] p-6 md:p-12 max-w-7xl mx-auto">
      {showWelcome && username && (
        <AnimatedWelcome username={username} onComplete={() => setShowWelcome(false)} />
      )}

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex bg-neutral-200 dark:bg-neutral-800 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('detect')}
            className={`px-4 py-2 rounded-md font-medium transition ${activeTab === 'detect' ? 'bg-white dark:bg-neutral-700 shadow-sm text-purple-600 dark:text-purple-400' : 'text-neutral-600 dark:text-neutral-400'}`}
          >
            Song Detection
          </button>
          <button 
            onClick={() => setActiveTab('tuner')}
            className={`px-4 py-2 rounded-md font-medium transition ${activeTab === 'tuner' ? 'bg-white dark:bg-neutral-700 shadow-sm text-purple-600 dark:text-purple-400' : 'text-neutral-600 dark:text-neutral-400'}`}
          >
            Guitar Tuner
          </button>
        </div>
      </div>

      {activeTab === 'detect' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8 flex flex-col items-center pt-8 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 bg-white dark:bg-neutral-900 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Record or Upload</h2>
            <AudioRecorder onRecordingComplete={handleAudioUpload} />
            <div className="w-full flex items-center gap-4 my-4">
              <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700"></div>
              <span className="text-neutral-400 text-sm">OR</span>
              <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700"></div>
            </div>
            <UploadBox onUpload={handleAudioUpload} />
          </div>

          <div className="lg:col-span-8">
            {songResult ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
                  <h2 className="text-3xl font-bold">{songResult.title}</h2>
                  <p className="text-xl opacity-90 mb-4">{songResult.artist}</p>
                  
                  <div className="flex gap-4">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium border border-white/30 text-white">
                      {songResult.capo}
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium border border-white/30 text-white">
                      Strumming: {songResult.strumming}
                    </span>
                  </div>
                </div>

                <LyricsViewer chords={songResult.chords} lyrics={songResult.lyrics} />
              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-3xl flex items-center justify-center text-neutral-400">
                <p>Record or upload a song to see lyrics and chords</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="pt-12">
          <Tuner />
        </motion.div>
      )}
    </div>
  );
}
