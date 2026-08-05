import React from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { Award, MapPin, Phone, Mail, ArrowUp, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenEnrollment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenEnrollment }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-emerald-950 text-white border-t-8 border-amber-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src={SCHOOL_INFO.logoUrl}
                alt="INCAT Logo"
                className="w-12 h-12 object-contain rounded-full border-2 border-amber-400 bg-white p-0.5"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div>
                <h3 className="font-bold text-white text-base leading-tight">
                  Ilocos Norte College of Arts and Trades
                </h3>
                <p className="text-amber-300 text-xs font-serif italic">"{SCHOOL_INFO.motto}"</p>
              </div>
            </div>

            <p className="text-xs text-emerald-200 leading-relaxed max-w-md">
              Established in 1908, INCAT stands as Laoag City's premier public institution for technical-vocational arts, Senior High School education, and TESDA National Certificate certifications.
            </p>

            <div className="pt-2 text-xs text-amber-300 font-mono space-y-1">
              <div>DepEd Schools Division of Laoag City</div>
              <div>School ID: {SCHOOL_INFO.schoolID} • Founded 1908</div>
            </div>
          </div>

          {/* Quick Nav Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-amber-300 text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-emerald-100">
              <li>
                <button onClick={() => { setActiveTab('home'); scrollToTop(); }} className="hover:text-amber-300 transition-colors">
                  🏠 Home Page
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('about'); scrollToTop(); }} className="hover:text-amber-300 transition-colors">
                  🏛️ History & Principal's Message
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('programs'); scrollToTop(); }} className="hover:text-amber-300 transition-colors">
                  🛠️ Senior High & TESDA Offerings
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('radio'); scrollToTop(); }} className="hover:text-amber-300 transition-colors">
                  📷 Campus Facilities & Gallery
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('news'); scrollToTop(); }} className="hover:text-amber-300 transition-colors">
                  📰 News & DepEd Announcements
                </button>
              </li>
              <li>
                <button onClick={onOpenEnrollment} className="hover:text-amber-300 font-bold text-amber-400 transition-colors">
                  🎓 AY 2025-2026 Online Application
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Summary Col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-amber-300 text-sm uppercase tracking-wider">Campus Contact</h4>
            <div className="space-y-2 text-xs text-emerald-200">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{SCHOOL_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">{SCHOOL_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-900 flex flex-col sm:flex-row justify-between items-center text-xs text-emerald-300 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} <strong>Ilocos Norte College of Arts and Trades (INCAT)</strong>. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="bg-emerald-900 hover:bg-amber-400 hover:text-emerald-950 text-amber-300 font-bold px-3 py-1.5 rounded-lg flex items-center transition-colors"
          >
            <ArrowUp className="w-4 h-4 mr-1" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};
