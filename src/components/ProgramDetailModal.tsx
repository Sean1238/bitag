import React from 'react';
import { Program } from '../types';
import { X, CheckCircle2, Clock, Briefcase, BookOpen, GraduationCap, Award } from 'lucide-react';

interface ProgramDetailModalProps {
  program: Program | null;
  onClose: () => void;
  onApplyForProgram: (programId: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onApplyForProgram,
}) => {
  if (!program) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border-4 border-amber-400 relative my-8 animate-in fade-in zoom-in">
        
        {/* Modal Header */}
        <div className="bg-emerald-950 text-white p-6 sm:p-8 border-b-4 border-amber-400 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-emerald-900 hover:bg-amber-400 text-white hover:text-emerald-950 p-2 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            {program.category}
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            {program.title}
          </h2>

          <div className="flex items-center space-x-3 text-xs text-amber-300 font-mono mt-2">
            <span>Code: {program.code}</span>
            <span>•</span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" />
              {program.duration}
            </span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 max-h-[65vh] overflow-y-auto">
          
          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center">
              <BookOpen className="w-4 h-4 text-amber-600 mr-2" /> Program Overview
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {program.description}
            </p>
          </div>

          {/* Key Subjects */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center">
              <Award className="w-4 h-4 text-amber-600 mr-2" /> Core Curriculum & Laboratory Subjects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {program.keySubjects.map((sub, idx) => (
                <div key={idx} className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-lg flex items-center text-emerald-950 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 mr-2 shrink-0" />
                  <span>{sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Career Opportunities */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center">
              <Briefcase className="w-4 h-4 text-amber-600 mr-2" /> Graduate Career Pathways
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {program.careerPathways.map((path, idx) => (
                <span key={idx} className="bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1.5 rounded-lg font-bold">
                  💼 {path}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="text-xs text-slate-500">
            Certified under DepEd Region I & TESDA National Standards
          </div>

          <div className="flex space-x-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 w-1/2 sm:w-auto"
            >
              Close
            </button>
            <button
              onClick={() => {
                onApplyForProgram(program.id);
                onClose();
              }}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1 shadow-lg w-1/2 sm:w-auto"
            >
              <GraduationCap className="w-4 h-4 mr-1" />
              <span>Apply For This Track</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
