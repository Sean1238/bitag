import React, { useState, useEffect } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { GraduationCap, Award, ChevronRight, ChevronLeft, ArrowRight, ShieldCheck, Wrench, Sparkles, BookOpen } from 'lucide-react';

interface HeroProps {
  onExplorePrograms: () => void;
  onOpenEnrollment: () => void;
  onOpenAbout: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExplorePrograms,
  onOpenEnrollment,
  onOpenAbout,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = SCHOOL_INFO.heroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="relative bg-emerald-950 text-white overflow-hidden">
      {/* Background Image Carousel with Overlay */}
      <div className="relative h-[580px] sm:h-[620px] md:h-[680px] w-full">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000"
            />
            {/* Dark Emerald Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-emerald-900/30" />
          </div>
        ))}

        {/* Hero Overlay Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-3xl space-y-6 pt-12">
            {/* Badge Ticker */}
            <div className="inline-flex items-center bg-amber-400/90 text-emerald-950 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg border border-amber-300">
              <Sparkles className="w-4 h-4 mr-2 text-emerald-950 animate-bounce" />
              <span>117 Years of Academic & Technical Excellence (Est. 1908)</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
                Ilocos Norte College of <span className="text-amber-400 underline decoration-amber-400/50">Arts and Trades</span>
              </h1>
              <p className="text-amber-300 text-lg sm:text-xl font-medium font-serif italic">
                "{SCHOOL_INFO.motto}"
              </p>
            </div>

            {/* Slide Description */}
            <p className="text-emerald-100 text-base sm:text-lg max-w-2xl leading-relaxed">
              {images[currentSlide].caption}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenEnrollment}
                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 text-sm sm:text-base font-extrabold px-6 py-3.5 rounded-xl shadow-xl hover:shadow-2xl flex items-center transform hover:-translate-y-0.5 transition-all"
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                Apply for Admission
              </button>

              <button
                onClick={onExplorePrograms}
                className="bg-emerald-800/80 hover:bg-emerald-700 text-white border-2 border-amber-400/80 text-sm sm:text-base font-bold px-6 py-3.5 rounded-xl backdrop-blur-md flex items-center transition-all"
              >
                <Wrench className="w-5 h-5 mr-2 text-amber-400" />
                Explore SHS & TESDA Strands
              </button>

              <button
                onClick={onOpenAbout}
                className="text-emerald-200 hover:text-amber-300 text-sm font-semibold flex items-center px-3 py-2 transition-colors"
              >
                Our 1908 History <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Quick Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-emerald-800/80 text-xs sm:text-sm">
              <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-lg p-3">
                <div className="text-amber-400 font-bold text-lg sm:text-xl">DepEd & TESDA</div>
                <div className="text-emerald-200 text-xs">Accredited Senior High & NC II</div>
              </div>
              <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-lg p-3">
                <div className="text-amber-400 font-bold text-lg sm:text-xl">TESDA NC II</div>
                <div className="text-emerald-200 text-xs">Certified Vocational Programs</div>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-emerald-900/60 backdrop-blur-sm border border-emerald-700/60 rounded-lg p-3">
                <div className="text-amber-400 font-bold text-lg sm:text-xl">100% Industry</div>
                <div className="text-emerald-200 text-xs">Practical Workshop Labs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slider Controls */}
        <div className="absolute bottom-6 right-6 z-30 flex items-center space-x-3 bg-emerald-950/80 p-2 rounded-full border border-emerald-700">
          <button
            onClick={prevSlide}
            className="p-2 text-white hover:text-amber-300 hover:bg-emerald-800 rounded-full transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex space-x-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-amber-400 w-6' : 'bg-emerald-700 hover:bg-emerald-500'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 text-white hover:text-amber-300 hover:bg-emerald-800 rounded-full transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Announcement Ticker Bar below Hero */}
      <div className="bg-amber-400 text-emerald-950 px-4 py-3 border-y border-amber-500 font-medium text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <span className="bg-emerald-950 text-amber-300 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider shrink-0">
              Official Announcement
            </span>
            <p className="truncate text-emerald-950 font-bold">
              AY 2025–2026 Registration open for STEM, TVL, HUMSS, ABM, and TESDA National Certificates (SMAW, Drafting, Culinary, Electronics, Dressmaking).
            </p>
          </div>
          <button
            onClick={onOpenEnrollment}
            className="hidden md:flex items-center text-xs font-extrabold text-emerald-950 underline hover:text-emerald-800 shrink-0 ml-4"
          >
            View Checklist & Requirements →
          </button>
        </div>
      </div>
    </section>
  );
};
