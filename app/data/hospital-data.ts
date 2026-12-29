export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  campus: string;
  nextAvailable: string;
  languages: string;
  rating: string;
}

export interface Specialty {
  id: string;
  code: string;
  badge: string;
  name: string;
  tagline: string;
  description: string;
  leadDoctor: string;
  waitTime: string;
  procedures: string[];
  accentBg: string;
}

export interface AccreditationTier {
  tier: string;
  title: string;
  subtitle: string;
  metric: string;
  isMythic?: boolean;
}

export interface PatientStory {
  id: string;
  patientName: string;
  age: number;
  department: string;
  headline: string;
  quote: string;
  milestoneBefore: string;
  milestoneAfter: string;
  recoveryMetric: string;
  duration: string;
  image?: string;
}

export interface HealthArticle {
  id: string;
  category: "Breakthroughs" | "Wellness" | "Health Alerts";
  title: string;
  summary: string;
  readTime: string;
  date: string;
  author: string;
  body: string[];
  image?: string;
}

export interface CampusLocation {
  name: string;
  address: string;
  phone: string;
  hours: string;
  erStatus: string;
}

export const MARQUEE_CHIPS = [
  "24/7 Level-1 Emergency · 12 min triage",
  "Cardiology consult · Tue 9:30 am",
  "Same-day 3T MRI & Lab Results",
  "Pediatric Telehealth in 15 mins",
  "Minimally invasive Ortho recovery",
  "Women's & Maternity Suites",
  "Neurology Stroke Fast-Track",
  "Oncology Tumor Board Review",
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-elena-rostova",
    name: "Dr. Elena Rostova, MD, FACC",
    title: "Chair of Interventional Cardiology",
    specialty: "Cardiology",
    campus: "Main Medical Campus",
    nextAvailable: "Tomorrow · 9:30 am",
    languages: "English, Spanish",
    rating: "4.98",
  },
  {
    id: "dr-marcus-chen",
    name: "Dr. Marcus Chen, MD, PhD",
    title: "Director of Precision Oncology",
    specialty: "Oncology",
    campus: "Westside Cancer Pavilion",
    nextAvailable: "Thu · 11:00 am",
    languages: "English, Mandarin",
    rating: "4.97",
  },
  {
    id: "dr-priya-nair",
    name: "Dr. Priya Nair, MD",
    title: "Chief of Joint & Spine Orthopedics",
    specialty: "Orthopedics",
    campus: "Main Medical Campus",
    nextAvailable: "Today · 4:15 pm",
    languages: "English, Hindi",
    rating: "4.95",
  },
  {
    id: "dr-david-okafor",
    name: "Dr. David Okafor, MD",
    title: "Lead Neurologist & Stroke Director",
    specialty: "Neurology",
    campus: "Main Medical Campus",
    nextAvailable: "Fri · 10:00 am",
    languages: "English, French",
    rating: "4.96",
  },
  {
    id: "dr-claire-bennett",
    name: "Dr. Claire Bennett, MD, FAAP",
    title: "Head of Pediatrics & Family Care",
    specialty: "Pediatrics",
    campus: "North Valley Center",
    nextAvailable: "Today · 2:30 pm",
    languages: "English",
    rating: "4.99",
  },
  {
    id: "dr-mateo-silva",
    name: "Dr. Mateo Silva, MD",
    title: "Primary Care & Preventive Medicine",
    specialty: "Primary Care",
    campus: "Westside Outpatient Pavilion",
    nextAvailable: "Today · 1:45 pm",
    languages: "English, Portuguese",
    rating: "4.94",
  },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: "cardiology",
    code: "01",
    badge: "TOP RANKED CENTER",
    name: "Cardiology & Heart Institute",
    tagline: "Non-invasive imaging to structural heart repair.",
    description:
      "Rapid chest-pain triage, radial catheterization, electrophysiology, and personalized cardiac rehab synced directly with your portal.",
    leadDoctor: "Dr. Elena Rostova, MD",
    waitTime: "Next-day consults",
    procedures: ["3D Echocardiography", "TAVR Valve Care", "Arrhythmia Mapping"],
    accentBg: "from-[#f6c9a8]/35 to-[#e7a1b6]/25",
  },
  {
    id: "oncology",
    code: "02",
    badge: "PRECISION TUMOR BOARD",
    name: "Oncology & Targeted Therapy",
    tagline: "Genomic profiling and compassionate infusion suites.",
    description:
      "Every diagnosis is reviewed within 48 hours by a multidisciplinary board of medical oncologists, surgeons, and radiation physicists.",
    leadDoctor: "Dr. Marcus Chen, MD",
    waitTime: "48-hr board review",
    procedures: ["Immunotherapy", "MR-Guided Radiation", "Genetic Counseling"],
    accentBg: "from-[#bea8f0]/35 to-[#e7a1b6]/25",
  },
  {
    id: "orthopedics",
    code: "03",
    badge: "ROBOTIC SURGERY",
    name: "Orthopedics & Sports Medicine",
    tagline: "Move without pain—from diagnosis to guided rehab.",
    description:
      "Robotic-assisted knee and hip preservation, arthroscopic ligament repair, and app-guided physiotherapy milestones.",
    leadDoctor: "Dr. Priya Nair, MD",
    waitTime: "Same-day X-ray",
    procedures: ["Robotic Joint Care", "Spine Microsurgery", "Sports Rehab"],
    accentBg: "from-[#a7d8ff]/35 to-[#bea8f0]/25",
  },
  {
    id: "neurology",
    code: "04",
    badge: "STROKE CERTIFIED",
    name: "Neurology & Brain Health",
    tagline: "Rapid stroke intervention, migraine & memory care.",
    description:
      "24/7 neuro-vascular emergency readiness alongside dedicated clinics for epilepsy, movement disorders, and complex headaches.",
    leadDoctor: "Dr. David Okafor, MD",
    waitTime: "10-min ER neuro triage",
    procedures: ["3T Neuro MRI", "Deep Brain Care", "Sleep Neurology"],
    accentBg: "from-[#e7a1b6]/30 to-[#a7d8ff]/30",
  },
  {
    id: "pediatrics",
    code: "05",
    badge: "FAMILY FAVORITE",
    name: "Pediatrics & Child Wellness",
    tagline: "Calm, sensory-friendly care from newborns to teens.",
    description:
      "Same-day sick visits, developmental milestones, pediatric asthma care, and 24/7 on-call pediatric nurse triage.",
    leadDoctor: "Dr. Claire Bennett, MD",
    waitTime: "15-min virtual triage",
    procedures: ["Well-Child Exams", "Allergy & Asthma", "Pediatric Urgent Care"],
    accentBg: "from-[#f6c9a8]/35 to-[#a7d8ff]/25",
  },
  {
    id: "maternity",
    code: "06",
    badge: "PRIVATE SUITES",
    name: "Maternity & Women's Health",
    tagline: "OB/GYN, high-risk maternal care, and Level-III NICU.",
    description:
      "Private birthing suites flooded with natural daylight, midwife-OB collaborative care, and postpartum lactation support.",
    leadDoctor: "Dr. Elena Rostova & OB Team",
    waitTime: "24/7 Labor & Delivery",
    procedures: ["Prenatal Genetics", "Private Delivery Suites", "Menopause Care"],
    accentBg: "from-[#e7a1b6]/35 to-[#f6c9a8]/30",
  },
];

export const TRUST_STATS = [
  {
    value: "50,000+",
    label: "Patients cared for every year across three connected campuses",
  },
  {
    value: "12 min",
    label: "Median Emergency Room nurse triage from arrival to assessment",
  },
  {
    value: "98.4%",
    label: "Verified patient satisfaction score for doctor communication",
  },
  {
    value: "#1",
    label: "Regional ranking in Cardiac Surgery & Stroke Outcomes (2026)",
  },
];

export const ACCREDITATIONS: AccreditationTier[] = [
  {
    tier: "STANDARD",
    title: "HIPAA & Zero-Trust",
    subtitle: "End-to-end encrypted patient records & results",
    metric: "100% Digital",
  },
  {
    tier: "SAFETY",
    title: "Leapfrog Grade A",
    subtitle: "Five consecutive cycles of zero-error hospital safety",
    metric: "5× Consecutive",
  },
  {
    tier: "NURSING",
    title: "Magnet Recognized",
    subtitle: "Top 8% nationally for clinical nursing excellence",
    metric: "4.9/5 Care",
  },
  {
    tier: "CLINICAL",
    title: "Level-1 Trauma & Stroke",
    subtitle: "24/7 neuro, cardiac & surgical readiness on site",
    metric: "24/7 On-Site",
  },
  {
    tier: "DISTINCTION",
    title: "JCI Gold Seal",
    subtitle: "International Gold Seal of Approval for Quality",
    metric: "2026 Laureate",
    isMythic: true,
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: "story-daniel",
    patientName: "Daniel Mercer",
    age: 52,
    department: "Cardiology & Rehab",
    headline: "Back walking the botanical courtyard 10 days after minimally invasive valve repair.",
    quote:
      "I expected weeks in recovery and stacks of confusing instructions. Instead, my cardiologist walked me through my 3D echo on day one, and my rehab schedule lived right in my patient portal.",
    milestoneBefore: "Shortness of breath climbing one flight of stairs",
    milestoneAfter: "5 km daily morning walks · Cleared for travel",
    recoveryMetric: "10 days",
    duration: "2:14 video highlight",
    image: "/images/story-cardiac.jpg",
  },
  {
    id: "story-sofia",
    patientName: "Sofia & Baby Leo",
    age: 31,
    department: "Pediatrics & Maternity",
    headline: "Midnight fever triaged via Telehealth in 11 minutes, followed by calm morning care.",
    quote:
      "When Leo spiked a fever at 1:00 am, Dr. Bennett's pediatric team saw us over video within 11 minutes, sent a prescription to our 24-hour pharmacy, and checked in automatically at 8:00 am.",
    milestoneBefore: "1:00 am panic & uncertain ER wait",
    milestoneAfter: "Triaged at home · Fever resolved in 24 hrs",
    recoveryMetric: "11 min",
    duration: "1:48 patient story",
  },
  {
    id: "story-rachel",
    patientName: "Rachel Kim",
    age: 44,
    department: "Orthopedics & Physio",
    headline: "Robotic knee preservation meant walking the same evening without a long hospital stay.",
    quote:
      "Every physical therapy milestone synced straight from my surgeon to my therapist. Nobody asked me to repeat my history twice.",
    milestoneBefore: "Chronic ACL & cartilage pain for 3 years",
    milestoneAfter: "Returned to tennis in 14 weeks",
    recoveryMetric: "14 wks",
    duration: "3:02 recovery log",
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: "article-ai-cardiac-imaging",
    category: "Breakthroughs",
    title: "How Photon-Counting CT Cuts Cardiac Scan Radiation by 45% While Doubling Clarity",
    summary:
      "Aurelia's Diagnostic Suite now spots microscopic coronary plaque in a single heartbeat—no invasive catheter needed.",
    readTime: "4 min read",
    date: "Dec 20, 2026",
    author: "Dr. Elena Rostova, MD",
    image: "/images/news-research.jpg",
    body: [
      "Traditional coronary imaging often forced a trade-off between image sharpness and patient exposure. Our newly commissioned photon-counting CT scanner measures individual X-ray photons directly, producing crystal-clear 0.2mm slices of the coronary arteries in under three seconds.",
      "For patients with borderline chest discomfort or family history of heart disease, this means immediate clarity without an overnight stay or invasive dye procedure.",
      "Same-day appointments are now open across our Main Medical Campus Imaging Center with digital 3D models delivered straight to your Aurelia Patient Portal within two hours.",
    ],
  },
  {
    id: "article-winter-respiratory-alert",
    category: "Health Alerts",
    title: "Winter Respiratory Surge: When to Choose Telehealth vs. Urgent Care",
    summary:
      "Our infectious disease team shares a clear 60-second checklist for fever, RSV, flu symptoms, and same-day rapid testing.",
    readTime: "3 min read",
    date: "Dec 24, 2026",
    author: "Aurelia Emergency & Triage Team",
    body: [
      "With seasonal influenza and RSV peaking this month, knowing where to go saves critical time. Mild-to-moderate fever, cough, and ear pain can be evaluated via 24/7 Telehealth in under 15 minutes.",
      "Visit Urgent Care for dehydration, suspected strep, or minor fractures needing X-rays. Always choose the Emergency Department or call 911 for chest pressure, difficulty breathing, sudden confusion, or high fever in infants under 3 months.",
    ],
  },
  {
    id: "article-sleep-cortisol-guide",
    category: "Wellness",
    title: "The 7-Night Sleep Reset: What Our Sleep Neurology Clinic Recommends First",
    summary:
      "Before prescriptions, three measurable light and timing shifts restore deep slow-wave recovery for busy adults.",
    readTime: "5 min read",
    date: "Dec 14, 2026",
    author: "Dr. David Okafor, MD",
    body: [
      "Sleep fragmentation quietly elevates blood pressure and fasting glucose. In our Sleep Neurology clinic, 68% of non-apnea insomnia cases improve within two weeks using consistent wake anchors and morning daylight exposure.",
      "If loud snoring, morning headaches, or daytime microsleeps persist, our at-home sleep study kit ships directly to your door and syncs seamlessly with your neurologist.",
    ],
  },
];

export const CAMPUSES: CampusLocation[] = [
  {
    name: "Main Medical Campus & ER",
    address: "420 Aurelia Boulevard, Midtown Health District",
    phone: "(555) 234-8800",
    hours: "ER Open 24/7 · Visiting Hours 8:00 am – 9:00 pm",
    erStatus: "ER Wait: ~12 min",
  },
  {
    name: "Westside Outpatient & Cancer Pavilion",
    address: "1180 Harborview Way, Suite 100",
    phone: "(555) 234-8910",
    hours: "Mon–Sat · 7:00 am – 8:00 pm",
    erStatus: "Same-day imaging",
  },
  {
    name: "North Valley Pediatrics & Urgent Care",
    address: "75 Cedar Ridge Parkway",
    phone: "(555) 234-8950",
    hours: "Daily · 7:00 am – 11:00 pm",
    erStatus: "Walk-ins welcome",
  },
];
