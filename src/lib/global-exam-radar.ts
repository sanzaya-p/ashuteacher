export interface DiagnosticQuestion {
  q: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface GlobalUpcomingExam {
  id: string;
  examName: string;
  nativeTitle: string;
  country: string;
  countryCode: string;
  flag: string;
  region:
    | "India Regional"
    | "South Asia"
    | "Africa"
    | "Southeast Asia"
    | "MENA"
    | "Central Asia & Global";
  languageCode: string;
  languageLabel: string;
  currencyCode: string;
  examDateIso: string; // YYYY-MM-DD
  examWindowLabel: string;
  studentVolume: string;
  competitionLevel: "Ultra-Low (Blue Ocean)" | "Low (Underserved)" | "High Demand";
  seoSlug: string;
  highDemandTopics: string[];
  shareHook: string;
  diagnosticQuestions: DiagnosticQuestion[];
}

export const GLOBAL_UPCOMING_EXAMS: GlobalUpcomingExam[] = [
  {
    id: "bd-ssc-2027",
    examName: "Bangladesh SSC 2027 (মাধ্যমিক)",
    nativeTitle: "বাংলাদেশ এসএসসি ২০২৭ — পদার্থবিজ্ঞান, উচ্চতর গণিত ও রসায়ন",
    country: "Bangladesh",
    countryCode: "BD",
    flag: "🇧🇩",
    region: "South Asia",
    languageCode: "bn-BD",
    languageLabel: "বাংলা (Bengali)",
    currencyCode: "BDT",
    examDateIso: "2027-01-07",
    examWindowLabel: "Jan 7 – Feb 6, 2027",
    studentVolume: "2M+ Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "bangladesh-ssc-2027-physics-higher-math-suggestion-solved-bengali",
    highDemandTopics: [
      "SSC পদার্থবিজ্ঞান: গতি, বল, কাজ-ক্ষমতা-শক্তি ও চলবিদ্যুৎ সৃজনশীল",
      "SSC উচ্চতর গণিত: ত্রিকোণমিতি, অসীম ধারা, দ্বিপদী বিস্তৃতি ও স্থানাঙ্ক জ্যামিতি",
      "SSC রসায়ন: রাসায়নিক বন্ধন, মোলের ধারণা ও জৈব যৌগ (হাইড্রোকার্বন)",
    ],
    shareHook: "বাংলাদেশ SSC 2027 কুইজে আমার স্কোর",
    diagnosticQuestions: [
      {
        q: "একটি বস্তু স্থির অবস্থান থেকে 4 m/s² সুষম ত্বরণে 5 সেকেন্ড চললে এর অতিক্রান্ত দূরত্ব কত?",
        options: ["20 m", "40 m", "50 m", "100 m"],
        correctIndex: 2,
        explanation: "s = ut + ½at² = 0 + ½ × 4 × 5² = 2 × 25 = 50 m।",
      },
      {
        q: "1 মোল CO₂ গ্যাসে অণুর সংখ্যা কত (অ্যাভোগ্যাড্রো সংখ্যা)?",
        options: ["6.023 × 10²²", "6.023 × 10²³", "3.011 × 10²³", "1.204 × 10²⁴"],
        correctIndex: 1,
        explanation: "যেকোনো পদার্থের 1 মোলে 6.023 × 10²³ টি অণু থাকে।",
      },
      {
        q: "অসীম গুণোত্তর ধারা 1 + ½ + ¼ + ... এর অসীমতক সমষ্টি কত?",
        options: ["1.5", "2", "4", "অসীম"],
        correctIndex: 1,
        explanation: "এখানে a = 1, r = ½ (|r| < 1)। তাই S∞ = a / (1 − r) = 1 / (1 − ½) = 2।",
      },
      {
        q: "220V − 100W বাল্বের রোধ (Resistance) কত ওহম?",
        options: ["220 Ω", "484 Ω", "100 Ω", "2.2 Ω"],
        correctIndex: 1,
        explanation: "P = V² / R ⇒ R = V² / P = (220 × 220) / 100 = 484 Ω।",
      },
      {
        q: "অ্যালকেনের (Alkane) সাধারণ আণবিক সংকেত কোনটি?",
        options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁OH"],
        correctIndex: 1,
        explanation: "সম্পৃক্ত হাইড্রোকার্বন অ্যালকেনের সাধারণ সংকেত CₙH₂ₙ₊₂ (যেমন মিথেন CH₄)।",
      },
    ],
  },
  {
    id: "in-jee-main-2027",
    examName: "India JEE Main 2027 (Session 1)",
    nativeTitle: "JEE Main 2027 Physics, Chemistry & Calculus (Hindi / English / Regional)",
    country: "India",
    countryCode: "IN",
    flag: "🇮🇳",
    region: "India Regional",
    languageCode: "en-IN",
    languageLabel: "English / हिन्दी / 22+ Indian Languages",
    currencyCode: "INR",
    examDateIso: "2027-01-20",
    examWindowLabel: "Jan 20 – Jan 28, 2027",
    studentVolume: "14L+ Aspirants",
    competitionLevel: "High Demand",
    seoSlug: "jee-main-advanced-physics-maths-chemistry-solver",
    highDemandTopics: [
      "Electrostatics, Capacitors & Current Electricity (Guaranteed 12–16 Marks)",
      "Definite Integration, Differential Equations & Matrices/Determinants",
      "Coordination Compounds, Chemical Kinetics & Organic Named Reactions",
    ],
    shareHook: "I scored on the JEE Main 2027 High-Yield Speed Drill",
    diagnosticQuestions: [
      {
        q: "The electric flux passing through a closed Gaussian surface enclosing a dipole (+q and −q) is:",
        options: ["q / ε₀", "2q / ε₀", "0", "−q / ε₀"],
        correctIndex: 2,
        explanation: "Net enclosed charge q_net = +q + (−q) = 0, so by Gauss's Law Φ = q_net / ε₀ = 0.",
      },
      {
        q: "The half-life of a first-order reaction is 10 minutes. What fraction remains after 30 minutes?",
        options: ["1/2", "1/4", "1/8", "1/16"],
        correctIndex: 2,
        explanation: "30 min = 3 half-lives. Remaining fraction = (1/2)³ = 1/8.",
      },
      {
        q: "Evaluate the definite integral ∫₀^(π/2) [sin x / (sin x + cos x)] dx:",
        options: ["0", "π/4", "π/2", "1"],
        correctIndex: 1,
        explanation: "By King's Property I = ∫₀^(π/2) [cos x / (sin x + cos x)] dx ⇒ 2I = π/2 ⇒ I = π/4.",
      },
      {
        q: "Which complex exhibits geometrical (cis-trans) isomerism?",
        options: ["[Pt(NH₃)₄]²⁺", "[Pt(NH₃)₂Cl₂]", "[Ni(CO)₄]", "[Co(NH₃)₆]³⁺"],
        correctIndex: 1,
        explanation: "Square-planar MA₂B₂ complexes like [Pt(NH₃)₂Cl₂] show cis and trans isomers.",
      },
      {
        q: "If matrix A is 3×3 with |A| = 5, what is |2A|?",
        options: ["10", "25", "40", "125"],
        correctIndex: 2,
        explanation: "For an n×n matrix, |kA| = kⁿ|A| = 2³ × 5 = 8 × 5 = 40.",
      },
    ],
  },
  {
    id: "in-odisha-chse-2027",
    examName: "Odisha CHSE +2 & BSE Matric 2027 (ଓଡ଼ିଆ)",
    nativeTitle: "ଓଡ଼ିଶା +୨ (CHSE) ଓ ମାଟ୍ରିକ୍ ୨୦୨୭ — ପଦାର୍ଥ ବିଜ୍ଞାନ, ଗଣିତ ଓ ରସାୟନ",
    country: "India (Odisha)",
    countryCode: "IN",
    flag: "🇮🇳",
    region: "India Regional",
    languageCode: "or-IN",
    languageLabel: "ଓଡ଼ିଆ (Odia / Sambalpuri)",
    currencyCode: "INR",
    examDateIso: "2027-02-15",
    examWindowLabel: "Feb – Mar 2027",
    studentVolume: "9L+ Odisha Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "odisha-chse-plus-2-bse-matric-2027-physics-maths-odia-notes",
    highDemandTopics: [
      "CHSE +2 Physics: Gauss's Law, Kirchhoff's Laws, Transformer & Ray Optics (ଓଡ଼ିଆରେ)",
      "CHSE +2 Maths: Matrices, Continuity, Integration & Differential Equations",
      "BSE Matric 10th: Quadratic Equations, Trigonometry & Chemical Reactions (ଓଡ଼ିଆରେ)",
    ],
    shareHook: "ଓଡ଼ିଶା CHSE +2 / Matric 2027 ପରୀକ୍ଷା ଡ୍ରିଲ୍‌ରେ ମୋର ସ୍କୋର",
    diagnosticQuestions: [
      {
        q: "ଓମ୍‌ଙ୍କ ନିୟମ (Ohm's Law) ଅନୁସାରେ V, I ଓ R ମଧ୍ୟରେ ସଠିକ୍ ସମ୍ପର୍କ କେଉଁଟି?",
        options: ["V = I / R", "V = I × R", "I = V × R", "R = I / V"],
        correctIndex: 1,
        explanation: "ସ୍ଥିର ତାପମାତ୍ରାରେ ବିଭବାନ୍ତର V = ବିଦ୍ୟୁତ୍ ପ୍ରବାହ (I) × ପ୍ରତିରୋଧ (R)।",
      },
      {
        q: "d/dx (sin 2x) ର ମୂଲ୍ୟ କେତେ?",
        options: ["cos 2x", "2 cos 2x", "−2 cos 2x", "½ cos 2x"],
        correctIndex: 1,
        explanation: "Chain Rule ଅନୁସାରେ d/dx (sin 2x) = cos(2x) × 2 = 2 cos 2x।",
      },
      {
        q: "ଏକ ଉତ୍ତଳ ଲେନ୍ସର ଫୋକସ୍ ଦୂରତା 50 cm ହେଲେ ଏହାର କ୍ଷମତା (Power) କେତେ ଡାୟପ୍ଟର?",
        options: ["+0.5 D", "+2 D", "−2 D", "+5 D"],
        correctIndex: 1,
        explanation: "P = 1 / f(m) = 1 / 0.5 m = +2 Dioptre (+2 D)।",
      },
      {
        q: "ଶୁଦ୍ଧ ଜଳର pH ମୂଲ୍ୟ 25°C ରେ କେତେ?",
        options: ["0", "5", "7", "14"],
        correctIndex: 2,
        explanation: "ଶୁଦ୍ଧ ଜଳ ଉଦାସୀନ (Neutral), ତେଣୁ ଏହାର pH = 7।",
      },
      {
        q: "sin²θ + cos²θ ର ମୂଲ୍ୟ ସର୍ବଦା କେତେ?",
        options: ["0", "1", "2", "tan θ"],
        correctIndex: 1,
        explanation: "ମୌଳିକ ତ୍ରିକୋଣମିତି ଅଭେଦ ଅନୁସାରେ sin²θ + cos²θ = 1।",
      },
    ],
  },
  {
    id: "in-maharashtra-hsc-2027",
    examName: "Maharashtra HSC & SSC 2027 (मराठी)",
    nativeTitle: "महाराष्ट्र बोर्ड HSC (12वी) व SSC (10वी) 2027 — भौतिकशास्त्र, गणित व रसायनशास्त्र",
    country: "India (Maharashtra)",
    countryCode: "IN",
    flag: "🇮🇳",
    region: "India Regional",
    languageCode: "mr-IN",
    languageLabel: "मराठी (Marathi)",
    currencyCode: "INR",
    examDateIso: "2027-02-18",
    examWindowLabel: "Feb – Mar 2027",
    studentVolume: "30L+ Maharashtra Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "maharashtra-hsc-ssc-2027-physics-maths-chemistry-marathi-notes",
    highDemandTopics: [
      "HSC Physics: Rotational Dynamics, Thermodynamics, Wave Optics & AC Circuits (मराठीत)",
      "HSC Maths: Mathematical Logic, Matrices, Differentiation & Definite Integration",
      "HSC Chemistry: Chemical Thermodynamics, Ionic Equilibria & Aldehydes-Ketones",
    ],
    shareHook: "महाराष्ट्र HSC/SSC 2027 बोर्ड टेस्टमध्ये माझा स्कोअर",
    diagnosticQuestions: [
      {
        q: "वर्तुळाकार गतीमध्ये अभिकेंद्री बलाचे (Centripetal Force) सूत्र कोणते?",
        options: ["mv / r", "mv² / r", "mr² / v", "mvr"],
        correctIndex: 1,
        explanation: "अभिकेंद्री बल F = mv² / r = mω²r असते.",
      },
      {
        q: "p → q चे समतुल्य (Logical Equivalence) कोणते आहे?",
        options: ["p ∧ ~q", "~p ∨ q", "~p ∧ q", "p ∨ ~q"],
        correctIndex: 1,
        explanation: "गणितीय तर्कशास्त्रात (Mathematical Logic) p → q ≡ ~p ∨ q.",
      },
      {
        q: "समतापी प्रक्रियेमध्ये (Isothermal Process) कोणता घटक स्थिर असतो?",
        options: ["दाब (Pressure)", "आकारमान (Volume)", "तापमान (Temperature)", "एन्ट्रॉपी"],
        correctIndex: 2,
        explanation: "समतापी प्रक्रियेत तापमान (T) स्थिर राहते, म्हणून ΔT = 0 आणि आदर्श वायूसाठी ΔU = 0.",
      },
      {
        q: "∫ e^(3x) dx चे मूल्य काय आहे?",
        options: ["3e^(3x) + c", "(1/3)e^(3x) + c", "e^(3x) + c", "e^(3x+1) + c"],
        correctIndex: 1,
        explanation: "∫ e^(ax) dx = (1/a)e^(ax) + c, म्हणून (1/3)e^(3x) + c.",
      },
      {
        q: "बफर द्रावण (Buffer Solution) कशाला प्रतिकार करते?",
        options: ["तापमान बदलास", "pH बदलास", "दाब बदलास", "रंग बदलास"],
        correctIndex: 1,
        explanation: "थोडे आम्ल किंवा आम्लारी मिसळल्यावरही बफर द्रावण pH मधील बदलास प्रतिकार करते.",
      },
    ],
  },
  {
    id: "in-tn-samacheer-2027",
    examName: "Tamil Nadu +2 & 10th Samacheer 2027 (தமிழ்)",
    nativeTitle: "தமிழ்நாடு +2 & 10ம் வகுப்பு 2027 — இயற்பியல், கணிதம் & வேதியியல்",
    country: "India (Tamil Nadu)",
    countryCode: "IN",
    flag: "🇮🇳",
    region: "India Regional",
    languageCode: "ta-IN",
    languageLabel: "தமிழ் (Tamil)",
    currencyCode: "INR",
    examDateIso: "2027-03-02",
    examWindowLabel: "Mar – Apr 2027",
    studentVolume: "17L+ TN Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "tamil-nadu-12th-10th-samacheer-2027-physics-maths-tamil-notes",
    highDemandTopics: [
      "TN +2 Physics: Electrostatics, Current Electricity, Electromagnetic Induction & Optics (தமிழில்)",
      "TN +2 Maths: Matrices, Complex Numbers, Differential Calculus & Probability",
      "TN +2 Chemistry: Metallurgy, p-Block, Coordination & Organic Named Reactions",
    ],
    shareHook: "தமிழ்நாடு +2 / 10th 2027 மாதிரித் தேர்வில் எனது மதிப்பெண்",
    diagnosticQuestions: [
      {
        q: "மின்னூட்டத்தின் SI அலகு என்ன?",
        options: ["ஆம்பியர் (A)", "கூலும் (C)", "வோல்ட் (V)", "ஓம் (Ω)"],
        correctIndex: 1,
        explanation: "மின்னூட்டத்தின் (Electric Charge) SI அலகு கூலும் (Coulomb, C) ஆகும்.",
      },
      {
        q: "கலப்பெண் z = 3 + 4i இன் மட்டு மதிப்பு |z| என்ன?",
        options: ["7", "5", "25", "1"],
        correctIndex: 1,
        explanation: "|z| = √(3² + 4²) = √(9 + 16) = √25 = 5.",
      },
      {
        q: "லென்ஸ் விதி (Lenz's Law) எந்த அழிவின்மை விதியின் அடிப்படையில் அமைந்துள்ளது?",
        options: ["மின்னூட்ட அழிவின்மை", "ஆற்றல் அழிவின்மை", "உந்த அழிவின்மை", "நிறை அழிவின்மை"],
        correctIndex: 1,
        explanation: "லென்ஸ் விதி ஆற்றல் அழிவின்மை விதியின் (Conservation of Energy) நேரடி விளைவாகும்.",
      },
      {
        q: "d/dx (ln x) இன் வகைக்கெழு என்ன?",
        options: ["x", "1/x", "e^x", "1/x²"],
        correctIndex: 1,
        explanation: "இயற்கை மடக்கையின் வகைக்கெழு d/dx (ln x) = 1/x.",
      },
      {
        q: "பென்சீனில் உள்ள π (பை) பிணைப்புகளின் எண்ணிக்கை எத்தனை?",
        options: ["1", "2", "3", "6"],
        correctIndex: 2,
        explanation: "பென்சீன் (C₆H₆) வளையத்தில் 3 இரட்டைப் பிணைப்புகள் உள்ளதால் 3 π பிணைப்புகள் உள்ளன.",
      },
    ],
  },
  {
    id: "ng-jamb-2027",
    examName: "Nigeria JAMB UTME 2027",
    nativeTitle: "JAMB UTME 2027 Past Questions — Physics, Chemistry, Maths (English / Pidgin / Yoruba / Hausa / Igbo)",
    country: "Nigeria",
    countryCode: "NG",
    flag: "🇳🇬",
    region: "Africa",
    languageCode: "pcm-NG",
    languageLabel: "English / Naija Pidgin / Yoruba / Hausa / Igbo",
    currencyCode: "NGN",
    examDateIso: "2027-03-15",
    examWindowLabel: "Mock Feb 20 • Main Mar 15–25, 2027",
    studentVolume: "2M+ JAMB Candidates",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "nigeria-jamb-utme-2027-physics-chemistry-maths-past-questions-ai",
    highDemandTopics: [
      "JAMB Physics: Projectiles, Electricity, Gas Laws, Optics & Nuclear Physics",
      "JAMB Chemistry: Stoichiometry, Electrolysis, Organic Reactions & Equilibrium",
      "JAMB Mathematics: Differentiation, Integration, Matrices, Permutations & Probability",
    ],
    shareHook: "My score on the JAMB UTME 2027 CBT Speed Drill",
    diagnosticQuestions: [
      {
        q: "A projectile is fired at 30° to the horizontal with speed 40 m/s (g = 10 m/s²). What is its time of flight?",
        options: ["2 s", "4 s", "6 s", "8 s"],
        correctIndex: 1,
        explanation: "T = 2u sinθ / g = (2 × 40 × sin 30°) / 10 = (80 × 0.5) / 10 = 4 s.",
      },
      {
        q: "How many moles of O₂ are required to completely burn 2 moles of C₂H₆ (ethane)?",
        options: ["3 moles", "5 moles", "7 moles", "4 moles"],
        correctIndex: 2,
        explanation: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O, so 7 moles of O₂ are needed.",
      },
      {
        q: "Differentiate y = 3x⁴ − 5x² + 7 with respect to x:",
        options: ["12x³ − 10x", "12x³ − 5x", "3x³ − 10x", "12x⁴ − 10x"],
        correctIndex: 0,
        explanation: "Using power rule: dy/dx = 12x³ − 10x.",
      },
      {
        q: "In electrolysis of CuSO₄(aq) using platinum electrodes, what is discharged at the cathode?",
        options: ["Hydrogen gas", "Copper metal", "Oxygen gas", "Sulphate ions"],
        correctIndex: 1,
        explanation: "Cu²⁺ is lower than H⁺ in the electrochemical series, so Copper (Cu) is deposited at the cathode.",
      },
      {
        q: "In how many ways can the letters of the word 'JAMB' be arranged?",
        options: ["12", "16", "24", "4"],
        correctIndex: 2,
        explanation: "4 distinct letters can be arranged in 4! = 4 × 3 × 2 × 1 = 24 ways.",
      },
    ],
  },
  {
    id: "ph-prc-let-2027",
    examName: "Philippines PRC LET March 2027",
    nativeTitle: "PRC LET (LEPT) March 2027 Reviewer — ProfEd, GenEd & Majorship (Taglish / English)",
    country: "Philippines",
    countryCode: "PH",
    flag: "🇵🇭",
    region: "Southeast Asia",
    languageCode: "fil-PH",
    languageLabel: "Filipino / Taglish & English",
    currencyCode: "PHP",
    examDateIso: "2027-03-21",
    examWindowLabel: "March 21, 2027 (Batch 1)",
    studentVolume: "140K+ LET Takers",
    competitionLevel: "Low (Underserved)",
    seoSlug: "philippines-prc-let-2027-profed-gened-reviewer-taglish-ai",
    highDemandTopics: [
      "LET ProfEd: Assessment of Learning, Child & Adolescent Development, Teaching Profession & RA 7836",
      "LET GenEd: Purposive Communication, Math in the Modern World, Rizal & Philippine History",
      "LET Majorship Drills: English, Math, Science, Social Studies & TLE Rationalizations",
    ],
    shareHook: "My PRC LET March 2027 ProfEd/GenEd Speed Drill Score",
    diagnosticQuestions: [
      {
        q: "Under Vygotsky's Sociocultural Theory, the gap between what a learner can do alone and with guidance is called:",
        options: [
          "Equilibration",
          "Zone of Proximal Development (ZPD)",
          "Classical Conditioning",
          "Operant Extinction",
        ],
        correctIndex: 1,
        explanation: "Vygotsky defined the Zone of Proximal Development (ZPD) as the range bridged by scaffolding from a More Knowledgeable Other.",
      },
      {
        q: "Which Philippine law professionalized teaching and created the Licensure Examination for Teachers (LET)?",
        options: ["RA 10533", "RA 7836", "RA 9155", "RA 4670"],
        correctIndex: 1,
        explanation: "RA 7836 is the Philippine Teachers Professionalization Act of 1994 (RA 4670 is Magna Carta; RA 10533 is K-12).",
      },
      {
        q: "A test item has a Difficulty Index of 0.85 and Discrimination Index of 0.10. What should the teacher do?",
        options: [
          "Retain the item",
          "Reject/Revise (too easy & poor discrimination)",
          "Make it the final exam cover",
          "Score it double",
        ],
        correctIndex: 1,
        explanation: "0.85 means 85% got it right (very easy) and 0.10 discrimination is very low — the item should be rejected or revised.",
      },
      {
        q: "In Bloom's Revised Taxonomy (Anderson & Krathwohl), what is the HIGHEST cognitive level?",
        options: ["Evaluating", "Analyzing", "Creating", "Applying"],
        correctIndex: 2,
        explanation: "The revised order from lowest to highest is: Remembering → Understanding → Applying → Analyzing → Evaluating → Creating.",
      },
      {
        q: "Which Republic Act mandates the teaching of Jose Rizal's life, works, and writings (Noli & El Fili) in all Philippine schools?",
        options: ["RA 1425", "RA 7722", "RA 10931", "RA 9293"],
        correctIndex: 0,
        explanation: "RA 1425 is the Rizal Law of 1956.",
      },
    ],
  },
  {
    id: "np-see-neb-2027",
    examName: "Nepal SEE 2083 & NEB Grade 12 (नेपाली)",
    nativeTitle: "नेपाल SEE २०८३ र कक्षा १२ (NEB) — Optional Maths, Science र Accountancy",
    country: "Nepal",
    countryCode: "NP",
    flag: "🇳🇵",
    region: "South Asia",
    languageCode: "ne-IN",
    languageLabel: "नेपाली (Nepali)",
    currencyCode: "NPR",
    examDateIso: "2027-03-29",
    examWindowLabel: "SEE Late Mar • NEB Late Apr 2027",
    studentVolume: "1M+ Nepali Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "nepal-see-2083-neb-class-12-optional-maths-science-nepali-notes",
    highDemandTopics: [
      "SEE Optional Maths: Matrices, Trigonometry Proofs, Vectors & Transformation",
      "SEE Compulsory Maths & Science: Compound Interest, Mensuration, Genetics & Electricity",
      "NEB Grade 12: Calculus, Mechanics, Organic Chemistry & Financial Accounting",
    ],
    shareHook: "नेपाल SEE / NEB 2083 तयारी क्विजमा मेरो स्कोर",
    diagnosticQuestions: [
      {
        q: "यदि sin A = 3/5 (A न्यूनकोण) भए, cos A को मान कति हुन्छ?",
        options: ["3/4", "4/5", "5/4", "2/5"],
        correctIndex: 1,
        explanation: "cos A = √(1 − sin²A) = √(1 − 9/25) = √(16/25) = 4/5।",
      },
      {
        q: "पृथ्वीको सतहमा गुरुत्वप्रवेग (g) को औसत मान कति हुन्छ?",
        options: ["9.8 m/s", "9.8 m/s²", "6.67 × 10⁻¹¹ m/s²", "1.6 m/s²"],
        correctIndex: 1,
        explanation: "पृथ्वीको सतहमा गुरुत्वप्रवेगको औसत मान g ≈ 9.8 m/s² हुन्छ।",
      },
      {
        q: "आनुवंशिकी (Genetics) का पिता भनेर कसलाई चिनिन्छ?",
        options: ["चार्ल्स डार्बिन", "ग्रेगर जोहान मेन्डेल", "लुई पाश्चर", "रोबर्ट हुक"],
        correctIndex: 1,
        explanation: "ग्रेगर मेन्डेलले केराउको बिरुवामा प्रयोग गरी आनुवंशिकीका नियमहरू प्रतिपादन गरे।",
      },
      {
        q: "2×2 म्याट्रिक्स [[3, 2], [1, 4]] को डिटरमिनेन्ट (Determinant) कति हुन्छ?",
        options: ["10", "14", "8", "12"],
        correctIndex: 0,
        explanation: "det = (3 × 4) − (2 × 1) = 12 − 2 = 10।",
      },
      {
        q: "कुन ग्यासलाई 'हरितगृह ग्यास' (Greenhouse Gas) को प्रमुख कारक मानिन्छ?",
        options: ["अक्सिजन (O₂)", "नाइट्रोजन (N₂)", "कार्बन डाइअक्साइड (CO₂)", "आर्गन (Ar)"],
        correctIndex: 2,
        explanation: "कार्बन डाइअक्साइड (CO₂) प्रमुख हरितगृह ग्यास हो जसले पृथ्वीको तापक्रम बढाउँछ।",
      },
    ],
  },
  {
    id: "id-utbk-snbt-2027",
    examName: "Indonesia UTBK-SNBT 2027",
    nativeTitle: "UTBK-SNBT 2027 — Penalaran Matematika, TPS & Literasi (Bahasa Indonesia)",
    country: "Indonesia",
    countryCode: "ID",
    flag: "🇮🇩",
    region: "Southeast Asia",
    languageCode: "id-ID",
    languageLabel: "Bahasa Indonesia",
    currencyCode: "IDR",
    examDateIso: "2027-04-20",
    examWindowLabel: "Apr 20 – Apr 29, 2027",
    studentVolume: "800K+ Calon Mahasiswa",
    competitionLevel: "Low (Underserved)",
    seoSlug: "indonesia-utbk-snbt-2027-penalaran-matematika-tps-soal-pembahasan",
    highDemandTopics: [
      "Penalaran Matematika: Peluang, Statistika, Fungsi Kuadrat & Pertidaksamaan",
      "TPS Pengetahuan Kuantitatif: Aljabar, Geometri Sudut & Logika Deduktif",
      "Literasi Bahasa Indonesia & Bahasa Inggris: Ide Pokok & Inferensi Cepat",
    ],
    shareHook: "Skor Tryout Kilat UTBK-SNBT 2027 saya",
    diagnosticQuestions: [
      {
        q: "Jika f(x) = 2x + 3 dan g(x) = x² − 1, berapakah nilai (f ∘ g)(2)?",
        options: ["7", "9", "11", "15"],
        correctIndex: 1,
        explanation: "g(2) = 2² − 1 = 3, lalu f(3) = 2(3) + 3 = 9.",
      },
      {
        q: "Dua dadu dilempar bersamaan. Peluang munculnya jumlah mata dadu sama dengan 7 adalah:",
        options: ["1/12", "1/6", "5/36", "7/36"],
        correctIndex: 1,
        explanation: "Pasangan berjumlah 7 ada 6: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) dari 36 ⇒ 6/36 = 1/6.",
      },
      {
        q: "Rata-rata nilai 5 siswa adalah 78. Jika 1 siswa baru bergabung, rata-ratanya menjadi 80. Nilai siswa baru tersebut adalah:",
        options: ["82", "86", "88", "90"],
        correctIndex: 3,
        explanation: "Total baru = 6 × 80 = 480; Total awal = 5 × 78 = 390 ⇒ Nilai siswa baru = 480 − 390 = 90.",
      },
      {
        q: "Jika 3^(x+1) = 81, maka nilai x adalah:",
        options: ["2", "3", "4", "5"],
        correctIndex: 1,
        explanation: "81 = 3⁴, sehingga x + 1 = 4 ⇒ x = 3.",
      },
      {
        q: "Ingkaran (negasi) dari pernyataan 'Semua peserta UTBK lulus PTN' adalah:",
        options: [
          "Semua peserta UTBK tidak lulus PTN",
          "Ada peserta UTBK yang tidak lulus PTN",
          "Tidak ada peserta UTBK yang lulus PTN",
          "Sebagian peserta UTBK lulus PTN",
        ],
        correctIndex: 1,
        explanation: "Negasi dari kuantor universal 'Semua P adalah Q' adalah 'Ada/Beberapa P yang bukan Q'.",
      },
    ],
  },
  {
    id: "ph-prc-nle-2027",
    examName: "Philippines PRC NLE Nursing May 2027",
    nativeTitle: "PNLE Nursing Board May 2027 — NP1–NP5 Med-Surg, OB, Pedia & Pharma (Taglish)",
    country: "Philippines",
    countryCode: "PH",
    flag: "🇵🇭",
    region: "Southeast Asia",
    languageCode: "fil-PH",
    languageLabel: "Filipino / Taglish & English",
    currencyCode: "PHP",
    examDateIso: "2027-05-17",
    examWindowLabel: "May 17 – May 18, 2027",
    studentVolume: "45K+ Future RNs",
    competitionLevel: "Low (Underserved)",
    seoSlug: "philippines-prc-nle-nursing-2027-np1-np5-reviewer-taglish-ai",
    highDemandTopics: [
      "NP3 & NP4 Med-Surg: Fluid & Electrolytes, ABG Analysis, Cardiac & Respiratory Priorities",
      "NP2 Maternal & Child: Stages of Labor, Preeclampsia (MgSO4 Toxicity) & Pediatric Milestones",
      "NP1 & NP5: Community Health (DOH Programs), Psychiatric Nursing & Nursing Jurisprudence (RA 9173)",
    ],
    shareHook: "My PNLE May 2027 Nursing Board Drill Score",
    diagnosticQuestions: [
      {
        q: "A client receiving Magnesium Sulfate for severe preeclampsia has RR 10/min and absent deep tendon reflexes. What is the antidote?",
        options: ["Protamine Sulfate", "Calcium Gluconate", "Naloxone", "Vitamin K"],
        correctIndex: 1,
        explanation: "Calcium Gluconate (10%) is the specific antidote for Magnesium Sulfate toxicity.",
      },
      {
        q: "Interpret this ABG: pH 7.28, PaCO₂ 56 mmHg, HCO₃⁻ 24 mEq/L:",
        options: [
          "Metabolic Acidosis (Uncompensated)",
          "Respiratory Acidosis (Uncompensated)",
          "Respiratory Alkalosis",
          "Metabolic Alkalosis",
        ],
        correctIndex: 1,
        explanation: "Low pH (<7.35) + high PaCO₂ (>45) + normal HCO₃⁻ (22–26) = Uncompensated Respiratory Acidosis.",
      },
      {
        q: "Which serum Potassium (K⁺) level requires IMMEDIATE physician notification due to lethal arrhythmia risk?",
        options: ["3.8 mEq/L", "4.4 mEq/L", "6.4 mEq/L", "4.9 mEq/L"],
        correctIndex: 2,
        explanation: "Normal K⁺ is 3.5–5.0 mEq/L. Severe hyperkalemia (6.4 mEq/L) can trigger peaked T waves and cardiac arrest.",
      },
      {
        q: "Before administering Digoxin to an adult client, the nurse must check the apical pulse for 1 full minute and hold the dose if HR is below:",
        options: ["80 bpm", "70 bpm", "60 bpm", "100 bpm"],
        correctIndex: 2,
        explanation: "Hold Digoxin if adult apical HR < 60 bpm to prevent severe bradycardia/digoxin toxicity.",
      },
      {
        q: "Which law is known as the Philippine Nursing Act of 2002?",
        options: ["RA 9173", "RA 7164", "RA 10912", "RA 7305"],
        correctIndex: 0,
        explanation: "RA 9173 repealed RA 7164 and governs modern nursing practice in the Philippines.",
      },
    ],
  },
  {
    id: "ma-bac-2027",
    examName: "Morocco 2ème Bac 2027 (الباكالوريا)",
    nativeTitle: "الباكالوريا المغرب 2027 (2ème Bac PC / SVT / SM) — الرياضيات والفيزياء بالدارجة والعربية",
    country: "Morocco",
    countryCode: "MA",
    flag: "🇲🇦",
    region: "MENA",
    languageCode: "ary-MA",
    languageLabel: "الدارجة المغربية / العربية / Français",
    currencyCode: "EUR",
    examDateIso: "2027-06-01",
    examWindowLabel: "Late May – Early June 2027",
    studentVolume: "500K+ Bacheliers",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "morocco-2eme-bac-2027-maths-physique-pc-svt-sm-darija-arabic",
    highDemandTopics: [
      "2ème Bac Maths: Nombres Complexes, Suites, Fonctions ln/exp & Calcul Intégral",
      "2ème Bac Physique: Ondes, Nucléaire, Dipôles RC/RL/RLC & Mécanique de Newton",
      "2ème Bac Chimie: Acide-Base (pH, pKa), Cinétique Chimique & Estérification",
    ],
    shareHook: "نقطتي في اختبار الباكالوريا 2027 (2ème Bac)",
    diagnosticQuestions: [
      {
        q: "Quelle est la limite lim (x → +∞) de (ln x) / x ?",
        options: ["+∞", "1", "0", "−∞"],
        correctIndex: 2,
        explanation: "Par croissance comparée, x l'emporte sur ln(x) en +∞, donc lim (ln x)/x = 0.",
      },
      {
        q: "La constante de temps τ d'un dipôle RC en série est donnée par:",
        options: ["τ = R / C", "τ = R × C", "τ = C / R", "τ = 1 / (RC)"],
        correctIndex: 1,
        explanation: "Pour un circuit RC, la constante de temps est τ = R·C (en secondes).",
      },
      {
        q: "Quel est le module du nombre complexe z = 1 − i√3 ?",
        options: ["1", "√3", "2", "4"],
        correctIndex: 2,
        explanation: "|z| = √(1² + (−√3)²) = √(1 + 3) = √4 = 2.",
      },
      {
        q: "La relation entre le temps de demi-vie t₁/₂ et la constante radioactive λ est:",
        options: ["t₁/₂ = λ · ln 2", "t₁/₂ = (ln 2) / λ", "t₁/₂ = 1 / λ", "t₁/₂ = 2λ"],
        correctIndex: 1,
        explanation: "N(t₁/₂) = N₀/2 = N₀e^(−λt₁/₂) ⇒ t₁/₂ = ln(2) / λ.",
      },
      {
        q: "Si une solution aqueuse acide a [H₃O⁺] = 10⁻³ mol/L, quel est son pH?",
        options: ["1", "3", "7", "11"],
        correctIndex: 1,
        explanation: "pH = −log[H₃O⁺] = −log(10⁻³) = 3.",
      },
    ],
  },
  {
    id: "sa-qudurat-2027",
    examName: "Gulf Qudurat & Tahsili 2027 (قدرات وتحصيلي)",
    nativeTitle: "اختبار القدرات والتحصيلي 2027 — كمي، رياضيات، فيزياء وكيمياء بالعربية",
    country: "Saudi Arabia & UAE",
    countryCode: "SA",
    flag: "🇸🇦",
    region: "MENA",
    languageCode: "ar-SA",
    languageLabel: "العربية (Arabic)",
    currencyCode: "SAR",
    examDateIso: "2027-05-15",
    examWindowLabel: "Qudurat Year-Round • Tahsili May 2027",
    studentVolume: "600K+ Gulf Students",
    competitionLevel: "Low (Underserved)",
    seoSlug: "saudi-uae-qudurat-tahsili-2027-quantitative-physics-math-arabic",
    highDemandTopics: [
      "القدرات الكمي: النسب المئوية، الهندسة السريعة، الأسس والجذور والمسائل الكلامية",
      "التحصيلي رياضيات: التفاضل والتكامل، المتجهات، المصفوفات والاحتمالات",
      "التحصيلي فيزياء وكيمياء: قوانين نيوتن، الكهرباء، الاتزان الكيميائي والعضوية",
    ],
    shareHook: "نتيجتي في اختبار القدرات والتحصيلي السريع",
    diagnosticQuestions: [
      {
        q: "إذا كان 20% من عدد يساوي 40، فما هو هذا العدد؟",
        options: ["100", "160", "200", "250"],
        correctIndex: 2,
        explanation: "0.20 × س = 40 ⇒ س = 40 ÷ 0.2 = 200.",
      },
      {
        q: "قيمة المشتقة الأولى للدالة f(x) = 4x³ − 2x عند x = 1 تساوي:",
        options: ["8", "10", "12", "6"],
        correctIndex: 1,
        explanation: "f'(x) = 12x² − 2 ⇒ عند x = 1 تكون 12(1) − 2 = 10.",
      },
      {
        q: "وحدة قياس القوة في النظام الدولي للوحدات (SI) هي النيوتن وتكافئ:",
        options: ["kg·m/s", "kg·m/s²", "kg·m²/s²", "J/s"],
        correctIndex: 1,
        explanation: "من قانون نيوتن الثاني F = m·a ⇒ وحدة القوة هي kg·m/s².",
      },
      {
        q: "ما عدد الروابط التساهمية التي تكونها ذرة الكربون في المركبات العضوية؟",
        options: ["2", "3", "4", "6"],
        correctIndex: 2,
        explanation: "لذرة الكربون 4 إلكترونات تكافؤ فتكوّن 4 روابط تساهمية.",
      },
      {
        q: "مجموع الزوايا الداخلية للشكل الخماسي المنتظم يساوي:",
        options: ["360°", "540°", "720°", "180°"],
        correctIndex: 1,
        explanation: "مجموع الزوايا = (n − 2) × 180° = (5 − 2) × 180° = 540°.",
      },
    ],
  },
  {
    id: "et-ke-east-africa-2027",
    examName: "East Africa ESSLCE (አማርኛ) & KCSE/NECTA (Kiswahili)",
    nativeTitle: "Ethiopia ESSLCE (አማርኛ) & Kenya/Tanzania KCSE/NECTA (Kiswahili) — Advanced STEM",
    country: "Ethiopia, Kenya & Tanzania",
    countryCode: "KE",
    flag: "🌍",
    region: "Africa",
    languageCode: "sw-KE",
    languageLabel: "Kiswahili & አማርኛ (Amharic)",
    currencyCode: "KES",
    examDateIso: "2027-06-15",
    examWindowLabel: "ESSLCE Jun–Jul • KCSE Nov 2027",
    studentVolume: "2.5M+ East African Students",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "east-africa-swahili-amharic-kcse-necta-esslce-2027-stem-ai-tutor",
    highDemandTopics: [
      "Calculus, Matrices, Vectors & Trigonometry (Explained in Swahili & Amharic)",
      "Mechanics, Waves, Electricity & Radioactivity (ESSLCE & KCSE Paper 1/2)",
      "Organic Chemistry, Mole Concept, Electrochemistry & Genetics",
    ],
    shareHook: "My East Africa STEM Exam Readiness Score (Swahili/Amharic)",
    diagnosticQuestions: [
      {
        q: "A 2 kg mass accelerates at 3.5 m/s² on a frictionless surface. What net force acts on it?",
        options: ["5.5 N", "7.0 N", "1.75 N", "14.0 N"],
        correctIndex: 1,
        explanation: "By Newton's Second Law, F = m × a = 2 × 3.5 = 7.0 N.",
      },
      {
        q: "What is the gradient of the curve y = x³ − 4x at x = 2?",
        options: ["4", "8", "12", "0"],
        correctIndex: 1,
        explanation: "dy/dx = 3x² − 4; at x = 2, dy/dx = 3(4) − 4 = 8.",
      },
      {
        q: "Calculate the molar mass of Calcium Carbonate (CaCO₃) [Ca=40, C=12, O=16]:",
        options: ["68 g/mol", "84 g/mol", "100 g/mol", "112 g/mol"],
        correctIndex: 2,
        explanation: "CaCO₃ = 40 + 12 + (3 × 16) = 40 + 12 + 48 = 100 g/mol.",
      },
      {
        q: "A radioactive isotope has a half-life of 6 hours. How much of an 80 g sample remains after 18 hours?",
        options: ["40 g", "20 g", "10 g", "5 g"],
        correctIndex: 2,
        explanation: "18 hours = 3 half-lives ⇒ 80 → 40 → 20 → 10 g.",
      },
      {
        q: "Which organelle is the primary site of aerobic respiration (ATP production) in eukaryotic cells?",
        options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
        correctIndex: 1,
        explanation: "Mitochondria perform oxidative phosphorylation to synthesize ATP.",
      },
    ],
  },
  {
    id: "lk-uz-blue-ocean-2027",
    examName: "Sri Lanka GCE A/L (සිංහල) & Uzbekistan DTM (O'zbekcha)",
    nativeTitle: "G.C.E. A/L Combined Maths & Physics (සිංහල) • DTM Matematika & Fizika (Oʻzbek)",
    country: "Sri Lanka & Uzbekistan",
    countryCode: "LK",
    flag: "🇱🇰",
    region: "Central Asia & Global",
    languageCode: "si-LK",
    languageLabel: "සිංහල (Sinhala) & Oʻzbekcha (Uzbek)",
    currencyCode: "LKR",
    examDateIso: "2027-08-03",
    examWindowLabel: "DTM Jan–Aug • GCE A/L Aug 3–28, 2027",
    studentVolume: "1.3M+ Candidates",
    competitionLevel: "Ultra-Low (Blue Ocean)",
    seoSlug: "sri-lanka-sinhala-gce-al-uzbekistan-dtm-2027-maths-physics-ai",
    highDemandTopics: [
      "GCE A/L Combined Maths: Pure (Calculus, Complex Numbers) & Applied (Statics, Dynamics)",
      "GCE A/L Physics & Organic Chemistry Mechanisms in Native Sinhala / Tamil",
      "Uzbekistan DTM: Higher Algebra, Geometry, Physics & Python/Algorithms in Oʻzbek",
    ],
    shareHook: "My GCE A/L & DTM Advanced STEM Drill Score",
    diagnosticQuestions: [
      {
        q: "Evaluate lim (x → 0) [sin(5x) / x]:",
        options: ["0", "1", "5", "1/5"],
        correctIndex: 2,
        explanation: "Using lim (u → 0) (sin u / u) = 1: lim [5 · sin(5x)/(5x)] = 5.",
      },
      {
        q: "Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?",
        options: ["9 Ω", "4.5 Ω", "2 Ω", "1.5 Ω"],
        correctIndex: 2,
        explanation: "1/R = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R = 2 Ω.",
      },
      {
        q: "What is the sum of the roots of the quadratic equation 2x² − 10x + 7 = 0?",
        options: ["−5", "5", "7/2", "10"],
        correctIndex: 1,
        explanation: "Sum of roots α + β = −b/a = −(−10)/2 = 5.",
      },
      {
        q: "According to the Ideal Gas Law PV = nRT, if temperature (K) doubles at constant volume, pressure:",
        options: ["Halves", "Stays constant", "Doubles", "Quadruples"],
        correctIndex: 2,
        explanation: "At constant V and n, P ∝ T (Gay-Lussac's Law), so P doubles.",
      },
      {
        q: "The integral ∫₀¹ 3x² dx equals:",
        options: ["1", "2", "3", "1/3"],
        correctIndex: 0,
        explanation: "[x³]₀¹ = 1³ − 0³ = 1.",
      },
    ],
  },
];

export function getDaysUntilExam(examDateIso: string, now: Date = new Date()): number {
  const target = new Date(`${examDateIso}T00:00:00Z`);
  if (Number.isNaN(target.getTime())) return 999;
  const diffMs = target.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function getExamBySeoSlug(slug: string): GlobalUpcomingExam | undefined {
  return GLOBAL_UPCOMING_EXAMS.find((e) => e.seoSlug === slug);
}

export function detectRegionFromTimeZone(tz: string): GlobalUpcomingExam["region"] | null {
  const clean = String(tz || "").trim();
  if (!clean) return null;
  if (clean === "Asia/Kolkata" || clean === "Asia/Calcutta") return "India Regional";
  if (clean === "Asia/Dhaka" || clean === "Asia/Kathmandu" || clean === "Asia/Katmandu") {
    return "South Asia";
  }
  if (clean === "Asia/Colombo" || clean === "Asia/Tashkent" || clean === "Asia/Almaty") {
    return "Central Asia & Global";
  }
  if (clean === "Asia/Manila" || clean.startsWith("Asia/Jakarta") || clean === "Asia/Ho_Chi_Minh") {
    return "Southeast Asia";
  }
  if (
    clean === "Africa/Casablanca" ||
    clean === "Africa/Cairo" ||
    clean === "Asia/Riyadh" ||
    clean === "Asia/Dubai" ||
    clean === "Asia/Baghdad" ||
    clean === "Asia/Qatar"
  ) {
    return "MENA";
  }
  if (clean.startsWith("Africa/")) return "Africa";
  return null;
}
