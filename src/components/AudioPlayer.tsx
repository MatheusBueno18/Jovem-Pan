import React, { useState } from 'react';
import { Play, Pause, Volume2, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-jp-dark border-t-4 border-jp-red z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Info Section */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 bg-jp-gray rounded flex items-center justify-center overflow-hidden">
              <img 
                src="https://picsum.photos/seed/radio-cover/100/100" 
                alt="Program Cover" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-1 -right-1">
              <div className="bg-jp-red text-[10px] font-black px-1.5 py-0.5 rounded-sm pulsing-live text-white">
                AO VIVO
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <h4 className="text-white font-bold text-sm truncate uppercase tracking-tight">
              Jornal da Manhã
            </h4>
            <p className="text-gray-400 text-xs truncate">
              As principais notícias de Itapeva e região
            </p>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-jp-red hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            {isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
          </button>
          
          <div className="hidden sm:flex items-center gap-2 text-gray-400">
            <Volume2 className="w-5 h-5" />
            <div className="w-24 h-1 bg-jp-gray rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-jp-red"></div>
            </div>
          </div>
        </div>

        {/* Visualizer (Desktop Only) */}
        <div className="hidden lg:flex items-end gap-1 h-8">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                height: isPlaying ? [8, 24, 12, 32, 16] : 4
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.05,
                ease: "easeInOut"
              }}
              className="w-1 bg-jp-red/40 rounded-t-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
