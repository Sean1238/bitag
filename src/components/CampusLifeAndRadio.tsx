import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/schoolData';
import { GalleryImage } from '../types';
import { ZoomIn, X, Building2, Wrench, GraduationCap, Award, ShieldCheck, CheckCircle } from 'lucide-react';

export const CampusLifeAndRadio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const facilityHighlights = [
    {
      title: "TESDA Workshop Laboratories",
      description: "State-of-the-art facilities for SMAW welding, technical drafting, EPAS electronics, food & beverage, bread & pastry, and garment design.",
      icon: Wrench,
    },
    {
      title: "Senior High Academic Wings",
      description: "Modern classrooms and specialized learning spaces for STEM, HUMSS, ABM, and TVL track students.",
      icon: Building2,
    },
    {
      title: "Guidance & Student Services",
      description: "Comprehensive student welfare, career placement counseling, and DepEd academic documentation desks.",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="py-16 bg-slate-900 text-white" id="radio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Campus Facilities Header Banner */}
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 rounded-3xl border-2 border-amber-400 p-6 sm:p-10 shadow-2xl mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-400 text-emerald-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-emerald-950" />
              <span>Institutional Facilities & Student Environment</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                INCAT Campus & <span className="text-amber-400 font-serif italic">Learning Environment</span>
              </h2>
              <p className="mt-2 text-emerald-200 text-sm sm:text-base max-w-3xl leading-relaxed">
                Located along P. Gomez Street in Laoag City, INCAT combines historic heritage with modern technical workshops, providing our students with an optimal environment for academic and practical skill mastery.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {facilityHighlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-emerald-950/80 border border-emerald-700/80 rounded-2xl p-5 backdrop-blur-md space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-emerald-200/90 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Campus Photo Gallery */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white">INCAT Campus & Facilities Showcase</h2>
            <p className="mt-2 text-emerald-200 text-sm">
              Explore our historic school grounds, specialized trade workshops, and administrative complex along P. Gomez St., Laoag City.
            </p>
          </div>

          {/* Gallery Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                onClick={() => setSelectedImage(img)}
                className="group relative bg-emerald-950 rounded-2xl overflow-hidden border-2 border-emerald-800 hover:border-amber-400 cursor-pointer shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  <div className="absolute top-3 right-3 bg-emerald-950/80 text-amber-300 p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-5 h-5" />
                  </div>

                  <span className="absolute top-3 left-3 bg-amber-400 text-emerald-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                    {img.category}
                  </span>
                </div>

                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-white text-sm group-hover:text-amber-300 transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-xs text-emerald-200 line-clamp-2">
                    {img.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal for Gallery Images */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-emerald-950 border-2 border-amber-400 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-emerald-900 hover:bg-amber-400 text-white hover:text-emerald-950 p-2 rounded-full z-10 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 bg-emerald-950 text-white space-y-2">
                <span className="bg-amber-400 text-emerald-950 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl font-bold text-amber-300">{selectedImage.title}</h3>
                <p className="text-sm text-emerald-100 leading-relaxed">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
