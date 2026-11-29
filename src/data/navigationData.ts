export interface NavLinkItem {
  name: string;
  path: string;
}

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services & Specialities", path: "/services" },
  { name: "Causes of Infertility", path: "/causes-of-infertility" },
  { name: "Fertility Evaluation", path: "/fertility-evaluation" },
  { name: "Contact Us", path: "/contact" }
];

export const SERVICE_CATEGORY_LINKS: NavLinkItem[] = [
  { name: "Fertility & IVF Services", path: "/services/fertility-ivf" },
  { name: "Gynaecology & Women's Health", path: "/services/gynaecology-womens-health" },
  { name: "Obstetrics & Maternity Care", path: "/services/obstetrics-maternity" },
  { name: "General & Laparoscopic Surgery", path: "/services/general-laparoscopic-surgery" },
  { name: "Family Planning & Sterilisation", path: "/services/family-planning" },
  { name: "Cardiology Services", path: "/services/cardiology" },
  { name: "Paediatrics & Neonatal Care", path: "/services/paediatrics-neonatal" },
  { name: "Diagnostics Services", path: "/services/diagnostics" },
  { name: "Laboratory Services", path: "/services/laboratory" },
  { name: "USG & Ultrasound (Lakshmi Scans)", path: "/services/ultrasound" },
  { name: "Operation Theatre & Facilities", path: "/services/operation-theatre" },
  { name: "Inpatient Ward & Patient Care", path: "/services/inpatient-care" },
  { name: "Outpatient (OPD) & Reception", path: "/services/opd-reception" },
  { name: "Pharmacy Services & Medical Store", path: "/services/pharmacy" },
  { name: "Vaccination & Immunisation", path: "/services/vaccination" },
  { name: "ENT Services", path: "/services/ent" },
  { name: "Oncology Services", path: "/services/oncology" },
  { name: "Diabetology Services", path: "/services/diabetology" },
  { name: "Home Care Services", path: "/services/home-care" }
];

export const SPECIALITY_GUIDE_LINKS: NavLinkItem[] = [
  { name: "Causes of Infertility", path: "/causes-of-infertility" },
  { name: "Fertility Evaluation", path: "/fertility-evaluation" },
  { name: "Endometriosis Care", path: "/endometriosis-infertility" },
  { name: "Cosmetic Gynaecology", path: "/cosmetic-gynaecology" },
  { name: "Male Sexual Medicine", path: "/sexual-medicine" }
];
