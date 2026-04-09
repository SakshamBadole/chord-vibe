"use client";

import { useEffect, useState, useRef } from "react";
import { Mic, MicOff } from "lucide-react";

export function Tuner() {
  const [isActive, setIsActive] = useState(false);
  const [note, setNote] = useState<string>("--");
  const [cents, setCents] = useState<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const rafIdRef = useRef<number>(0);

  const startTuner = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyzerRef.current = audioContextRef.current.createAnalyser();
      analyzerRef.current.fftSize = 2048;
      
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      sourceRef.current.connect(analyzerRef.current);
      
      setIsActive(true);
      updatePitch();
    } catch (err) {
      console.error("Microphone access denied", err);
    }
  };

  const stopTuner = () => {
    if (sourceRef.current) {
      sourceRef.current.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    cancelAnimationFrame(rafIdRef.current);
    setIsActive(false);
    setNote("--");
    setCents(0);
  };

  const updatePitch = () => {
    // Basic mockup for UI demonstration of tuner
    // In a real app, YIN or auto-correlation algorithm would be used here on analyzerRef data
    const mockNotes = ["E", "A", "D", "G", "B", "E"];
    const randomNote = mockNotes[Math.floor(Math.random() * mockNotes.length)];
    const randomCents = Math.floor(Math.random() * 100) - 50; // -50 to +50
    
    setNote(randomNote);
    setCents(randomCents);
    
    // Simulate real-time updates slowly for the mock
    setTimeout(() => {
      if (isActive) {
        rafIdRef.current = requestAnimationFrame(updatePitch);
      }
    }, 500);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isActive) stopTuner();
    };
  }, [isActive]);

  const isPerfect = Math.abs(cents) < 5;

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col items-center max-w-sm w-full mx-auto">
      <h2 className="text-2xl font-bold mb-8">Guitar Tuner</h2>
      
      <div className="relative w-48 h-48 rounded-full border-4 flex items-center justify-center mb-8 transition-colors duration-300
        ${isActive ? (isPerfect ? 'border-green-500' : 'border-purple-500') : 'border-neutral-300 dark:border-neutral-700'}"
        style={{ borderColor: isActive ? (isPerfect ? '#22c55e' : '#a855f7') : undefined }}
      >
        <div className="text-6xl font-bold">{note}</div>
        {isActive && (
          <div className="absolute bottom-4 text-sm font-medium">
            {cents > 0 ? `+${cents}` : cents}
          </div>
        )}
      </div>

      <div className="w-full h-8 bg-neutral-100 dark:bg-neutral-800 rounded-full relative overflow-hidden mb-8 shadow-inner">
        {/* Center line */}
        <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-neutral-400 z-10 -translate-x-1/2"></div>
        {/* Pitch indicator */}
        {isActive && (
          <div 
            className={`absolute top-0 bottom-0 w-4 rounded-full transition-all duration-200 -translate-x-1/2 ${isPerfect ? 'bg-green-500' : 'bg-purple-500'}`}
            style={{ left: `${50 + (cents / 50) * 50}%` }}
          />
        )}
      </div>

      <button
        onClick={isActive ? stopTuner : startTuner}
        className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition
          ${isActive ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
      >
        {isActive ? <MicOff /> : <Mic />}
        {isActive ? 'Stop Tuner' : 'Start Tuner'}
      </button>
    </div>
  );
}
