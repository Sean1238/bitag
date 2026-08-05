import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { Menu, X, Phone, Mail, MapPin, GraduationCap, Search, Award, BookOpen } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEnrollment: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenEnrollment,
  searchQuery,
  setSearchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About INCAT' },
    { id: 'programs', label: 'Programs & TESDA' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'radio', label: 'Campus Gallery' },
    { id: 'news', label: 'News & Events' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Utility Header - Green background with Yellow accents */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-2 px-4 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4 flex-wrap">
            <span className="flex items-center text-amber-300 font-medium">
              <MapPin className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {SCHOOL_INFO.address}
            </span>
            <span className="hidden md:inline text-emerald-600">•</span>
            <span className="hidden md:flex items-center">
              <Phone className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {SCHOOL_INFO.phone}
            </span>
            <span className="hidden lg:inline text-emerald-600">•</span>
            <span className="hidden lg:flex items-center">
              <Mail className="w-3.5 h-3.5 mr-1 text-amber-400" />
              {SCHOOL_INFO.email}
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="bg-emerald-900 border border-emerald-700 text-amber-300 px-2 py-0.5 rounded-full flex items-center font-semibold">
              <Award className="w-3 h-3 mr-1 text-amber-400" />
              DepEd Accredited
            </span>
            <span className="hidden sm:inline bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-mono">
              School ID: {SCHOOL_INFO.schoolID}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-emerald-900 text-white border-b-4 border-amber-400 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Branding */}
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="relative">
                <img
                  src={SCHOOL_INFO.logoUrl}
                  alt="INCAT Logo"
                  className="w-14 h-14 object-contain rounded-full border-2 border-amber-400 shadow-md bg-white p-0.5 group-hover:scale-105 transition-transform"
                  onError={(e) => {
                    // Fallback to stylized text badge if image fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="w-14 h-14 rounded-full bg-emerald-800 border-2 border-amber-400 flex items-center justify-center text-amber-300 font-bold text-lg hidden">
                  INC
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                    Ilocos Norte College of Arts and Trades
                  </h1>
                </div>
                <div className="flex items-center space-x-2 text-xs text-amber-300 font-medium">
                  <span>{SCHOOL_INFO.acronym} • Est. {SCHOOL_INFO.founded}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline text-emerald-200 italic font-serif">
                    "{SCHOOL_INFO.motto}"
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-amber-400 text-emerald-950 font-bold shadow-md'
                      : 'text-emerald-100 hover:bg-emerald-800 hover:text-amber-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Search & Enroll CTA */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Search Toggle */}
              <div className="relative">
                {searchOpen ? (
                  <div className="flex items-center bg-emerald-950 border border-amber-400 rounded-full px-3 py-1">
                    <Search className="w-4 h-4 text-amber-400 mr-2" />
                    <input
                      type="text"
                      placeholder="Search courses, news..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-xs text-white focus:outline-none w-36"
                      autoFocus
                    />
                    <button
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="text-emerald-400 hover:text-white ml-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 text-emerald-200 hover:text-amber-300 hover:bg-emerald-800 rounded-full transition-colors"
                    title="Search INCAT website"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Enroll Now Button */}
              <button
                onClick={onOpenEnrollment}
                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-4 py-2.5 rounded-full text-xs uppercase tracking-wider flex items-center shadow-lg transform hover:-translate-y-0.5 transition-all"
              >
                <GraduationCap className="w-4 h-4 mr-1.5" />
                Enroll AY 2025-2026
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 xl:hidden">
              <button
                onClick={onOpenEnrollment}
                className="bg-amber-400 text-emerald-950 font-bold px-3 py-1.5 rounded-md text-xs sm:hidden"
              >
                Enroll
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-emerald-200 hover:text-white hover:bg-emerald-800 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search & Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-emerald-950 border-t border-emerald-800 px-4 pt-3 pb-6 space-y-3">
            <div className="flex items-center bg-emerald-900 border border-emerald-700 rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-amber-400 mr-2" />
              <input
                type="text"
                placeholder="Search INCAT site..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm text-white focus:outline-none w-full"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-emerald-400">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold flex items-center justify-between ${
                    activeTab === item.id
                      ? 'bg-amber-400 text-emerald-950 font-bold'
                      : 'text-emerald-100 hover:bg-emerald-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeTab === item.id && <span className="text-xs bg-emerald-900 text-amber-300 px-2 py-0.5 rounded">Active</span>}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnrollment();
              }}
              className="w-full mt-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold py-3 rounded-lg text-center flex items-center justify-center shadow-md"
            >
              <GraduationCap className="w-5 h-5 mr-2" />
              Enroll AY 2025-2026 Online
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};
