import React from 'react';
import { Link } from 'react-router-dom';
import { MetaTags } from '../components/MetaTags';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowRight, Stethoscope, HeartHandshake, HeartPulse, Microscope, Shield, ChevronLeft } from 'lucide-react';

const SEPARATED_PAGES = [
  {
    title: 'Diagnostics Services',
    desc: 'Dedicated X-ray radiography, 12-lead ECG, laboratory investigations, and Lakshmi Scans ultrasound coordination.',
    path: '/services/diagnostics',
    badge: 'Diagnostics Wing',
    icon: Microscope
  },
  {
    title: 'ENT Services',
    desc: 'Dedicated Ear, Nose and Throat outpatient consultations and clinical evaluations.',
    path: '/services/ent',
    badge: 'Ear, Nose & Throat',
    icon: Stethoscope
  },
  {
    title: 'Oncology Services',
    desc: 'Dedicated oncology consultations, symptomatic supportive care, and surgical evaluation pathways.',
    path: '/services/oncology',
    badge: 'Oncology & Supportive Care',
    icon: HeartHandshake
  },
  {
    title: 'Diabetology Services',
    desc: 'Dedicated diabetes-related consultation, blood glucose review, and ongoing lifestyle guidance.',
    path: '/services/diabetology',
    badge: 'Diabetes Care',
    icon: HeartPulse
  },
  {
    title: 'Male Sexual Health & Sexual Medicine',
    desc: 'Confidential clinical evaluation for erectile dysfunction, hormonal balance, and male sexual wellness.',
    path: '/sexual-medicine',
    badge: 'Speciality Guide',
    icon: Shield
  }
];

export const OtherSpecialitiesLegacy: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Specialities & Diagnostic Services Directory - Ezhil Hospital & Fertility Centre"
        description="Explore individual pages for Diagnostics Services, ENT Services, Oncology Services, Diabetology Services, and Male Sexual Health at Ezhil Hospital & Fertility Centre, Dharmapuri."
        canonicalPath="/services/other-specialities"
      />

      <div className="bg-slate-50/70 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Breadcrumb
            items={[
              { label: 'Services & Specialities', path: '/services' },
              { label: 'Specialities Directory' }
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl font-black text-[#1538B8] tracking-tight">
              Individual Specialities &amp; Diagnostic Pages
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Each medical speciality and diagnostic wing now has its own dedicated page. Select any department below to view confirmed services and consultation details.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B51B83] hover:text-[#1538B8] transition-colors pt-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>View Master Services &amp; Specialities Directory</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEPARATED_PAGES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="bg-white rounded-3xl p-6 shadow-soft border border-slate-200/80 hover:border-pink-200 hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-pink-50 text-[#B51B83] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B51B83] bg-pink-50 px-3 py-1 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#1538B8] group-hover:text-[#B51B83] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B51B83] group-hover:text-[#1538B8]">
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default OtherSpecialitiesLegacy;
