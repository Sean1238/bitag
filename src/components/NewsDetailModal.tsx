import React from 'react';
import { NewsItem } from '../types';
import { X, Calendar, User, Bell, Share2 } from 'lucide-react';

interface NewsDetailModalProps {
  news: NewsItem | null;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ news, onClose }) => {
  if (!news) return null;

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
            {news.category}
          </span>

          <h2 className="text-2xl font-extrabold text-white mt-2">
            {news.title}
          </h2>

          <div className="flex items-center space-x-4 text-xs text-emerald-200 mt-3">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {news.date}
            </span>
            <span>•</span>
            <span className="flex items-center">
              <User className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {news.author}
            </span>
          </div>
        </div>

        {/* Story Body */}
        <div className="p-6 sm:p-8 space-y-4 text-slate-800 max-h-[60vh] overflow-y-auto">
          <div className="bg-emerald-50 border-l-4 border-emerald-800 p-4 rounded-r-xl text-sm font-semibold text-emerald-950">
            {news.summary}
          </div>

          <div className="text-sm text-slate-700 leading-relaxed space-y-3">
            <p>{news.content}</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 px-6 border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs text-slate-500 font-mono">INCAT Official Press Release</span>
          <button
            onClick={onClose}
            className="bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold px-5 py-2 rounded-xl text-xs"
          >
            Close Announcement
          </button>
        </div>
      </div>
    </div>
  );
};
