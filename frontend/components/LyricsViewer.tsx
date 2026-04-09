"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

export function LyricsViewer({ chords, lyrics }: { chords?: string, lyrics?: string }) {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isAutoScrolling && scrollContainerRef.current) {
      intervalId = setInterval(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop += 1;
        }
      }, 50); // Speed can be adjusted
    }
    return () => clearInterval(intervalId);
  }, [isAutoScrolling]);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-2xl shadow-xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center bg-neutral-50 dark:bg-neutral-900/50">
        <h3 className="font-bold text-lg">Chords & Lyrics</h3>
        <button 
          onClick={() => setIsAutoScrolling(!isAutoScrolling)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${isAutoScrolling ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-neutral-200 dark:bg-neutral-800'}`}
        >
          {isAutoScrolling ? <Pause size={16} /> : <Play size={16} />}
          {isAutoScrolling ? 'Stop Scroll' : 'Auto Scroll'}
        </button>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="p-6 overflow-y-auto h-[500px] scroll-smooth font-mono text-lg leading-loose"
      >
        {chords ? (
          <pre className="whitespace-pre-wrap font-mono text-neutral-800 dark:text-neutral-200">
            {chords}
          </pre>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-neutral-800 dark:text-neutral-200">
            {lyrics || "No lyrics available."}
          </pre>
        )}
      </div>
    </div>
  );
}
