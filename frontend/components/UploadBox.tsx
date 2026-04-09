"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { motion } from "framer-motion";

export function UploadBox({ onUpload }: { onUpload: (file: File) => void }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`relative w-full max-w-md p-10 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition
      ${dragActive ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20" : "border-neutral-300 dark:border-neutral-700 hover:border-purple-400"}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        accept="audio/mp3, audio/wav" 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
        onChange={handleChange}
      />
      <UploadCloud className="w-12 h-12 text-neutral-400 mb-4" />
      <h3 className="text-xl font-semibold mb-2">Upload Audio File</h3>
      <p className="text-neutral-500 dark:text-neutral-400 text-center text-sm">
        Drag & drop or click to upload<br />(MP3, WAV)
      </p>
    </motion.div>
  );
}
