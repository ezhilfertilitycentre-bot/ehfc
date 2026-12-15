import React, { useState, useEffect } from 'react';
import { Send, PhoneCall, CheckCircle, AlertCircle, Calendar, User, Phone, Mail, Stethoscope, Clock } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../i18n/uiTranslations';

interface FormProps {
  compact?: boolean;
  className?: string;
}

export const AppointmentForm: React.FC<FormProps> = ({ compact = false, className = '' }) => {
  const { language } = useLanguage();
  const af = UI_TEXT[language].appointmentForm;
  const departments = af.departments;

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredDate: '',
    department: departments[0],
    notes: ''
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      department: departments[0]
    }));
  }, [language, departments]);

  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError(af.errName);
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      setError(af.errPhone);
      return;
    }

    // Construct readable WhatsApp message
    const message =
      language === 'ta'
        ? `வணக்கம் எழில் மருத்துவமனை & கருத்தரிப்பு மையம், ஆலோசனை முன்பதிவு விசாரணையைச் சமர்ப்பிக்க விரும்புகிறேன்:

*பெயர்:* ${formData.fullName.trim()}
*தொலைபேசி:* ${formData.phone.trim()}
${formData.email ? `*மின்னஞ்சல்:* ${formData.email.trim()}` : ''}
${formData.preferredDate ? `*விரும்பும் தேதி:* ${formData.preferredDate}` : ''}
*துறை/சேவை:* ${formData.department}
${formData.notes ? `*கூடுதல் குறிப்புகள்:* ${formData.notes.trim()}` : ''}

தயவுசெய்து நேர இருப்பையும் அடுத்தகட்ட விவரங்களையும் உறுதிப்படுத்தவும். நன்றி!`
        : `Hello Ezhil Hospital & Fertility Centre, I would like to submit an appointment enquiry:

*Name:* ${formData.fullName.trim()}
*Phone:* ${formData.phone.trim()}
${formData.email ? `*Email:* ${formData.email.trim()}` : ''}
${formData.preferredDate ? `*Preferred Date:* ${formData.preferredDate}` : ''}
*Service/Department:* ${formData.department}
${formData.notes ? `*Additional Notes:* ${formData.notes.trim()}` : ''}

Please confirm availability and next steps. Thank you!`;

    const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

    setSubmitted(true);

    // Open WhatsApp in new window
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className={`bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-100 ${className}`}>
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 bg-pink-100 text-[#B51B83] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>{af.badge}</span>
        </div>
        <h3 className="text-2xl font-extrabold text-[#1538B8]">
          {af.heading}
        </h3>
        <p className="text-slate-600 text-sm mt-1">
          {af.subheading}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2 rounded">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {submitted && (
        <div className="mb-4 p-3 bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 text-sm flex items-center gap-2 rounded">
          <CheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-600" />
          <div>
            <strong>{af.successTitle}</strong> {af.successBody}{' '}
            <strong>{HOSPITAL_INFO.actionPhone}</strong>.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 uppercase mb-1">
              {af.fullNameLabel}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder={af.fullNamePlaceholder}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase mb-1">
              {af.phoneLabel}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder={af.phonePlaceholder}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Email (Optional) */}
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase mb-1">
              {af.emailLabel} <span className="text-slate-400 font-normal">{af.optional}</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={af.emailPlaceholder}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Preferred Date */}
          <div>
            <label htmlFor="preferredDate" className="block text-xs font-bold text-slate-700 uppercase mb-1">
              {af.preferredDateLabel} <span className="text-slate-400 font-normal">{af.optional}</span>
            </label>
            <div className="relative">
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
              />
            </div>
          </div>

        </div>

        {/* Department / Service */}
        <div>
          <label htmlFor="department" className="block text-xs font-bold text-slate-700 uppercase mb-1">
            {af.departmentLabel}
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>


        {!compact && (
          <div>
            <label htmlFor="notes" className="block text-xs font-bold text-slate-700 uppercase mb-1">
              {af.notesLabel} <span className="text-slate-400 font-normal">{af.optional}</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={2}
              value={formData.notes}
              onChange={handleChange}
              placeholder={af.notesPlaceholder}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B51B83] focus:bg-white transition-all"
            />
          </div>
        )}

        {/* Submit Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-[#B51B83] hover:bg-[#9B146E] text-white py-3.5 px-6 rounded-xl font-extrabold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>{af.submitBtn}</span>
          </button>
        </div>

        {/* Direct Call Fallback & Disclosure */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-2">
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>{af.orCallReception} </span>
            <a href={`tel:${HOSPITAL_INFO.actionPhone}`} className="font-bold text-[#1538B8] hover:underline">
              {HOSPITAL_INFO.actionPhone}
            </a>
          </span>
          <span className="text-slate-400 text-center sm:text-right">
            {af.disclaimer}
          </span>
        </div>
      </form>
    </div>
  );
};
