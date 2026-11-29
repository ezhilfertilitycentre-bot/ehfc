export interface ServiceItem {
  name: string;
  note?: string;
  isSubjectToConfirmation?: boolean;
}

export interface ClinicalGuideLink {
  title: string;
  path: string;
  desc: string;
}

export interface DepartmentHighlight {
  title: string;
  desc: string;
}

export interface ServiceCategoryData {
  slug: string;
  number: number;
  title: string;
  departmentGroup: 'fertility' | 'womens' | 'surgical' | 'diagnostics' | 'specialities' | 'facilities';
  tagline: string;
  shortDesc: string;
  fullOverview: string[];
  image?: string;
  customVisualTitle?: string;
  customVisualFeatures?: string[];
  iconName: string;
  badge: string;
  services: ServiceItem[];
  clinicalHighlights: DepartmentHighlight[];
  verificationNote?: string;
  clinicalDetailGuides?: ClinicalGuideLink[];
  relatedCategorySlugs: string[];
}

export const SERVICE_CATEGORIES: ServiceCategoryData[] = [
  {
    slug: "fertility-ivf",
    number: 1,
    title: "Fertility & IVF Services",
    departmentGroup: "fertility",
    tagline: "Advanced Assisted Reproductive Technology & Individualized Care",
    shortDesc: "Compassionate, evidence-based reproductive care with state-of-the-art IVF, ICSI micromanipulation, and individualized fertility roadmaps.",
    fullOverview: [
      "At Ezhil Hospital & Fertility Centre, our dedicated reproductive medicine wing has supported thousands of couples from Dharmapuri and across Tamil Nadu since 1998. We offer comprehensive fertility diagnostic workups, ovulation induction, intrauterine insemination (IUI), in vitro fertilization (IVF), and intracytoplasmic sperm injection (ICSI).",
      "Every treatment plan is tailored to the couple's specific clinical findings. With modern embryology incubators, clean air handling, and micromanipulation workstations, our laboratory provides the optimal environment for gamete handling and embryo development under experienced clinical oversight."
    ],
    image: "/images/ivf-treatment.jpg",
    iconName: "Sparkles",
    badge: "Dedicated Fertility Wing",
    services: [
      { name: "Infertility Evaluation & Consultation" },
      { name: "IUI (Intrauterine Insemination)" },
      { name: "IVF (In Vitro Fertilization)" },
      { name: "ICSI (Intracytoplasmic Sperm Injection)" },
      { name: "Male & Female Infertility Assessment" },
      { name: "PCOS / PCOD-Related Fertility Care" },
      { name: "Infertility Profile Testing" }
    ],
    clinicalHighlights: [
      {
        title: "Cleanroom Embryology Laboratory",
        desc: "Equipped with specialized embryo culture workstations, inverted microscopes, and sterile incubators designed for optimal blastocyst development."
      },
      {
        title: "Individualized Stimulation Protocols",
        desc: "Tailored hormonal medication regimens with frequent transvaginal follicular ultrasound monitoring to ensure patient safety and healthy oocyte yields."
      },
      {
        title: "Advanced ICSI Micromanipulation",
        desc: "High-magnification single-sperm microinjection for cases of severe male factor infertility, low motility, or previous conventional IVF fertilisation failure."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Causes of Infertility Guide",
        path: "/causes-of-infertility",
        desc: "Educational breakdown of female ovulatory, tubal, and uterine factors, alongside male semen quality and hormonal parameters."
      },
      {
        title: "Fertility Evaluation & Diagnostic Tests",
        path: "/fertility-evaluation",
        desc: "Step-by-step diagnostic roadmap including semen analysis, ovarian reserve AMH tests, pelvic ultrasound, and tubal patency review."
      }
    ],
    relatedCategorySlugs: ["laboratory", "ultrasound", "general-laparoscopic-surgery"]
  },
  {
    slug: "gynaecology-womens-health",
    number: 2,
    title: "Gynaecology & Women's Health",
    departmentGroup: "womens",
    tagline: "Comprehensive Clinical & Surgical Care Across All Stages of Life",
    shortDesc: "Preventive, diagnostic, and therapeutic gynaecological care covering menstrual health, fibroids, hysteroscopy, and minimally invasive laparoscopic surgeries.",
    fullOverview: [
      "Our Gynaecology Department provides attentive healthcare for women through adolescence, reproductive years, pregnancy, and menopause. We emphasize conservative medical therapies first, supported by modern diagnostic hysteroscopy and minimally invasive laparoscopic surgery when intervention is warranted.",
      "From treating irregular cycles, PCOS, ovarian cysts, and endometriosis to managing pelvic organ prolapse and uterine fibroids, our clinical team focuses on dignified, empathetic patient communication and rapid recovery."
    ],
    image: "/images/gynaecology-consult.jpg",
    iconName: "Heart",
    badge: "Women's Health",
    services: [
      { name: "Gynaecology Consultation" },
      { name: "Hysteroscopy" },
      { name: "Hysterectomy" },
      { name: "Laparoscopic Gynaecological Surgery" },
      { name: "Menstrual & Hormonal Health" },
      { name: "Family Planning Counselling" },
      { name: "Ectopic Pregnancy Care", note: "Diagnosis, clinical management, and referral pathways for ectopic pregnancy" }
    ],
    clinicalHighlights: [
      {
        title: "Minimally Invasive Laparoscopy",
        desc: "Keyhole surgical techniques for ovarian cyst removal, adhesiolysis, and laparoscopic hysterectomy with minimal scarring and fast post-op recovery."
      },
      {
        title: "Diagnostic & Operative Hysteroscopy",
        desc: "Direct visualization of the uterine cavity to assess polyps, fibroids, uterine septa, or unexplained heavy menstrual bleeding."
      },
      {
        title: "Ectopic Pregnancy Care",
        desc: "Clinical evaluation, haematological monitoring, and timely medical or surgical intervention pathways for ectopic (tubal) pregnancies. Surgical removal is performed laparoscopically — see General & Laparoscopic Surgical Services for the operative procedure."
      },
      {
        title: "Holistic Hormonal Care",
        desc: "Evidence-based protocols for menstrual irregularity, perimenopausal symptoms, hormonal imbalances, and adolescent gynaecology."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Endometriosis & Infertility Speciality",
        path: "/endometriosis-infertility",
        desc: "In-depth guide on recognizing symptoms, pelvic pain management, staging, and conservative laparoscopic surgical care."
      },
      {
        title: "Laparoscopic Removal of Ectopic Pregnancy (Surgical Wing)",
        path: "/services/general-laparoscopic-surgery",
        desc: "Review operative details, keyhole techniques, and post-operative recovery for laparoscopic ectopic pregnancy removal in our General & Laparoscopic Surgical wing."
      },
      {
        title: "Cosmetic Gynaecology & Wellness",
        path: "/cosmetic-gynaecology",
        desc: "Discreet and respectful care for intimate wellness, post-childbirth restoration, and non-surgical aesthetic gynaecology."
      }
    ],
    relatedCategorySlugs: ["fertility-ivf", "obstetrics-maternity", "general-laparoscopic-surgery"]
  },
  {
    slug: "obstetrics-maternity",
    number: 3,
    title: "Obstetrics & Maternity Care",
    departmentGroup: "womens",
    tagline: "Compassionate Maternal Supervision from Conception to Delivery",
    shortDesc: "Complete antenatal care, regular growth ultrasound monitoring, comfortable labour suites, and warm postnatal recovery support.",
    fullOverview: [
      "The arrival of a new family member is one of life's most precious milestones. At Ezhil Hospital, our maternity unit ensures both expectant mothers and their babies receive compassionate, round-the-clock medical attention throughout pregnancy, labour, delivery, and postpartum healing.",
      "We provide scheduled antenatal checkups, high-resolution obstetric ultrasound scans via Lakshmi Scans, nutritional guidance, pain management during labour, and dedicated neonatal stabilization right at delivery."
    ],
    image: "/images/maternity-care.jpg",
    iconName: "Baby",
    badge: "Maternity & Delivery Care",
    services: [
      { name: "Pregnancy Consultation" },
      { name: "Antenatal Care" },
      { name: "Labour & Delivery Care" },
      { name: "Postnatal Care" }
    ],
    clinicalHighlights: [
      {
        title: "Structured Antenatal Pathway",
        desc: "Scheduled maternal blood pressure tracking, gestational diabetes screening, fetal anomaly ultrasound reviews, and essential antenatal immunisations."
      },
      {
        title: "Clean & Sterile Labour Suites",
        desc: "Private labour rooms equipped with modern fetal cardiotocography (CTG) monitors, emergency resuscitation equipment, and skilled midwifery staff."
      },
      {
        title: "Compassionate Postnatal Recovery",
        desc: "Support for breastfeeding initiation, newborn feeding evaluation, postpartum maternal checks, and gentle care in peaceful recovery rooms."
      }
    ],
    relatedCategorySlugs: ["paediatrics-neonatal", "ultrasound", "vaccination"]
  },
  {
    slug: "general-laparoscopic-surgery",
    number: 4,
    title: "General & Laparoscopic Surgical Services",
    departmentGroup: "surgical",
    tagline: "Minimally Invasive Precision Surgery with Faster Recovery",
    shortDesc: "Comprehensive general and minimally invasive laparoscopic surgery including hernia repair, thyroidectomy, sebaceous cyst excision, lipoma excision, laparoscopic appendectomy, cholecystectomy, and ectopic pregnancy management.",
    fullOverview: [
      "Ezhil Hospital offers advanced minimally invasive surgical care performed by experienced general and laparoscopic surgeons. Laparoscopy utilizes tiny incisions, high-definition camera towers, and precision instruments to perform abdominal and pelvic procedures with reduced tissue trauma.",
      "Patients experience significantly less post-operative discomfort, shortened hospital stays, reduced wound infection rates, and faster return to their daily routines compared to traditional open surgery."
    ],
    image: "/images/laparoscopic-surgery.jpg",
    customVisualTitle: "Minimally Invasive Laparoscopic Surgery",
    customVisualFeatures: [
      "Keyhole Laparoscopic Approaches with Minimal Scarring",
      "Advanced Laparoscopic Tower with HD Optical Visualization",
      "Shortened Inpatient Stays & Prompt Day-Care Recovery"
    ],
    iconName: "Activity",
    badge: "Advanced Laparoscopy",
    services: [
      { name: "Hernia Surgery", note: "Surgical repair for inguinal, umbilical, and incisional hernias via open or minimally invasive tension-free mesh repair" },
      { name: "Laparoscopic Removal of Ectopic Pregnancy", note: "Minimally invasive keyhole surgical management of tubal/ectopic pregnancy with fertility preservation pathways" },
      { name: "Thyroidectomy", note: "Partial or total thyroid gland removal for nodules, goitres, and endocrine surgical indications" },
      { name: "Sebaceous Cyst Excision", note: "Sterile surgical excision of benign sebaceous / epidermoid cysts with intact capsule removal and minimal scarring" },
      { name: "Lipoma Excision", note: "Precision surgical removal of benign subcutaneous lipomas and fatty swellings with aesthetic skin closure" },
      { name: "Laparoscopic Appendectomy", note: "Keyhole surgical removal of the inflamed appendix with rapid post-operative recovery" },
      { name: "Laparoscopic Cholecystectomy", note: "Minimally invasive gallbladder removal for gallstones and cholecystitis" },
      { name: "Laparoscopic Hysterectomy", note: "Minimally invasive removal of the uterus for fibroids, abnormal uterine bleeding, or pelvic pathologies" },
      { name: "General Surgery Consultation & Evaluation", note: "Evaluation and minor surgical care for general surgical presentations" },
      { name: "Sterilisation Procedures", note: "Permanent family planning and sterilisation procedures" },
      { name: "Post-operative Care & Surgical Monitoring", note: "Standardized recovery protocols with continuous vital tracking, pain management, and attentive nursing" }
    ],
    clinicalHighlights: [
      {
        title: "Hernia Surgery & Abdominal Wall Repair",
        desc: "Surgical management for inguinal, umbilical, epigastric, and incisional hernias. Utilizing open or minimally invasive tension-free mesh repair techniques to restore abdominal wall strength and reduce recurrence risk."
      },
      {
        title: "Laparoscopic Removal of Ectopic Pregnancy",
        desc: "Timely, fertility-preserving keyhole surgery (salpingostomy or salpingectomy) for tubal and ectopic pregnancy presentations. Minimizes tissue trauma, internal bleeding risk, and post-operative discomfort. (Clinical diagnosis and monitoring pathways are linked in Gynaecology & Women's Health)."
      },
      {
        title: "Thyroidectomy (Thyroid Gland Surgery)",
        desc: "Carefully planned surgical excision of thyroid tissue—partial hemithyroidectomy, subtotal, or total thyroidectomy—for symptomatic thyroid nodules, toxic or non-toxic goitres, and endocrine clinical indications, with strict preservation of the recurrent laryngeal nerves and parathyroid glands."
      },
      {
        title: "Sebaceous Cyst Excision & Minor Soft-Tissue Surgery",
        desc: "Precise surgical excision of benign epidermoid and sebaceous cysts performed under sterile local anaesthesia. Complete capsule removal ensures negligible recurrence rates, with fine suturing to guarantee optimal cosmetic healing."
      },
      {
        title: "Lipoma Excision & Benign Lump Removal",
        desc: "Outpatient and day-care surgical removal of benign subcutaneous lipomas from the neck, shoulders, back, abdomen, or extremities with gentle tissue dissection and aesthetic layered wound closure."
      },
      {
        title: "Laparoscopic Gallbladder & Appendix Surgery",
        desc: "Minimally invasive keyhole procedures for acute and recurrent appendicitis (appendectomy) and symptomatic gallstone disease (cholecystectomy), allowing same-day or next-day ambulation and minimal scarring."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Laparoscopic Endometriosis Surgery",
        path: "/endometriosis-infertility",
        desc: "Minimally invasive cystectomy, adhesiolysis, and pelvic restoration for patients experiencing chronic pelvic pain or infertility."
      },
      {
        title: "Ectopic Pregnancy — Clinical Background & Diagnosis",
        path: "/services/gynaecology-womens-health",
        desc: "Learn about ectopic pregnancy clinical signs, early ultrasound detection, and conservative vs surgical pathways under Gynaecology & Women's Health."
      }
    ],
    relatedCategorySlugs: ["operation-theatre", "inpatient-care", "gynaecology-womens-health"]
  },
  {
    slug: "family-planning",
    number: 5,
    title: "Family Planning & Sterilisation",
    departmentGroup: "surgical",
    tagline: "Informed, Confidential Reproductive Health Guidance",
    shortDesc: "Safe, confidential reproductive counselling, contraception advice, and permanent surgical family planning options.",
    fullOverview: [
      "Family planning is a fundamental aspect of preventive reproductive healthcare. At Ezhil Hospital, we provide supportive, non-judgmental guidance to help individuals and couples make informed decisions regarding birth spacing and completed family planning.",
      "We offer counselling on temporary contraceptive methods as well as safe surgical permanent sterilisation procedures performed with strict sterile surgical standards and patient consent."
    ],
    image: "/images/family-planning.jpg",
    customVisualTitle: "Confidential Reproductive Planning",
    customVisualFeatures: [
      "Informed Contraceptive Choice & Birth Spacing Guidance",
      "Surgical Tubectomy & Vasectomy Eligibility Evaluation",
      "Complete Patient Confidentiality & Ethical Protocols"
    ],
    iconName: "Users",
    badge: "Confidential Care",
    services: [
      { name: "Family Planning Counselling" },
      { name: "Government-Approved Sterilisation Centre", note: "Accredited clinical procedure facility; formal documentation maintained on hospital file", isSubjectToConfirmation: true },
      { name: "Male Sterilisation (Vasectomy)", note: "Provided following clinical evaluation & eligibility confirmation", isSubjectToConfirmation: true },
      { name: "Female Sterilisation (Tubectomy)", note: "Provided following clinical evaluation & eligibility confirmation", isSubjectToConfirmation: true }
    ],
    verificationNote: "All sterilisation and family planning procedures are performed following formal clinical review, informed consent, and hospital documentation protocols.",
    clinicalHighlights: [
      {
        title: "Comprehensive Contraception Counselling",
        desc: "Detailed discussions on the benefits, mechanisms, and suitability of temporary and permanent birth planning options."
      },
      {
        title: "Minimally Invasive Tubectomy",
        desc: "Safe female permanent sterilisation performed through keyhole or mini-laparotomy approaches under sterile theatre conditions."
      },
      {
        title: "Confidential Consultation",
        desc: "Private consultation rooms ensuring complete discretion and dignity for both partners."
      }
    ],
    relatedCategorySlugs: ["gynaecology-womens-health", "general-laparoscopic-surgery", "opd-reception"]
  },
  {
    slug: "cardiology",
    number: 6,
    title: "Cardiology Services",
    departmentGroup: "diagnostics",
    tagline: "Cardiovascular Health Evaluations & Diagnostics",
    shortDesc: "Outpatient cardiac evaluations, 24-hour electrocardiogram (ECG) monitoring, and specialist cardiology opinions.",
    fullOverview: [
      "Heart health is central to overall vitality and safe surgical outcomes. Ezhil Hospital provides clinical cardiovascular assessments, pre-operative cardiac fitness evaluations, and routine electrocardiogram (ECG) testing for outpatients and inpatients.",
      "Visiting and on-call cardiology specialists provide expert opinions for patients presenting with hypertension, chest discomfort, breathlessness, palpitations, or lifestyle-related cardiovascular risk factors."
    ],
    image: "/images/cardiology-ecg.jpg",
    iconName: "HeartPulse",
    badge: "Cardiac Care",
    services: [
      { name: "Cardiology Consultation" },
      { name: "ECG (Electrocardiogram)", note: "12-lead ECG available for outpatient and pre-operative cardiac evaluation" },
      { name: "24-Hour ECG Monitoring", note: "Extended monitoring availability confirmed upon scheduling", isSubjectToConfirmation: true },
      { name: "Cardiology Specialist Opinion Available", note: "Consultations scheduled on specialist review basis", isSubjectToConfirmation: true }
    ],
    verificationNote: "Continuous monitoring availability and specialist consultation dates are confirmed with hospital reception.",
    clinicalHighlights: [
      {
        title: "Pre-Operative Cardiac Clearances",
        desc: "Thorough heart evaluations before surgical and laparoscopic procedures to ensure maximum anaesthetic safety."
      },
      {
        title: "Electrocardiography (ECG)",
        desc: "Prompt diagnostic 12-lead ECG recording to detect arrhythmias, ischemic changes, and conduction abnormalities."
      },
      {
        title: "Hypertension & Lifestyle Guidance",
        desc: "Personalized medical management and lifestyle recommendations for managing high blood pressure and cardiac risks."
      }
    ],
    relatedCategorySlugs: ["laboratory", "diagnostics", "opd-reception"]
  },
  {
    slug: "paediatrics-neonatal",
    number: 7,
    title: "Paediatrics & Neonatal Care",
    departmentGroup: "womens",
    tagline: "Gentle Medical Supervision for Newborns & Growing Children",
    shortDesc: "Pediatric health monitoring, newborn health assessments, phototherapy for neonatal jaundice, and senior medical officer care.",
    fullOverview: [
      "Children require dedicated, gentle medical care tailored to their developmental stages. Our Paediatrics Department provides health supervision for infants, young children, and adolescents, addressing common childhood infections, growth tracking, and developmental milestones.",
      "For newborns born at Ezhil Hospital, our team provides immediate newborn evaluation, APGAR assessment, warm nursery care, and blue-light phototherapy for physiological jaundice."
    ],
    image: "/images/paediatric-care.jpg",
    customVisualTitle: "Gentle Paediatric & Newborn Care",
    customVisualFeatures: [
      "Immediate Newborn Assessment & Pediatric Supervision",
      "Specialized LED Phototherapy for Neonatal Jaundice",
      "Comprehensive Childhood Growth & Milestone Guidance"
    ],
    iconName: "Baby",
    badge: "Pediatric Care",
    services: [
      { name: "Paediatrics Department" },
      { name: "Senior Medical Officer Care" },
      { name: "24/7 Medical Services Available", note: "Emergency medical officer on duty", isSubjectToConfirmation: true },
      { name: "Newborn Care & Assessment" },
      { name: "NICU (Neonatal Intensive Care Unit)", note: "Level of intensive monitoring subject to current operational schedule", isSubjectToConfirmation: true },
      { name: "Phototherapy for Newborns" }
    ],
    verificationNote: "NICU (Neonatal Intensive Care Unit) facilities are subject to current operational confirmation.",
    clinicalHighlights: [
      {
        title: "Immediate Neonatal Assessment",
        desc: "Routine physical checks, birth weight tracking, oxygenation checks, and early breastfeeding support right after delivery."
      },
      {
        title: "Phototherapy for Jaundice",
        desc: "Safe, effective overhead LED phototherapy units with eye protection to reduce elevated newborn bilirubin levels safely."
      },
      {
        title: "Growth & Nutritional Monitoring",
        desc: "Regular pediatric reviews tracking height, weight, head circumference, and dietary advice for growing toddlers."
      }
    ],
    relatedCategorySlugs: ["obstetrics-maternity", "vaccination", "pharmacy"]
  },
  {
    slug: "laboratory",
    number: 8,
    title: "Laboratory Services",
    departmentGroup: "diagnostics",
    tagline: "Accurate In-House Pathology, Biochemistry & Hormone Testing",
    shortDesc: "Reliable diagnostic testing including reproductive hormone panels, clinical biochemistry, microbiology, karyotyping, and prenatal screening.",
    fullOverview: [
      "Accurate medical diagnoses and successful fertility treatments depend directly on laboratory precision. Ezhil Hospital's in-house laboratory is equipped with automated biochemistry analyzers, hormonal immunoassay systems, and strict internal quality assurance.",
      "We perform routine haematology panels, infection screenings, specialized female and male reproductive hormone profiles (AMH, FSH, LH, Estradiol, Prolactin, Testosterone), and antenatal double/triple marker screening."
    ],
    image: "/images/pathology-laboratory.jpg",
    iconName: "Microscope",
    badge: "Diagnostic Testing",
    services: [
      { name: "24/7 Laboratory Services", note: "Routine and emergency sample testing", isSubjectToConfirmation: true },
      { name: "Biochemistry Testing" },
      { name: "Microbiology Testing" },
      { name: "Pathology Sample Testing" },
      { name: "Hormone Profile Testing (FSH, LH, AMH, Prolactin, Estradiol)" },
      { name: "Immunology Profile Testing" },
      { name: "Anaemia Profile Testing" },
      { name: "Infertility Profile Testing" },
      { name: "Karyotyping" },
      { name: "Double Marker Test" },
      { name: "Triple Marker Test" }
    ],
    clinicalHighlights: [
      {
        title: "Reproductive Hormone Profiling",
        desc: "Rapid-turnaround automated testing of AMH (ovarian reserve), LH, FSH, Prolactin, and Estradiol to guide fertility cycle management."
      },
      {
        title: "Prenatal Genetic & Marker Screening",
        desc: "Double Marker and Triple Marker screening tests for early evaluation of fetal chromosomal health during pregnancy."
      },
      {
        title: "Strict Quality Control",
        desc: "Standardized calibration protocols, barcoded sample tracking, and supervision by qualified laboratory personnel."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Fertility Evaluation & Diagnostic Tests",
        path: "/fertility-evaluation",
        desc: "How laboratory hormone panels and diagnostic semen analysis combine to form a clear fertility roadmap."
      }
    ],
    relatedCategorySlugs: ["fertility-ivf", "ultrasound", "obstetrics-maternity"]
  },
  {
    slug: "ultrasound",
    number: 9,
    title: "USG & Ultrasound Services (Lakshmi Scans)",
    departmentGroup: "diagnostics",
    tagline: "High-Resolution Pelvic, Abdominal & Fetal Ultrasound Imaging (Lakshmi Scans)",
    shortDesc: "Equipped with Lakshmi Scans for high-precision diagnostic ultrasound, follicular ovulation tracking, and comprehensive pregnancy scans.",
    fullOverview: [
      "Ultrasound is an indispensable, non-invasive imaging modality for both obstetrics and reproductive medicine. Through our diagnostic facility, Lakshmi Scans, Ezhil Hospital provides high-resolution transvaginal, transabdominal, and Doppler ultrasonography.",
      "From detailed fertility follicular tracking during IUI/IVF cycles to first-trimester NT scans, mid-trimester anomaly scans, and fetal growth monitoring, Lakshmi Scans delivers clear diagnostic clarity.",
      "For X-ray radiography, 12-lead ECG, and in-house laboratory investigations, please also see our dedicated Diagnostics Services department."
    ],
    image: "/images/ultrasound-scan.jpg",
    iconName: "Activity",
    badge: "Lakshmi Scans",
    services: [
      { name: "Abdominal Ultrasound" },
      { name: "Obstetric Ultrasound" },
      { name: "Gynaecological Scan" },
      { name: "Follicular Study (Ovulation Tracking)" },
      { name: "NT (Nuchal Translucency) Scan" },
      { name: "Anomaly Scan" },
      { name: "X-ray (via Diagnostics Wing)", note: "Diagnostic radiography for relevant clinical indications" },
      { name: "Echo Scan", note: "Specific scan modality and schedule confirmed upon request", isSubjectToConfirmation: true }
    ],
    clinicalHighlights: [
      {
        title: "Follicular Monitoring (Ovulation Tracking)",
        desc: "Serial high-resolution pelvic ultrasound scans at Lakshmi Scans to track follicular growth and endometrial thickness during natural and stimulated cycles."
      },
      {
        title: "Comprehensive Fetal Anomaly Scans",
        desc: "Systematic anatomical evaluation between 18–22 weeks to assess fetal organ development, spine, heart, and placenta location."
      },
      {
        title: "Abdominal & Pelvic Pathology Imaging",
        desc: "Clear diagnostic scans for uterine fibroids, adenomyosis, ovarian cysts, gallstones, renal calculi, and pelvic inflammatory findings."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Pelvic & Follicular Ultrasound Diagnostics",
        path: "/fertility-evaluation",
        desc: "Explore how high-resolution ultrasound imaging at Lakshmi Scans forms the foundation of our fertility evaluations."
      }
    ],
    relatedCategorySlugs: ["fertility-ivf", "obstetrics-maternity", "diagnostics"]
  },
  {
    slug: "operation-theatre",
    number: 10,
    title: "Operation Theatre & Surgical Facilities",
    departmentGroup: "surgical",
    tagline: "Sterile, Modern Surgical Theatres for Safety & Efficacy",
    shortDesc: "Infection-controlled operating theatre suite equipped with modern electronic surgical tables, laparoscopic towers, and sterile recovery bays.",
    fullOverview: [
      "Patient safety during surgery relies on uncompromising sterility, advanced instrumentation, and vigilant anaesthetic monitoring. Ezhil Hospital's surgical theatre suite is designed to prevent cross-contamination and support delicate open and minimally invasive operations.",
      "The OT facility features ergonomic multi-positioning surgical tables, high-intensity LED surgical lighting, multi-parameter anaesthesia workstations, and high-definition laparoscopy equipment."
    ],
    image: "/images/surgical-care.jpg",
    iconName: "Building2",
    badge: "Sterile OT Suite",
    services: [
      { name: "Well-Equipped Operation Theatre" },
      { name: "Advanced Surgical Instruments" },
      { name: "Clean & Sterile OT Environment" },
      { name: "Laparoscopic Surgical Instruments" },
      { name: "Advanced Electronic OT Tables", note: "Equipped for ergonomic multi-angle positioning", isSubjectToConfirmation: true }
    ],
    clinicalHighlights: [
      {
        title: "Stringent Infection Control",
        desc: "Strict sterilization workflows with autoclave monitoring, chemical biological indicators, and dedicated sterile scrub zones."
      },
      {
        title: "Advanced Laparoscopic Tower",
        desc: "High-definition camera systems, fiberoptic light sources, insufflators, and precision electrosurgical units for keyhole surgery."
      },
      {
        title: "Continuous Anaesthesia Monitoring",
        desc: "Multi-parameter monitoring of ECG, SpO2, blood pressure, end-tidal CO2, and temperature throughout surgical procedures."
      }
    ],
    relatedCategorySlugs: ["general-laparoscopic-surgery", "inpatient-care", "gynaecology-womens-health"]
  },
  {
    slug: "inpatient-care",
    number: 11,
    title: "Inpatient Ward & Patient Care",
    departmentGroup: "facilities",
    tagline: "Clean, Calm Environment for Restful Recovery",
    shortDesc: "Comfortable air-conditioned rooms, hygienic surroundings, attentive round-the-clock nursing care, and regular medical officer rounds.",
    fullOverview: [
      "Healing happens best in a calm, supportive, and hygienic atmosphere. Ezhil Hospital's inpatient facilities provide pleasant accommodations for patients recovering from childbirth, fertility procedures, or general and laparoscopic surgeries.",
      "Our nursing team ensures continuous monitoring, timely medication administration, nutritional guidance, and responsive assistance to make each patient's stay safe and comfortable."
    ],
    image: "/images/inpatient-care.jpg",
    customVisualTitle: "Hygienic Inpatient Recovery Ward",
    customVisualFeatures: [
      "Air-Conditioned & Restful Patient Recovery Rooms",
      "Attentive Round-the-Clock Ward Nursing Care",
      "Regular Medical Officer Support & Sanitisation Protocols"
    ],
    iconName: "Bed",
    badge: "Inpatient Care",
    services: [
      { name: "Clean & Calm Environment" },
      { name: "24/7 Nursing Care", note: "Round-the-clock ward nurse supervision", isSubjectToConfirmation: true },
      { name: "Medical Officer Support" },
      { name: "Housekeeping Services" },
      { name: "Air-Conditioned Rooms Available" },
      { name: "Post-operative Ward / Recovery Care" }
    ],
    clinicalHighlights: [
      {
        title: "Attentive 24/7 Nursing Supervision",
        desc: "Dedicated ward nurses providing continuous care, medication scheduling, wound dressing, and rapid response to call bells."
      },
      {
        title: "Comfortable Room Options",
        desc: "Air-conditioned and well-ventilated rooms with comfortable patient beds, attendant seating, and clean attached restrooms."
      },
      {
        title: "Rigorous Housekeeping Standards",
        desc: "Daily sanitization and disinfection protocols ensuring pristine, infection-free inpatient corridors and recovery rooms."
      }
    ],
    relatedCategorySlugs: ["opd-reception", "operation-theatre", "pharmacy"]
  },
  {
    slug: "opd-reception",
    number: 12,
    title: "Outpatient Department (OPD) & Reception",
    departmentGroup: "facilities",
    tagline: "Spacious, Welcoming Patient Reception & Waiting Amenities",
    shortDesc: "Streamlined registration, clear desk guidance, comfortable patient waiting areas, and clean drinking water facilities.",
    fullOverview: [
      "Our Outpatient Department is designed to make your hospital visit smooth, organized, and reassuring from the moment you step through our doors. Reception staff are available to assist with doctor appointments, clinic schedules, and diagnostic test directions.",
      "We provide spacious, airy waiting lounges, purified reverse-osmosis drinking water, clear signage, and an uplifting atmosphere adorned with motivational wellness quotes."
    ],
    image: "/images/opd-reception.jpg",
    iconName: "Users",
    badge: "OPD Amenities",
    services: [
      { name: "Spacious & Well-Ventilated Reception" },
      { name: "Comfortable Patient Waiting Area (Capacity up to 100 Patients)", note: "Spacious seating arranged for patient comfort", isSubjectToConfirmation: true },
      { name: "Reception & Patient Assistance" },
      { name: "Purified Drinking Water Facilities" },
      { name: "Positive & Motivational Wellness Quotes" }
    ],
    clinicalHighlights: [
      {
        title: "Clear Registration & Guidance",
        desc: "Friendly desk personnel helping patients locate consulting rooms, scan departments, and laboratory counters without delay."
      },
      {
        title: "Comfortable Waiting Lounges",
        desc: "High-ceiling, naturally ventilated waiting spaces with ample seating designed to minimize congestion during busy clinic hours."
      },
      {
        title: "Hygienic Public Amenities",
        desc: "Continuous access to certified RO purified drinking water and well-maintained patient restrooms."
      }
    ],
    relatedCategorySlugs: ["pharmacy", "inpatient-care", "diagnostics"]
  },
  {
    slug: "pharmacy",
    number: 13,
    title: "Pharmacy Services & Medical Store",
    departmentGroup: "facilities",
    tagline: "Licensed In-House Pharmacy, Medicine Availability & Storage Care",
    shortDesc: "Dedicated in-house pharmacy and medical store providing quality-assured prescription medicines, with temperature-controlled storage where applicable.",
    fullOverview: [
      "Timely access to genuine, properly stored medication is essential for fertility treatment, maternity care, and surgical recovery. Ezhil Hospital operates an in-house pharmacy and medical store so patients can conveniently collect prescribed medicines on-site.",
      "Our pharmacy stocks quality-assured medicines from standard licensed sources, and maintains refrigerated storage support for temperature-sensitive medicines, vaccines, and injections where applicable and confirmed."
    ],
    image: "/images/hospital-pharmacy.jpg",
    iconName: "Pill",
    badge: "Pharmacy Services",
    services: [
      { name: "Pharmacy & Medical Store", note: "In-house licensed pharmacy supporting outpatient and inpatient prescriptions" },
      { name: "Availability of Medicines", note: "Quality-assured medicines sourced from standard licensed pharmaceutical suppliers" },
      { name: "Refrigerated Storage for Temperature-Sensitive Medicines", note: "Cold-storage support where confirmed and clinically indicated; specific cold-chain stock confirmed at the pharmacy desk", isSubjectToConfirmation: true },
      { name: "Vaccine & Injection Storage, where applicable", note: "Stored under appropriate temperature protocols where applicable", isSubjectToConfirmation: true }
    ],
    verificationNote: "Specific medicine availability, refrigerated storage items, and vaccine stock are confirmed directly with the hospital pharmacy desk.",
    clinicalHighlights: [
      {
        title: "In-House Medical Store Access",
        desc: "Conveniently located within the hospital premises for prompt dispensing after OPD consultations, maternity visits, or surgical discharge."
      },
      {
        title: "Quality-Assured Medicine Sourcing",
        desc: "Procurement from verified, licensed pharmaceutical distributors to support safe and reliable patient care."
      },
      {
        title: "Temperature-Controlled Storage Support",
        desc: "Refrigerated storage for temperature-sensitive medicines, injections, and vaccines where applicable and confirmed."
      }
    ],
    relatedCategorySlugs: ["vaccination", "inpatient-care", "fertility-ivf"]
  },
  {
    slug: "vaccination",
    number: 14,
    title: "Vaccination & Immunisation Services",
    departmentGroup: "facilities",
    tagline: "Protective Immunisation for Newborns, Mothers & Eligible Adults",
    shortDesc: "Newborn and paediatric vaccination, antenatal vaccination, cancer-preventive vaccination for eligible men and women, and other recommended vaccinations.",
    fullOverview: [
      "Immunisation is a cornerstone of preventive healthcare across every stage of life. Ezhil Hospital & Fertility Centre provides vaccination and immunisation services for newborns, children, expectant mothers, and eligible adults in accordance with clinical guidance.",
      "In addition to newborn, paediatric, antenatal, and routine recommended vaccinations, the hospital offers cancer-preventive vaccination for eligible men and women. Specific vaccine types, age eligibility criteria, dosage schedules, and availability are confirmed directly with the hospital at consultation."
    ],
    image: "/images/vaccination-care.jpg",
    iconName: "Syringe",
    badge: "Immunisation & Prevention",
    services: [
      { name: "Cancer-Preventive Vaccination", note: "Confirmed offering for eligible men and women. Specific vaccine names, age eligibility, and dosing schedules are confirmed with our medical team before administration.", isSubjectToConfirmation: true },
      { name: "Newborn & Paediatric Vaccination", note: "Scheduled newborn and childhood immunisations coordinated with our Paediatrics wing; specific schedules confirmed with the hospital." },
      { name: "Antenatal Vaccination", note: "Recommended maternal vaccinations during pregnancy as advised by the obstetrician." },
      { name: "Other Recommended Vaccinations", note: "Additional recommended vaccinations provided based on clinical evaluation and current availability.", isSubjectToConfirmation: true }
    ],
    verificationNote: "Specific vaccine names, age eligibility, number of doses, and current availability are confirmed directly with the hospital prior to vaccination.",
    clinicalHighlights: [
      {
        title: "Cancer-Preventive Vaccination",
        desc: "Offered for eligible men and women to support preventive oncology protection. Eligibility criteria, recommended schedule, and availability are confirmed at clinical consultation."
      },
      {
        title: "Newborn & Paediatric Immunisation",
        desc: "Guided childhood immunisation support following birth and during paediatric follow-ups in coordination with our medical team."
      },
      {
        title: "Antenatal & Recommended Care",
        desc: "Maternal antenatal vaccination guidance and other clinically recommended immunisations with safe storage and documentation."
      }
    ],
    relatedCategorySlugs: ["paediatrics-neonatal", "obstetrics-maternity", "oncology"]
  },
  {
    slug: "diagnostics",
    number: 15,
    title: "Diagnostics Services",
    departmentGroup: "diagnostics",
    tagline: "Integrated X-ray, ECG, Laboratory Investigations & Scan Coordination",
    shortDesc: "Comprehensive diagnostic services including X-ray radiography, 12-lead ECG, in-house laboratory investigations, and ultrasound imaging coordination via Lakshmi Scans.",
    fullOverview: [
      "Prompt, accurate diagnostic testing enables timely medical decisions across fertility care, maternity, cardiology, and surgery. Ezhil Hospital & Fertility Centre offers dedicated Diagnostics Services separate from our Pharmacy wing so patients can easily locate all testing facilities.",
      "Our diagnostic offerings include plain X-ray radiography, 12-lead ECG evaluations, comprehensive in-house laboratory investigations, and high-resolution ultrasound imaging through Lakshmi Scans."
    ],
    image: "/images/diagnostics-centre.jpg",
    iconName: "Microscope",
    badge: "Diagnostic Wing",
    services: [
      { name: "X-ray (Diagnostic Radiography)", note: "Plain radiography for relevant chest, orthopaedic, abdominal, and pre-operative clinical indications" },
      { name: "ECG (Electrocardiogram)", note: "12-lead ECG available for outpatient cardiac assessment and pre-operative fitness screening" },
      { name: "Laboratory Investigations", note: "Biochemistry, microbiology, pathology, anaemia, immunology, hormone profiles, and prenatal marker tests" },
      { name: "Ultrasound Imaging (Lakshmi Scans)", note: "Pelvic, abdominal, obstetric, follicular study, NT, and anomaly ultrasound scans" },
      { name: "Infertility Profile & Semen Analysis", note: "Diagnostic fertility investigations for male and female partners" },
      { name: "24-Hour ECG & Echo Scan", note: "Extended monitoring and echo scan availability confirmed upon scheduling with reception", isSubjectToConfirmation: true }
    ],
    verificationNote: "Specific diagnostic test timings, fasting instructions, and scheduled scan modalities are confirmed with the diagnostics reception desk.",
    clinicalHighlights: [
      {
        title: "X-ray & ECG Investigations",
        desc: "On-site diagnostic X-ray radiography and 12-lead electrocardiogram (ECG) evaluations supporting routine and pre-operative care."
      },
      {
        title: "In-House Laboratory Testing",
        desc: "Biochemistry, pathology, microbiology, reproductive hormone panels, and antenatal screening under standardized quality control."
      },
      {
        title: "Lakshmi Scans Ultrasound Support",
        desc: "Seamless coordination with Lakshmi Scans for obstetric, gynaecological, abdominal, and fertility follicular ultrasound imaging."
      }
    ],
    clinicalDetailGuides: [
      {
        title: "Fertility Evaluation & Diagnostic Tests",
        path: "/fertility-evaluation",
        desc: "Learn how laboratory hormone panels, semen analysis, and Lakshmi Scans ultrasound combine in fertility workups."
      }
    ],
    relatedCategorySlugs: ["laboratory", "ultrasound", "cardiology"]
  },
  {
    slug: "ent",
    number: 16,
    title: "ENT Services",
    departmentGroup: "specialities",
    tagline: "Ear, Nose & Throat (ENT) Consultations & Clinical Care",
    shortDesc: "Dedicated Ear, Nose and Throat consultations for patients seeking clinical evaluation and medical guidance in Harur, Dharmapuri.",
    fullOverview: [
      "Ezhil Hospital & Fertility Centre provides dedicated Ear, Nose and Throat (ENT) consultations as a standalone speciality wing so patients can easily access ENT care without navigating combined multi-speciality listings.",
      "Patients experiencing ear, nose, throat, sinus, or voice-related concerns can consult our clinical desk to schedule an ENT evaluation and receive appropriate medical guidance."
    ],
    image: "/images/ent-consult.jpg",
    iconName: "Stethoscope",
    badge: "Ear, Nose & Throat",
    services: [
      { name: "Ear, Nose & Throat (ENT) Consultations", note: "Outpatient ENT clinical consultation and symptom assessment" },
      { name: "Visiting ENT Specialist Schedule", note: "Consultation days, timings, and specific ENT procedural availability confirmed with hospital reception", isSubjectToConfirmation: true }
    ],
    verificationNote: "Only confirmed outpatient ENT consultation services are listed. Please contact hospital reception to confirm visiting ENT specialist timings and specific procedure availability.",
    clinicalHighlights: [
      {
        title: "Dedicated ENT Consultation Desk",
        desc: "Structured outpatient appointments for ear, nose, and throat complaints with clear referral and follow-up coordination."
      },
      {
        title: "Integrated Diagnostic Support",
        desc: "Convenient access to in-house laboratory investigations and X-ray imaging when advised during consultation."
      },
      {
        title: "Schedule Confirmation",
        desc: "Visiting ENT specialist consultation days are confirmed directly by our reception desk on 8056984522 / 9442497622."
      }
    ],
    relatedCategorySlugs: ["opd-reception", "diagnostics", "pharmacy"]
  },
  {
    slug: "oncology",
    number: 17,
    title: "Oncology Services",
    departmentGroup: "specialities",
    tagline: "Oncology Consultation, Supportive Care & Coordinated Evaluation",
    shortDesc: "Compassionate oncology consultations, symptomatic supportive care, and coordinated surgical evaluation pathways.",
    fullOverview: [
      "Facing a suspected or diagnosed oncological condition requires timely medical clarity, empathy, and coordinated clinical support. Ezhil Hospital & Fertility Centre offers dedicated Oncology Services focused on oncology consultations and supportive care.",
      "Our team coordinates oncology consultation reviews, symptomatic supportive care, and confirmed surgical evaluation pathways (including thyroidectomy and breast, cervical, or uterine surgical care), while guiding families clearly on specialist schedules."
    ],
    image: "/images/oncology-care.jpg",
    iconName: "HeartHandshake",
    badge: "Oncology & Supportive Care",
    services: [
      { name: "Oncology Consultation", note: "Specialist oncology clinical consultation and treatment pathway guidance; schedule confirmed with reception", isSubjectToConfirmation: true },
      { name: "Supportive Care", note: "Symptomatic supportive care, recovery monitoring, and compassionate patient/family guidance" },
      { name: "Surgical Evaluation (Breast, Cervical, Uterine & Thyroid)", note: "Coordinated surgical assessment with our General & Laparoscopic Surgical wing" }
    ],
    verificationNote: "Oncology specialist consultation schedules and specific treatment modalities are confirmed directly with hospital reception.",
    clinicalHighlights: [
      {
        title: "Oncology Consultation",
        desc: "Dedicated consultation support for clinical review, diagnostic report evaluation, and structured care planning."
      },
      {
        title: "Compassionate Supportive Care",
        desc: "Attentive symptom relief, post-operative monitoring, and supportive medical supervision tailored to patient comfort."
      },
      {
        title: "Preventive & Surgical Coordination",
        desc: "Linked with our Vaccination wing (cancer-preventive vaccination for eligible men and women) and surgical services."
      }
    ],
    relatedCategorySlugs: ["general-laparoscopic-surgery", "vaccination", "diagnostics"]
  },
  {
    slug: "diabetology",
    number: 18,
    title: "Diabetology Services",
    departmentGroup: "specialities",
    tagline: "Diabetes-Related Consultation, Monitoring & Lifestyle Care",
    shortDesc: "Dedicated diabetes-related consultation, blood glucose review, and ongoing care support coordinated with our medical and laboratory teams.",
    fullOverview: [
      "Effective blood sugar management plays a vital role in long-term metabolic health, safe pregnancies, fertility wellness, and surgical recovery. Ezhil Hospital & Fertility Centre provides dedicated Diabetology Services for patients seeking diabetes-related consultation and care.",
      "Supported by our in-house diagnostic laboratory and obstetrics/medical teams, we assist patients with blood glucose monitoring, gestational diabetes follow-up, and lifestyle guidance. Availability of any visiting diabetology specialist is confirmed directly with hospital reception."
    ],
    image: "/images/diabetology-consult.jpg",
    iconName: "HeartPulse",
    badge: "Diabetes Consultation & Care",
    services: [
      { name: "Diabetes-Related Consultation & Care", note: "Clinical consultation, medication review, and lifestyle counselling for blood sugar management" },
      { name: "Blood Glucose & Laboratory Monitoring", note: "Supported by in-house biochemistry and glucose investigations" },
      { name: "Gestational Diabetes Support", note: "Coordinated blood glucose tracking during pregnancy with Obstetrics & Maternity Care" },
      { name: "Specialist Consultation Availability", note: "Please confirm visiting specialist schedules with hospital reception prior to your visit", isSubjectToConfirmation: true }
    ],
    verificationNote: "Diabetes-related consultation and care are available through our medical team; we do not claim a dedicated full-time diabetologist on staff unless confirmed with hospital reception.",
    clinicalHighlights: [
      {
        title: "Diabetes Consultation & Guidance",
        desc: "Structured blood sugar review, practical dietary and lifestyle guidance, and medication follow-up."
      },
      {
        title: "In-House Laboratory Coordination",
        desc: "Convenient access to blood glucose and biochemistry tests within the hospital for timely clinical adjustments."
      },
      {
        title: "Pre-Operative & Antenatal Support",
        desc: "Coordinated glycaemic monitoring for expectant mothers and patients preparing for surgery."
      }
    ],
    relatedCategorySlugs: ["laboratory", "obstetrics-maternity", "cardiology"]
  },
  {
    slug: "home-care",
    number: 19,
    title: "Home Care Services",
    departmentGroup: "facilities",
    tagline: "Hospital-Guided Home Care Coordination (Details Pending Confirmation)",
    shortDesc: "Dedicated Home Care Services enquiry and coordination page at Ezhil Hospital & Fertility Centre. Specific home-care service offerings are pending final client confirmation.",
    fullOverview: [
      "Ezhil Hospital & Fertility Centre is establishing Home Care Services to help patients and families in and around Dharmapuri enquire about hospital-guided support beyond clinic visits.",
      "To ensure complete accuracy and transparency, the exact list of home-care services, clinical eligibility criteria, service hours, and coverage areas is currently pending final confirmation from the hospital. Please contact our reception desk directly to confirm what support is available for your needs."
    ],
    image: "/images/home-care.jpg",
    iconName: "Home",
    badge: "Pending Client Confirmation",
    services: [
      {
        name: "Home Care Service List (Pending Client Confirmation)",
        note: "Specific home-care services offered by the hospital are awaiting final client confirmation and will be published here once confirmed.",
        isSubjectToConfirmation: true
      },
      {
        name: "Home Care Enquiry & Eligibility Coordination",
        note: "Patients and families may contact hospital reception via our Contact Us page, phone, or WhatsApp to check current availability.",
        isSubjectToConfirmation: true
      }
    ],
    verificationNote: "Pending Client Confirmation: Detailed home-care service offerings, clinical scope, coverage areas, and timings have not yet been finalised by the client. Please contact Ezhil Hospital directly before making arrangements.",
    clinicalHighlights: [
      {
        title: "Hospital-Guided Enquiries",
        desc: "All home care requests are reviewed through Ezhil Hospital's reception and clinical coordination team."
      },
      {
        title: "Accurate, Verified Scope",
        desc: "Specific home-care services will be listed only after formal confirmation from hospital management."
      },
      {
        title: "Direct Contact Support",
        desc: "Use the Contact Us page, call 8056984522 / 9442497622, or message us on WhatsApp to enquire about Home Care Services."
      }
    ],
    relatedCategorySlugs: ["opd-reception", "inpatient-care", "pharmacy"]
  }
];

export const getCategoryBySlug = (slug: string): ServiceCategoryData | undefined => {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
};
