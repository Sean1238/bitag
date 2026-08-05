import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Navigation, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    senderName: '',
    senderEmail: '',
    department: 'Registrar & Admissions',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.senderName || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-white text-slate-800" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>Connect With INCAT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight">
            Contact Us & Campus Location
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Have questions regarding Senior High strands, TESDA certifications, or campus visits? Reach out to our administrative team in Laoag City.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-t-8 border-amber-400 space-y-6">
              <h3 className="text-xl font-bold text-amber-300">INCAT School Office</h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-amber-300">Campus Address:</strong>
                    <p className="text-emerald-100 mt-0.5">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-amber-300">Telephone / Fax:</strong>
                    <p className="text-emerald-100 mt-0.5">{SCHOOL_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-amber-300">Official Email:</strong>
                    <p className="text-emerald-100 mt-0.5 font-mono">{SCHOOL_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-amber-300">Operating Hours:</strong>
                    <p className="text-emerald-100 mt-0.5">{SCHOOL_INFO.operatingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-800 text-xs text-emerald-200">
                Division: <span className="text-amber-300 font-bold">{SCHOOL_INFO.division}</span>
              </div>
            </div>

            {/* Interactive Campus Location Card */}
            <div className="bg-slate-50 border-2 border-emerald-100 rounded-3xl p-6 text-xs space-y-3">
              <h4 className="font-bold text-emerald-950 flex items-center">
                <Navigation className="w-4 h-4 text-amber-600 mr-2" /> Directions in Laoag City
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Located conveniently along P. Gomez Street in Barangay 5, Laoag City. Easily accessible via tricycle, jeepney, or private vehicle from the Laoag City Central Plaza and Ilocos Norte Provincial Capitol.
              </p>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7 bg-slate-50 border-2 border-slate-200 rounded-3xl p-6 sm:p-8 shadow-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-emerald-950">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-slate-600">
                  Thank you for messaging INCAT. Our administrative desk will review your inquiry and respond via email or telephone.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-emerald-900 text-amber-300 text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-emerald-950 flex items-center">
                    <MessageSquare className="w-5 h-5 text-amber-600 mr-2" />
                    Inquiry & Feedback Form
                  </h3>
                  <p className="text-xs text-slate-500">Send your message directly to our school personnel.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Maria Santos"
                      value={formData.senderName}
                      onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Your Email / Phone *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="email or phone number"
                      value={formData.senderEmail}
                      onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Department / Concern
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    <option value="Registrar & Admissions">Registrar & Senior High Admissions</option>
                    <option value="TESDA Vocational Programs">TESDA Vocational & NC II Certifications</option>
                    <option value="Principal Office">Office of the School Principal</option>
                    <option value="General Inquiry">General Inquiry / Campus Tour</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Brief description of your request"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Message Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-900 hover:bg-emerald-800 text-amber-300 font-bold py-3.5 rounded-xl text-sm flex items-center justify-center space-x-2 shadow-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Official Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
