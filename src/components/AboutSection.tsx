import React, { useState } from 'react';
import { SCHOOL_INFO, HISTORY_TIMELINE, ACADEMIC_DEPARTMENTS } from '../data/schoolData';
import { Award, BookOpen, ShieldCheck, Building2, Layers, CheckCircle, MapPin, Calendar, GraduationCap } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'history' | 'administration' | 'vision' | 'departments'>('history');

  return (
    <section className="py-16 bg-slate-50 text-slate-800" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-amber-600" />
            <span>Legacy & Heritage Since 1908</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight">
            About Ilocos Norte College of Arts and Trades
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Serving as Laoag City's flagship technical-vocational and secondary institution for over 117 years, empowering generations with industry-proven skills and academic integrity.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="inline-flex p-1 bg-emerald-100/70 border border-emerald-200 rounded-xl space-x-1">
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'history'
                  ? 'bg-emerald-900 text-amber-300 shadow-md'
                  : 'text-emerald-900 hover:bg-emerald-200/60'
              }`}
            >
              📜 Historical Timeline
            </button>
            <button
              onClick={() => setActiveTab('administration')}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'administration'
                  ? 'bg-emerald-900 text-amber-300 shadow-md'
                  : 'text-emerald-900 hover:bg-emerald-200/60'
              }`}
            >
              🏫 School Administration
            </button>
            <button
              onClick={() => setActiveTab('vision')}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'vision'
                  ? 'bg-emerald-900 text-amber-300 shadow-md'
                  : 'text-emerald-900 hover:bg-emerald-200/60'
              }`}
            >
              🎯 Vision, Mission & Values
            </button>
            <button
              onClick={() => setActiveTab('departments')}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'departments'
                  ? 'bg-emerald-900 text-amber-300 shadow-md'
                  : 'text-emerald-900 hover:bg-emerald-200/60'
              }`}
            >
              🏛️ Academic & TVL Departments
            </button>
          </div>
        </div>

        {/* Tab 1: Historical Timeline */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-2xl shadow-xl border border-emerald-100 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400">
                  <img
                    src={SCHOOL_INFO.heroImages[0].url}
                    alt="INCAT Historic Campus"
                    className="w-full h-72 object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-emerald-950 p-4 text-white">
                    <span className="text-amber-300 font-bold text-xs uppercase tracking-wider">Main Campus Entrance</span>
                    <p className="text-xs text-emerald-100">Barangay 5, P. Gomez Street, Laoag City</p>
                  </div>
                </div>

                <div className="bg-emerald-950 text-white rounded-xl p-6 border-l-4 border-amber-400 space-y-3">
                  <h3 className="text-lg font-bold text-amber-300">Republic Act No. 5947 Mandate</h3>
                  <p className="text-xs text-emerald-100 leading-relaxed">
                    Passed in 1969, RA 5947 officially converted the former Ilocos Norte School of Arts and Trades into the present **Ilocos Norte College of Arts and Trades (INCAT)**, elevating its status to deliver college-level technical education and teacher-training degrees.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-xl font-bold text-emerald-950 flex items-center">
                  <Calendar className="w-5 h-5 text-amber-600 mr-2" />
                  117-Year Journey of Growth (1908 – Present)
                </h3>

                <div className="relative border-l-2 border-emerald-300 ml-4 pl-6 space-y-6">
                  {HISTORY_TIMELINE.map((era, idx) => (
                    <div key={idx} className="relative group">
                      <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-amber-400 border-2 border-emerald-900 group-hover:scale-125 transition-transform" />
                      <div className="flex items-center space-x-2">
                        <span className="bg-emerald-900 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded">
                          {era.year}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">{era.title}</h4>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {era.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: School Administration */}
        {activeTab === 'administration' && (
          <div className="bg-white rounded-2xl shadow-xl border border-emerald-100 p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 text-center">
                <div className="relative inline-block">
                  <div className="w-48 h-48 mx-auto rounded-full bg-emerald-900 p-3 border-4 border-amber-400 shadow-xl flex items-center justify-center">
                    <img
                      src={SCHOOL_INFO.logoUrl}
                      alt="INCAT Official Seal"
                      className="w-full h-full object-contain p-2 bg-white rounded-full"
                    />
                  </div>
                  <span className="absolute bottom-2 right-2 bg-amber-400 text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full shadow">
                    Executive Body
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-emerald-950">{SCHOOL_INFO.officePrincipal}</h3>
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider">DepEd Schools Division of Laoag City</p>
                <p className="text-xs text-slate-500 mt-1">Region I - Ilocos Region</p>
              </div>

              <div className="md:col-span-8 space-y-4">
                <div className="bg-emerald-50 border-l-4 border-emerald-800 p-4 rounded-r-lg">
                  <p className="text-sm italic font-serif text-emerald-950">
                    "Welcome to the official portal of Ilocos Norte College of Arts and Trades. As the Hallmark of Brilliance and Excellence, our institution remains steadfast in equipping our youth with zero-defect technical skills, academic rigor, and moral grounding."
                  </p>
                </div>

                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <p>
                    The school administration prioritizes workshop laboratory modernization, high TESDA National Certificate II passing rates, and comprehensive student development across all academic tracks.
                  </p>
                  <p>
                    Whether you are an incoming Grade 11 student selecting a Senior High School strand (STEM, TVL, HUMSS, ABM) or a technical trainee aiming for industry certification, INCAT guarantees an inclusive, innovative environment where potential transforms into world-class expertise.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold text-emerald-900">
                  <span className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-1" /> DepEd Accredited</span>
                  <span className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-1" /> TESDA Recognized Workshops</span>
                  <span className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-1" /> Senior High & TESDA Offerings</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Vision, Mission & Values */}
        {activeTab === 'vision' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-950 text-white rounded-2xl p-8 border-t-4 border-amber-400 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-2xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-amber-300">Our Institutional Vision</h3>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                "To be the premier center of technical-vocational and academic excellence in Northern Luzon, nurturing competent, ethically grounded, and innovative citizens empowered to lead sustainable national and global industries."
              </p>
              <div className="pt-4 border-t border-emerald-800 text-xs text-amber-400 font-mono">
                Core Motto: "Hallmark of Brilliance and Excellence"
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border-t-4 border-emerald-800 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-2xl">
                📜
              </div>
              <h3 className="text-2xl font-bold text-emerald-950">DepEd & INCAT Mission</h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                "To protect and promote the right of every Filipino to quality, equitable, culture-based, and complete basic education. Teachers facilitate learning and constantly nurture every learner, while administrators and staff ensure an enabling and supportive environment."
              </p>
              <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                Aligned with DepEd Region I & Division of Laoag City Standards
              </div>
            </div>

            {/* Core Values */}
            <div className="md:col-span-2 bg-gradient-to-r from-emerald-900 to-emerald-950 text-white rounded-2xl p-8 shadow-xl">
              <h4 className="text-xl font-bold text-amber-300 mb-6 text-center">INCAT Core Pillar Values</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-700">
                  <div className="text-2xl mb-1">⭐</div>
                  <div className="font-bold text-amber-300 text-sm">Competence</div>
                  <div className="text-xs text-emerald-200 mt-1">Industry-certified skills</div>
                </div>
                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-700">
                  <div className="text-2xl mb-1">🛡️</div>
                  <div className="font-bold text-amber-300 text-sm">Integrity</div>
                  <div className="text-xs text-emerald-200 mt-1">Moral discipline & safety</div>
                </div>
                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-700">
                  <div className="text-2xl mb-1">💡</div>
                  <div className="font-bold text-amber-300 text-sm">Innovation</div>
                  <div className="text-xs text-emerald-200 mt-1">Modern technology adoption</div>
                </div>
                <div className="bg-emerald-900/80 p-4 rounded-xl border border-emerald-700">
                  <div className="text-2xl mb-1">🤝</div>
                  <div className="font-bold text-amber-300 text-sm">Service</div>
                  <div className="text-xs text-emerald-200 mt-1">Civic & community impact</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Academic & TVL Departments */}
        {activeTab === 'departments' && (
          <div className="bg-white rounded-2xl shadow-xl border border-emerald-100 p-6 sm:p-10">
            <h3 className="text-xl font-bold text-emerald-950 mb-6 flex items-center">
              <Building2 className="w-5 h-5 text-amber-600 mr-2" />
              Academic Departments & Institutional Services
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACADEMIC_DEPARTMENTS.map((dept, idx) => (
                <div
                  key={idx}
                  className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-900 text-amber-300 flex items-center justify-center font-bold text-sm">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{dept.name}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{dept.description}</p>
                  </div>
                  <div className="pt-2 border-t border-emerald-200/60">
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded inline-block">
                      {dept.offerings}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
