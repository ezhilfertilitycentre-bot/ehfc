/**
 * Central Tamil Medical Terminology Dictionary & Consistency Reference
 * -------------------------------------------------------------------
 * Authoritative mapping of English clinical, surgical, diagnostic, and
 * hospital-specific terms to patient-friendly, medically accurate Tamil
 * translations for Ezhil Hospital & Fertility Centre.
 *
 * Guidelines:
 * 1. English source copy is the single source of truth.
 * 2. Retain standard clinical abbreviations (IVF, IUI, ICSI, PGD, ERA, ECG,
 *    AMH, FSH, LH, TSH, NICU, OPD, ENT) alongside clear Tamil explanations.
 * 3. Reuse these exact approved terms across all pages and components.
 */

export interface MedicalGlossaryEntry {
  key: string;
  english: string;
  tamil: string;
  category:
    | 'fertility'
    | 'surgical'
    | 'gynaecology'
    | 'diagnostics'
    | 'specialities'
    | 'hospital';
  context: string;
}

export const MEDICAL_TERMS_TA = {
  // Fertility & Reproductive Medicine
  infertilityConsultation: 'மலட்டுத்தன்மை ஆலோசனை',
  fertilityEvaluation: 'கருத்தரிப்பு மதிப்பீடு (Fertility Evaluation)',
  ovulationInduction: 'கருமுட்டை தூண்டல் (Ovulation Induction)',
  iui: 'ஐ.யு.ஐ (IUI - கருப்பைக்குள் விந்தணு செலுத்துதல்)',
  ivf: 'ஐ.வி.எஃப் (IVF - செயற்கைக் கருத்தரித்தல்)',
  icsi: 'ஐ.சி.எஸ்.ஐ (ICSI - நுண் விந்தணு உட்செலுத்துதல்)',
  pgd: 'பி.ஜி.டி (PGD - கருப் பதிதலுக்கு முன் மரபணுப் பரிசோதனை)',
  era: 'இ.ஆர்.ஏ (ERA - கருப்பை உள்சுவர் ஏற்புத்திறன் ஆய்வு)',
  semenAnalysis: 'விந்தணுப் பரிசோதனை (Semen Analysis)',
  endometriosis: 'எண்டோமெட்ரியோசிஸ் (Endometriosis)',
  seedBank: 'சீட் பேங்க் (Seed Bank)',

  // Surgical Procedures & General Surgery
  generalAndLaparoscopicSurgery: 'பொது & லேப்ராஸ்கோபிக் அறுவை சிகிச்சைச் சேவைகள்',
  generalAndDayCareSurgery: 'பொது & டே-கேர் (Day-Care) அறுவை சிகிச்சை',
  thyroidectomy: 'தைராய்டு சுரப்பி அறுவை சிகிச்சை (Thyroidectomy)',
  herniaSurgery: 'குடலிறக்க அறுவை சிகிச்சை (Hernia Surgery)',
  sebaceousCystExcision: 'செபேசியஸ் நீர்க்கட்டி நீக்கம் (Sebaceous Cyst Excision)',
  lipomaExcision: 'கொழுப்புக் கட்டி நீக்கம் (Lipoma Excision)',
  ectopicLaparoscopicRemoval:
    'கருப்பைக்கு வெளியே தங்கும் கர்ப்பம் — லேப்ராஸ்கோபிக் நீக்கம் (Laparoscopic Removal of Ectopic Pregnancy)',
  laparoscopicAppendectomy: 'லேப்ராஸ்கோபிக் குடல்வால் அறுவை சிகிச்சை (Laparoscopic Appendectomy)',
  laparoscopicCholecystectomy: 'லேப்ராஸ்கோபிக் பித்தப்பை அறுவை சிகிச்சை (Laparoscopic Cholecystectomy)',
  laparoscopicHysterectomy: 'லேப்ராஸ்கோபிக் கருப்பை நீக்க அறுவை சிகிச்சை (Laparoscopic Hysterectomy)',
  hysteroscopy: 'ஹிஸ்டரோஸ்கோபி (Hysteroscopy)',

  // Oncology & Specialities
  oncologyServices: 'புற்றுநோய் மருத்துவச் சேவைகள் (Oncology Services)',
  oncologyCare: 'புற்றுநோய் மருத்துவப் பராமரிப்பு (Oncology Care)',
  oncologySurgeries: 'புற்றுநோய் சார்ந்த அறுவை சிகிச்சைகள்',
  supportiveCare: 'ஆதரவுப் பராமரிப்பு (Supportive Care)',
  entServices: 'காது, மூக்கு, தொண்டை (ENT) சேவைகள்',
  diabetologyServices: 'டயபெட்டாலஜி சேவைகள் (சர்க்கரை நோய் மருத்துவம்)',

  // Diagnostics, Pharmacy, Vaccination & Hospital Terms
  diagnosticsServices: 'நோயறிதல் சேவைகள் (Diagnostics Services)',
  laboratoryServices: 'ஆய்வகச் சேவைகள் (Laboratory Services)',
  lakshmiScans: 'லட்சுமி ஸ்கேன்ஸ் (Lakshmi Scans)',
  ecg: 'ஈ.சி.ஜி (ECG - Electrocardiogram)',
  xray: 'எக்ஸ்-ரே (X-ray)',
  pharmacyServices: 'மருந்தகச் சேவைகள் & மெடிக்கல் ஸ்டோர்',
  vaccinationServices: 'தடுப்பூசி & நோய்த்தடுப்புச் சேவைகள்',
  cancerPreventiveVaccination: 'புற்றுநோய் தடுப்புத் தடுப்பூசி (Cancer-Preventive Vaccination)',
  homeCareServices: 'வீட்டுப் பராமரிப்புச் சேவைகள் (Home Care Services)',
  sterileAseptic: 'கிருமிநீக்கம் செய்யப்பட்ட (Sterile)',
} as const;

export const MEDICAL_GLOSSARY_REFERENCE_TA: MedicalGlossaryEntry[] = [
  {
    key: 'generalAndDayCareSurgery',
    english: 'General & Day-Care Surgery',
    tamil: MEDICAL_TERMS_TA.generalAndDayCareSurgery,
    category: 'surgical',
    context:
      'Refers to general surgeries and same-day discharge (day-care) procedures; avoids literal "daytime" phrasing ("பகல்நேர").'
  },
  {
    key: 'thyroidectomy',
    english: 'Thyroidectomy',
    tamil: MEDICAL_TERMS_TA.thyroidectomy,
    category: 'surgical',
    context:
      'Always explain as thyroid gland surgical removal (partial, subtotal, or total) alongside the English term Thyroidectomy.'
  },
  {
    key: 'herniaSurgery',
    english: 'Hernia Surgery',
    tamil: MEDICAL_TERMS_TA.herniaSurgery,
    category: 'surgical',
    context: 'Surgical repair for inguinal, umbilical, epigastric, and incisional hernias.'
  },
  {
    key: 'sebaceousCystExcision',
    english: 'Sebaceous Cyst Excision',
    tamil: MEDICAL_TERMS_TA.sebaceousCystExcision,
    category: 'surgical',
    context:
      'Excision of benign sebaceous/epidermoid skin cysts including intact capsule removal; keep distinct from Lipoma.'
  },
  {
    key: 'lipomaExcision',
    english: 'Lipoma Excision',
    tamil: MEDICAL_TERMS_TA.lipomaExcision,
    category: 'surgical',
    context: 'Removal of benign subcutaneous fatty swellings (lipomas).'
  },
  {
    key: 'ectopicLaparoscopicRemoval',
    english: 'Laparoscopic Removal of Ectopic Pregnancy',
    tamil: MEDICAL_TERMS_TA.ectopicLaparoscopicRemoval,
    category: 'surgical',
    context: 'Minimally invasive keyhole surgery for tubal/ectopic pregnancy.'
  },
  {
    key: 'iui',
    english: 'Intrauterine Insemination (IUI)',
    tamil: MEDICAL_TERMS_TA.iui,
    category: 'fertility',
    context:
      'Minimally invasive outpatient procedure introducing washed, high-motility sperm into the uterine cavity at ovulation.'
  },
  {
    key: 'ivf',
    english: 'In Vitro Fertilisation (IVF)',
    tamil: MEDICAL_TERMS_TA.ivf,
    category: 'fertility',
    context: 'Egg retrieval, laboratory fertilisation with sperm, embryo culture, and transfer.'
  },
  {
    key: 'icsi',
    english: 'Intracytoplasmic Sperm Injection (ICSI)',
    tamil: MEDICAL_TERMS_TA.icsi,
    category: 'fertility',
    context: 'Specialised IVF technique injecting a single healthy sperm directly into an egg.'
  },
  {
    key: 'era',
    english: 'Endometrial Receptivity Analysis (ERA)',
    tamil: MEDICAL_TERMS_TA.era,
    category: 'fertility',
    context:
      'Molecular diagnostic test identifying the personalised window of implantation for embryo transfer, particularly helpful in recurrent implantation failure.'
  },
  {
    key: 'pgd',
    english: 'Preimplantation Genetic Diagnosis (PGD)',
    tamil: MEDICAL_TERMS_TA.pgd,
    category: 'fertility',
    context: 'Genetic screening of embryos prior to transfer/implantation.'
  },
  {
    key: 'fertilityEvaluation',
    english: 'Infertility / Fertility Evaluation',
    tamil: MEDICAL_TERMS_TA.fertilityEvaluation,
    category: 'fertility',
    context: 'Diagnostic workup for both male and female partners.'
  },
  {
    key: 'oncologyCare',
    english: 'Oncology Care / Oncology Surgeries',
    tamil: `${MEDICAL_TERMS_TA.oncologyCare} / ${MEDICAL_TERMS_TA.oncologySurgeries}`,
    category: 'specialities',
    context:
      'Distinguish general "Oncology Care" (consultations & supportive care) from specific "Oncology Surgeries" (breast, cervical, uterine, thyroidectomy) without overclaiming unconfirmed modalities.'
  },
  {
    key: 'diagnosticsAndLabs',
    english: 'Diagnostics and Laboratory Services',
    tamil: `${MEDICAL_TERMS_TA.diagnosticsServices} & ${MEDICAL_TERMS_TA.laboratoryServices}`,
    category: 'diagnostics',
    context:
      'Diagnostics covers X-ray, ECG, laboratory investigations, and Lakshmi Scans coordination; kept distinct from Pharmacy.'
  },
  {
    key: 'sterileAseptic',
    english: 'Sterile (Aseptic / Germ-free)',
    tamil: MEDICAL_TERMS_TA.sterileAseptic,
    category: 'hospital',
    context:
      'IMPORTANT: Translate as "கிருமிநீக்கம் செய்யப்பட்ட / தூய்மையான" for instruments, incubators, and anaesthesia — NEVER "மலட்டுத்தன்மை" (infertile).'
  }
];
