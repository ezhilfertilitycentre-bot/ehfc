import type { Language } from '../context/LanguageContext';

export const NAV_LABELS_TA: Record<string, string> = {
  '/': 'முகப்பு',
  '/about': 'எங்களைப் பற்றி',
  '/services': 'சேவைகள் & ஸ்பெஷாலிட்டிகள்',
  '/causes-of-infertility': 'மலட்டுத்தன்மைக்கான காரணங்கள்',
  '/fertility-evaluation': 'கருத்தரிப்பு மதிப்பீடு',
  '/contact': 'தொடர்பு கொள்ள',
  '/endometriosis-infertility': 'எண்டோமெட்ரியோசிஸ் பராமரிப்பு',
  '/cosmetic-gynaecology': 'காஸ்மெட்டிக் மகளிர் மருத்துவம்',
  '/sexual-medicine': 'ஆண் பாலியல் மருத்துவம்',
  '/services/fertility-ivf': 'கருத்தரிப்பு & ஐ.வி.எஃப் (IVF) சேவைகள்',
  '/services/gynaecology-womens-health': 'மகளிர் மருத்துவம் & பெண்கள் நலன்',
  '/services/obstetrics-maternity': 'மகப்பேறு & பிரசவ பராமரிப்பு',
  '/services/general-laparoscopic-surgery': 'பொது & லேப்ராஸ்கோபிக் அறுவை சிகிச்சை',
  '/services/family-planning': 'குடும்பக் கட்டுப்பாடு & கருத்தடை',
  '/services/cardiology': 'இதய மருத்துவச் சேவைகள்',
  '/services/paediatrics-neonatal': 'குழந்தைகள் நலம் & சிசுப் பராமரிப்பு',
  '/services/diagnostics': 'நோயறிதல் சேவைகள் (Diagnostics)',
  '/services/laboratory': 'ஆய்வகச் சேவைகள் (Laboratory)',
  '/services/ultrasound': 'யு.எஸ்.ஜி & அல்ட்ராசவுண்ட் (லட்சுமி ஸ்கேன்ஸ்)',
  '/services/operation-theatre': 'அறுவை சிகிச்சை அரங்கம் & வசதிகள்',
  '/services/inpatient-care': 'உள்நோயாளி வார்டு & பராமரிப்பு',
  '/services/opd-reception': 'புறநோயாளி (OPD) & வரவேற்பு',
  '/services/pharmacy': 'மருந்தகச் சேவைகள் & மெடிக்கல் ஸ்டோர்',
  '/services/vaccination': 'தடுப்பூசி & நோய்த்தடுப்பு',
  '/services/ent': 'காது, மூக்கு, தொண்டை (ENT) சேவைகள்',
  '/services/oncology': 'புற்றுநோய் மருத்துவம் (Oncology)',
  '/services/diabetology': 'டயபெட்டாலஜி (சர்க்கரை நோய் மருத்துவம்)',
  '/services/home-care': 'வீட்டுப் பராமரிப்புச் சேவைகள் (Home Care)'
};

export function getNavLabel(path: string, defaultName: string, language: Language): string {
  if (language === 'ta' && NAV_LABELS_TA[path]) {
    return NAV_LABELS_TA[path];
  }
  return defaultName;
}

export const UI_TEXT = {
  en: {
    header: {
      location: 'Harur, Dharmapuri (DT), Tamil Nadu',
      emergency247: '24/7 Maternity & Emergency Care',
      whatsapp: 'WhatsApp',
      home: 'Home',
      about: 'About Us',
      services: 'Services & Specialities',
      contact: 'Contact Us',
      bookAppointment: 'Book Appointment',
      categoriesCountSuffix: 'Clinical Service Categories',
      viewAllDirectory: 'View All Directory',
      specialisedGuides: 'Specialised Guides:',
      allServicesOverview: '→ All Services Directory (Overview)',
      specialityGuidesHeader: 'Speciality Clinical Guides:',
      toggleMenuLabel: 'Toggle navigation menu',
      callActionTitle: 'Call Action Phone',
      logoAria: 'Ezhil Hospital & Fertility Centre — Home',
      symbolTitle: 'Ezhil Hospital — caring for new life'
    },
    footer: {
      overview:
        'Providing patient-focused healthcare, advanced fertility evaluations, and personalized medical guidance to support individuals and families in Dharmapuri and surrounding areas.',
      chatWhatsapp: 'Chat on WhatsApp',
      quickLinks: 'Quick Links',
      clinicalGuides: 'Clinical Guides',
      servicesTitle: 'Services & Specialities (19)',
      contactHospital: 'Contact Hospital',
      maternityHours: '24-Hour Maternity & Emergency Care',
      disclaimerHeading: 'Medical Disclaimer:',
      disclaimerBody:
        'The information provided on this website is for educational and guidance purposes only and should not be considered a substitute for professional medical advice, diagnosis, or treatment. We do not claim guaranteed treatment outcomes or pregnancy success. Always seek the advice of your qualified healthcare provider with any medical questions.',
      copyrightSuffix: 'Ezhil Hospital & Fertility Centre. All Rights Reserved.',
      compassionateSince: 'Compassionate Care in Dharmapuri since 1998',
      developedBy: 'Developed by '
    },
    common: {
      home: 'Home',
      learnDetails: 'Learn Details',
      exploreServices: 'Explore Services',
      backToDirectory: 'Back to All 19 Services & Specialities Directory',
      servicesAndSpecialities: 'Services & Specialities',
      dharmapuriTN: 'Dharmapuri, Tamil Nadu',
      departmentFacility: 'Department Facility',
      clinicalWing: 'Clinical Wing',
      wing: 'Wing',
      dharmapuriFacility: 'Dharmapuri Facility',
      departmentOverview: 'Department Overview & Clinical Scope',
      importantClinicalNote: 'Important Clinical Note:',
      exploreGuidesHeading: 'Explore In-Depth Clinical Guides & Educational Resources',
      exploreGuidesDesc:
        'We provide comprehensive dedicated medical guides to help patients understand causes, clinical diagnostics, and therapeutic options in detail:',
      clinicalSpecialityGuide: 'Clinical Speciality Guide',
      readCompleteGuide: 'Read Complete Guide',
      homeCareScopeBadge: 'Home Care Scope & Status',
      departmentOfferingsBadge: 'Department Offerings',
      includedServicesHeading: 'Included Services & Medical Procedures',
      includedServicesSub:
        'Every service item listed under this department at Ezhil Hospital & Fertility Centre:',
      consultDoctor: 'Consult Doctor',
      subjectToSchedule: 'Subject to schedule',
      keyClinicalFacilities: 'Key Clinical Facilities & Standards',
      relatedDepartments: 'Related Hospital Departments & Specialities',
      compassionateSince1998: 'Compassionate Healthcare Since 1998',
      haveQuestionsAbout: 'Have Questions About',
      coordinationDeskDesc:
        'Our patient coordination desk is available to assist you with appointment bookings, specialist consultation hours, and procedure preparations.',
      bookDeptAppointment: 'Book Department Appointment',
      homeCareEnquiryCta: 'Contact Us for Home Care Enquiry',
      homeCareEnquireNow: 'Contact Us — Enquire Now',
      bookConsultation: 'Book Consultation',
      callPrefix: 'Call',
      whatsappEnquiry: 'WhatsApp Enquiry',
      whatsappCategoryPrefix: 'Hello, I would like to enquire about',
      whatsappCategorySuffix: 'at Ezhil Hospital.',
      ctaDefaultTitle: 'Take the Next Step Towards Better Reproductive Health',
      ctaDefaultSubtitle:
        'Our dedicated team of fertility specialists and healthcare professionals is here to support you with compassionate, personalized care.',
      ctaBadge: 'Patient-Centered Care in Dharmapuri',
      bookAConsultation: 'Book a Consultation'
    },
    appointmentForm: {
      badge: 'Patient Direct Enquiry',
      heading: 'Book a Consultation',
      subheading:
        'Fill in your details below to send an appointment enquiry via WhatsApp to our Dharmapuri hospital desk.',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid phone number.',
      successTitle: 'Enquiry Prepared!',
      successBody:
        "WhatsApp has been launched with your enquiry message. If it didn't open automatically, you can also call us directly at",
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: 'e.g. 9442497622',
      emailLabel: 'Email Address',
      optional: '(Optional)',
      emailPlaceholder: 'yourname@example.com',
      preferredDateLabel: 'Preferred Date',
      departmentLabel: 'Department / Service of Interest',
      notesLabel: 'Brief Symptoms or Message',
      notesPlaceholder: 'Tell us briefly about your consultation requirements...',
      submitBtn: 'Send Enquiry via WhatsApp',
      orCallReception: 'Or call reception:',
      disclaimer: 'Enquiry message prefilled. Does not guarantee instant booking.',
      departments: [
        'Fertility Consultation & Evaluation',
        'IUI & Ovulation Induction',
        'IVF & ICSI Treatments',
        'Diagnostics (X-ray / ECG / Laboratory)',
        'Ultrasound & Scans (Lakshmi Scans)',
        'Endometriosis Care',
        'Cosmetic Gynaecology',
        'Male Sexual Health & Medicine',
        '24/7 Maternity & Surgical Care',
        'ENT Consultation',
        'Oncology Consultation & Supportive Care',
        'Diabetology Consultation',
        'Vaccination & Immunisation',
        'Home Care Services Enquiry'
      ]
    },
    notFound: {
      metaTitle: 'Page Not Found (404)',
      metaDesc:
        'The requested page could not be found. Please return to the homepage or navigate to our hospital services.',
      heading: 'Page Not Found',
      body: "We couldn't find the page you were looking for. It may have been moved, renamed, or is temporarily unavailable.",
      backToHome: 'Back to Home',
      viewServices: 'View Services',
      urgentHelp: 'Need urgent assistance? Call our reception directly at'
    },
    otherSpecialitiesLegacy: {
      metaTitle: 'Specialities & Diagnostic Services Directory - Ezhil Hospital & Fertility Centre',
      metaDesc:
        'Explore individual pages for Diagnostics Services, ENT Services, Oncology Services, Diabetology Services, and Male Sexual Health at Ezhil Hospital & Fertility Centre, Dharmapuri.',
      breadcrumbLabel: 'Specialities Directory',
      heading: 'Individual Specialities & Diagnostic Pages',
      intro:
        'Each medical speciality and diagnostic wing now has its own dedicated page. Select any department below to view confirmed services and consultation details.',
      backLink: 'View Master Services & Specialities Directory',
      items: [
        {
          title: 'Diagnostics Services',
          desc: 'Dedicated X-ray radiography, 12-lead ECG, laboratory investigations, and Lakshmi Scans ultrasound coordination.',
          path: '/services/diagnostics',
          badge: 'Diagnostics Wing'
        },
        {
          title: 'ENT Services',
          desc: 'Dedicated Ear, Nose and Throat outpatient consultations and clinical evaluations.',
          path: '/services/ent',
          badge: 'Ear, Nose & Throat'
        },
        {
          title: 'Oncology Services',
          desc: 'Dedicated oncology consultations, symptomatic supportive care, and surgical evaluation pathways.',
          path: '/services/oncology',
          badge: 'Oncology & Supportive Care'
        },
        {
          title: 'Diabetology Services',
          desc: 'Dedicated diabetes-related consultation, blood glucose review, and ongoing lifestyle guidance.',
          path: '/services/diabetology',
          badge: 'Diabetes Care'
        },
        {
          title: 'Male Sexual Health & Sexual Medicine',
          desc: 'Confidential clinical evaluation for erectile dysfunction, hormonal balance, and male sexual wellness.',
          path: '/sexual-medicine',
          badge: 'Speciality Guide'
        }
      ]
    }
  },
  ta: {
    header: {
      location: 'அரூர், தருமபுரி (மாவட்டம்), தமிழ்நாடு',
      emergency247: '24/7 மகப்பேறு & அவசர சிகிச்சை',
      whatsapp: 'வாட்ஸ்அப்',
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள் & ஸ்பெஷாலிட்டிகள்',
      contact: 'தொடர்பு கொள்ள',
      bookAppointment: 'நேரம் முன்பதிவு',
      categoriesCountSuffix: 'மருத்துவ சேவைப் பிரிவுகள்',
      viewAllDirectory: 'அனைத்துப் பிரிவுகளையும் காண்க',
      specialisedGuides: 'சிறப்பு மருத்துவ வழிகாட்டிகள்:',
      allServicesOverview: '→ அனைத்து சேவைகள் பட்டியல் (முழு விவரம்)',
      specialityGuidesHeader: 'சிறப்பு மருத்துவ வழிகாட்டிகள்:',
      toggleMenuLabel: 'வழிசெலுத்தல் மெனுவைத் திறக்கவும்',
      callActionTitle: 'மருத்துவமனை தொலைபேசி அழைப்பு',
      logoAria: 'எழில் மருத்துவமனை & கருத்தரிப்பு மையம் — முகப்பு',
      symbolTitle: 'எழில் மருத்துவமனை — புதிய உயிருக்கான அக்கறை'
    },
    footer: {
      overview:
        'தருமபுரி மற்றும் சுற்றுவட்டாரப் பகுதிகளில் உள்ள தனிநபர்கள் மற்றும் குடும்பங்களுக்கு நோயாளி நலன் சார்ந்த மருத்துவம், நவீன கருத்தரிப்பு மதிப்பீடுகள் மற்றும் தனிப்பயனாக்கப்பட்ட மருத்துவ வழிகாட்டுதலை வழங்குகிறோம்.',
      chatWhatsapp: 'வாட்ஸ்அப்பில் உரையாடவும்',
      quickLinks: 'விரைவு இணைப்புகள்',
      clinicalGuides: 'மருத்துவ வழிகாட்டிகள்',
      servicesTitle: 'சேவைகள் & ஸ்பெஷாலிட்டிகள் (19)',
      contactHospital: 'மருத்துவமனை தொடர்பு',
      maternityHours: '24 மணி நேர மகப்பேறு & அவசர சிகிச்சை',
      disclaimerHeading: 'மருத்துவப் பொறுப்புத் துறப்பு (Medical Disclaimer):',
      disclaimerBody:
        'இந்த இணையதளத்தில் வழங்கப்பட்டுள்ள தகவல்கள் கல்வி மற்றும் வழிகாட்டுதல் நோக்கங்களுக்காக மட்டுமே; இவை தகுதி பெற்ற மருத்துவரின் நேரடி ஆலோசனை, நோயறிதல் அல்லது சிகிச்சைக்கு மாற்றாகாது. உறுதியான சிகிச்சை முடிவுகள் அல்லது கர்ப்ப வெற்றியை நாங்கள் உறுதியளிக்கவில்லை. எந்தவொரு மருத்துவக் கேள்விகளுக்கும் எப்போதும் உங்கள் தகுதிவாய்ந்த மருத்துவரை அணுகவும்.',
      copyrightSuffix: 'எழில் மருத்துவமனை & கருத்தரிப்பு மையம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      compassionateSince: '1998 முதல் தருமபுரியில் அக்கறையான மருத்துவப் பராமரிப்பு',
      developedBy: 'வடிவமைப்பு: '
    },
    common: {
      home: 'முகப்பு',
      learnDetails: 'விவரங்களை அறிய',
      exploreServices: 'சேவைகளைப் பார்க்க',
      backToDirectory: 'அனைத்து 19 சேவைகள் & ஸ்பெஷாலிட்டிகள் பட்டியலுக்குத் திரும்பு',
      servicesAndSpecialities: 'சேவைகள் & ஸ்பெஷாலிட்டிகள்',
      dharmapuriTN: 'தருமபுரி, தமிழ்நாடு',
      departmentFacility: 'துறை வசதி',
      clinicalWing: 'மருத்துவப் பிரிவு',
      wing: 'பிரிவு',
      dharmapuriFacility: 'தருமபுரி மருத்துவமனை',
      departmentOverview: 'துறை அறிமுகம் & மருத்துவ நோக்கம்',
      importantClinicalNote: 'முக்கிய மருத்துவக் குறிப்பு:',
      exploreGuidesHeading: 'விரிவான மருத்துவ வழிகாட்டிகள் & கல்வித் தகவல்கள்',
      exploreGuidesDesc:
        'காரணங்கள், நோயறிதல் பரிசோதனைகள் மற்றும் சிகிச்சை வழிகளை நோயாளிகள் தெளிவாகப் புரிந்துகொள்ள உதவும் விரிவான மருத்துவ வழிகாட்டிகள்:',
      clinicalSpecialityGuide: 'சிறப்பு மருத்துவ வழிகாட்டி',
      readCompleteGuide: 'முழு வழிகாட்டியைப் படிக்கவும்',
      homeCareScopeBadge: 'வீட்டுப் பராமரிப்பு விவரம் & நிலை',
      departmentOfferingsBadge: 'துறை சேவைகள்',
      includedServicesHeading: 'வழங்கப்படும் சேவைகள் & மருத்துவ முறைகள்',
      includedServicesSub:
        'எழில் மருத்துவமனை & கருத்தரிப்பு மையத்தில் இந்தத் துறையின் கீழ் பட்டியலிடப்பட்டுள்ள அனைத்துச் சேவைகளும்:',
      consultDoctor: 'மருத்துவரை அணுகவும்',
      subjectToSchedule: 'நேர அட்டவணைக்கு உட்பட்டது',
      keyClinicalFacilities: 'முக்கிய மருத்துவ வசதிகள் & தரநிலைகள்',
      relatedDepartments: 'தொடர்புடைய மருத்துவமனைத் துறைகள் & ஸ்பெஷாலிட்டிகள்',
      compassionateSince1998: '1998 முதல் பரிவான மருத்துவப் பராமரிப்பு',
      haveQuestionsAbout: 'சந்தேகங்கள் உள்ளதா —',
      coordinationDeskDesc:
        'மருத்துவர் ஆலோசனை முன்பதிவு, சிறப்பு மருத்துவர் வருகை நேரங்கள் மற்றும் பரிசோதனைத் தயாரிப்புகளுக்கு எங்கள் நோயாளி ஒருங்கிணைப்புப் பிரிவு உதவத் தயாராக உள்ளது.',
      bookDeptAppointment: 'துறை ஆலோசனை முன்பதிவு',
      homeCareEnquiryCta: 'வீட்டுப் பராமரிப்பு விசாரணைக்குத் தொடர்பு கொள்ளவும்',
      homeCareEnquireNow: 'தொடர்பு கொள்ள — இப்போது விசாரிக்கவும்',
      bookConsultation: 'ஆலோசனை முன்பதிவு',
      callPrefix: 'அழைக்க:',
      whatsappEnquiry: 'வாட்ஸ்அப் விசாரணை',
      whatsappCategoryPrefix: 'வணக்கம், எழில் மருத்துவமனையில்',
      whatsappCategorySuffix: 'குறித்து விசாரிக்க விரும்புகிறேன்.',
      ctaDefaultTitle: 'சிறந்த இனப்பெருக்க ஆரோக்கியத்தை நோக்கி அடுத்த அடியை எடுங்கள்',
      ctaDefaultSubtitle:
        'எங்கள் கருத்தரிப்பு நிபுணர்கள் மற்றும் மருத்துவக் குழுவினர் உங்களுக்குப் பரிவான, தனிப்பயனாக்கப்பட்ட மருத்துவ ஆதரவை வழங்கத் தயாராக உள்ளனர்.',
      ctaBadge: 'தருமபுரியில் நோயாளி நலன் சார்ந்த பராமரிப்பு',
      bookAConsultation: 'ஆலோசனை முன்பதிவு செய்யுங்கள்'
    },
    appointmentForm: {
      badge: 'நேரடி நோயாளி விசாரணை',
      heading: 'ஆலோசனை நேரம் முன்பதிவு',
      subheading:
        'எங்கள் தருமபுரி மருத்துவமனை வரவேற்புக்கு வாட்ஸ்அப் வழியாக முன்பதிவு விசாரணையை அனுப்ப கீழே உள்ள விவரங்களைப் பூர்த்தி செய்யவும்.',
      errName: 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.',
      errPhone: 'தயவுசெய்து சரியான தொலைபேசி எண்ணை உள்ளிடவும்.',
      successTitle: 'விசாரணை தயார்!',
      successBody:
        'உங்கள் விசாரணைச் செய்தியுடன் வாட்ஸ்அப் திறக்கப்பட்டுள்ளது. தானாகத் திறக்கவில்லை எனில், நேரடியாக அழைக்கவும்:',
      fullNameLabel: 'முழுப் பெயர் *',
      fullNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
      phoneLabel: 'தொலைபேசி எண் *',
      phonePlaceholder: 'எ.கா. 9442497622',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      optional: '(விருப்பத்தேர்வு)',
      emailPlaceholder: 'yourname@example.com',
      preferredDateLabel: 'விரும்பும் தேதி',
      departmentLabel: 'தேவையான துறை / சேவை',
      notesLabel: 'சுருக்கமான அறிகுறிகள் அல்லது செய்தி',
      notesPlaceholder: 'உங்கள் ஆலோசனைத் தேவைகளைப் பற்றி சுருக்கமாகக் குறிப்பிடவும்...',
      submitBtn: 'வாட்ஸ்அப் வழியாக விசாரணையை அனுப்பவும்',
      orCallReception: 'அல்லது வரவேற்பை அழைக்கவும்:',
      disclaimer: 'விசாரணைச் செய்தி முன்பதிவு செய்யப்படும்; இது உடனடி நேர ஒதுக்கீட்டை உறுதிப்படுத்தாது.',
      departments: [
        'கருத்தரிப்பு ஆலோசனை & மதிப்பீடு',
        'ஐ.யு.ஐ (IUI) & கருமுட்டை தூண்டல்',
        'ஐ.வி.எஃப் (IVF) & ஐ.சி.எஸ்.ஐ (ICSI) சிகிச்சைகள்',
        'நோயறிதல் பரிசோதனைகள் (எக்ஸ்-ரே / ஈ.சி.ஜி / ஆய்வகம்)',
        'அல்ட்ராசவுண்ட் & ஸ்கேன் (லட்சுமி ஸ்கேன்ஸ்)',
        'எண்டோமெட்ரியோசிஸ் பராமரிப்பு',
        'காஸ்மெட்டிக் மகளிர் மருத்துவம்',
        'ஆண் பாலியல் நலம் & மருத்துவம்',
        '24/7 மகப்பேறு & அறுவை சிகிச்சைப் பராமரிப்பு',
        'காது, மூக்கு, தொண்டை (ENT) ஆலோசனை',
        'புற்றுநோய் மருத்துவ (Oncology) ஆலோசனை & ஆதரவுப் பராமரிப்பு',
        'டயபெட்டாலஜி (சர்க்கரை நோய்) ஆலோசனை',
        'தடுப்பூசி & நோய்த்தடுப்பு',
        'வீட்டுப் பராமரிப்புச் சேவைகள் (Home Care) விசாரணை'
      ]
    },
    notFound: {
      metaTitle: 'பக்கம் கிடைக்கவில்லை (404)',
      metaDesc:
        'நீங்கள் தேடிய பக்கம் கிடைக்கவில்லை. முகப்புப் பக்கத்திற்குச் செல்லவும் அல்லது எங்கள் மருத்துவமனை சேவைகளைப் பார்க்கவும்.',
      heading: 'பக்கம் கிடைக்கவில்லை',
      body: 'நீங்கள் தேடிய பக்கத்தைக் கண்டறிய முடியவில்லை. அது மாற்றப்பட்டிருக்கலாம் அல்லது தற்காலிகமாகக் கிடைக்காமல் இருக்கலாம்.',
      backToHome: 'முகப்புக்குத் திரும்பு',
      viewServices: 'சேவைகளைப் பார்க்க',
      urgentHelp: 'அவசர உதவி தேவையா? எங்கள் வரவேற்பை நேரடியாக அழைக்கவும்:'
    },
    otherSpecialitiesLegacy: {
      metaTitle: 'ஸ்பெஷாலிட்டிகள் & நோயறிதல் சேவைகள் - எழில் மருத்துவமனை & கருத்தரிப்பு மையம்',
      metaDesc:
        'தருமபுரி எழில் மருத்துவமனை & கருத்தரிப்பு மையத்தில் நோயறிதல், ENT, புற்றுநோய் மருத்துவம் (Oncology), டயபெட்டாலஜி மற்றும் ஆண் பாலியல் நலன் ஆகியவற்றிற்கான தனிப்பட்ட பக்கங்களைப் பார்க்கவும்.',
      breadcrumbLabel: 'ஸ்பெஷாலிட்டிகள் பட்டியல்',
      heading: 'தனிப்பட்ட ஸ்பெஷாலிட்டி & நோயறிதல் பக்கங்கள்',
      intro:
        'ஒவ்வொரு மருத்துவ ஸ்பெஷாலிட்டி மற்றும் நோயறிதல் பிரிவிற்கும் இப்போது தனிப் பக்கம் உள்ளது. உறுதிப்படுத்தப்பட்ட சேவைகள் மற்றும் ஆலோசனை விவரங்களைக் காண கீழே உள்ள பிரிவைத் தேர்ந்தெடுக்கவும்.',
      backLink: 'முழு சேவைகள் & ஸ்பெஷாலிட்டிகள் பட்டியலைக் காண்க',
      items: [
        {
          title: 'நோயறிதல் சேவைகள் (Diagnostics Services)',
          desc: 'எக்ஸ்-ரே, 12-லீட் ஈ.சி.ஜி, ஆய்வகப் பரிசோதனைகள் மற்றும் லட்சுமி ஸ்கேன்ஸ் அல்ட்ராசவுண்ட் ஒருங்கிணைப்பு.',
          path: '/services/diagnostics',
          badge: 'நோயறிதல் பிரிவு'
        },
        {
          title: 'காது, மூக்கு, தொண்டை (ENT) சேவைகள்',
          desc: 'காது, மூக்கு மற்றும் தொண்டை புறநோயாளி ஆலோசனைகள் மற்றும் மருத்துவ மதிப்பீடுகள்.',
          path: '/services/ent',
          badge: 'காது, மூக்கு & தொண்டை'
        },
        {
          title: 'புற்றுநோய் மருத்துவச் சேவைகள் (Oncology Services)',
          desc: 'புற்றுநோய் மருத்துவ ஆலோசனைகள், அறிகுறி ஆதரவுப் பராமரிப்பு மற்றும் அறுவை சிகிச்சை மதிப்பீடுகள்.',
          path: '/services/oncology',
          badge: 'புற்றுநோய் & ஆதரவுப் பராமரிப்பு'
        },
        {
          title: 'டயபெட்டாலஜி சேவைகள் (சர்க்கரை நோய் மருத்துவம்)',
          desc: 'சர்க்கரை நோய் தொடர்பான ஆலோசனை, இரத்த சர்க்கரை ஆய்வு மற்றும் வாழ்க்கைமுறை வழிகாட்டுதல்.',
          path: '/services/diabetology',
          badge: 'சர்க்கரை நோய் பராமரிப்பு'
        },
        {
          title: 'ஆண் பாலியல் நலம் & பாலியல் மருத்துவம்',
          desc: 'விரைப்புத் தன்மை குறைபாடு, ஹார்மோன் சமநிலை மற்றும் ஆண் பாலியல் நலனுக்கான ரகசிய மதிப்பீடு.',
          path: '/sexual-medicine',
          badge: 'சிறப்பு மருத்துவ வழிகாட்டி'
        }
      ]
    }
  }
} as const;
