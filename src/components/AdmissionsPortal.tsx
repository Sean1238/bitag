import React, { useState } from 'react';
import { SCHOOL_INFO, ENROLLMENT_STEPS, PROGRAMS } from '../data/schoolData';
import { GraduationCap, CheckCircle2, FileText, Send, UserCheck, HelpCircle, AlertCircle, Sparkles, BookOpen } from 'lucide-react';

export const AdmissionsPortal: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [studentType, setStudentType] = useState<'Grade 11' | 'TESDA NC II Trainee' | 'Transferee'>('Grade 11');
  const [selectedProgram, setSelectedProgram] = useState(PROGRAMS[0].id);
  const [fullName, setFullName] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [emailAddr, setEmailAddr] = useState('');
  const [lastSchool, setLastSchool] = useState('');
  const [lrnNumber, setLrnNumber] = useState('');

  // Checklist items state
  const [checklist, setChecklist] = useState({
    sf9: false,
    goodMoral: false,
    psaBirthCert: false,
    idPhotos: false,
    ncae: false,
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !contactNo) return;
    setSubmitted(true);
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <section className="py-16 bg-emerald-950 text-white" id="admissions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-amber-400 text-emerald-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-4 h-4 text-emerald-950" />
            <span>Admissions AY 2025–2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            INCAT Student Enrollment & Application Portal
          </h2>
          <p className="mt-3 text-emerald-200 text-base">
            Join the Hallmark of Brilliance and Excellence. Follow our streamlined admission guidelines or submit your online pre-registration application below.
          </p>
        </div>

        {/* 4 Steps Visual Tracker */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {ENROLLMENT_STEPS.map((s) => (
            <div
              key={s.step}
              onClick={() => setActiveStep(s.step)}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                activeStep === s.step
                  ? 'bg-amber-400 text-emerald-950 border-amber-300 shadow-xl'
                  : 'bg-emerald-900/60 text-emerald-100 border-emerald-800 hover:border-amber-400/60'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  activeStep === s.step ? 'bg-emerald-950 text-amber-300' : 'bg-emerald-800 text-amber-400'
                }`}>
                  {s.step}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider">Step {s.step}</span>
              </div>
              <h3 className="font-bold text-sm mb-1">{s.title}</h3>
              <p className={`text-xs leading-relaxed ${activeStep === s.step ? 'text-emerald-950 font-medium' : 'text-emerald-200'}`}>
                {s.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main Grid: Application Form & Requirements Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Interactive Online Pre-Registration Form */}
          <div className="lg:col-span-7 bg-white text-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-400">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-emerald-950">Pre-Registration Submitted!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{fullName}</strong>. Your application reference number is <strong className="text-emerald-900 font-mono">INCAT-2025-{(Math.random() * 8999 + 1000).toFixed(0)}</strong>.
                </p>
                <p className="text-xs text-slate-500">
                  Please bring your original physical documents (Form 138/SF9, Good Moral, PSA Birth Certificate) to the INCAT Registrar Office, P. Gomez St., Laoag City.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-900 text-amber-300 font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-emerald-800"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center">
                    <FileText className="w-5 h-5 text-amber-600 mr-2" />
                    Online Pre-Registration Form (AY 2025–2026)
                  </h3>
                  <p className="text-xs text-slate-500">Fill in your information to reserve an admission section slot.</p>
                </div>

                {/* Student Category */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Application Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Grade 11', 'TESDA NC II Trainee', 'Transferee'] as const).map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setStudentType(type)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                          studentType === type
                            ? 'bg-emerald-900 text-amber-300 border-emerald-900'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target Strand / Program */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Preferred Track / Strand / TESDA Course
                  </label>
                  <select
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        [{p.category}] {p.title} ({p.code})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Full Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Juan D. dela Cruz"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Learner Reference Number (LRN)
                    </label>
                    <input
                      type="text"
                      placeholder="12-digit LRN"
                      value={lrnNumber}
                      onChange={(e) => setLrnNumber(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Contact Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="09XX-XXX-XXXX"
                      value={contactNo}
                      onChange={(e) => setContactNo(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="student@example.com"
                      value={emailAddr}
                      onChange={(e) => setEmailAddr(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Previous School Attended / Junior High School
                  </label>
                  <input
                    type="text"
                    placeholder="Name of last school attended"
                    value={lastSchool}
                    onChange={(e) => setLastSchool(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center space-x-2 shadow-lg transform hover:-translate-y-0.5 transition-all mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Pre-Registration to Registrar</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Requirements Checklist & Help */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-900 border border-emerald-800 rounded-3xl p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-emerald-800 pb-3">
                <h3 className="font-bold text-amber-300 flex items-center">
                  <UserCheck className="w-5 h-5 mr-2 text-amber-400" />
                  Document Checklist Tracker
                </h3>
                <span className="bg-amber-400 text-emerald-950 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {completedCount}/5 Ready
                </span>
              </div>

              <p className="text-xs text-emerald-200">
                Check off the original documents you have prepared to bring during physical enrollment:
              </p>

              <div className="space-y-2.5 text-xs">
                {[
                  { key: 'sf9', label: 'Form 138 / SF9 Report Card (Grade 10/Original)' },
                  { key: 'goodMoral', label: 'Certificate of Good Moral Character' },
                  { key: 'psaBirthCert', label: 'PSA Birth Certificate (Photocopy)' },
                  { key: 'idPhotos', label: '4 Copies 2x2 ID Photos (White Background)' },
                  { key: 'ncae', label: 'NCAE Results / Completion Certificate' },
                ].map((item) => (
                  <label
                    key={item.key}
                    onClick={() => toggleCheck(item.key as keyof typeof checklist)}
                    className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      checklist[item.key as keyof typeof checklist]
                        ? 'bg-amber-400/20 border-amber-400 text-white'
                        : 'bg-emerald-950/60 border-emerald-800 text-emerald-200 hover:bg-emerald-950'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[item.key as keyof typeof checklist]}
                      onChange={() => {}}
                      className="w-4 h-4 text-amber-400 rounded accent-amber-400"
                    />
                    <span className="font-medium">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Registrar Office Hours Card */}
            <div className="bg-emerald-900/60 border border-emerald-800 rounded-3xl p-6 text-xs space-y-3">
              <h4 className="font-bold text-amber-300 uppercase tracking-wider flex items-center">
                <AlertCircle className="w-4 h-4 mr-2 text-amber-400" /> Registrar Office Information
              </h4>
              <p className="text-emerald-200 leading-relaxed">
                <strong>Address:</strong> INCAT Registrar Desk, Brgy. 5, P. Gomez St., Laoag City, Ilocos Norte<br />
                <strong>Hours:</strong> Monday to Friday, 7:30 AM – 5:00 PM<br />
                <strong>Official Email:</strong> incat1908@yahoo.com.ph
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
