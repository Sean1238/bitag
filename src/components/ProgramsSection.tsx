import React, { useState } from 'react';
import { PROGRAMS } from '../data/schoolData';
import { Program } from '../types';
import { Wrench, BookOpen, Award, CheckCircle2, ArrowRight, Sparkles, Filter, Clock, Briefcase } from 'lucide-react';

interface ProgramsSectionProps {
  onSelectProgram: (program: Program) => void;
  searchQuery: string;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onSelectProgram,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Senior High School', 'TESDA NC II'];

  const filteredPrograms = PROGRAMS.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 bg-white text-slate-800" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Wrench className="w-4 h-4 text-emerald-800" />
            <span>Academic & Technical Pathways</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight">
            Academic Strands & TESDA NC II Offerings
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Equipping learners with academic mastery and industry-standard National Certificates for higher education, local career entry, or international employment.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm ${
                selectedCategory === cat
                  ? 'bg-emerald-900 text-amber-300 ring-2 ring-amber-400 shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
              }`}
            >
              {cat === 'All' ? '🌟 All Programs' : cat === 'Senior High School' ? '🎓 Senior High School Tracks' : '🛠️ TESDA NC II Courses'}
            </button>
          ))}
        </div>

        {/* Search status notice if searching */}
        {searchQuery && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs text-emerald-900 flex justify-between items-center">
            <span>Showing results matching "<strong>{searchQuery}</strong>" ({filteredPrograms.length} found)</span>
            <button onClick={() => setSelectedCategory('All')} className="text-amber-700 font-bold underline">
              Reset Filters
            </button>
          </div>
        )}

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="group bg-slate-50 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Header Banner */}
              <div>
                <div className="bg-emerald-950 text-white p-5 border-b-4 border-amber-400 relative">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-amber-400 text-emerald-950 text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full tracking-wider">
                      {program.category}
                    </span>
                    <span className="text-xs font-mono text-emerald-300 bg-emerald-900 px-2 py-0.5 rounded">
                      {program.code}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                    {program.title}
                  </h3>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {program.description}
                  </p>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center text-slate-700 font-medium">
                      <Clock className="w-4 h-4 text-emerald-700 mr-2 shrink-0" />
                      <span><strong>Duration:</strong> {program.duration}</span>
                    </div>

                    <div className="flex items-start text-slate-700">
                      <Briefcase className="w-4 h-4 text-emerald-700 mr-2 shrink-0 mt-0.5" />
                      <div>
                        <strong>Career Opportunities:</strong>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {program.careerPathways.slice(0, 3).map((path, idx) => (
                            <span key={idx} className="bg-emerald-100/80 text-emerald-900 px-2 py-0.5 rounded text-[11px] font-medium">
                              {path}
                            </span>
                          ))}
                          {program.careerPathways.length > 3 && (
                            <span className="text-emerald-700 font-bold text-[10px] self-center">
                              +{program.careerPathways.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectProgram(program)}
                  className="w-full bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-1 transition-colors shadow"
                >
                  <span>View Curriculum & Career Details</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-sm">No programs found matching your search term.</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-3 bg-emerald-900 text-amber-300 text-xs font-bold px-4 py-2 rounded-lg"
            >
              Clear Search & View All
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
