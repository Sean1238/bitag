import React, { useState } from 'react';
import { NEWS_ITEMS } from '../data/schoolData';
import { NewsItem } from '../types';
import { Bell, Calendar, User, ArrowRight, Tag, Bookmark } from 'lucide-react';

interface NewsAndEventsProps {
  onSelectNews: (news: NewsItem) => void;
}

export const NewsAndEvents: React.FC<NewsAndEventsProps> = ({ onSelectNews }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Enrollment', 'Academic', 'Campus Life'];

  const filteredNews = NEWS_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section className="py-16 bg-slate-100 text-slate-800" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Bell className="w-4 h-4 text-amber-600" />
            <span>DepEd & INCAT Bulletins</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight">
            News & Official Announcements
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Stay informed with the latest official announcements from the INCAT Principal's Office and DepEd Division of Laoag City.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-emerald-900 text-amber-300 shadow'
                  : 'bg-white text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectNews(item)}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-emerald-100 text-emerald-900 font-bold px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-slate-500 font-mono flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-amber-600" />
                    {item.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-emerald-950 hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-500 flex items-center">
                  <User className="w-3.5 h-3.5 mr-1 text-emerald-800" />
                  {item.author}
                </span>
                <span className="text-emerald-900 font-bold hover:text-amber-600 flex items-center">
                  Read Announcement →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
