import React, { useState, useRef, useCallback } from 'react';
import { BeforeAfterCase } from '../types';
import { ArrowLeftRight, CheckCircle2, User, Clock, Award } from 'lucide-react';

interface BeforeAfterSliderProps {
  item: BeforeAfterCase;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ item }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-sky-100 flex flex-col hover:shadow-xl transition-shadow">
      
      {/* Top Header */}
      <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/50">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#00BFFF] bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
            {item.category.toUpperCase()}
          </span>
          <h4 className="font-heading font-bold text-slate-800 text-lg mt-1">{item.title}</h4>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#00BFFF]" />
            <span>{item.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-[#00BFFF]" />
            <span>{item.patientAge} años</span>
          </div>
        </div>
      </div>

      {/* Interactive Image Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        className="relative w-full h-72 sm:h-80 select-none cursor-ew-resize overflow-hidden bg-slate-900"
      >
        {/* AFTER Image (Full background) */}
        <img
          src={item.afterImage}
          alt={`Después - ${item.title}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-emerald-600/90 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md backdrop-blur-xs flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>DESPUÉS (Resultado)</span>
        </div>

        {/* BEFORE Image (Clipped by slider position) */}
        <div
          className="absolute top-0 left-0 bottom-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={item.beforeImage}
            alt={`Antes - ${item.title}`}
            className="absolute top-0 left-0 h-full max-w-none object-cover"
            style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
          />
          <div className="absolute top-4 left-4 bg-slate-900/80 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md backdrop-blur-xs">
            ANTES
          </div>
        </div>

        {/* Divider Bar & Drag Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#005A9C] shadow-2xl border-2 border-[#00BFFF] flex items-center justify-center transform active:scale-110 transition-transform">
            <ArrowLeftRight className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Drag Helper Overlay Text */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/70 text-white text-[10px] font-semibold px-3 py-1 rounded-full backdrop-blur-md pointer-events-none">
          👈 Desliza para comparar 👉
        </div>
      </div>

      {/* Case Details */}
      <div className="p-5 space-y-3 bg-white">
        <p className="text-xs text-slate-600 leading-relaxed">
          {item.description}
        </p>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1 font-medium text-slate-700">
            <Award className="w-3.5 h-3.5 text-[#00BFFF]" />
            Tratado por: {item.doctorName}
          </span>
          <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            100% Éxito
          </span>
        </div>
      </div>

    </div>
  );
};
