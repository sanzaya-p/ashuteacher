export interface SeoLandingPage {
  slug: string;
  category:
    | "IGNOU & Distance Learning"
    | "Competitive Exams"
    | "School & Boards"
    | "Global & University"
    | "Regional Languages"
    | "World National Exams (Localized)"
    | "Research & Exam Tools";
  htmlLang?: string;
  isRtl?: boolean;
  title: string;
  metaDescription: string;
  heroBadge: string;
  h1: string;
  subtitle: string;
  defaultLanguage: string;
  defaultLevel: string;
  subjectLabel: string;
  featuredChapters: Array<{
    title: string;
    summary: string;
  }>;
  highlights: string[];
  faqs: Array<{
    q: string;
    a: string;
  }>;
}

export const SEO_LANDING_PAGES: SeoLandingPage[] = [
  {
    slug: "ignou-mca-syllabus-ai-tutor",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MCA (MCA_NEW) Full Syllabus AI Voice Blackboard & TEE Exam Solver",
    metaDescription:
      "Master every IGNOU MCA_NEW paper (MCS-201, MCS-202, MCS-203, MCS-208, MCS-211, MCS-212, MCS-220) on a live AI Voice Blackboard in English, Hindi & regional languages. Free 30 study credits.",
    heroBadge: "IGNOU MCA_NEW • Semesters 1–4",
    h1: "IGNOU MCA Complete Course & Term-End Exam AI Voice Tutor",
    subtitle:
      "Stop struggling with dense self-learning blocks alone. Watch every IGNOU MCA_NEW unit taught live on an interactive chalkboard with step-by-step algorithms, numericals, and voice narration.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCA",
    featuredChapters: [
      { title: "IGNOU MCS-201: Asymptotic Complexity & Dynamic Programming", summary: "Big-O, Master Theorem, 0/1 Knapsack, and C/Python programming patterns for TEE." },
      { title: "MCS-202: Computer Organisation, Combinational Circuits & Cache Mapping", summary: "K-maps, flip-flops, instruction pipelining, DMA, and direct/associative cache numericals." },
      { title: "MCS-203: Operating Systems — CPU Scheduling, Deadlocks & Paging", summary: "Banker's Algorithm, Dining Philosophers, LRU page replacement, and Linux internals." },
      { title: "MCS-208: Data Structures — AVL Trees, B-Trees, Graphs & Hashing", summary: "Step-by-step rotations, Dijkstra, Prim/Kruskal MST, and collision resolution." },
      { title: "MCS-211: Design & Analysis of Algorithms — NP-Completeness & Greedy", summary: "Huffman coding, Strassen matrix multiplication, backtracking, and P vs NP proofs." },
      { title: "MCS-212: Discrete Mathematics — Propositional Logic, Relations & Graph Theory", summary: "Truth tables, recurrence relations, Pigeonhole Principle, and Euler/Hamiltonian paths." },
    ],
    highlights: [
      "Covers all Semester 1–4 IGNOU MCA_NEW core & elective course codes",
      "Upload previous-year IGNOU Term-End Exam (TEE) PDFs for full step-by-step solutions",
      "Switch instantly between English, Hindi, Hinglish, Odia, Bengali, Tamil & 100+ languages",
      "Includes MCSP-232 Final Semester Project & Live AI Viva Voce Defense Simulator",
    ],
    faqs: [
      { q: "Can AshuTeacher solve previous-year IGNOU MCA TEE question papers?", a: "Yes! Upload any IGNOU TEE PDF or photo in the Classroom Paper Solver mode to get structured, full-marks step-by-step derivations and code." },
      { q: "Does it help with the IGNOU MCA Final Project Viva (MCSP-232)?", a: "Yes — open the Research & Viva Lab (/research) to architect your synopsis, 6 milestones, and practice live Q&A with an AI Viva Examiner." },
    ],
  },
  {
    slug: "ignou-mba-courses-ai-blackboard",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA (MMPC-001 to MMPC-020) AI Voice Tutor, Notes & Case Solver",
    metaDescription:
      "Learn all IGNOU MBA core & specialization papers (MMPC-001 to MMPC-020, Finance, HR, Marketing, Operations) on an interactive AI Voice Blackboard with TEE exam prep.",
    heroBadge: "IGNOU MBA • AICTE Approved Syllabus",
    h1: "IGNOU MBA Interactive Voice Blackboard & Case-Study Tutor",
    subtitle:
      "Master Quantitative Analysis, Financial Management, Accounting, Marketing, Strategic Management, and MMPP-001 Project Viva in half the time.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MBA",
    featuredChapters: [
      { title: "MMPC-004: Accounting for Managers — Balance Sheet, Cash Flow & Ratio Analysis", summary: "Worked financial ratios, marginal costing, break-even numericals, and variance analysis." },
      { title: "MMPC-005: Quantitative Analysis for Managerial Applications", summary: "Probability distributions, hypothesis testing (Z, t, Chi-square), regression, and forecasting." },
      { title: "MMPC-014: Financial Management — NPV, IRR, WACC & Working Capital", summary: "Capital budgeting numericals, cost of capital derivations, and dividend theories." },
      { title: "MMPC-001 & MMPC-012: Management Functions & Strategic Management", summary: "Porter's Five Forces, BCG Matrix, SWOT, corporate governance, and TEE case frameworks." },
    ],
    highlights: [
      "Step-by-step Finance, Accounting & Statistics numerical derivations in LaTeX",
      "1-click Formula & Framework Cheat Sheets before Term-End Exams",
      "Learn complex MBA concepts in English, Hindi, or your regional mother tongue",
      "MMPP-001 MBA Dissertation & Viva Voce practice studio included",
    ],
    faqs: [
      { q: "Are numerical papers like MMPC-004, MMPC-005, and MMPC-014 explained step-by-step?", a: "Every formula, table, and worked numerical is written cleanly on the blackboard while the voice teacher explains the business logic behind each step." },
    ],
  },
  {
    slug: "ignou-bca-bag-ba-bcom-study-tutor",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCA, BAG, B.Com & BA Honours AI Voice Teacher & Exam Solver",
    metaDescription:
      "Complete chapter-by-chapter AI Voice Blackboard lectures, solved assignments guidance, and TEE exam prep for IGNOU BCA_NEW, BAG, BCOMG, BSCG, MAH, MEG & MCOM.",
    heroBadge: "IGNOU UG & PG • All Degrees & Diplomas",
    h1: "IGNOU Bachelor's, Master's & Diploma AI Classroom",
    subtitle:
      "Select India → IGNOU → Degree/Diploma → Your Exact Programme → Course Code to unlock unit-by-unit full-chapter lectures in your preferred language.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU Degree Courses",
    featuredChapters: [
      { title: "BCS-011 & BCS-012: Computer Basics & Basic Mathematics (Matrices, Calculus)", summary: "Determinants, Cayley-Hamilton theorem, differentiation, integration, and binary arithmetic." },
      { title: "BEVAE-181: Environmental Studies (AECC Compulsory Paper)", summary: "Ecosystems, biodiversity hotspots, environmental acts, and high-scoring MCQ practice." },
      { title: "MEG & MAH: English Literature & History Master's Critical Analysis", summary: "Thematic essays, historiography, literary criticism, and structured TEE answer writing." },
      { title: "BCOMG & MCOM: Corporate Accounting, Income Tax & Business Law", summary: "Indian Contract Act essentials, tax slab computations, and company accounts." },
    ],
    highlights: [
      "6-box cascading IGNOU explorer covering Certificates, Diplomas, UG, PG & Doctoral levels",
      "Generate instant 10–25 question MCQ mock tests & 3D flashcards for any IGNOU block",
      "Ideal for working professionals and open-distance learners studying at night",
    ],
    faqs: [
      { q: "Can I study IGNOU BA/BCom/MA chapters in Hindi or Odia medium?", a: "Yes! Select Hindi (हिन्दी), Odia (ଓଡ଼ିଆ), Bengali, Marathi, Gujarati, Tamil, Telugu, or 100+ languages in authentic native script." },
    ],
  },
  {
    slug: "upsc-cse-gs-prelims-mains-ai-tutor",
    category: "Competitive Exams",
    title: "UPSC CSE Prelims & Mains (GS 1–4, CSAT & Optional) AI Voice Blackboard",
    metaDescription:
      "Master UPSC Civil Services Prelims & Mains (Polity, Economy, History, Geography, Environment, Sci-Tech, Ethics GS-IV & CSAT) with live AI Blackboard lectures & MCQ tests.",
    heroBadge: "UPSC Civil Services • Prelims + GS Mains",
    h1: "UPSC IAS / IPS Prelims & Mains Interactive AI Classroom",
    subtitle:
      "Turn vast UPSC syllabi into crisp constitutional articles, economic flowcharts, historical timelines, and high-precision Prelims elimination drills.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "UPSC CSE",
    featuredChapters: [
      { title: "UPSC Indian Polity: Fundamental Rights (Articles 12–35)", summary: "Constitutional text, landmark Supreme Court doctrines, writs, and Prelims trap statements." },
      { title: "Indian Economy: Monetary Policy, RBI Repo Tools, BoP & Fiscal Deficit", summary: "MPC transmission, inflation targeting, FRBM Act, and capital vs current account convertibility." },
      { title: "Modern Indian History: 1857 Revolt to Gandhian Mass Movements & Cabinet Mission", summary: "Chronological cause-effect analysis, acts, sessions, and Mains 250-word frameworks." },
      { title: "Geography & Environment: Indian Monsoon Mechanism, El Niño & Biodiversity Laws", summary: "ITCZ shift, Tibetan plateau heating, Wildlife Protection Act schedules, and COP treaties." },
      { title: "GS Paper IV (Ethics): Moral Thinkers, Probity in Governance & Case Studies", summary: "Kant, Aristotle, Kautilya, Gandhi, emotional intelligence, and stakeholder dilemma frameworks." },
    ],
    highlights: [
      "Available in both English Medium and pure हिन्दी माध्यम (Hindi Medium Devanagari)",
      "Generate UPSC Prelims statement-type MCQ quizzes with detailed elimination logic",
      "Upload coaching test papers or Yojana/PIB articles for instant structured cheat sheets",
    ],
    faqs: [
      { q: "Does AshuTeacher support Hindi Medium UPSC aspirants?", a: "100% — select हिन्दी (Devanagari) to get authentic, formal UPSC Hindi terminology alongside English constitutional terms in parentheses." },
    ],
  },
  {
    slug: "jee-main-advanced-physics-maths-chemistry-solver",
    category: "Competitive Exams",
    title: "JEE Main & Advanced AI Blackboard Tutor & Tough Problem Solver",
    metaDescription:
      "Crack IIT-JEE Physics, Calculus, Coordinate Geometry, Organic & Physical Chemistry with live LaTeX derivations, photo doubt solving, and formula cheat sheets.",
    heroBadge: "IIT-JEE Main & Advanced • Class 11 & 12",
    h1: "IIT-JEE Physics, Mathematics & Chemistry Voice Blackboard",
    subtitle:
      "Watch multi-concept rotational mechanics, electromagnetism, definite integration, and reaction mechanisms derived from first principles — or snap any tough PYQ to solve it.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "IIT-JEE Prep",
    featuredChapters: [
      { title: "Rotational Dynamics: Moment of Inertia, Rolling Without Slipping & Angular Momentum", summary: "Parallel/perpendicular axis theorems, instantaneous axis of rotation, and toppling traps." },
      { title: "Electrostatics & Capacitors: Gauss's Law, Potential & DielectricInsertion", summary: "Cavity problems, earthing of concentric shells, and RC transient circuits." },
      { title: "Integral Calculus: Definite Integrals, King's Property & Differential Equations", summary: "Leibniz rule, limit of a sum, integrating factors, and area under curves." },
      { title: "Organic Chemistry: GOC, Stereochemistry, Aldol & Named Reaction Mechanisms", summary: "Carbocation rearrangements, R/S configuration, SN1/SN2/E1/E2 competition." },
    ],
    highlights: [
      "Paste (`Ctrl+V`) any screenshot of a JEE Physics/Maths problem for step-by-step LaTeX solutions",
      "Interrupt mid-derivation with 'Raise Hand' to ask why a specific substitution was made",
      "Instant 1-page Formula Cheat Sheets for rapid pre-test revision",
    ],
    faqs: [
      { q: "Can I upload a photo of a handwritten or coaching module JEE question?", a: "Yes — upload an image or PDF (or press Ctrl+V in Classroom) and choose Paper Solver mode for a complete step-by-step derivation." },
    ],
  },
  {
    slug: "neet-ug-biology-chemistry-physics-tutor",
    category: "Competitive Exams",
    title: "NEET UG NCERT Line-by-Line Biology, Chemistry & Physics AI Voice Tutor",
    metaDescription:
      "Master NEET UG Class 11 & 12 NCERT Biology, Organic/Inorganic Chemistry, and Physics numericals with voice-narrated chalkboards, 3D flashcards & MCQ drills.",
    heroBadge: "NEET UG • 720-Mark NCERT Mastery",
    h1: "NEET UG Biology, Chemistry & Physics AI Study Studio",
    subtitle:
      "Memorize complex NCERT cycles, human physiology pathways, genetics crosses, and fast Physics shortcuts with active-recall 3D flashcards and voice explanations.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "NEET UG",
    featuredChapters: [
      { title: "Molecular Basis of Inheritance: DNA Replication, Lac Operon & Genetic Code", summary: "Meselson-Stahl experiment, transcription/translation enzymes, and NCERT assertion-reason traps." },
      { title: "Human Physiology: Cardiac Cycle, ECG, Nephron Counter-Current & Sliding Filament", summary: "High-yield NCERT diagrams, hormone feedback loops, and clinical correlations." },
      { title: "Chemical Bonding & Coordination Compounds: VSEPR, MOT & Crystal Field Theory", summary: "Hybridization, bond order, magnetic moment calculations, and isomerism." },
      { title: "Current Electricity & Ray Optics: Wheatstone Bridge, Meter Bridge & Lens Combinations", summary: "Zero-error numericals and 30-second NEET calculation shortcuts." },
    ],
    highlights: [
      "Generate 30-card spaced-repetition 3D Flashcard decks for NCERT Biology examples & dates",
      "Supports English, Hindi, Odia, Bengali, Tamil, Telugu, Gujarati, Marathi & Kannada NEET mediums",
      "Timed NEET MCQ practice with instant explanations",
    ],
    faqs: [
      { q: "Does it support regional-language NEET aspirants?", a: "Yes — NEET is conducted in 13 Indian languages, and AshuTeacher teaches in all 13+ Indian languages in clean native script." },
    ],
  },
  {
    slug: "cbse-class-10-12-board-exam-ai-tutor",
    category: "School & Boards",
    title: "CBSE, ICSE & State Board Class 9, 10, 11 & 12 AI Voice Blackboard",
    metaDescription:
      "Score 95%+ in CBSE, ICSE & State Board Class 10 and Class 12 Science, Maths, Physics, Chemistry, Biology, Accountancy & Economics with live AI Blackboard lessons.",
    heroBadge: "CBSE • ICSE • NIOS • State Boards",
    h1: "Class 6–12 School & Board Exam Interactive Voice Teacher",
    subtitle:
      "Every NCERT & ICSE chapter taught like your favourite home tutor — with step-by-step theorems, board-style marking steps, Story Mode, and sample paper solving.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE / ICSE Boards",
    featuredChapters: [
      { title: "विद्युत धारा और ओम का नियम (Ohm's Law in Hindi)", summary: "Complete board-ready derivation, resistivity factors, and solved numericals in Hindi." },
      { title: "Class 10 Mathematics: Quadratic Equations, Triangles (BPT) & Trigonometry", summary: "Step-by-step NCERT proofs, discriminant cases, and heights & distances." },
      { title: "Class 12 Physics: Electromagnetic Induction, AC Phasors & Semiconductor Diodes", summary: "Faraday's law, transformer working, LCR resonance, and p-n junction rectifiers." },
      { title: "Class 12 Accountancy & Macroeconomics: National Income & Partnership Accounts", summary: "Value-added/income/expenditure methods, money multiplier, and balance of payments." },
    ],
    highlights: [
      "Story Mode turns dry History, Civics & Science chapters into unforgettable stories",
      "Solve full sample question papers (SQPs) before pre-boards and board exams",
      "Safe, encouraging adaptive modes from Kindergarten (KG) through Class 12",
    ],
    faqs: [
      { q: "Is AshuTeacher suitable for younger children (KG to Class 8)?", a: "Yes! Selecting 'KG & Early Wonder' or 'Primary / Middle School' switches the teacher into a warm, joyful storyteller with age-appropriate analogies." },
    ],
  },
  {
    slug: "odia-sambalpuri-santali-ai-voice-tutor",
    category: "Regional Languages",
    title: "Odia (ଓଡ଼ିଆ), Sambalpuri & Santali (ᱚᱞ ᱪᱤᱠᱤ) AI Voice Blackboard Tutor",
    metaDescription:
      "India's native-script AI Voice Blackboard teaching BSE Odisha, CHSE +2, OPSC, OTET, IGNOU & university STEM subjects in pure Odia (ଓଡ଼ିଆ), Sambalpuri & Santali Ol Chiki.",
    heroBadge: "ଓଡ଼ିଆ • ସମ୍ବଲପୁରୀ • ᱚᱞ ᱪᱤᱠᱤ",
    h1: "Learn Any Subject in Authentic Odia, Sambalpuri & Santali Script",
    subtitle:
      "Zero messy English transliteration. Watch Science, Mathematics, Coding, OPSC GS, and University chapters written in pure ଓଡ଼ିଆ or ᱚᱞ ᱪᱤᱠᱤ script with live voice narration.",
    defaultLanguage: "or-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "ଓଡ଼ିଆ ଶିକ୍ଷା (Odia Academy)",
    featuredChapters: [
      { title: "ନିଉଟନ୍‌ଙ୍କ ଗତି ନିୟମ (Newton's Laws in Odia)", summary: "ଜଡ଼ତା ନିୟମ, F = ma ସୂତ୍ର, କ୍ରିୟା-ପ୍ରତିକ୍ରିୟା ଏବଂ ପରୀକ୍ଷା ଗଣିତ ସହଜ ଓଡ଼ିଆରେ।" },
      { title: "BSE Odisha Class 10 & CHSE +2 Science: ଆଲୋକର ପ୍ରତିଫଳନ ଓ ପ୍ରତିସରଣ (Light)", summary: "ଦର୍ପଣ ଓ ଲେନ୍ସ ସୂତ୍ର, ସ୍ନେଲ୍‌ଙ୍କ ନିୟମ ଓ ବୋର୍ଡ ପରୀକ୍ଷା ପ୍ରଶ୍ନୋତ୍ତର।" },
      { title: "OPSC OAS Odisha History, Geography & Polity Masterclass", summary: "Kalinga War to Modern Odisha, river systems, mineral resources, and governance in Odia." },
      { title: "Python Programming & Computer Fundamentals in Odia (ଓଡ଼ିଆରେ କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ)", summary: "Variables, loops, functions, and data structures explained clearly in mother tongue." },
    ],
    highlights: [
      "Strict Native-Script Engine ensures pure ଓଡ଼ିଆ script for Odia, Sambalpuri, Desia & Kui",
      "Supports Santali in authentic Ol Chiki (ᱚᱞ ᱪᱤᱠᱤ) script",
      "Covers BSE Odisha, CHSE Odisha, OPSC OAS, OSSC, OTET, and Odisha State Open University (OSOU)",
    ],
    faqs: [
      { q: "Does it write Odia in real ଓଡ଼ିଆ letters instead of English Roman script?", a: "Yes! AshuTeacher enforces strict native script purity — prose is written in authentic ଓଡ଼ିଆ script while keeping mathematical LaTeX crystal clear." },
    ],
  },
  {
    slug: "hindi-bengali-tamil-telugu-indian-languages-ai-tutor",
    category: "Regional Languages",
    title: "AI Voice Blackboard in All 22 Indian Languages (Hindi, Bengali, Tamil, Telugu, Marathi)",
    metaDescription:
      "Study school boards, JEE, NEET, UPSC, State PSC & Engineering in Hindi (हिन्दी), Bengali (বাংলা), Tamil (தமிழ்), Telugu (తెలుగు), Marathi, Gujarati, Kannada, Malayalam & Punjabi.",
    heroBadge: "22 Scheduled Indian Languages + Dialects",
    h1: "Mother-Tongue AI Classroom Across Every Indian Language & Script",
    subtitle:
      "World-class STEM, Humanities, Coding, and Competitive Exam education shouldn't belong only to English speakers. Learn from KG to Ph.D. in your native script.",
    defaultLanguage: "hi-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Bharatiya Bhasha Academy",
    featuredChapters: [
      { title: "विद्युत धारा और ओम का नियम (Ohm's Law in Hindi)", summary: "देवनगरी लिपि में पूर्ण व्युत्पत्ति, सूत्र और हल किए गए संख्यात्मक प्रश्न।" },
      { title: "সালোকসংশ্লেষ ও কোষ বিভাজন (Photosynthesis & Cell Division in Bengali)", summary: "WBCHSE / Madhyamik & NEET Biology concepts taught in pure বাংলা script." },
      { title: "நியூட்டனின் இயக்க விதிகள் (Newton's Laws & Mechanics in Tamil)", summary: "TN State Board & JEE Physics concepts explained clearly in தமிழ்." },
      { title: "భారత రాజ్యాంగం - ప్రాథమిక హక్కులు (Indian Constitution in Telugu)", summary: "APPSC / TSPSC & UPSC Polity chapters explained in తెలుగు." },
    ],
    highlights: [
      "Covers Devanagari, Bengali, Tamil, Telugu, Kannada, Malayalam, Gujarati, Gurmukhi, Odia, Ol Chiki & Urdu scripts",
      "Regional dialects (Bhojpuri, Maithili, Rajasthani, Chhattisgarhi, Tulu, Konkani, Assamese, Manipuri) supported",
      "Switch script preference anytime between Native Script and Romanized Phonetic",
    ],
    faqs: [
      { q: "Can I ask mid-lesson doubts in my own regional language?", a: "Yes — tap 'Raise Hand' via microphone or keyboard in your language and the teacher replies in the same language and script." },
    ],
  },
  {
    slug: "global-sat-ap-ib-cambridge-mit-ai-tutor",
    category: "Global & University",
    title: "SAT, AP, IB Diploma, Cambridge IGCSE/A-Level & MIT University AI Blackboard",
    metaDescription:
      "Interactive AI Voice Blackboard for US Common Core, Digital SAT, AP Calculus/Physics/CS, IB HL/SL, UK GCSE & A-Levels, and MIT/University STEM across 195+ countries.",
    heroBadge: "195+ Countries • High School to MIT/Doctoral",
    h1: "Global Curriculum & University STEM AI Voice Blackboard",
    subtitle:
      "From Digital SAT Math & AP Calculus BC to Cambridge A-Levels, IB Higher Level, and MIT-grade Algorithms, Linear Algebra, and Quantum Mechanics — in 100+ world languages.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "Global STEM & Exams",
    featuredChapters: [
      { title: "How Transformer Attention Works", summary: "Scaled dot-product attention, Q/K/V matrix projections, variance scaling proof, and multi-head intuition." },
      { title: "Quantum Entanglement & Bell's Theorem", summary: "EPR singlet states, CHSH inequality derivation, and quantum correlation bounds." },
      { title: "AP Calculus BC & University Analysis: Taylor Series, Convergence & Multivariable Green's Theorem", summary: "Lagrange error bounds, radius of convergence, and vector line integrals." },
      { title: "Linear Algebra (MIT 18.06 Style): Eigenvalues, SVD & Positive Definite Matrices", summary: "Geometric intuition, spectral theorem proofs, and principal component analysis." },
    ],
    highlights: [
      "195+ Country Cascading Curriculum Explorer (/academy) covering US, UK, Canada, Australia, EU, MENA, Africa & Asia",
      "Supports Spanish, French, German, Portuguese, Arabic, Mandarin, Japanese, Korean, Swahili & Russian",
      "Adaptive rigor slider from Elementary School all the way to Doctoral First-Principles",
    ],
    faqs: [
      { q: "Does AshuTeacher cover university engineering and computer science courses?", a: "Yes — including Data Structures, Algorithms, OS, DBMS, Computer Networks, ML/DL, Signals, Thermodynamics, and Quantum Physics." },
    ],
  },
  {
    slug: "phd-masters-capstone-thesis-viva-defense-simulator",
    category: "Research & Exam Tools",
    title: "AI Thesis, Final-Year Capstone & Live Viva Voce Defense Simulator",
    metaDescription:
      "Architect your B.Tech/MCA Capstone, MBA Dissertation, Master's Thesis, or Ph.D. Proposal in 6 milestones and rehearse before a Live AI Viva Examiner Panel.",
    heroBadge: "B.Tech • MCA • MBA • M.Sc • Ph.D. Research Lab",
    h1: "6-Milestone Research Blueprint & Live AI Viva Voce Examiner",
    subtitle:
      "Eliminate thesis anxiety forever. Structure your Literature Gap, Novelty Hypothesis, Methodology, and Evaluation metrics — then defend tough cross-questions live before your real committee.",
    defaultLanguage: "en-US",
    defaultLevel: "Expert",
    subjectLabel: "Research & Viva Lab",
    featuredChapters: [
      { title: "Formulating a Defensible Research Gap, Null Hypothesis & Baseline Ablation Study", summary: "How to turn a vague project idea into a rigorous, publication-grade research problem." },
      { title: "Statistical Significance, p-Values, Confidence Intervals & Reproducibility in Thesis Defense", summary: "Answering the toughest Viva committee methodology and threats-to-validity questions." },
    ],
    highlights: [
      "Generates a complete 6-stage Research Blueprint tailored to UG Capstone, Master's, or Doctoral tier",
      "Interactive AI Viva Voce Examiner asks probing follow-up questions and critiques your answers constructively",
      "1-click launch from any prerequisite research topic straight to the Classroom Blackboard",
    ],
    faqs: [
      { q: "Where do I open the Viva Voce Defense Simulator?", a: "Visit /research (Research & Projects in the sidebar), create your project blueprint, and switch to the Live Viva Defense tab." },
    ],
  },
  {
    slug: "ai-exam-question-paper-pdf-photo-solver",
    category: "Research & Exam Tools",
    title: "AI Exam Question Paper Solver — Upload PDF or Photo for Step-by-Step Solutions",
    metaDescription:
      "Upload any scanned university exam paper, board sample paper PDF, or homework screenshot for complete, full-marks step-by-step LaTeX solutions in 100+ languages.",
    heroBadge: "PDF + Photo + Screenshot (`Ctrl+V`) Solver",
    h1: "Upload Any Exam Question Paper → Get Step-by-Step Full-Marks Solutions",
    subtitle:
      "Stuck on an unsolved previous-year university paper, GATE/JEE/NEET numerical sheet, or photographed assignment? Get clean derivations, diagrams, and exam presentation steps in seconds.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "Exam Paper Solver",
    featuredChapters: [
      { title: "IGNOU MCS-201: Asymptotic Complexity & Dynamic Programming", summary: "See how university algorithm & recurrence questions are solved step-by-step for full marks." },
      { title: "Quantum Entanglement & Bell's Theorem", summary: "See clean LaTeX derivations and exam-ready conceptual answers on the smart chalkboard." },
    ],
    highlights: [
      "Supports multi-page PDF page-range extraction, camera photos, and direct `Ctrl+V` clipboard screenshots",
      "Print or export solved papers directly as clean vector PDF study sheets",
      "Automatically generates follow-up MCQ quizzes & 3D flashcards from your uploaded paper",
    ],
    faqs: [
      { q: "How much does it cost to try the Exam Paper Solver?", a: "Every new account receives 30 Free Study Credits automatically on sign-up (no credit card required) — enough to solve 10 full exam papers or study 15 full lectures for free!" },
    ],
  },
  {
    slug: "gate-cse-engineering-btech-ai-blackboard",
    category: "Competitive Exams",
    title: "GATE CSE, ECE, EE, ME & B.Tech Semester AI Voice Blackboard Tutor",
    metaDescription:
      "Crack GATE & B.Tech University Exams in DSA, Algorithms, Operating Systems, DBMS, Computer Networks, TOC, Compiler Design & Engineering Mathematics with live LaTeX derivations.",
    heroBadge: "GATE + B.Tech / M.Tech Engineering",
    h1: "GATE & University Engineering First-Principles AI Blackboard",
    subtitle:
      "Master Engineering Mathematics, TOC, OS, DBMS, Computer Networks, Signals, and Thermodynamics with rigorous derivations and PYQ numerical solving.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "GATE & Engineering",
    featuredChapters: [
      { title: "Operating Systems: Semaphores, Deadlock Avoidance & Multi-Level Paging Numericals", summary: "Effective memory access time (EMAT), page fault rate, and synchronization proofs." },
      { title: "DBMS: B+ Trees, Functional Dependencies, 3NF/BCNF Normalization & Conflict Serializability", summary: "Closure of attributes, lossless join decomposition, and precedence graphs." },
      { title: "Computer Networks: TCP Congestion Control, Subnetting CIDR & Sliding Window Efficiency", summary: "Stop-and-Wait vs Go-Back-N vs Selective Repeat throughput formulas." },
    ],
    highlights: [
      "Upload 1-mark and 2-mark NAT / MSQ / MCQ GATE previous papers for complete solutions",
      "Generate subject-wise Formula Cheat Sheets for final-month revision",
      "Practice M.Tech / PSU technical interview questions in the Viva Lab",
    ],
    faqs: [
      { q: "Does it handle Numerical Answer Type (NAT) engineering problems?", a: "Yes — all intermediate equations, unit conversions, and decimal steps are shown clearly in LaTeX." },
    ],
  },
  {
    slug: "ssc-cgl-banking-ibps-railway-rrb-quant-reasoning",
    category: "Competitive Exams",
    title: "SSC CGL, IBPS PO/Clerk, SBI & Railway RRB AI Voice Maths & GS Tutor",
    metaDescription:
      "Learn fast Quantitative Aptitude shortcuts, Reasoning puzzles, English Grammar & General Awareness for SSC CGL, CHSL, Banking IBPS/SBI & RRB exams in Hindi & regional languages.",
    heroBadge: "SSC • IBPS / SBI Banking • Railway RRB",
    h1: "SSC, Banking & Railway Competitive Exam AI Classroom",
    subtitle:
      "Learn both the crystal-clear concept and the 15-second exam shortcut in Hindi, English, Odia, Bengali, Tamil, Telugu, or Marathi.",
    defaultLanguage: "hi-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "SSC & Banking Prep",
    featuredChapters: [
      { title: "Quantitative Aptitude: Percentage, Profit-Loss, SI/CI & Time-Work Ratio Shortcuts", summary: "Fraction-to-percentage tables, successive change method, and LCM efficiency method." },
      { title: "Advance Maths for SSC CGL Tier-II: Trigonometry, Geometry Circle Theorems & Algebra", summary: "Secant-tangent theorems, cyclic quadrilaterals, and symmetric algebraic identities." },
      { title: "General Science & Static GK: Indian Constitution, Five-Year Plans & Everyday Physics", summary: "High-frequency one-liners and 25-question timed mock quizzes." },
    ],
    highlights: [
      "Instant timed 25-question MCQ drills with full step-by-step explanations",
      "Teach in pure Hindi, Hinglish, or any state language for State Police/Patwari/PSC exams",
      "Snap any tough mock-test screenshot to see the fastest solution",
    ],
    faqs: [
      { q: "Can I generate unlimited topic-wise practice quizzes for SSC & Banking?", a: "Yes — type any topic like 'Mixture and Alligation' or 'Syllogism' in Quiz & Cards (/practice) to generate instant MCQ tests." },
    ],
  },
  {
    slug: "cat-mba-ugc-net-jrf-paper-1-ai-tutor",
    category: "Competitive Exams",
    title: "CAT MBA (QA, DILR, VARC) & UGC NET / JRF Paper 1 AI Voice Tutor",
    metaDescription:
      "Prepare for CAT, XAT, SNAP MBA entrance & NTA UGC NET / CSIR JRF Paper 1 (Teaching & Research Aptitude, DI, Logical Indian Philosophy) on an interactive AI Blackboard.",
    heroBadge: "CAT / XAT MBA • NTA UGC NET / JRF",
    h1: "CAT MBA & UGC NET / JRF Interactive AI Study Studio",
    subtitle:
      "Master Number Systems, Modern Math, DILR set breakdowns, Research Aptitude, Nyaya/Pramana Indian Logic, and Ph.D. interview prep in one unified platform.",
    defaultLanguage: "en-US",
    defaultLevel: "Advanced",
    subjectLabel: "CAT & UGC NET",
    featuredChapters: [
      { title: "UGC NET Paper 1: Research Aptitude, Positivism, Sampling & Hypothesis Testing Errors", summary: "Type-I vs Type-II error, parametric vs non-parametric tests, and APA/MLA styles." },
      { title: "UGC NET Unit VI: Indian Logic — Pramanas (Pratyaksha, Anumana, Vyapti & Hetvabhasa)", summary: "Classical Nyaya syllogism, fallacies of inference, and PYQ examples." },
      { title: "CAT Quantitative Ability: Number Theory, Remainder Theorems, Functions & Combinatorics", summary: "Euler's totient, Chinese Remainder Theorem, stars-and-bars, and functional equations." },
    ],
    highlights: [
      "Covers all 10 units of UGC NET Paper 1 + Paper 2 humanities, commerce & CS subjects",
      "Built-in Research Proposal & Ph.D. Interview / Viva Simulator (/research)",
      "Available in both English and शुद्ध हिन्दी for UGC NET Hindi aspirants",
    ],
    faqs: [
      { q: "Does it help prepare Ph.D. research proposals after clearing UGC NET?", a: "Yes! Our Research & Viva Lab (/research) helps draft your Problem Statement, Literature Gap, Methodology, and Viva defense." },
    ],
  },
  {
    slug: "kindergarten-kids-primary-school-story-voice-tutor",
    category: "School & Boards",
    title: "Joyful AI Story & Voice Blackboard for Kids (Kindergarten to Grade 8)",
    metaDescription:
      "Spark early childhood wonder! Interactive AI Voice Storyteller & Chalkboard for Kindergarten (KG) and Grades 1–8 in Maths, Science, Phonics & General Knowledge.",
    heroBadge: "Ages 4–13 • KG & Wonder Story Mode",
    h1: "Warm, Musical Story-Based AI Voice Teacher for Young Learners",
    subtitle:
      "Turn fractions, planets, dinosaurs, plants, grammar, and multiplication into magical, interactive bedtime-style chalkboard stories in your family's language.",
    defaultLanguage: "en-US",
    defaultLevel: "KG & Early Wonder",
    subjectLabel: "Early Childhood & Kids",
    featuredChapters: [
      { title: "Why Is the Sky Blue & How Do Rainbows Form? (Magical Light Story)", summary: "Playful prism adventure explaining sunlight colors for curious kids." },
      { title: "The Pizza Party Adventure: Understanding Fractions & Halves", summary: "Visual, zero-fear introduction to numerators and denominators." },
      { title: "Journey Inside a Tiny Seed: How Plants Make Food (Photosynthesis Story)", summary: "Friendly story of sunlight, water, and chlorophyll." },
    ],
    highlights: [
      "Dedicated 'KG & Early Wonder' pedagogy speaks gently without scary jargon",
      "Story Mode transforms any school chapter into an engaging adventure",
      "Parents can teach children in English, Hindi, Odia, Tamil, Telugu, Spanish, or mother tongue",
    ],
    faqs: [
      { q: "How do I turn on Kids / Kindergarten mode?", a: "Simply select 'KG & Early Wonder' (Ages 4–7) or 'Primary / Middle School' in the Level selector and choose Story Mode or Lesson Mode!" },
    ],
  },
  {
    slug: "nios-state-open-university-distance-learning-ai-tutor",
    category: "IGNOU & Distance Learning",
    title: "NIOS (Class 10 & 12) & State Open University (BAOU, YCMOU, NSOU, OSOU, TNOU) AI Tutor",
    metaDescription:
      "Self-study AI Voice Blackboard for NIOS Secondary/Sr. Secondary and State Open Universities (OSOU, YCMOU, NSOU, BAOU, VMOU, KSOU, TNOU, DU SOL) in regional languages.",
    heroBadge: "NIOS • DU SOL • All State Open Universities",
    h1: "Your Personal 24×7 Professor for Open & Distance Learning",
    subtitle:
      "Studying while working a job, raising a family, or preparing from a rural town without coaching centres? AshuTeacher teaches every chapter aloud whenever you open your phone.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "Open & Distance Learning",
    featuredChapters: [
      { title: "NIOS Senior Secondary (312 Physics & 311 Mathematics) Core Chapters", summary: "TMA & public exam focused derivations, numericals, and summary cheat sheets." },
      { title: "DU SOL & State Open University B.A. / B.Com / B.Sc Semester Papers", summary: "Clear chapter-by-chapter lectures in Hindi, Marathi, Bengali, Odia, Gujarati, Tamil & English." },
    ],
    highlights: [
      "Zero monthly subscription trap — pay-per-use micro-packs starting at ₹99 only when exams approach",
      "Works smoothly on budget Android phones via lightweight PWA or direct Android APK",
      "Interrupt anytime with voice doubts without feeling shy",
    ],
    faqs: [
      { q: "Does AshuTeacher work on low-end smartphones?", a: "Yes! Both the web app and our signed Android APK are ultra-lightweight and stream text + voice smoothly even on 4G mobile networks." },
    ],
  },
  {
    slug: "spanish-french-arabic-mandarin-global-ai-voice-tutor",
    category: "Global & University",
    title: "Multilingual AI Voice Blackboard in Spanish, French, Arabic, Mandarin, Portuguese & 100+ Languages",
    metaDescription:
      "Aprende en Español, Français, العربية, 中文, Português, Deutsch & Swahili: interactive AI Voice Blackboard for K–12, Baccalaureate, ENEM, Gaokao & University STEM.",
    heroBadge: "100+ World Languages • Native Scripts & RTL",
    h1: "Global Mother-Tongue AI Classroom for 195+ Countries",
    subtitle:
      "Whether preparing for Selectividad/PAU, Baccalauréat, Abitur, ENEM Brazil, Tawjihi, WAEC/JAMB Nigeria, KCSE Kenya, or university STEM — learn in fluent native language.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "World Languages STEM",
    featuredChapters: [
      { title: "Cálculo Diferencial e Integral: Límites, Derivadas y Teorema Fundamental", summary: "Step-by-step university & high-school calculus taught natively in Spanish." },
      { title: "WAEC / JAMB & KCSE Mathematics, Physics & Chemistry Core Syllabus", summary: "Complete curriculum-aligned exam preparation across West & East Africa." },
    ],
    highlights: [
      "Covers 195+ countries in the Universal Syllabus Explorer (/academy)",
      "Synchronized speech synthesis + clean LaTeX math rendering across global scripts",
      "30 Free Study Credits on sign-up anywhere in the world",
    ],
    faqs: [
      { q: "Can international students use AshuTeacher for free?", a: "Yes — every learner worldwide receives 30 Free Study Credits immediately upon creating an account, with no credit card required." },
    ],
  },
  {
    slug: "ai-quiz-generator-3d-spaced-repetition-flashcards",
    category: "Research & Exam Tools",
    title: "Free AI MCQ Quiz Generator & 3D Spaced-Repetition Flashcard Maker (LaTeX Ready)",
    metaDescription:
      "Convert any topic, syllabus chapter, or pasted lecture notes into timed MCQ mock tests with step-by-step LaTeX explanations and 3D active-recall flashcards in 100+ languages.",
    heroBadge: "Active Recall • Timed MCQs + 3D Flip Cards",
    h1: "Turn Any Chapter or Notes Into Timed Mock Exams & 3D Flashcards",
    subtitle:
      "Reading passively causes 70% forgetting within 48 hours. Cement every formula, constitutional article, and reaction in long-term memory with active recall.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "Active Recall Arena",
    featuredChapters: [
      { title: "Quantum Entanglement & Bell's Theorem", summary: "Study the blackboard lecture, then generate a 10-question LaTeX quiz in 1 click!" },
      { title: "UPSC Indian Polity: Fundamental Rights (Articles 12–35)", summary: "Drill Articles 12–35 with statement-based MCQs and 3D active-recall flashcards." },
    ],
    highlights: [
      "Full inline & display KaTeX math rendering inside questions, options, explanations, and flashcards",
      "Tracks accuracy %, best scores, attempt history, and mastered card counts",
      "Works in all 22 Indian and 80+ international languages",
    ],
    faqs: [
      { q: "Can I generate quizzes and flashcards from my own pasted notes?", a: "Yes! Open Quiz & Cards (/practice), paste up to 28,000 characters of notes or textbook text, and generate custom MCQs or 3D flashcards in seconds." },
    ],
  },
  // ==================== WORLD NATIONAL EXAMS (LOCALIZED IN NATIVE SEARCH LANGUAGES) ====================
  {
    slug: "professor-ia-gratuito-enem-vestibular-fuvest-brasil",
    category: "World National Exams (Localized)",
    htmlLang: "pt-BR",
    title: "Professor de IA Gratuito com Quadro e Voz para ENEM, FUVEST e UNICAMP",
    metaDescription:
      "Estude Matemática, Física, Química, Biologia e Redação para o ENEM, FUVEST e Vestibulares em um quadro negro interativo com voz em Português. Ganhe 30 créditos grátis!",
    heroBadge: "🇧🇷 Brasil • ENEM, FUVEST, UNICAMP & ITA",
    h1: "Professor de IA com Quadro Negro e Voz para o ENEM e Vestibular",
    subtitle:
      "Chega de respostas frias em texto. Veja fórmulas, cálculos e resoluções de provas antigas do ENEM escritos passo a passo no quadro enquanto um professor explica tudo em Português!",
    defaultLanguage: "pt-BR",
    defaultLevel: "Intermediate",
    subjectLabel: "ENEM & Vestibular",
    featuredChapters: [
      { title: "Física para o ENEM e FUVEST: Cinemática, MRUV e Queda Livre", summary: "Equação de Torricelli, gráficos de movimento e questões clássicas resolvidas passo a passo." },
      { title: "Matemática no ENEM: Funções, Geometria Espacial, Escalas e Estatística", summary: "As 5 áreas mais recorrentes na prova de Matemática e suas Tecnologias." },
      { title: "Química & Biologia: Estequiometria, Eletroquímica, Ecologia e Genética", summary: "Cálculos estequiométricos rápidos, pilhas de Daniell e ciclos biogeoquímicos." },
    ],
    highlights: [
      "Envie foto ou PDF de qualquer questão do ENEM / FUVEST para resolução completa em LaTeX",
      "Simulados de múltipla escolha e Flashcards 3D automáticos para revisão ativa",
      "30 Créditos de Estudo Grátis no cadastro (sem cartão de crédito)",
    ],
    faqs: [
      { q: "O AshuTeacher resolve questões de provas anteriores do ENEM em PDF ou foto?", a: "Sim! Basta enviar a foto ou PDF da prova no modo Resolvedor de Provas (/classroom?mode=solve) para ver cada etapa explicada." },
    ],
  },
  {
    slug: "profesor-ia-gratis-pau-ebau-unam-icfes-paes-espanol",
    category: "World National Exams (Localized)",
    htmlLang: "es",
    title: "Profesor de IA Gratis con Pizarra y Voz — Selectividad PAU, UNAM, ICFES y PAES",
    metaDescription:
      "Aprende Matemáticas, Física, Química, Cálculo y Universidad en una pizarra interactiva con voz en Español para PAU/EBAU (España), UNAM/EXANI-II (México), ICFES (Colombia) y PAES (Chile).",
    heroBadge: "🇪🇸 🇲🇽 🇨🇴 🇦🇷 🇨🇱 Español • PAU, UNAM, ICFES & PAES",
    h1: "Tu Profesor de Inteligencia Artificial con Pizarra y Voz en Español",
    subtitle:
      "Mira cómo las derivadas, integrales, leyes físicas y problemas de examen se escriben paso a paso en la pizarra mientras el profesor te habla y responde tus dudas al instante.",
    defaultLanguage: "es-ES",
    defaultLevel: "Intermediate",
    subjectLabel: "Exámenes y Universidad",
    featuredChapters: [
      { title: "Cálculo Diferencial e Integral: Límites, Derivadas y Teorema Fundamental", summary: "Regla de la cadena, optimización e integrales definidas explicadas paso a paso." },
      { title: "Álgebra Lineal yMatrices: Determinantes, Rango y Teorema de Rouché-Frobenius", summary: "Sistemas de ecuaciones lineales para Selectividad PAU e Ingeniería." },
      { title: "Física y Química: Campo Electromagnético, Ondas y Equilibrio Químico", summary: "Problemas numéricos resueltos con unidades y fórmulas claras." },
    ],
    highlights: [
      "Sube cualquier examen en PDF o captura de pantalla para obtener la solución paso a paso",
      "Levanta la mano con micrófono o texto en mitad de la clase para aclarar dudas",
      "30 créditos gratuitos al registrarte sin tarjeta bancaria",
    ],
    faqs: [
      { q: "¿Sirve para exámenes de ingreso universitario en México, Colombia, España, Perú, Argentina y Chile?", a: "Sí: incluye explorador curricular para los 195+ países, desde primaria y bachillerato hasta ingeniería y doctorado." },
    ],
  },
  {
    slug: "muallim-dhaka-istinai-majani-thanaweya-qudurat-tawjihi-arabic",
    category: "World National Exams (Localized)",
    htmlLang: "ar",
    isRtl: true,
    title: "معلم ذكاء اصطناعي مجاني بالصوت والسبورة — الثانوية العامة، القدرات والتحصيلي والتوجيهي",
    metaDescription:
      "منصة السبورة الذكية الناطقة باللغة العربية لشرح الرياضيات، الفيزياء، الكيمياء والأحياء وحل أسئلة الثانوية العامة، اختبار القدرات والتحصيلي، التوجيهي والبكالوريا مجاناً.",
    heroBadge: "🇸🇦 🇪🇬 🇦🇪 🇯🇴 🇲🇦 العربية • الثانوية العامة والقدرات والتحصيلي",
    h1: "معلمك الخصوصي بالذكاء الاصطناعي بالصوت والسبورة التفاعلية",
    subtitle:
      "شاهد المعادلات الرياضية والقوانين الفيزيائية تُكتب خطوة بخطوة على السبورة مع شرح صوتي واضح باللغة العربية الفصحى، وارفع صورة أي سؤال امتحاني لحلّه فوراً.",
    defaultLanguage: "ar-SA",
    defaultLevel: "Intermediate",
    subjectLabel: "الثانوية والقدرات والجامعة",
    featuredChapters: [
      { title: "قوانين نيوتن للحركة وتطبيقاتها (الثانوية العامة والقدرات والتحصيلي)", summary: "شرح القصور الذاتي والقوة والتسارع مع حل مسائل تدريبية خطوة بخطوة." },
      { title: "القدرات الكمي والرياضيات: الأسس، الجذور، النسب المئوية والتفاضل والتكامل", summary: "استراتيجيات الحل السريع لاختبارات قياس القدرات والتحصيلي والثانوية." },
    ],
    highlights: [
      "يدعم الكتابة العربية الصحيحة مع تنسيق معادلات الرياضيات LaTeX بدقة عالية",
      "حل أوراق الامتحانات المصورة وملفات PDF خطوة بخطوة",
      "٣٠ رصيداً دراسياً مجانياً فور التسجيل بدون بطاقة ائتمانية",
    ],
    faqs: [
      { q: "هل يدعم مناهج مصر والسعودية والإمارات والأردن والمغرب؟", a: "نعم، يضم مستكشف المناهج أكثر من ١٩٥ دولة من رياض الأطفال وحتى الجامعة والدراسات العليا." },
    ],
  },
  {
    slug: "professeur-ia-gratuit-baccalaureat-brevet-prepa-francais",
    category: "World National Exams (Localized)",
    htmlLang: "fr",
    title: "Professeur IA Gratuit avec Tableau Noir Vocal — Baccalauréat, Brevet, Prépa & Université",
    metaDescription:
      "Révisez les Maths, la Physique-Chimie, la SVT, le Grand Oral du Bac, le Brevet et les concours CPGE sur un tableau interactif vocal en Français. 30 crédits offerts !",
    heroBadge: "🇫🇷 🇨🇦 🇲🇦 🇸🇳 🇨🇮 Français • Bac, Brevet, CPGE & Licence",
    h1: "Votre Professeur IA sur Tableau Noir Vocal en Français",
    subtitle:
      "Suivez chaque démonstration mathématique, corrigé d'annales du Bac et cours universitaire écrit en direct au tableau avec explication vocale synchronisée.",
    defaultLanguage: "fr-FR",
    defaultLevel: "Intermediate",
    subjectLabel: "Baccalauréat & Supérieur",
    featuredChapters: [
      { title: "Spécialité Mathématiques Bac : Suites, Récurrence, Logarithme Népérien et Intégrales", summary: "Démonstrations par récurrence, limites et exercices types Bac corrigés." },
      { title: "Physique-Chimie & CPGE : Thermodynamique, Ondes Mécaniques et Acides-Bases", summary: "Équations différentielles, circuit RC et dosages pH-métriques." },
    ],
    highlights: [
      "Importez vos sujets d'annales PDF ou photos d'exercices pour un corrigé détaillé",
      "Préparez votre Grand Oral ou soutenance de mémoire dans le Laboratoire Viva (/research)",
      "Adapté aux programmes de France, Québec, Belgique, Suisse, Maroc, Sénégal et Côte d'Ivoire",
    ],
    faqs: [
      { q: "L'inscription est-elle gratuite ?", a: "Oui, 30 crédits d'étude gratuits sont crédités immédiatement à l'inscription, sans carte bancaire ni abonnement obligatoire." },
    ],
  },
  {
    slug: "guru-ai-gratis-utbk-snbt-olimpiade-sma-indonesia",
    category: "World National Exams (Localized)",
    htmlLang: "id",
    title: "Guru AI Gratis Papan Tulis Suara — Lulus UTBK SNBT, OSN, SMA & Kuliah",
    metaDescription:
      "Belajar Penalaran Matematika, Literasi, Fisika, Kimia & Biologi untuk UTBK SNBT, Kurikulum Merdeka SMA/SMP, dan Kuliah di papan tulis suara AI berbahasa Indonesia.",
    heroBadge: "🇮🇩 Indonesia • UTBK SNBT, Kurikulum Merdeka & PTN",
    h1: "Guru Privat AI dengan Papan Tulis Suara Bahasa Indonesia",
    subtitle:
      "Lihat rumus Matematika, Fisika, Kimia, dan pembahasan soal UTBK SNBT ditulis langkah demi langkah di papan tulis sambil dijelaskan dengan suara guru yang jernih.",
    defaultLanguage: "id-ID",
    defaultLevel: "Intermediate",
    subjectLabel: "UTBK SNBT & Kuliah",
    featuredChapters: [
      { title: "Penalaran Matematika UTBK SNBT: Eksponen, Logaritma & Deret", summary: "Konsep inti dan trik cepat menjawab soal UTBK di bawah 60 detik." },
      { title: "Fisika & Kimia SMA / OSN: Mekanika, Listrik Dinamis & Stoikiometri Larutan", summary: "Penurunan rumus lengkap dan latihan soal pilihan ganda interaktif." },
    ],
    highlights: [
      "Upload foto atau PDF soal tryout UTBK / PR sekolah untuk pembahasan lengkap",
      "Latihan kuis pilihan ganda & Flashcard 3D otomatis untuk hafalan konsep",
      "Gratis 30 Kredit Belajar langsung saat daftar tanpa kartu kredit",
    ],
    faqs: [
      { q: "Apakah mendukung persiapan Skripsi / Sidang Tugas Akhir mahasiswa?", a: "Ya! Gunakan fitur Research & Viva Lab (/research) untuk menyusun 6 tahap skripsi dan simulasi tanya-jawab sidang dosen penguji." },
    ],
  },
  {
    slug: "gia-su-ai-mien-phi-luyen-thi-thpt-quoc-gia-vietnam",
    category: "World National Exams (Localized)",
    htmlLang: "vi",
    title: "Gia Sư AI Miễn Phí Bảng Đen Giọng Nói — Luyện Thi THPT Quốc Gia, ĐGNL & Đại Học",
    metaDescription:
      "Học Toán, Lý, Hóa, Sinh, Tiếng Anh luyện thi Tốt nghiệp THPT Quốc gia, Đánh giá năng lực (ĐGNL) và Đại học với bảng đen AI giảng bài bằng giọng nói Tiếng Việt.",
    heroBadge: "🇻🇳 Việt Nam • THPT Quốc Gia, ĐGNL & Đại Học",
    h1: "Gia Sư AI Bảng Đen Giọng Nói Tiếng Việt 24/7",
    subtitle:
      "Xem từng bước giải phương trình, khảo sát hàm số, vật lý dao động cơ và đề thi thử THPT được viết trực tiếp lên bảng kèm lời giảng dễ hiểu.",
    defaultLanguage: "vi-VN",
    defaultLevel: "Intermediate",
    subjectLabel: "Luyện Thi THPT & ĐH",
    featuredChapters: [
      { title: "Toán 12 & Thi THPT: Khảo Sát Hàm Số, Nguyên Hàm Tích Phân & Hình Học Oxyz", summary: "Phương pháp giải nhanh trắc nghiệm và tự luận điểm 9+." },
      { title: "Vật Lý & Hóa Học: Dao Động Điều Hòa, Dòng Điện Xoay Chiều & Este - Lipit", summary: "Hệ thống công thức trọng tâm và bài tập vận dụng cao." },
    ],
    highlights: [
      "Tải ảnh chụp hoặc file PDF đề thi để AI giải chi tiết từng bước bằng công thức LaTeX",
      "Tạo đề trắc nghiệm và thẻ ghi nhớ 3D (Flashcards) chỉ với 1 cú nhấp chuột",
      "Tặng ngay 30 Tín chỉ học tập miễn phí khi đăng ký (không cần thẻ ngân hàng)",
    ],
    faqs: [
      { q: "Ứng dụng có bản cài đặt cho điện thoại Android không?", a: "Có! Bạn có thể dùng trực tiếp trên trình duyệt hoặc tải file APK Android nhẹ, mượt ngay trên trang chủ." },
    ],
  },
  {
    slug: "ucretsiz-yapay-zeka-ogretmen-yks-tyt-ayt-lgs-kpss-turkiye",
    category: "World National Exams (Localized)",
    htmlLang: "tr",
    title: "Ücretsiz Sesli Yapay Zeka Öğretmen ve Akıllı Tahta — YKS (TYT-AYT), LGS ve KPSS",
    metaDescription:
      "YKS (TYT & AYT), LGS, KPSS ve Üniversite Vize-Final sınavlarına Türkçe sesli akıllı kara tahta ve adım adım PDF/fotoğraf soru çözücü ile ücretsiz hazırlanın!",
    heroBadge: "🇹🇷 Türkiye • YKS (TYT-AYT), LGS, KPSS & Üniversite",
    h1: "YKS, LGS ve Üniversite İçin Sesli Yapay Zeka Akıllı Tahta",
    subtitle:
      "Matematik türev-integral, Fizik, Kimya ve Geometri sorularının adım adım tahtaya yazılarak Türkçe sesli anlatımını izleyin; çözemediğiniz sorunun fotoğrafını yükleyin!",
    defaultLanguage: "tr-TR",
    defaultLevel: "Intermediate",
    subjectLabel: "YKS TYT-AYT & KPSS",
    featuredChapters: [
      { title: "AYT Matematik: Limit, Türev, İntegral ve Trigonometri Konu Anlatımı", summary: "ÖSYM tarzı çıkmış soru kalıpları ve grafik yorumlama taktikleri." },
      { title: "TYT-AYT Fizik & Kimya: Kuvvet ve Hareket, Elektrik ve Kimyasal Denge", summary: "Formül özet kağıtları ve adım adım sayısal soru çözümleri." },
    ],
    highlights: [
      "Yapamadığınız deneme sınavı sorusunun fotoğrafını veya PDF'ini yükleyin, tam çözüm alın",
      "Anlamadığınız yerde 'El Kaldır' (Raise Hand) butonuyla öğretmene sesli soru sorun",
      "Kayıt olan herkese kredi kartı gerekmeden 30 Ücretsiz Ders Kredisi",
    ],
    faqs: [
      { q: "Üniversite mühendislik dersleri ve tez savunması için de uygun mu?", a: "Evet! Kalkülüs, Lineer Cebir, Algoritmalar ve canlı Tez Savunma (Viva) simülatörü mevcuttur." },
    ],
  },
  {
    slug: "waec-jamb-utme-neco-kcse-matric-ai-tutor-africa",
    category: "World National Exams (Localized)",
    htmlLang: "en",
    title: "Free AI Voice Blackboard & Past Question Solver for WAEC, JAMB UTME, NECO, KCSE & Matric",
    metaDescription:
      "Score 300+ in JAMB UTME, A1 in WASSCE/WAEC & NECO, A in KCSE Kenya, and Distinctions in South Africa NSC Matric with a live AI Voice Blackboard & Past Paper Solver.",
    heroBadge: "🇳🇬 🇬🇭 🇰🇪 🇿🇦 Africa • WAEC, JAMB, KCSE & Matric",
    h1: "Africa's #1 AI Voice Blackboard for WAEC, JAMB UTME, KCSE & University",
    subtitle:
      "Master Mathematics, Further Maths, Physics, Chemistry, Biology, Economics, and University STEM on a data-light talking chalkboard — works smoothly on any Android phone!",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "WAEC / JAMB / KCSE / Matric",
    featuredChapters: [
      { title: "JAMB UTME & WASSCE Mathematics: Logarithms, Surds, Calculus & Probability", summary: "High-scoring past question patterns solved step-by-step without skipping lines." },
      { title: "KCSE & NSC Matric Physical Sciences: Projectile Motion, Stoichiometry & Electrodynamics", summary: "Complete syllabus derivations, worked numericals, and timed CBT practice quizzes." },
    ],
    highlights: [
      "Snap or upload WAEC, JAMB, NECO, KCSE, or Matric past papers for full step-by-step workings",
      "Supports English, Swahili (Kiswahili), French, Arabic, Hausa, Yoruba & Igbo",
      "Ultra-lightweight Android APK + 30 Free Study Credits instantly on sign-up",
    ],
    faqs: [
      { q: "Does it help prepare for JAMB CBT mock tests?", a: "Yes! Open Quiz & Cards (/practice) to generate timed multiple-choice CBT drills with step-by-step explanations on any JAMB topic." },
    ],
  },
  {
    slug: "gaokao-kaoyan-mianfei-ai-yuyin-heiban-chinese",
    category: "World National Exams (Localized)",
    htmlLang: "zh",
    title: "免费AI语音黑板导师 — 高考、考研、学测(GSAT)、A-Level与大学理工科解题神器",
    metaDescription:
      "告别枯燥纯文本聊天！在交互式AI语音黑板上一步步观看高等数学、高考物理化学、考研专业课与算法公式推导，支持上传试卷PDF拍照搜题与论文答辩模拟。",
    heroBadge: "🇨🇳 🇹🇼 🇸🇬 中文 • 高考、考研、学测与大学STEM",
    h1: "会写板书、会讲课的 AI 语音黑板私人导师",
    subtitle:
      "无论是高考压轴题、考研数学（高数/线代/概率论）、大学计算机算法，还是硕士博士毕业论文答辩模拟，每一行公式都在黑板上为您清晰推导并同步语音讲解。",
    defaultLanguage: "zh-CN",
    defaultLevel: "Advanced",
    subjectLabel: "高考·考研·大学理工",
    featuredChapters: [
      { title: "高考与大学物理：法拉第电磁感应定律、洛伦兹力与带电粒子运动压轴题解析", summary: "完整受力分析、能量守恒推导与高分规范答题步骤。" },
      { title: "考研数学与CS核心：泰勒展开、特征值SVD分解与Transformer自注意力机制", summary: "从第一性原理出发的严谨数学证明与例题精讲。" },
    ],
    highlights: [
      "支持上传真题 PDF 或截图（Ctrl+V 粘贴），即刻生成满分标准板书解析",
      "内置科研立项与 AI 毕业论文答辩模拟器 (/research)，助您从容应对导师提问",
      "注册即送 30 免费学习积分（无需绑定信用卡，支持简体与繁体中文）",
    ],
    faqs: [
      { q: "支持简体中文和繁体中文讲课吗？", a: "完全支持！在语言选择器中选择普通话（简体/繁体）或粤语，黑板板书与语音将全程使用地道中文。" },
    ],
  },
  {
    slug: "suneung-csat-muryo-ai-chilpan-tutor-korean",
    category: "World National Exams (Localized)",
    htmlLang: "ko",
    title: "수능(CSAT)·내신·대학 전공 무료 AI 음성 칠판 튜터 및 기출문제 풀이",
    metaDescription:
      "수능 수학(미적분·확통·기하), 물리·화학·생명과학 과탐 및 대학 공학 전공을 실시간 수식 판서와 한국어 음성 강의로 배우고 PDF 기출문제를 완벽 해설하세요.",
    heroBadge: "🇰🇷 대한민국 • 수능(CSAT), 내신 & 대학 전공",
    h1: "칠판에 수식을 쓰며 설명해 주는 AI 음성 과외 선생님",
    subtitle:
      "킬러 문항 PDF나 사진을 올리면 단계별 LaTeX 수식 풀이를 판서해 주고, 수업 도중 언제든 손들기 버튼으로 질문할 수 있습니다.",
    defaultLanguage: "ko-KR",
    defaultLevel: "Advanced",
    subjectLabel: "수능 & 대학 전공",
    featuredChapters: [
      { title: "수능 수학 미적분 킬러 대비: 합성함수의 미분가능성과 정적분 급수", summary: "평가원 기출 핵심 아이디어와 그래프 개형 추론 단계별 해설." },
      { title: "대학 컴퓨터공학 & AI: 알고리즘 시간복잡도, 동적계획법(DP)과 트랜스포머", summary: "전공 시험 및 기술 면접 완벽 대비 강의." },
    ],
    highlights: [
      "모의고사·기출문제 PDF 및 스크린샷 즉시 단계별 해설",
      "자동 객관식 퀴즈 생성 및 3D 간격 반복 암기 카드 제공",
      "신용카드 없이 가입 즉시 30 무료 학습 크레딧 지급",
    ],
    faqs: [
      { q: "한국어 음성과 수식이 자연스럽게 연동되나요?", a: "네, LaTeX 수식을 칠판에 깔끔하게 렌더링하면서 한국어 음성으로 한 줄씩 짚어주며 강의합니다." },
    ],
  },
  {
    slug: "kyotsu-test-daigaku-juken-muryo-ai-kokuban-japanese",
    category: "World National Exams (Localized)",
    htmlLang: "ja",
    title: "共通テスト・大学受験・理系専門対応 無料AI音声黒板チューター＆過去問解説",
    metaDescription:
      "大学入学共通テスト、国公立二次・私大入試（数学・物理・化学・英語）から大学の理工学・卒論口頭試問まで、AI先生が黒板に数式を書きながら日本語音声で徹底解説！",
    heroBadge: "🇯🇵 日本 • 共通テスト・難関大受験・大学理系",
    h1: "黒板に数式を書きながら声で教える AI 個別指導講師",
    subtitle:
      "過去問のPDFやスマホ写真をアップロードするだけで、記述式の採点基準に沿った途中式と解説を黒板に再現。いつでも質問して疑問をゼロにできます。",
    defaultLanguage: "ja-JP",
    defaultLevel: "Advanced",
    subjectLabel: "共通テスト・大学受験",
    featuredChapters: [
      { title: "高校・大学受験数学：微分積分・ベクトル・確率漸化式の完全攻略", summary: "記述答案の書き方から共通テストの時短テクニックまで網羅。" },
      { title: "物理・情報工学：電磁気学・量子力学入門・機械学習アルゴリズム", summary: "大学の定期試験・大学院入試（院試）レベルの厳密な導出にも対応。" },
    ],
    highlights: [
      "過去問PDF・スクリーンショット（Ctrl+V）のステップバイステップ解答",
      "卒論・修論の口頭試問（ディフェンス）AIシミュレーター搭載 (/research)",
      "クレカ不要・無料登録だけで30学習クレジットを即時プレゼント",
    ],
    faqs: [
      { q: "スマートフォンからでも利用できますか？", a: "はい、iPhone/iPadのブラウザ（PWA）およびAndroidアプリ（APK）の両方で快適にご利用いただけます。" },
    ],
  },
  {
    slug: "kostenloser-ki-lehrer-abitur-matura-studium-deutsch",
    category: "World National Exams (Localized)",
    htmlLang: "de",
    title: "Kostenloser KI-Lehrer mit Sprach-Tafel für Abitur, Matura & Uni-Klausuren",
    metaDescription:
      "Mathematik, Physik, Chemie, Informatik & Altklausuren für Abitur (DE), Matura (AT/CH) und Studium Schritt für Schritt auf einer interaktiven KI-Sprachtafel lernen.",
    heroBadge: "🇩🇪 🇦🇹 🇨🇭 Deutsch • Abitur, Matura & Universität",
    h1: "Dein Interaktiver KI-Tutor mit Tafelbild & Sprachausgabe",
    subtitle:
      "Verfolge mathematische Beweise, Analysis, Stochastik und Altklausur-Lösungen live an der Tafel — inklusive mündlicher Kolloquium- & Thesis-Simulation.",
    defaultLanguage: "de-DE",
    defaultLevel: "Advanced",
    subjectLabel: "Abitur, Matura & Uni",
    featuredChapters: [
      { title: "Mathe-Abitur & Analysis I: Kurvendiskussion, Integralrechnung & Lineare Algebra", summary: "Vollständige Herleitungen, Extremwertaufgaben und Vektorgeometrie." },
      { title: "Informatik & Ingenieurstudium: Algorithmen, Thermodynamik & Elektrotechnik", summary: "Perfekt zur Klausurvorbereitung mit automatischen Karteikarten & MC-Tests." },
    ],
    highlights: [
      "Übungsblätter & Altklausuren als PDF oder Foto hochladen und komplett vorrechnen lassen",
      "Bachelor- & Masterarbeit Kolloquium-Simulator (/research)",
      "30 Gratis-Lerncredits direkt nach der Anmeldung ohne Abo-Zwang",
    ],
    faqs: [
      { q: "Ist ein monatliches Abo nötig?", a: "Nein! Du startest mit 30 kostenlosen Credits (ohne Kreditkarte) und lädst bei Bedarf nur winzige Pakete ohne Abo auf." },
    ],
  },
  {
    slug: "besplatnyj-ii-uchitel-ege-oge-ent-ekzameny-russian",
    category: "World National Exams (Localized)",
    htmlLang: "ru",
    title: "Бесплатный ИИ-Репетитор с Голосовой Доской — Подготовка к ЕГЭ, ОГЭ, ЕНТ и Сессии",
    metaDescription:
      "Интерактивная голосовая ИИ-доска на русском языке: разбор профильной математики, физики, информатики и химии для ЕГЭ, ОГЭ, ЕНТ и университетских экзаменов по шагам.",
    heroBadge: "🇷🇺 🇰🇿 Русский • ЕГЭ, ОГЭ, ЕНТ и ВУЗы",
    h1: "Персональный ИИ-Преподаватель с Интерактивной Голосовой Доской",
    subtitle:
      "Смотрите, как формулы LaTeX, теоремы и задачи второй части ЕГЭ выводятся на школьной доске с живым голосовым объяснением на русском языке.",
    defaultLanguage: "ru-RU",
    defaultLevel: "Advanced",
    subjectLabel: "ЕГЭ, ОГЭ и Университет",
    featuredChapters: [
      { title: "Профильная Математика ЕГЭ: Параметры, Стереометрия, Производная и Логарифмы", summary: "Пошаговое оформление заданий на максимальный первичный балл." },
      { title: "Высшая Математика, Физика и Алгоритмы для Студентов ВУЗов", summary: "Матанализ, линейная алгебра, дифференциальные уравнения и подготовка к защите диплома." },
    ],
    highlights: [
      "Загрузите фото или PDF варианта экзамена — получите подробное решение каждого пункта",
      "Генератор тестов и 3D-карточек интервального повторения за 1 клик",
      "30 бесплатных учебных кредитов сразу после регистрации",
    ],
    faqs: [
      { q: "Можно ли задать вопрос голосом прямо во время урока?", a: "Да! Нажмите кнопку «Поднять руку», чтобы уточнить любой непонятный переход в формуле." },
    ],
  },
  {
    slug: "bangla-ai-voice-blackboard-hsc-ssc-bcs-wbchse",
    category: "Regional Languages",
    htmlLang: "bn",
    title: "বাংলা এআই ভয়েস ব্ল্যাকবোর্ড শিক্ষক — SSC, HSC, ভর্তি পরীক্ষা, BCS ও মাধ্যমিক/উচ্চমাধ্যমিক",
    metaDescription:
      "খাঁটি বাংলা লিপিতে ও কণ্ঠে গণিত, পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও সাধারণ জ্ঞান শিখুন — বাংলাদেশের SSC, HSC, BUET/মেডিকেল, BCS এবং পশ্চিমবঙ্গের মাধ্যমিক/উচ্চমাধ্যমিকের জন্য।",
    heroBadge: "🇧🇩 🇮🇳 বাংলা • HSC, SSC, BCS, WBCHSE ও JEE/NEET",
    h1: "আপনার নিজস্ব বাংলা এআই ভয়েস ব্ল্যাকবোর্ড ক্লাসরুম",
    subtitle:
      "ইংরেজি অক্ষরে বাংলা নয় — সম্পূর্ণ শুদ্ধ বাংলা লিপিতে গাণিতিক সূত্র, উপপাদ্য এবং বোর্ড পরীক্ষার প্রশ্নপত্রের ধাপে ধাপে সমাধান দেখুন ও শুনুন!",
    defaultLanguage: "bn-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "বাংলা মাধ্যম শিক্ষা",
    featuredChapters: [
      { title: "উচ্চমাধ্যমিক ও HSC পদার্থবিজ্ঞান: নিউটনের গতিসূত্র, তড়িৎপ্রবাহ ও আলোকবিজ্ঞান", summary: "গাণিতিক সমস্যার সহজ সমাধান এবং পরীক্ষার সৃজনশীল ও সংক্ষিপ্ত প্রশ্নোত্তর।" },
      { title: "গণিত ও BCS/চাকরি প্রস্তুতি: ক্যালকুলাস, ত্রিকোণমিতি এবং পাটিগণিত শর্টকাট", summary: "দ্রুত এমসিকিউ কুইজ এবং থ্রিডি ফ্ল্যাশকার্ড অনুশীলন।" },
    ],
    highlights: [
      "যেকোনো সৃজনশীল প্রশ্ন বা পরীক্ষার PDF/ছবি আপলোড করে পূর্ণাঙ্গ সমাধান পান",
      "বাংলাদেশ (NCTB / ভর্তি / BCS) এবং পশ্চিমবঙ্গ (WBBSE / WBCHSE) উভয় সিলেবাস অন্তর্ভুক্ত",
      "সাইন-আপ করলেই ৩০টি ফ্রি স্টাডি ক্রেডিট (কোনো কার্ড লাগবে না)",
    ],
    faqs: [
      { q: "এটি কি সম্পূর্ণ বাংলা অক্ষরে বোর্ডে লিখে পড়ায়?", a: "হ্যাঁ! AshuTeacher কঠোরভাবে খাঁটি বাংলা লিপি অনুসরণ করে এবং সাথে স্পষ্ট LaTeX গাণিতিক সমীকরণ দেখায়।" },
    ],
  },
  {
    slug: "urdu-ai-voice-blackboard-mdcat-fsc-matric-css",
    category: "Regional Languages",
    htmlLang: "ur",
    isRtl: true,
    title: "مفت اردو اے آئی وائس بلیک بورڈ ٹیچر — میٹرک، ایف ایس سی، MDCAT، ECAT اور CSS",
    metaDescription:
      "خالص اردو رسم الخط اور آواز میں فزکس، ریاضی، کیمسٹری، بائیولوجی اور مقابلے کے امتحانات (Matric, FSc, MDCAT, ECAT, CSS, बोर्ड) کی تیاری کریں۔ ۳۰ مفت کریڈٹس!",
    heroBadge: "🇵🇰 🇮🇳 اردو • Matric, FSc, MDCAT, ECAT & Boards",
    h1: "اردو زبان میں بولتا اور لکھتا ہوا اے آئی بلیک بورڈ استاد",
    subtitle:
      "مشکل فارمولے، ریاضی کے سوالات اور ماضی کے پرچے (Past Papers) خالص نستعلیق/اردو تحریر اور واضح آواز کے ساتھ مرحلہ وار سمجھیں۔",
    defaultLanguage: "ur-PK",
    defaultLevel: "Intermediate",
    subjectLabel: "اردو میڈیم اکیڈمی",
    featuredChapters: [
      { title: "فزکس اور ریاضی (FSc / Matric): قوانینِ حرکت، برقی رو اور کیلکولس کے بنیادی اصول", summary: "امتحانی طرز کے حل شدہ عددی سوالات اور فارمولا شیٹس۔" },
      { title: "ایم ڈی کیٹ (MDCAT) بائیولوجی اور کیمسٹری: سیل بائیولوجی، جینیات اور آرگینک ری ایکشنز", summary: "فوری ایم سی کیو ٹیسٹ اور تھری ڈی فلیش کارڈز کے ساتھ دہرائی۔" },
    ],
    highlights: [
      "کسی بھی امتحانی پرچے کی تصویر یا PDF اپ لوڈ کر کے مکمل حل حاصل کریں",
      "کلاس کے دوران ہاتھ اٹھا کر اردو میں اپنا سوال پوچھیں",
      "رجسٹریشن پر فوری ۳۰ مفت اسٹڈی کریڈٹس (بغیر کسی بینک کارڈ کے)",
    ],
    faqs: [
      { q: "کیا یہ اردو میڈیم اور انگلش میڈیم دونوں طلبہ کے لیے مفید ہے؟", a: "جی ہاں! آپ ایک کلک میں اردو یا انگریزی زبان منتخب کر سکتے ہیں اور تکنیکی اصطلاحات دونوں زبانوں میں سمجھ سکتے ہیں۔" },
    ],
  },
  {
    slug: "tamil-telugu-marathi-gujarati-kannada-malayalam-ai-tutor",
    category: "Regional Languages",
    htmlLang: "en-IN",
    title: "Tamil (தமிழ்), Telugu (తెలుగు), Marathi (मराठी), Gujarati, Kannada & Malayalam AI Voice Blackboard",
    metaDescription:
      "Native-script AI Voice Blackboard for TNPSC/Samacheer (தமிழ்), EAPCET/APPSC/TSPSC (తెలుగు), MPSC/MHT-CET (मराठी), GUJCET/GPSC (ગુજરાતી), KCET (ಕನ್ನಡ) & KEAM/PSC (മലയാളം).",
    heroBadge: "தமிழ் • తెలుగు • मराठी • ગુજરાતી • ಕನ್ನಡ • മലയാളം",
    h1: "State Board, CET & State PSC AI Classroom in Pure Regional Scripts",
    subtitle:
      "Prepare for TN Samacheer Kalvi, TNPSC, AP/TS Inter & EAPCET, Maharashtra HSC/MHT-CET/MPSC, GSEB/GUJCET, Karnataka PUC/KCET, and Kerala HSE/KEAM in 100% pure native script.",
    defaultLanguage: "ta-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "South & West India State Hubs",
    featuredChapters: [
      { title: "தமிழ் (Tamil): TNPSC Group 1/2/4 பொது அறிவு, கணிதம் & 12th Physics/Biology", summary: "Pure தமிழ் script explanations for Tamil Nadu State Board, NEET Tamil & TNPSC." },
      { title: "తెలుగు (Telugu): AP & TS EAPCET Maths/Physics, BIEAP/TSBIE Inter & APPSC/TSPSC", summary: "Step-by-step derivations and mock tests in authentic తెలుగు script." },
      { title: "मराठी & ગુજરાતી: MHT-CET / MPSC आणि GUJCET / GPSC संपूर्ण अभ्यासक्रम", summary: "Board numericals, state polity/history, and active-recall flashcards." },
      { title: "ಕನ್ನಡ & മലയാളം: Karnataka KCET/KPSC & Kerala KEAM/PSC Interactive Lectures", summary: "Crystal-clear STEM & competitive exam lectures in Kannada and Malayalam scripts." },
    ],
    highlights: [
      "Zero Romanized gibberish — strict native Unicode script purity for every state language",
      "Upload regional-medium board question papers (PDF/Photo) for native-language solutions",
      "30 Free Study Credits on sign-up + ₹99 micro top-ups via UPI",
    ],
    faqs: [
      { q: "Can I switch between my state language and English for engineering/medical entrance?", a: "Yes — switch anytime in 1 tap so you understand deep intuition in your mother tongue while mastering English technical terms." },
    ],
  },
  {
    slug: "upcat-cet-prc-board-exam-let-nursing-ai-reviewer-philippines",
    category: "World National Exams (Localized)",
    htmlLang: "en-PH",
    title: "Free AI Voice Blackboard Reviewer — UPCAT, ACET, DCAT, Civil Service & PRC Board Exams (PH)",
    metaDescription:
      "Ace UPCAT, ACET, DCAT, USTET, Civil Service Exam, and PRC Licensure Board Exams (LET, PNLE Nursing, Engineering, CPA) in English or Tagalog/Filipino on AshuTeacher!",
    heroBadge: "🇵🇭 Philippines • UPCAT, CETs, CSE & PRC Boards",
    h1: "Interactive AI Voice Chalkboard Reviewer for Filipino Students & Board Takers",
    subtitle:
      "Review Math, Science, Abstract Reasoning, General Education, Professional Education (LET), Nursing Pharmacology, and Engineering Calculus with live voice explanations in English or Tagalog!",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "PH CETs & PRC Boards",
    featuredChapters: [
      { title: "UPCAT / College Entrance Math & Science: Functions, Trigonometry, Stoichiometry & Genetics", summary: "Fast mental-math techniques and high-yield Senior High STEM review." },
      { title: "PRC LET, PNLE Nursing & Engineering Board Exam Intensive Drills", summary: "Generate 25-item situational board-style MCQs with rationales and 3D flashcards." },
    ],
    highlights: [
      "Upload review center handouts or PDF mock questionnaires for step-by-step rationales",
      "Supports both English and conversational Filipino / Tagalog explanations",
      "30 Free Study Credits instantly on sign-up — no credit card required",
    ],
    faqs: [
      { q: "Can it generate situational board-exam style multiple-choice questions with rationales?", a: "Yes! Open Quiz & Cards (/practice) to generate custom MCQ drills with complete step-by-step rationales for every item." },
    ],
  },
  {
    slug: "ai-tutor-matura-maturita-tcas-europe-asia-exams",
    category: "World National Exams (Localized)",
    htmlLang: "en",
    title: "AI Voice Blackboard for Matura (Poland), Maturità & TOLC (Italy), TCAS (Thailand) & Global Exams",
    metaDescription:
      "Free interactive AI Voice Blackboard in Polish (Matura), Italian (Maturità & Test Medicina TOLC), Thai (TCAS TGAT/TPAT A-Level), Dutch (VWO), Swedish & 100+ languages.",
    heroBadge: "🇵🇱 🇮🇹 🇹🇭 🇳🇱 Europe & Asia National Exams",
    h1: "Every Country's National Exam — Taught in Its Native Language",
    subtitle:
      "Whether it's Polish Matura z Matematyki, Italian Maturità & TOLC-MED, Thai TCAS A-Level, Dutch Eindexamen VWO, or Romanian Bacalaureat — learn on a live voice blackboard.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "Europe & Asia Exams",
    featuredChapters: [
      { title: "Matura Rozszerzona (Polska): Rachunek Różniczkowy, Wielomiany i Geometria Analityczna", summary: "Pełne rozwiązania zadań maturalnych krok po kroku po polsku." },
      { title: "Maturità Scientifica & TOLC-MED (Italia): Studio di Funzione, Fisica, Biologia e Chimica", summary: "Spiegazioni vocali chiare alla lavagna e quiz simulati." },
      { title: "TCAS A-Level & TGAT/TPAT (ประเทศไทย): คณิตศาสตร์ประยุกต์ ฟิสิกส์ และเคมี", summary: "สรุปสูตรและเฉลยข้อสอบทีละบรรทัดบนกระดานดำเสียงพูดภาษาไทย" },
    ],
    highlights: [
      "195+ countries selectable in the 6-level Syllabus Explorer (/academy)",
      "Upload past exam PDFs in Polish, Italian, Thai, Dutch, Turkish, Greek, or any language",
      "Start free in 10 seconds with 30 Free Study Credits",
    ],
    faqs: [
      { q: "How many languages and countries does AshuTeacher support?", a: "95 preset Indian & world languages (plus any custom local dialect) and 195+ national school, university, and competitive exam systems worldwide." },
    ],
  },
  {
    slug: "ignou-bevae-181-environmental-studies-important-questions-mcq",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEVAE-181 Environmental Studies Important MCQ Questions, Notes & 1-Night TEE Revision",
    metaDescription:
      "Crack IGNOU BEVAE-181 (Compulsory AECC) OMR MCQ Term-End Exam in one night! Get top repeated BEVAE-181 MCQs, Voice Blackboard summaries, printable Survival PDF & mock tests in English, Hindi & Odia. 30 Free Credits.",
    heroBadge: "IGNOU Compulsory AECC • OMR MCQ Paper",
    h1: "IGNOU BEVAE-181 Important MCQs, Notes & 1-Night TEE Revision",
    subtitle:
      "BEVAE-181 is a compulsory MCQ paper for IGNOU BAG, BCOMG, and BSCG learners. Revise all 14 units, environmental acts, biodiversity hotspots, and top repeated MCQs with live voice narration and instant mock quizzes.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BEVAE-181",
    featuredChapters: [
      { title: "BEVAE-181 Block 1: Our Environment, Ecosystems, Food Chains & Energy Flow (Top MCQs)", summary: "Biotic/abiotic components, 10% energy law, ecological pyramids, and nutrient cycles." },
      { title: "BEVAE-181 Block 2: Natural Resources, Forests, Water & Biodiversity Hotspots of India", summary: "In-situ vs ex-situ conservation, Red Data Book, Western Ghats, and renewable energy." },
      { title: "BEVAE-181 Block 3 & 4: Pollution, Climate Change, Kyoto/Montreal Protocols & Environmental Acts", summary: "EPA 1986, Wildlife Protection Act 1972, Chipko Movement, Ozone depletion, and solid waste." },
    ],
    highlights: [
      "Tailored for IGNOU BEVAE-181 50-mark OMR objective MCQ Term-End Exam pattern",
      "Switch instantly between English, Hindi, Hinglish, Odia, Bengali & 95+ languages",
      "Generate a 1-Click Printable BEVAE-181 Survival Dossier PDF + 10-Q Mock Quiz",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Is IGNOU BEVAE-181 exam MCQ-based?", a: "Yes — BEVAE-181 is a 2-hour, 50-question OMR multiple-choice exam. AshuTeacher lets you revise all 4 blocks rapidly and practice timed BEVAE-181 MCQ drills." },
      { q: "Can I revise BEVAE-181 in Hindi or Odia?", a: "Yes! Pick Hindi, Hinglish, Odia, or any of 95+ languages on the Voice Blackboard and Practice Arena." },
    ],
  },
  {
    slug: "ignou-meg-01-british-poetry-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MEG-01 British Poetry Important Questions, RTC & Critical Appreciation Notes",
    metaDescription:
      "Master IGNOU MA English MEG-01 British Poetry for Term-End Exams! Reference-to-Context (RTC), Chaucer, Donne, Milton, Romantics & Modernists explained on a Voice Blackboard with full-marks essay frameworks.",
    heroBadge: "IGNOU MA English • MEG-01 Core",
    h1: "IGNOU MEG-01 British Poetry: RTC, Critical Appreciation & TEE Essays",
    subtitle:
      "Crack Reference-to-Context (RTC) passages and 20-mark critical essays across Chaucer, Spenser, Metaphysical Poets, Milton, Blake, Wordsworth, Eliot, and Larkin — explained clearly in English, Hindi, or Odia.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MEG-01",
    featuredChapters: [
      { title: "MEG-01 Block 1 & 2: Chaucer's General Prologue, Spenser & Metaphysical Poetry (Donne, Marvell)", summary: "Satire, irony, metaphysical conceits, and high-scoring RTC identification keys." },
      { title: "MEG-01 Block 3 & 4: Milton's Lycidas, Dryden's Mac Flecknoe & Romantic Poets (Wordsworth, Coleridge, Keats)", summary: "Mock-heroic satire, Romantic imagination, odes, and structured 20-mark essay outlines." },
      { title: "MEG-01 Block 6–8: Victorian & Modernist Poetry (Browning, Yeats, T.S. Eliot's The Waste Land, Larkin)", summary: "Dramatic monologue, modernist fragmentation, allusions, and exam-night quotes." },
    ],
    highlights: [
      "Ready-to-write 20-mark IGNOU essay structures with key textual quotes",
      "Fast Reference-to-Context (RTC) practice for recurring MEG-01 stanzas",
      "Upload any previous-year MEG-01 TEE question paper PDF for instant solved answers",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "How should I prepare MEG-01 in one night for IGNOU TEE?", a: "Focus on RTC passage clues for major poets (Chaucer, Donne, Milton, Wordsworth, Keats, Eliot) plus 5 repeatable 20-mark critical essays using AshuTeacher's Survival PDF." },
    ],
  },
  {
    slug: "ignou-mcs-201-programming-c-python-solved-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MCS-201 Programming in C and Python Solved Questions, Code & TEE Notes",
    metaDescription:
      "Pass IGNOU MCA_NEW MCS-201 Programming in C & Python! Worked C pointers, structures, file handling, Python recursion, OOP & previous-year TEE solutions on a live Voice Blackboard. 30 Free Credits.",
    heroBadge: "IGNOU MCA_NEW • Semester 1 Core",
    h1: "IGNOU MCS-201 Programming in C & Python: Worked Code & TEE Solver",
    subtitle:
      "Watch every tricky C pointer, dynamic memory allocation, file handling program, and Python OOP/recursion problem written line-by-line on an interactive blackboard with live voice narration.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCS-201",
    featuredChapters: [
      { title: "MCS-201 C Programming: Pointers, Call by Reference, Structures vs Unions & Dynamic Memory (malloc/calloc)", summary: "High-frequency 10-mark C coding questions with dry-run trace tables." },
      { title: "MCS-201 C File Handling & Arrays: Matrix Multiplication, Recursion & File I/O Programs", summary: "Clean syntax programs using fopen, fprintf, fscanf, and pointer arithmetic." },
      { title: "MCS-201 Python: Lists, Tuples, Dictionaries, Lambda/Map/Filter, Exceptions & OOP Classes", summary: "Must-know Python comparisons, inheritance programs, and TEE coding snippets." },
    ],
    highlights: [
      "Clean, exam-ready C and Python programs explained step-by-step with dry runs",
      "Upload any previous-year MCS-201 TEE paper PDF for complete worked solutions",
      "Switch explanations to English, Hindi, Hinglish, or Odia voice narration",
      "30 Free Study Credits on sign-in + Printable Survival Dossier PDF",
    ],
    faqs: [
      { q: "What are the most repeated IGNOU MCS-201 exam questions?", a: "Pointers & pointer arithmetic, Structures vs Unions, malloc/calloc, C File I/O, Python Lists vs Tuples vs Dictionaries, Recursion, Exception Handling, and OOP Inheritance." },
    ],
  },
  {
    slug: "ignou-bcs-012-basic-mathematics-solved-numericals",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCS-012 Basic Mathematics Solved Numericals, Matrices, Calculus & TEE Guide",
    metaDescription:
      "Clear IGNOU BCA BCS-012 Basic Mathematics on your first attempt! Step-by-step LaTeX solutions for Determinants, Matrices, Cayley-Hamilton, Differentiation, Integration, Vectors & LPP. Free 30 Credits.",
    heroBadge: "IGNOU BCA • High-Scoring Maths Solver",
    h1: "IGNOU BCS-012 Basic Mathematics: Step-by-Step Solved Numericals",
    subtitle:
      "BCS-012 is the #1 backlog paper for IGNOU BCA learners. Master Matrices, Cramer's Rule, Mathematical Induction, Calculus, 3D Vectors, and Linear Programming (LPP) with crystal-clear voice-guided LaTeX steps.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BCS-012",
    featuredChapters: [
      { title: "BCS-012 Block 1: Determinants, Cramer's Rule, Matrix Inverse & Cayley-Hamilton Theorem", summary: "Guaranteed 10–15 mark linear algebra numericals solved row-by-row." },
      { title: "BCS-012 Block 2: Mathematical Induction, Complex Numbers (De Moivre's Theorem) & Quadratic Equations", summary: "Exact proof templates and polar-form numericals repeated every TEE." },
      { title: "BCS-012 Block 3 & 4: Differentiation, Integration, 3D Vectors & Linear Programming (Graphical LPP)", summary: "Maxima/minima, integration by parts, dot/cross products, and feasible-region LPP." },
    ],
    highlights: [
      "Every matrix row operation and calculus step rendered in crisp LaTeX math",
      "Upload any BCS-012 past TEE question paper photo/PDF for instant worked steps",
      "Learn difficult math concepts calmly in Hindi, Hinglish, Odia, or English",
      "Start free with 30 Study Credits + Printable Formula Cheat Sheet PDF",
    ],
    faqs: [
      { q: "How can I pass IGNOU BCS-012 easily if I have a non-maths background?", a: "Focus on guaranteed scoring blocks first — Determinants, Matrix Inverse, Mathematical Induction, De Moivre's Theorem, and Graphical LPP — using AshuTeacher's step-by-step voice blackboard." },
    ],
  },
  {
    slug: "ignou-bcoc-131-financial-accounting-solved-problems",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCOC-131 Financial Accounting Solved Numericals, Tables & TEE Notes",
    metaDescription:
      "Master IGNOU BCOMG BCOC-131 Financial Accounting! Step-by-step Journal, Ledger, Trial Balance, Depreciation, Consignment, Joint Venture & Final Accounts with Adjustments on an AI Voice Blackboard.",
    heroBadge: "IGNOU BCOMG • Core Accounting Paper",
    h1: "IGNOU BCOC-131 Financial Accounting: Solved Tables & TEE Guide",
    subtitle:
      "Learn every accounting entry, depreciation schedule, consignment account, hire-purchase calculation, and final-accounts adjustment clearly on a live voice blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BCOC-131",
    featuredChapters: [
      { title: "BCOC-131 Block 1 & 2: Accounting Concepts, Journal, Ledger, Trial Balance & Rectification of Errors", summary: "Golden rules of accounting, suspense account entries, and bank reconciliation." },
      { title: "BCOC-131 Block 3: Depreciation (SLM vs WDV) & Final Accounts with Adjustments", summary: "Trading, P&L Account, Balance Sheet formats, and closing/accrual adjustments." },
      { title: "BCOC-131 Block 4 & 5: Consignment Accounts, Joint Ventures & Hire Purchase System", summary: "Abnormal loss valuation, invoice price loading, and interest calculation tables." },
    ],
    highlights: [
      "Structured debit/credit journal tables and step-by-step numerical explanations",
      "Upload previous-year BCOC-131 question papers for instant full-marks working notes",
      "Available in English, Hindi, Hinglish, Odia, Bengali & 95+ languages",
      "30 Free Study Credits on sign-in, no credit card needed",
    ],
    faqs: [
      { q: "Does AshuTeacher show working notes for BCOC-131 accounting numericals?", a: "Yes! Every depreciation, consignment, and final accounts problem includes clear working notes and formatted accounting tables for full IGNOU TEE marks." },
    ],
  },
  {
    slug: "ignou-mmpc-004-accounting-for-managers-solved-numericals",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-004 Accounting for Managers Solved Numericals & TEE Notes",
    metaDescription:
      "Crack IGNOU MBA MMPC-004 Accounting for Managers! Ratio Analysis, Cash Flow Statement, Marginal Costing, Break-Even Point & Variance Analysis explained step-by-step with live voice narration.",
    heroBadge: "IGNOU MBA • MMPC-004 Core",
    h1: "IGNOU MBA MMPC-004 Accounting for Managers: Ratios, Cash Flow & Costing",
    subtitle:
      "Built for working MBA learners — revise Financial Statements, Ratio Analysis, Fund/Cash Flow, Marginal Costing, and Standard Costing Variance numericals in one evening.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-004",
    featuredChapters: [
      { title: "MMPC-004 Block 1 & 2: Financial Statements, Balance Sheet Analysis & Accounting Ratios", summary: "Liquidity, solvency, profitability & turnover ratios with managerial interpretation." },
      { title: "MMPC-004 Block 3: Cash Flow Statement (AS-3 Operating, Investing & Financing Activities)", summary: "Direct & indirect cash flow numericals formatted for full MBA TEE marks." },
      { title: "MMPC-004 Block 4: Marginal Costing, Break-Even Analysis, Budgetary Control & Variance Analysis", summary: "P/V ratio, Margin of Safety, Material/Labour variances, and decision cases." },
    ],
    highlights: [
      "Clear formula cheat sheets and worked numerical tables for non-commerce MBA students",
      "Upload past MMPC-004 TEE PDFs for instant step-by-step worked solutions",
      "Voice explanations in English, Hindi, Hinglish, Odia & 95+ languages",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Can non-commerce IGNOU MBA students easily learn MMPC-004 with AshuTeacher?", a: "Yes — switch on Socratic Guide Me Mode or Hindi/Hinglish voice narration to understand every ratio and costing formula from scratch." },
    ],
  },
  {
    slug: "ignou-dece-01-child-care-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU DECE-01 Organizing Child Care Services Important Questions & Notes (English/Hindi/Odia)",
    metaDescription:
      "Revise IGNOU DECE-01 Organizing Child Care Services fast! Child development stages, Piaget, play activities, preschool curriculum & top repeated TEE answers in English, Hindi & Odia. 30 Free Credits.",
    heroBadge: "IGNOU Diploma • DECE-01 Core",
    h1: "IGNOU DECE-01 Child Care Services: Important Questions & Revision Notes",
    subtitle:
      "Master infancy, toddlerhood, preschooler cognitive/language development, and play-based curriculum planning with crystal-clear point-wise TEE answers in English, Hindi, or Odia.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU DECE-01",
    featuredChapters: [
      { title: "DECE-01 Block 1 & 2: Principles of Child Development, Infancy Milestones & Attachment", summary: "Physical, motor, socio-emotional development and early stimulation activities." },
      { title: "DECE-01 Block 3 & 4: Toddlerhood & Preschoolers — Piaget's Stages, Language & Play Activities", summary: "Pre-operational stage, egocentrism, conservation, and creative play plans." },
      { title: "DECE-01 Block 5–7: Planning Preschool Curriculum, Daily Schedules & DECE-04 Project Tips", summary: "Exam-ready activity tables, indoor/outdoor play setups, and viva preparation." },
    ],
    highlights: [
      "Easy-to-remember bullet frameworks for 10-mark and 20-mark DECE-01 answers",
      "Listen in clear Hindi, Odia, Hinglish, or English while revising on mobile",
      "1-Click Printable DECE-01 Exam Survival PDF + Mock Quiz",
      "30 Free Study Credits on sign-in, no card required",
    ],
    faqs: [
      { q: "Can I get DECE-01 answers in Hindi or Odia?", a: "Yes! Select Hindi or Odia in the language picker to get full DECE-01 revision notes and explanations in your preferred language." },
    ],
  },
  {
    slug: "youtube-lecture-to-notes-quiz-flashcards-ai-free",
    category: "Research & Exam Tools",
    title: "Free YouTube Lecture to Notes, Voice Blackboard, 3D Flashcards & Quiz AI Converter",
    metaDescription:
      "Paste any 2–3 hour YouTube lecture or revision video URL and instantly convert it into structured study notes, a Voice Blackboard summary, Cheat Sheet, 3D Flashcards & Mock Quiz in 95+ languages.",
    heroBadge: "YouTube Study Hack • 95+ Languages",
    h1: "Turn Any 3-Hour YouTube Lecture Into 5-Minute Notes, Flashcards & Quiz",
    subtitle:
      "Don't waste 3 hours scrubbing through marathon exam videos at 1 AM. Paste any YouTube lecture URL into AshuTeacher to extract the transcript and generate clean multilingual notes, cheat sheets, and active-recall quizzes.",
    defaultLanguage: "en-US",
    defaultLevel: "Intermediate",
    subjectLabel: "YouTube Lecture Studio",
    featuredChapters: [
      { title: "Convert Long University & IGNOU YouTube Lectures Into 1-Page Printable Cheat Sheets", summary: "Extract definitions, formulas, dates, and high-yield exam takeaways in seconds." },
      { title: "Translate Any English YouTube Lecture Into Hindi, Odia, Spanish, Arabic or 95+ Languages", summary: "Watch and listen to complex English lectures explained in your mother tongue." },
      { title: "Auto-Build 3D Spaced-Repetition Flashcards & Shareable Classmate Quiz Challenges", summary: "Turn passive video watching into active recall and challenge friends on WhatsApp." },
    ],
    highlights: [
      "Works on English, Hindi, and regional educational YouTube videos",
      "Switch between Lesson, Story, Solver, Formula Cheat Sheet & Socratic Guide Mode",
      "Includes Live Lecture Mic Note-Taker for real-time classroom dictation",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Can AshuTeacher summarize a 2-hour YouTube revision video in Hindi or Odia?", a: "Yes! Paste the YouTube URL in /classroom?tab=youtube, select Hindi, Odia, or any of 95+ languages, and generate a clean summary, cheat sheet, flashcards, or 10-Q quiz." },
    ],
  },
  {
    slug: "ignou-begc-131-individual-and-society-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEGC-131 Individual and Society Important Questions, Grammar & Solved Notes",
    metaDescription:
      "Prepare IGNOU BAG BEGC-131 Individual and Society for Term-End Exams! Reading comprehension strategies, formal letters, essays, grammar drills & top repeated TEE questions in English, Hindi & Odia.",
    heroBadge: "IGNOU BAG English • BEGC-131 Core",
    h1: "IGNOU BEGC-131 Individual and Society: Important Questions & Exam Notes",
    subtitle:
      "Score high in IGNOU BEGC-131 with step-by-step passage comprehension techniques, essay & dialogue templates, grammar practice, and 1-night revision summaries on an AI Voice Blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BEGC-131",
    featuredChapters: [
      { title: "BEGC-131 Block 1 & 2: Animal World, Nature & Environment — Reading Passages & Vocabulary", summary: "Key themes, inference questions, vocabulary-in-context, and structured short answers." },
      { title: "BEGC-131 Block 3 & 4: Media, Culture, Globalisation & Social Issues — High-Scoring Essays", summary: "Ready-to-adapt 250-word essay frameworks, report writing, and dialogue composition." },
      { title: "BEGC-131 Grammar Booster: Active/Passive Voice, Modals, Tenses & Direct/Indirect Speech", summary: "Most repeated IGNOU BEGC-131 grammar transformations solved with clear rules." },
    ],
    highlights: [
      "Covers comprehension, grammar rules, formal writing & thematic essays for BEGC-131",
      "Upload any previous-year BEGC-131 TEE question paper PDF for full solved answers",
      "Understand tricky English grammar clearly with Hindi, Hinglish, or Odia voice explanations",
      "30 Free Study Credits on sign-in — no credit card required",
    ],
    faqs: [
      { q: "What is the best strategy to score 70+ in IGNOU BEGC-131?", a: "Master unseen passage inference, practice recurring grammar rules (tenses, modals, voice), and keep 4 structured formats ready for letters, reports, dialogues, and essays using AshuTeacher." },
    ],
  },
  {
    slug: "ignou-begc-132-selections-from-indian-writing-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEGC-132 Selections from Indian Writing Important Questions, RTC & Notes",
    metaDescription:
      "Crack IGNOU BEGC-132 Selections from Indian Writing! Bhakti poetry, Tagore, Premchand, Manto, Mahasweta Devi & Dalit writing explained with RTC keys and 20-mark TEE essay outlines.",
    heroBadge: "IGNOU BAG English • BEGC-132 Core",
    h1: "IGNOU BEGC-132 Selections from Indian Writing: RTC & Solved TEE Notes",
    subtitle:
      "Revise Kabir, Mirabai, Rabindranath Tagore, Premchand, Sadat Hasan Manto, and modern Indian poets in one evening with crisp Reference-to-Context clues and full-marks critical essays.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BEGC-132",
    featuredChapters: [
      { title: "BEGC-132 Block 1: Bhakti & Sufi Poetry (Kabir, Mirabai, Lal Ded, Bulleh Shah)", summary: "Devotional themes, social critique, symbolism, and recurring RTC passage identifiers." },
      { title: "BEGC-132 Block 2 & 3: Indian Short Fiction & Prose (Premchand, Tagore, Manto, Mahasweta Devi)", summary: "Partition trauma, social realism, gender critique, and structured 20-mark essays." },
      { title: "BEGC-132 Block 4: Modern Indian Poetry & Dalit Writing — Critical Appreciation", summary: "Key literary themes, historical context, and exam-ready textual references." },
    ],
    highlights: [
      "Full-marks 10-mark & 20-mark answer structures tailored to IGNOU BEGC-132 rubrics",
      "Fast Reference-to-Context (RTC) identification guides for Bhakti & modern poems",
      "Listen to explanations in English, Hindi, Odia, Bengali & 95+ languages",
      "AI Examiner mode grades your handwritten BEGC-132 practice answers out of /20",
    ],
    faqs: [
      { q: "How do I handle Reference-to-Context (RTC) questions in BEGC-132?", a: "AshuTeacher maps each poet's signature imagery, tone, and themes so you can identify passages quickly and write structured Context + Explanation + Critical Comment answers." },
    ],
  },
  {
    slug: "ignou-begla-135-english-in-daily-life-important-questions-solved",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEGLA-135 English in Daily Life Important Questions, Grammar & Solved Papers",
    metaDescription:
      "Pass IGNOU BEGLA-135 English in Daily Life easily! Solved comprehension, conversation dialogues, paragraph writing, vocabulary & grammar exercises on an AI Voice Blackboard in Hindi, Odia & English.",
    heroBadge: "IGNOU Compulsory English • BEGLA-135",
    h1: "IGNOU BEGLA-135 English in Daily Life: Solved Questions & Grammar Guide",
    subtitle:
      "One of IGNOU's highest-enrolled undergraduate English papers. Practice daily-life dialogues, comprehension passages, phrasal verbs, and grammar exercises with calm step-by-step voice guidance.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BEGLA-135",
    featuredChapters: [
      { title: "BEGLA-135 Block 1 & 2: Greetings, Social Conversations, Workplace Dialogues & Reading Skills", summary: "Real-life conversation formats, polite requests, interviews, and passage summaries." },
      { title: "BEGLA-135 Block 3 & 4: Paragraph Writing, Informal/Formal Letters, Notices & Reports", summary: "Exact scoring templates for 10-mark and 15-mark writing tasks." },
      { title: "BEGLA-135 Core Grammar: Prepositions, Articles, Subject-Verb Agreement & Phrasal Verbs", summary: "High-frequency fill-in-the-blanks and error-correction drills from past TEEs." },
    ],
    highlights: [
      "Step-by-step Hindi, Odia, or Hinglish voice explanations for every English grammar rule",
      "Upload any previous-year BEGLA-135 question paper photo/PDF for instant solved answers",
      "Generate a 1-Click Printable BEGLA-135 Survival PDF before your exam",
      "Start free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Is BEGLA-135 easy to clear with one night of revision?", a: "Yes! Practice 2 past TEE papers, memorize the formal letter/dialogue templates, and drill prepositions, tenses, and modals on AshuTeacher." },
    ],
  },
  {
    slug: "ignou-bhic-131-history-of-india-ancient-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BHIC-131 History of India (Earliest Times to 300 CE) Important Questions & Notes",
    metaDescription:
      "Master IGNOU BAG BHIC-131 Ancient Indian History! Harappan Civilization, Vedic Age, Buddhism, Jainism, Mauryan Empire, Ashoka's Dhamma & Sangam Age notes in English, Hindi & Odia.",
    heroBadge: "IGNOU BAG History • BHIC-131 Core",
    h1: "IGNOU BHIC-131 History of India (up to 300 CE): Important Questions & Notes",
    subtitle:
      "Revise archaeological sources, Indus Valley town planning, Vedic polity, Mauryan administration, and Sangam society with timeline tables and 500-word TEE essay frameworks.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BHIC-131",
    featuredChapters: [
      { title: "BHIC-131 Sources, Palaeolithic/Neolithic Cultures & Harappan Civilization Town Planning", summary: "Literary vs archaeological sources, Indus trade, urban drainage, and decline debates." },
      { title: "BHIC-131 Early & Later Vedic Period, Mahajanapadas, Buddhism & Jainism", summary: "Varna evolution, iron technology, Magadhan rise, and heterodox philosophical shifts." },
      { title: "BHIC-131 Mauryan Empire, Ashoka's Dhamma, Post-Mauryan Polities & Sangam Age", summary: "Arthashastra administration, Kushanas, Satavahanas, Indo-Roman trade, and Tamil Sangam." },
    ],
    highlights: [
      "Point-wise 20-mark and 10-mark historiography essays ready for IGNOU TEE",
      "Switch instantly between Hindi (हिन्दी), Odia (ଓଡ଼ିଆ), English & 95+ languages",
      "Snap a photo of your handwritten practice answer for instant AI Examiner /20 grading",
      "30 Free Study Credits on sign-in, zero credit card required",
    ],
    faqs: [
      { q: "Can I study IGNOU BHIC-131 completely in Hindi or Odia?", a: "Yes! Choose Hindi or Odia in AshuTeacher to get complete BHIC-131 timelines, model answers, and voice explanations in native script." },
    ],
  },
  {
    slug: "ignou-bhic-132-history-of-india-300-1206-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BHIC-132 History of India (c. 300 CE to 1206) Important Questions & TEE Notes",
    metaDescription:
      "Crack IGNOU BHIC-132 History of India (300–1206 CE)! Gupta Empire, Harsha, Pallavas, Chalukyas, Cholas, Tripartite Struggle, Indian Feudalism & Bhakti Movement notes in Hindi, English & Odia.",
    heroBadge: "IGNOU BAG History • BHIC-132 Core",
    h1: "IGNOU BHIC-132 History of India (300–1206 CE): Important Questions & Notes",
    subtitle:
      "Cover Gupta polity & economy, Early Medieval land grants, Indian Feudalism debate, Chola local self-government, and temple architecture in clean exam-ready structures.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BHIC-132",
    featuredChapters: [
      { title: "BHIC-132 Gupta Empire, Vakatakas & Harshavardhana — Polity, Economy & Golden Age Debate", summary: "Samudragupta's campaigns, land grants, trade patterns, science, and art." },
      { title: "BHIC-132 Pallavas, Chalukyas, Rashtrakutas, Palas, Pratiharas & Chola Administration", summary: "Tripartite Struggle, Chola Sabha/Ur village assemblies, and maritime expansion." },
      { title: "BHIC-132 Early Medieval Society: Indian Feudalism Debate, Agrarian Expansion & Bhakti", summary: "R.S. Sharma vs integrative polity models, Alvars/Nayanars, and Nagara/Dravida temples." },
    ],
    highlights: [
      "Covers both factual dynasties and historiographical debates required for high TEE scores",
      "1-Click Printable BHIC-132 Exam Survival PDF + 10-Q Mock Quiz",
      "Available in English, Hindi, Hinglish, Odia & 95+ languages",
      "30 Free Study Credits on signup — no card needed",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU BHIC-132?", a: "Gupta administration & economy, Indian Feudalism debate, Chola local self-government, Tripartite Struggle, Pallava/Chola art & architecture, and Early Medieval Bhakti." },
    ],
  },
  {
    slug: "ignou-bpsc-131-introduction-to-political-theory-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BPSC-131 Introduction to Political Theory Important Questions & Notes",
    metaDescription:
      "Ace IGNOU BAG BPSC-131 Introduction to Political Theory! Liberty, Equality, Justice, Rights, Democracy, Citizenship, Gender & Censorship notes with key thinker quotes in Hindi, English & Odia.",
    heroBadge: "IGNOU BAG Political Science • BPSC-131",
    h1: "IGNOU BPSC-131 Introduction to Political Theory: Important Questions & Notes",
    subtitle:
      "Master Isaiah Berlin's two concepts of liberty, John Rawls' Theory of Justice, human rights, democracy, and gender debates with concise theorist tables built for 20-mark TEE answers.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BPSC-131",
    featuredChapters: [
      { title: "BPSC-131 Block 1: What is Political Theory? Normative, Empirical & Contemporary Approaches", summary: "Nature, scope, decline & resurgence of political theory with key thinkers." },
      { title: "BPSC-131 Block 2: Core Concepts — Liberty (Negative vs Positive), Equality, Justice & Rights", summary: "J.S. Mill, Isaiah Berlin, Amartya Sen, John Rawls, and Laski's theory of rights." },
      { title: "BPSC-131 Block 3: Democracy, Citizenship, Gender, Civil Society & Protective Discrimination", summary: "Deliberative democracy, T.H. Marshall's citizenship, feminist critique, and affirmative action." },
    ],
    highlights: [
      "Includes must-cite political philosophers and crisp comparative tables for full marks",
      "Revise in clear Hindi, English, Odia, Bengali, or Hinglish voice narration",
      "Upload past BPSC-131 question papers for structured 500-word model answers",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "How do I write 20-mark answers in IGNOU BPSC-131?", a: "Start with a clear definition, contrast 2–3 key thinkers (e.g., Berlin, Rawls, Mill), add an Indian constitutional/contemporary example, and close with a balanced evaluation." },
    ],
  },
  {
    slug: "ignou-bsoc-131-introduction-to-sociology-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BSOC-131 Introduction to Sociology Important Questions & TEE Notes",
    metaDescription:
      "Revise IGNOU BAG BSOC-131 Introduction to Sociology fast! Emergence of Sociology, Socialisation, Culture, Social Institutions, Functionalism, Conflict & Interactionism notes in English, Hindi & Odia.",
    heroBadge: "IGNOU BAG Sociology • BSOC-131 Core",
    h1: "IGNOU BSOC-131 Introduction to Sociology: Important Questions & Notes",
    subtitle:
      "Understand Comte, Durkheim, Weber, Marx, culture, social groups, status/role, and sociological perspectives in crystal-clear point-wise notes ready for Term-End Exams.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BSOC-131",
    featuredChapters: [
      { title: "BSOC-131 Block 1: Emergence of Sociology & Relationship with Anthropology, History & Economics", summary: "Enlightenment, French & Industrial Revolutions, and sociological imagination (C. Wright Mills)." },
      { title: "BSOC-131 Block 2: Basic Concepts — Culture, Socialisation, Status & Role, Social Groups & Institutions", summary: "Primary vs secondary groups, Mead/Cooley self theories, and norms vs values." },
      { title: "BSOC-131 Block 3: Sociological Perspectives — Functionalism, Conflict Theory & Symbolic Interactionism", summary: "Durkheim, Parsons, Merton, Marx, and Weber compared for 20-mark TEE questions." },
    ],
    highlights: [
      "Structured thinker comparisons and real-world Indian sociological examples",
      "Switch seamlessly between Hindi, English, Odia & 95+ languages",
      "1-Click Printable BSOC-131 Survival Dossier PDF + 10-Q Revision Quiz",
      "30 Free Study Credits on signup — zero card required",
    ],
    faqs: [
      { q: "What are the highest-yield chapters in IGNOU BSOC-131?", a: "Emergence of Sociology, Sociology vs Social Anthropology, Culture & Socialisation, Status & Role, Social Control, and Functionalism vs Conflict perspectives." },
    ],
  },
  {
    slug: "ignou-bcoc-132-business-organisation-management-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCOC-132 Business Organisation and Management Important Questions & Notes",
    metaDescription:
      "Score top marks in IGNOU BCOMG BCOC-132 Business Organisation & Management! Sole Proprietorship, Partnership, Joint Stock Company, E-Commerce, Planning, Leadership & Control notes.",
    heroBadge: "IGNOU BCOMG • BCOC-132 Core",
    h1: "IGNOU BCOC-132 Business Organisation & Management: Important Questions & Notes",
    subtitle:
      "Revise all 5 blocks of BCOC-132 — forms of business ownership, MSMEs, Taylor & Fayol principles, motivation theories (Maslow/Herzberg), leadership, and modern e-business in one night.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BCOC-132",
    featuredChapters: [
      { title: "BCOC-132 Block 1 & 2: Forms of Business Ownership — Sole Proprietorship, Partnership, LLP & Company", summary: "Comparison tables, memorandum/articles, cooperatives, and startup/MSME ecosystem." },
      { title: "BCOC-132 Block 3 & 4: Management Principles (Fayol & Taylor), Planning, Organising & Delegation", summary: "Line vs staff structures, span of control, centralization vs decentralization." },
      { title: "BCOC-132 Block 5: Motivation (Maslow, Herzberg, McGregor), Leadership Styles & Controlling", summary: "High-frequency 20-mark case & diagram questions repeated every IGNOU TEE." },
    ],
    highlights: [
      "Clean distinction tables and neat organizational diagrams that examiners reward",
      "Voice explanations in English, Hindi, Hinglish, Odia & 95+ languages",
      "Upload past BCOC-132 TEE papers for instant full-marks answers",
      "30 Free Study Credits on sign-in, no credit card needed",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU BCOC-132?", a: "Comparison of forms of business ownership, Fayol's 14 Principles, Delegation vs Decentralization, Maslow's & Herzberg's Motivation Theories, Leadership styles, and E-Commerce models." },
    ],
  },
  {
    slug: "ignou-bcoc-133-business-law-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCOC-133 Business Law Important Questions, Case Laws & TEE Notes",
    metaDescription:
      "Crack IGNOU BCOMG BCOC-133 Business Law! Indian Contract Act 1872, Sale of Goods Act 1930, Partnership Act, LLP Act 2008 & Negotiable Instruments Act with landmark case laws.",
    heroBadge: "IGNOU BCOMG • BCOC-133 Core",
    h1: "IGNOU BCOC-133 Business Law: Key Sections, Landmark Cases & TEE Notes",
    subtitle:
      "Master valid contracts, offer & acceptance, free consent, breach remedies, Caveat Emptor, unpaid seller rights, and promissory notes vs bills of exchange with crisp case-law citations.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BCOC-133",
    featuredChapters: [
      { title: "BCOC-133 Block 1 & 2: Indian Contract Act 1872 — Essentials, Consideration, Free Consent & Breach", summary: "Balfour v. Balfour, Carlill v. Carbolic Smoke Ball, Mohori Bibee, and damages rules." },
      { title: "BCOC-133 Block 3: Special Contracts (Indemnity, Guarantee, Bailment, Pledge & Agency) & Partnership", summary: "Surety liability, finder of lost goods, partner rights, and LLP Act 2008 features." },
      { title: "BCOC-133 Block 4 & 5: Sale of Goods Act 1930 (Conditions vs Warranties, Caveat Emptor) & Negotiable Instruments", summary: "Unpaid seller rights, crossing of cheques, holder in due course, and dishonour." },
    ],
    highlights: [
      "Includes section numbers and landmark case names that boost IGNOU Business Law scores",
      "Plain-language explanations in Hindi, Hinglish, Odia, or English",
      "Instant Printable BCOC-133 Exam Survival PDF + Case-Law Flashcards",
      "Start free with 30 Study Credits (no card required)",
    ],
    faqs: [
      { q: "Do I need to quote case laws in IGNOU BCOC-133 exams?", a: "Quoting 1–2 short landmark cases per answer (like Carlill v. Carbolic Smoke Ball or Mohori Bibee) significantly raises your marks. AshuTeacher gives you an easy cheat sheet of must-know cases." },
    ],
  },
  {
    slug: "ignou-bcs-011-computer-basics-pc-software-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCS-011 Computer Basics & PC Software Important Questions, Conversions & Notes",
    metaDescription:
      "Pass IGNOU BCA BCS-011 Computer Basics & PC Software! Number system conversions, Von Neumann architecture, memory hierarchy, OS, networking topologies & flowcharts explained live.",
    heroBadge: "IGNOU BCA • Semester 1 Core",
    h1: "IGNOU BCS-011 Computer Basics & PC Software: Solved Notes & Conversions",
    subtitle:
      "Master binary/octal/hexadecimal conversions, CPU & memory hierarchy, operating system functions, OSI/TCP-IP networking, and flowcharts with interactive voice blackboard walkthroughs.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BCS-011",
    featuredChapters: [
      { title: "BCS-011 Block 1: Von Neumann Architecture, Number Systems (Binary/Octal/Hex), Memory & I/O Devices", summary: "Step-by-step base conversions, RAM/ROM/Cache hierarchy, and RAID/storage concepts." },
      { title: "BCS-011 Block 2: System Software, Operating Systems, Algorithms, Flowcharts & Open-Source Software", summary: "Compilers vs interpreters, OS scheduling basics, and exam-ready flowchart logic." },
      { title: "BCS-011 Block 3: Networking, Topologies, OSI Model, Internet Protocols, E-Learning & Cyber Security", summary: "LAN/MAN/WAN, TCP/IP vs OSI layers, DNS, HTTP, firewalls, and cloud basics." },
    ],
    highlights: [
      "Step-by-step binary, octal & hexadecimal conversion drills solved in real time",
      "Upload any previous-year BCS-011 question paper for complete worked answers",
      "Switch to Hindi, Hinglish, Odia, or English narration instantly",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "What numericals appear in IGNOU BCS-011?", a: "Number system conversions (Decimal, Binary, Octal, Hexadecimal), 2's complement representation, memory capacity calculations, and ASCII/Unicode basics — all solved step-by-step on AshuTeacher." },
    ],
  },
  {
    slug: "ignou-bcs-040-statistical-techniques-solved-numericals-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BCA BCS-040 Statistical Techniques Solved Numericals, Formulas & TEE Guide",
    metaDescription:
      "Clear IGNOU BCA BCS-040 Statistical Techniques! Step-by-step LaTeX solutions for Probability, Binomial/Poisson/Normal distributions, t-test, Chi-Square, ANOVA, Correlation & Regression.",
    heroBadge: "IGNOU BCA • High-Backlog Stats Solver",
    h1: "IGNOU BCS-040 Statistical Techniques: Step-by-Step Solved Numericals",
    subtitle:
      "BCS-040 is one of BCA's toughest numerical papers. Watch every probability distribution, hypothesis test (Z, t, Chi-Square, ANOVA), regression line, and control chart solved line-by-line in LaTeX.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BCS-040",
    featuredChapters: [
      { title: "BCS-040 Block 1: Probability, Bayes' Theorem & Binomial, Poisson, Normal Distributions", summary: "Mean, variance, standard deviation, and Z-score table lookups solved clearly." },
      { title: "BCS-040 Block 2: Sampling, Confidence Intervals & Hypothesis Testing (Z-test, t-test, Chi-Square)", summary: "Exact 5-step hypothesis testing structure that guarantees full IGNOU marks." },
      { title: "BCS-040 Block 3 & 4: One-Way ANOVA, Karl Pearson Correlation, Linear Regression & Time Series", summary: "Worked ANOVA tables, regression equations, moving averages, and SQC control charts." },
    ],
    highlights: [
      "Clean LaTeX statistical formulas and worked calculation tables on a live blackboard",
      "Upload any previous-year BCS-040 question paper PDF for complete numerical solutions",
      "1-Click Printable BCS-040 All-Formulas Survival Cheat Sheet",
      "Starts free with 30 Study Credits (no card needed)",
    ],
    faqs: [
      { q: "How can I pass IGNOU BCS-040 quickly?", a: "Focus on guaranteed numerical types: Mean/SD, Binomial/Poisson/Normal probability, Chi-Square test of independence, Karl Pearson Correlation & Regression, and One-Way ANOVA." },
    ],
  },
  {
    slug: "ignou-mcs-011-problem-solving-programming-c-solved-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MCS-011 Problem Solving and Programming in C Solved Programs & TEE Notes",
    metaDescription:
      "Master IGNOU BCA/MCA MCS-011 C Programming! Flowcharts, arrays, strings, functions, recursion, pointers, structures, file handling & past TEE coding questions with dry runs.",
    heroBadge: "IGNOU BCA / MCA • MCS-011 C Core",
    h1: "IGNOU MCS-011 Problem Solving & Programming (C): Worked Code & TEE Guide",
    subtitle:
      "Watch every repeated IGNOU MCS-011 C program — matrix multiplication, string palindrome without library functions, recursion, pointers, and file I/O — written and dry-run live on the blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU MCS-011",
    featuredChapters: [
      { title: "MCS-011 Block 1: Algorithms, Flowcharts, Data Types, Operators, Loops & Switch-Case Programs", summary: "Prime, Fibonacci, Armstrong, factorial, and pattern programs with flowcharts." },
      { title: "MCS-011 Block 2: 1D/2D Arrays, Strings, User-Defined Functions, Storage Classes & Recursion", summary: "Matrix addition/multiplication, string operations, and call-by-value vs reference." },
      { title: "MCS-011 Block 3: Pointers, Structures vs Unions, Dynamic Memory (malloc/calloc) & File Handling", summary: "Employee/student record structures, pointer arrays, and fopen/fprintf/fscanf." },
    ],
    highlights: [
      "Syntax-accurate C programs with step-by-step memory & variable dry-run traces",
      "Upload past MCS-011 TEE papers for full worked code & flowcharts",
      "Explained clearly in English, Hindi, Hinglish, or Odia voice narration",
      "30 Free Study Credits on sign-in, no card required",
    ],
    faqs: [
      { q: "What C programs are repeated most in IGNOU MCS-011?", a: "Matrix multiplication, recursive factorial/Fibonacci, string reverse/palindrome, pointer swapping, structure of N students/employees, and copying/counting characters in a file." },
    ],
  },
  {
    slug: "ignou-mcs-012-computer-organisation-assembly-language-solved",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MCS-012 Computer Organisation & Assembly Language Solved Numericals & Notes",
    metaDescription:
      "Clear IGNOU BCA/MCA MCS-012! K-Maps, Flip-Flops, IEEE-754 Floating Point, Booth's Algorithm, Cache Mapping, Instruction Pipelining & 8086 Assembly programs solved step-by-step.",
    heroBadge: "IGNOU BCA / MCA • High-Backlog Core",
    h1: "IGNOU MCS-012 Computer Organisation & 8086 Assembly: Step-by-Step Solver",
    subtitle:
      "MCS-012 is notorious for K-Maps, IEEE-754 conversions, Hamming Code, Cache Mapping, and 8086 Assembly programs. Master every single numerical cleanly on a voice-narrated blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCS-012",
    featuredChapters: [
      { title: "MCS-012 Block 1: Digital Logic — K-Maps (4-Variable), Multiplexers, Flip-Flops & IEEE-754 Floating Point", summary: "Hamming error-correcting codes, 2's complement arithmetic, and sequential counters." },
      { title: "MCS-012 Block 2 & 3: Cache Mapping (Direct/Associative/Set), DMA, Interrupts & RISC vs CISC Pipelining", summary: "Guaranteed 10-mark cache address split numericals and micro-operation cycles." },
      { title: "MCS-012 Block 4: 8086 Microprocessor Architecture, Addressing Modes & Repeated 8086 Assembly Programs", summary: "Array sum, largest number, string reverse, and packed/unpacked BCD assembly code." },
    ],
    highlights: [
      "Step-by-step K-Map groupings, Hamming parity bits & IEEE-754 binary layouts",
      "Clean, commented 8086 assembly programs formatted for IGNOU TEE examiners",
      "Upload any past MCS-012 TEE PDF for complete worked solutions",
      "Start free with 30 Study Credits + Printable Survival PDF",
    ],
    faqs: [
      { q: "How do I pass IGNOU MCS-012 without getting stuck on Assembly?", a: "Nail the guaranteed digital logic & architecture numericals first (K-Maps, Hamming Code, IEEE-754, Cache Mapping, Interrupts/DMA), then memorize 5 standard 8086 assembly loop templates." },
    ],
  },
  {
    slug: "ignou-mcs-208-data-structures-algorithms-solved-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MCA_NEW MCS-208 Data Structures and Algorithms Solved Questions & Trees/Graphs",
    metaDescription:
      "Master IGNOU MCA_NEW MCS-208 Data Structures & Algorithms! Linked Lists, Stacks/Queues, AVL & B-Tree rotations, Dijkstra, Prim/Kruskal MST, Quicksort, Mergesort & Hashing.",
    heroBadge: "IGNOU MCA_NEW • MCS-208 Core",
    h1: "IGNOU MCS-208 Data Structures & Algorithms: Trees, Graphs & Sorting Solved",
    subtitle:
      "Watch every AVL rotation (LL/RR/LR/RL), B-Tree insertion, Dijkstra shortest-path table, Heap Sort trace, and C/Python implementation explained step-by-step on an AI Voice Blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCS-208",
    featuredChapters: [
      { title: "MCS-208 Block 1 & 2: Complexity (Big-O), Sparse Matrices, Linked Lists, Stacks & Circular Queues", summary: "Infix-to-postfix conversion, doubly/circular linked list C code, and asymptotic analysis." },
      { title: "MCS-208 Block 3: Binary Search Trees, AVL Tree Rotations, B-Trees & Red-Black Trees", summary: "Step-by-step balance factor updates, node splits, and tree traversal algorithms." },
      { title: "MCS-208 Block 4: Graph Algorithms (BFS/DFS, Dijkstra, Prim, Kruskal), Sorting & Hashing", summary: "Quick Sort, Merge Sort, Heap Sort traces, and linear probing/chaining collision fixes." },
    ],
    highlights: [
      "Visual step-by-step tree rotations and Dijkstra/MST trace tables for full TEE marks",
      "Upload any past MCS-208 question paper for complete algorithm + dry-run answers",
      "Voice explanations in English, Hindi, Hinglish, or Odia",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "What are the highest-weightage topics in IGNOU MCS-208?", a: "AVL Tree insertions & rotations, B-Tree construction, Dijkstra's & Prim's/Kruskal's MST algorithms, Quick/Merge/Heap Sort step traces, and Hash collision resolution." },
    ],
  },
  {
    slug: "ignou-mmpc-001-management-functions-organisational-processes-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-001 Management Functions & Organisational Processes Important Questions",
    metaDescription:
      "Ace IGNOU MBA MMPC-001 Management Functions & Organisational Processes! Planning, Decision Making, Organising, Leadership, Communication, Control & Change Management TEE notes.",
    heroBadge: "IGNOU MBA • MMPC-001 Sem 1 Core",
    h1: "IGNOU MBA MMPC-001 Management Functions & Organisational Processes: TEE Notes",
    subtitle:
      "Designed for busy IGNOU MBA professionals — revise Mintzberg's roles, MBO, organizational structures, decision models, leadership theories, and change management in clean executive frameworks.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-001",
    featuredChapters: [
      { title: "MMPC-001 Block 1 & 2: Management Roles, Planning, MBO & Rational/Bounded Decision Making", summary: "Evolution of management thought, strategic vs operational planning, and decision trees." },
      { title: "MMPC-001 Block 3: Organising — Matrix/Network Structures, Delegation, Span of Control & Culture", summary: "Organizational design charts, authority vs responsibility, and cultural change." },
      { title: "MMPC-001 Block 4: Leadership, Motivation, Communication Barriers, Controlling & Lewin's Change Model", summary: "Transformational vs transactional leadership, Balanced Scorecard, and corporate cases." },
    ],
    highlights: [
      "Structured MBA-level 20-mark essays with corporate Indian examples & neat diagrams",
      "Listen in English, Hindi, or Odia while commuting or revising at night",
      "AI Examiner mode scores your handwritten MMPC-001 answers out of /20",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "How should working professionals revise IGNOU MMPC-001 in one weekend?", a: "Generate an MMPC-001 Exam Survival Dossier PDF on AshuTeacher covering the top 15 repeated management frameworks, memorize key diagrams, and practice 2 past TEE papers." },
    ],
  },
  {
    slug: "ignou-mmpc-005-quantitative-analysis-managerial-applications-solved",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-005 Quantitative Analysis Solved Numericals, Formulas & TEE Guide",
    metaDescription:
      "Clear IGNOU MBA MMPC-005 Quantitative Analysis for Managerial Applications! Probability, Normal/Poisson distributions, Sampling, Hypothesis Testing, Regression, Forecasting & Decision Theory.",
    heroBadge: "IGNOU MBA • High-Backlog Quant Solver",
    h1: "IGNOU MBA MMPC-005 Quantitative Analysis: Step-by-Step Solved Numericals",
    subtitle:
      "Overcome math anxiety in IGNOU MBA MMPC-005. Every probability tree, Bayes' theorem, Z/t/Chi-square test, correlation/regression, and time-series forecast is solved step-by-step in crisp LaTeX.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-005",
    featuredChapters: [
      { title: "MMPC-005 Block 1 & 2: Measures of Dispersion, Probability, Bayes' Theorem & Theoretical Distributions", summary: "Binomial, Poisson, Normal curves, and expected monetary value (EMV) decision trees." },
      { title: "MMPC-005 Block 3: Sampling Distributions, Estimation & Hypothesis Testing (Z, t, Chi-Square)", summary: "Step-by-step null/alternative hypotheses, critical values, and managerial conclusions." },
      { title: "MMPC-005 Block 4: Correlation, Multiple Regression, Time Series Forecasting & Index Numbers", summary: "Least squares trend line, seasonal indices, and managerial interpretation." },
    ],
    highlights: [
      "Built for non-math MBA students — every single calculation step explained calmly",
      "Upload previous-year MMPC-005 TEE PDFs for instant worked numericals",
      "1-Click Printable MMPC-005 Formula & Decision-Tree Cheat Sheet",
      "Start free with 30 Study Credits (no card required)",
    ],
    faqs: [
      { q: "Is MMPC-005 mostly numerical or theory?", a: "MMPC-005 blends conceptual questions with high-scoring statistical numericals (Probability, Normal/Poisson, Hypothesis Testing, Correlation/Regression, Time Series). AshuTeacher solves both cleanly." },
    ],
  },
  {
    slug: "ignou-mmpc-014-financial-management-solved-numericals-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-014 Financial Management Solved Numericals (NPV, IRR, WACC & Capital)",
    metaDescription:
      "Master IGNOU MBA MMPC-014 Financial Management! Time Value of Money, Capital Budgeting (NPV, IRR, Payback), Cost of Capital (WACC), Leverage, Dividend Theories & Working Capital numericals.",
    heroBadge: "IGNOU MBA • MMPC-014 Core Finance",
    h1: "IGNOU MBA MMPC-014 Financial Management: NPV, IRR, WACC & Capital Numericals",
    subtitle:
      "Revise every high-weightage MBA finance numerical — NPV/IRR tables, CAPM & WACC derivations, EBIT-EPS indifference, Walter/Gordon/MM dividend models, and EOQ/working capital — on a live Voice Blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-014",
    featuredChapters: [
      { title: "MMPC-014 Block 1 & 2: Time Value of Money, Valuation of Bonds/Shares & Capital Budgeting (NPV, IRR, PI)", summary: "Present value annuity tables, mutually exclusive project evaluation, and sensitivity analysis." },
      { title: "MMPC-014 Block 3: Cost of Capital (Kd, Kp, Ke, CAPM, WACC) & Operating/Financial Leverage", summary: "Worked WACC tables, Net Income vs MM capital structure theories, and EBIT-EPS charts." },
      { title: "MMPC-014 Block 4: Dividend Policy (Walter, Gordon, MM) & Working Capital Management (EOQ, Cash)", summary: "Operating cycle calculation, receivables management, and inventory EOQ numericals." },
    ],
    highlights: [
      "Step-by-step PV factor tables, WACC breakdowns, and clear LaTeX financial formulas",
      "Upload past MMPC-014 TEE question papers for complete worked solutions",
      "Voice narration in English, Hindi, Hinglish, or Odia",
      "30 Free Study Credits on sign-in — no credit card required",
    ],
    faqs: [
      { q: "Which numericals are guaranteed in IGNOU MMPC-014?", a: "Capital Budgeting (NPV/IRR/Payback), Weighted Average Cost of Capital (WACC), Operating/Financial Leverage, Walter/Gordon Dividend valuation, and Working Capital Requirement." },
    ],
  },
  {
    slug: "ignou-mco-01-organisation-theory-behaviour-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU M.Com MCO-01 Organisation Theory & Behaviour Important Questions & Notes",
    metaDescription:
      "Score 70+ in IGNOU M.Com MCO-01 Organisation Theory & Behaviour! Perception, Learning, Motivation, Group Dynamics, Conflict, Organisational Culture, Stress & Change Management notes.",
    heroBadge: "IGNOU M.Com • MCO-01 Core",
    h1: "IGNOU M.Com MCO-01 Organisation Theory & Behaviour: Important Questions & Notes",
    subtitle:
      "Master classical & modern organisation theory, perception, personality, motivation models, team dynamics, power & politics, and organizational development with ready-to-write M.Com TEE structures.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCO-01",
    featuredChapters: [
      { title: "MCO-01 Block 1 & 2: Organisation Theory, Structure, Individual Behaviour, Perception & Learning", summary: "Classical vs neoclassical vs systems theory, Big Five traits, and operant conditioning." },
      { title: "MCO-01 Block 3: Motivation (Maslow, Herzberg, Vroom, Equity), Job Design & Group Dynamics", summary: "Stages of group development, team effectiveness, and transactional analysis." },
      { title: "MCO-01 Block 4 & 5: Leadership, Power & Politics, Conflict Resolution, Work Stress & OD Interventions", summary: "Blake-Mouton Grid, conflict stages, stress coping strategies, and change models." },
    ],
    highlights: [
      "Includes neat models, comparison tables & corporate examples examiners expect in M.Com",
      "Revise in Hindi, English, Odia, or Hinglish voice narration",
      "1-Click Printable MCO-01 Exam Survival PDF + 10-Q Mock Quiz",
      "30 Free Study Credits on signup — no credit card required",
    ],
    faqs: [
      { q: "Can I get IGNOU MCO-01 answers in Hindi medium?", a: "Yes! Select Hindi in AshuTeacher to generate full MCO-01 notes, comparative tables, and voice lessons in Hindi." },
    ],
  },
  {
    slug: "ignou-mco-05-accounting-managerial-decisions-solved-numericals",
    category: "IGNOU & Distance Learning",
    title: "IGNOU M.Com MCO-05 Accounting for Managerial Decisions Solved Numericals & Notes",
    metaDescription:
      "Clear IGNOU M.Com MCO-05 Accounting for Managerial Decisions! Ratio Analysis, Cash Flow, Fund Flow, Budgetary Control, Standard Costing Variances, Marginal Costing & ABC solved step-by-step.",
    heroBadge: "IGNOU M.Com • MCO-05 Numericals",
    h1: "IGNOU M.Com MCO-05 Accounting for Managerial Decisions: Solved Numericals",
    subtitle:
      "Master every M.Com MCO-05 practical numerical — Material/Labour/Overhead variances, Break-Even & Make-or-Buy decisions, Flexible Budgets, and Ratio/Cash Flow statements — on a live Voice Blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MCO-05",
    featuredChapters: [
      { title: "MCO-05 Block 1 & 2: Financial Statement Analysis, Accounting Ratios, Fund Flow & Cash Flow (AS-3)", summary: "Complete statement formats with clear working notes and managerial interpretations." },
      { title: "MCO-05 Block 3: Budgetary Control (Cash Budget, Flexible Budget, Zero-Based Budgeting) & Responsibility", summary: "Step-by-step flexible budget tables across 60%, 80%, and 100% capacity levels." },
      { title: "MCO-05 Block 4 & 5: Standard Costing (Material/Labour/Sales Variances), Marginal Costing & ABC", summary: "P/V ratio, limiting factor decisions, make-or-buy problems, and Activity-Based Costing." },
    ],
    highlights: [
      "Full working notes, variance formula sheets, and neatly aligned accounting tables",
      "Upload any previous-year MCO-05 TEE question paper PDF for complete worked steps",
      "Switch narration between English, Hindi, Hinglish, and Odia",
      "Starts free with 30 Study Credits (no card needed)",
    ],
    faqs: [
      { q: "What are the top scoring numericals in IGNOU MCO-05?", a: "Standard Costing Variances (Material & Labour), Marginal Costing (BEP, P/V Ratio, Make-or-Buy), Flexible & Cash Budgets, and Ratio/Cash Flow Analysis." },
    ],
  },
  {
    slug: "ignou-meg-05-literary-criticism-theory-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA English MEG-05 Literary Criticism & Theory Important Questions & Notes",
    metaDescription:
      "Crack IGNOU MA English MEG-05 Literary Criticism and Theory (Compulsory)! Aristotle, Plato, Wordsworth, Eliot, New Criticism, Marxism, Feminism, Structuralism, Deconstruction & Postcolonialism.",
    heroBadge: "IGNOU MA English • MEG-05 Compulsory",
    h1: "IGNOU MEG-05 Literary Criticism & Theory: Thinkers, Concepts & 20-Mark Essays",
    subtitle:
      "MEG-05 is compulsory for every IGNOU MA English student and the most conceptual paper in the degree. Simplify Aristotle, Derrida, Foucault, Barthes, Said, and Feminist theory with crystal-clear voice explanations.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MEG-05",
    featuredChapters: [
      { title: "MEG-05 Block 1 & 2: Classical & Romantic Criticism — Plato, Aristotle's Poetics, Longinus, Wordsworth & Coleridge", summary: "Mimesis, Catharsis, Hamartia, Fancy vs Imagination, and Poetic Diction essays." },
      { title: "MEG-05 Block 3–5: New Criticism (T.S. Eliot, I.A. Richards), Marxist Theory (Althusser, Gramsci) & Feminism", summary: "Objective Correlative, Hegemony, Showalter's Gynocriticism, and Beauvoir/Woolf." },
      { title: "MEG-05 Block 6–8: Structuralism, Deconstruction (Derrida), Postmodernism & Postcolonial Theory (Said, Spivak)", summary: "Différance, Death of the Author, Orientalism, Hybridity, and Subaltern studies." },
    ],
    highlights: [
      "Turns dense literary theory jargon into crisp, memorable 20-mark IGNOU essays",
      "Understand Derrida, Gramsci & Foucault effortlessly in Hindi, Odia, or plain English",
      "AI Examiner mode grades your handwritten MEG-05 essays out of /20",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "Why do students find IGNOU MEG-05 hard and how does AshuTeacher help?", a: "Post-structuralism, Deconstruction, and Marxist theory use heavy jargon. AshuTeacher breaks every theorist down with everyday analogies, clear definitions, and structured 20-mark essay outlines." },
    ],
  },
  {
    slug: "ignou-mhi-01-ancient-medieval-societies-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA History MHI-01 Ancient and Medieval Societies Important Questions & Notes",
    metaDescription:
      "Master IGNOU MAH MHI-01 Ancient & Medieval Societies! Bronze Age Civilizations, Greco-Roman Slavery, Feudalism in Europe, Arab World, Medieval Trade, Urbanization & Transition to Capitalism.",
    heroBadge: "IGNOU MA History • MHI-01 Core",
    h1: "IGNOU MHI-01 Ancient & Medieval Societies: Historiography & 20-Mark Notes",
    subtitle:
      "Prepare structured 500-word analytical MA History essays on Mesopotamia & Egypt, Greco-Roman slavery, European Feudalism debates, Islamic world trade, and medieval guilds in English, Hindi, or Odia.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MHI-01",
    featuredChapters: [
      { title: "MHI-01 Block 1 & 2: Neolithic Revolution, Bronze Age Civilizations (Mesopotamia, Egypt, Shang) & Nomadic Empires", summary: "Urban revolution (V. Gordon Childe), state formation, writing, and Bronze Age trade." },
      { title: "MHI-01 Block 3 & 4: Classical Greece & Rome (Slavery), Ancient Persia, China & Islamic Caliphates", summary: "Athenian democracy vs Roman agrarian slavery, Silk Road, and Abbasid socio-economy." },
      { title: "MHI-01 Block 5–8: European Feudalism, Manorialism, Medieval Trade/Guilds, Religion & Transition to Capitalism", summary: "Pirenne Thesis, Dobb-Sweezy debate, Black Death, and early modern science/printing." },
    ],
    highlights: [
      "Scholarly historiography citations (Childe, Finley, Bloch, Pirenne, Dobb) for MA-level marks",
      "Switch smoothly between English, Hindi, and Odia explanations",
      "Upload past MHI-01 TEE question papers for complete 500-word model answers",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU MHI-01?", a: "Neolithic & Bronze Age urban revolutions, Slavery in Ancient Greece & Rome, Features & Decline of European Feudalism, Medieval Guilds & Trade, and the Transition to Capitalism debate." },
    ],
  },
  {
    slug: "ignou-mps-001-political-theory-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA Political Science MPS-001 Political Theory Important Questions & Notes",
    metaDescription:
      "Ace IGNOU MPS-001 Political Theory! Democracy, Rights, Liberty, Equality, Justice, Welfare State, Marxism, Liberalism, Conservatism, Feminism, Postmodernism & Multiculturalism TEE notes.",
    heroBadge: "IGNOU MA Political Science • MPS-001",
    h1: "IGNOU MPS-001 Political Theory: Ideologies, Thinkers & 20-Mark TEE Essays",
    subtitle:
      "Cover all 29 units of IGNOU MPS-001 fast — from Classical Liberalism, Marxism, and Gandhism to Rawls, Nozick, Feminism, Communitarianism, and Multiculturalism — in crisp comparative frameworks.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MPS-001",
    featuredChapters: [
      { title: "MPS-001 Core Concepts: Democracy, Rights, Liberty, Equality, Justice (Rawls vs Nozick) & Duty", summary: "Distributive justice, procedural vs substantive democracy, and Dworkin/Sen debates." },
      { title: "MPS-001 Major Ideologies: Liberalism, Welfare State, Marxism, Gramsci, Fascism & Conservatism", summary: "Key ideological shifts, hegemony, alienation, and neo-liberal critiques." },
      { title: "MPS-001 Contemporary Theories: Feminism, Communitarianism, Multiculturalism & Postmodernism", summary: "Kymlicka, Charles Taylor, Foucault, environmentalism, and Gandhian Swaraj/Satyagraha." },
    ],
    highlights: [
      "Comparative thinker matrices designed specifically for IGNOU MA 20-mark essays",
      "Study effortlessly in Hindi (हिन्दी), English, Odia, or Hinglish",
      "AI Examiner mode scores your handwritten practice answers out of /20",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "How many units should I cover for IGNOU MPS-001?", a: "MPS-001 requires answering 5 questions out of 10 across two sections. Mastering 12 high-frequency core concepts and ideologies on AshuTeacher comfortably covers the entire exam." },
    ],
  },
  {
    slug: "ignou-mso-001-sociological-theories-concepts-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA Sociology MSO-001 Sociological Theories and Concepts Important Questions & Notes",
    metaDescription:
      "Master IGNOU MSO-001 Sociological Theories & Concepts! Functionalism, Structuralism, Levi-Strauss, Giddens' Structuration, Bourdieu, Habermas, Foucault, Power & Social Stratification notes.",
    heroBadge: "IGNOU MA Sociology • MSO-001 Core",
    h1: "IGNOU MSO-001 Sociological Theories & Concepts: Thinkers & 20-Mark Notes",
    subtitle:
      "Decode Talcott Parsons, Robert Merton, Claude Lévi-Strauss, Anthony Giddens, Pierre Bourdieu, and Jürgen Habermas with clear everyday illustrations and structured MA TEE answers.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MSO-001",
    featuredChapters: [
      { title: "MSO-001 Block 1–3: Social Structure, Functionalism (Radcliffe-Brown, Parsons, Merton) & Structuralism", summary: "AGIL paradigm, manifest vs latent functions, anomie, and Lévi-Strauss binary structures." },
      { title: "MSO-001 Block 4 & 5: Power, Authority, Elites (Pareto, Mosca, Mills), Citizenship & Civil Society", summary: "Weberian legitimacy, Lukes' three faces of power, and Bourdieu's cultural capital/habitus." },
      { title: "MSO-001 Block 6–8: Modernity, Structuration (Giddens), Critical Theory (Habermas) & Postmodernism", summary: "Communicative action, reflexivity, Foucault's discourse/power, and globalization." },
    ],
    highlights: [
      "Simplifies complex sociological theorists into clear 20-mark IGNOU exam structures",
      "Available in Hindi, English, Odia, Bengali & 95+ languages",
      "1-Click Printable MSO-001 Exam Survival PDF + Thinker Flashcards",
      "Start free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Which theorists are most important for IGNOU MSO-001?", a: "Parsons & Merton (Functionalism), Lévi-Strauss (Structuralism), Bourdieu (Habitus & Capital), Giddens (Structuration), Habermas (Public Sphere), Weber/Mills (Power & Elites), and Foucault." },
    ],
  },
  {
    slug: "ignou-mpc-001-cognitive-psychology-learning-memory-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA Psychology MPC-001 Cognitive Psychology, Learning & Memory Important Questions",
    metaDescription:
      "Ace IGNOU MAPC MPC-001 Cognitive Psychology, Learning & Memory! Information Processing, Atkinson-Shiffrin & Baddeley Memory Models, Intelligence Theories (Gardner, Sternberg), Problem Solving & Language.",
    heroBadge: "IGNOU MA Psychology • MPC-001 Core",
    h1: "IGNOU MPC-001 Cognitive Psychology, Learning & Memory: Models & TEE Notes",
    subtitle:
      "Revise memory models, Spearman/Thurstone/Sternberg/Gardner intelligence theories, language acquisition (Chomsky vs Skinner), and problem-solving heuristics with neat flowcharts and experiments.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MPC-001",
    featuredChapters: [
      { title: "MPC-001 Block 1: Cognitive Psychology, Information Processing & Memory Models (Atkinson-Shiffrin, Baddeley, Tulving)", summary: "Working memory components, levels of processing, forgetting theories, and amnesia." },
      { title: "MPC-001 Block 2: Intelligence Theories — Spearman, Thurstone, Guilford SOI, Cattell, Sternberg & Gardner", summary: "Triarchic theory, Multiple Intelligences, PASS model, and creativity stages." },
      { title: "MPC-001 Block 3 & 4: Language Acquisition (Chomsky, Piaget), Speech Disorders & Problem-Solving Heuristics", summary: "Broca's/Wernicke's aphasia, algorithms vs heuristics, functional fixedness, and decision making." },
    ],
    highlights: [
      "Clean cognitive flowcharts, classic experiment citations & 10-mark/6-mark TEE structures",
      "Voice narration in English, Hindi, Hinglish, or Odia",
      "Upload past MPC-001 TEE papers for complete model answers",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "How is IGNOU MPC-001 paper structured?", a: "MPC-001 is a 50-mark paper (2 hours) split into 10-mark long answers, 6-mark medium answers, and 3-mark short notes. AshuTeacher formats answers to match exact IGNOU word limits." },
    ],
  },
  {
    slug: "ignou-bes-121-childhood-growing-up-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-121 Childhood and Growing Up Important Questions & Solved TEE Notes",
    metaDescription:
      "Crack IGNOU B.Ed BES-121 Childhood & Growing Up! Piaget, Vygotsky, Erikson, Kohlberg, adolescence challenges, socialization & inclusive childhood TEE answers in English, Hindi & Odia.",
    heroBadge: "IGNOU B.Ed • BES-121 Core",
    h1: "IGNOU B.Ed BES-121 Childhood & Growing Up: Important Questions & Notes",
    subtitle:
      "Master child development theories (Piaget, Vygotsky, Erikson, Kohlberg, Bronfenbrenner), growth vs development, and adolescent psychology in crisp B.Ed exam formats.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-121",
    featuredChapters: [
      { title: "BES-121 Block 1: Concept of Childhood, Socialization Agencies & Growth vs Development", summary: "Heredity vs environment, cultural diversity of childhood, and developmental milestones." },
      { title: "BES-121 Block 2: Cognitive, Moral & Psychosocial Theories (Piaget, Vygotsky, Kohlberg, Erikson)", summary: "ZPD, scaffolding, stages of cognitive & moral development with classroom implications." },
      { title: "BES-121 Block 3 & 4: Growing Up in Adolescence — Identity Crisis, Peer Influence & Guidance", summary: "Adolescent stress, gender stereotypes, media impact, and teacher counseling role." },
    ],
    highlights: [
      "Tailored for IGNOU B.Ed 500-word analytical & classroom-implication answers",
      "Study seamlessly in Odia (ଓଡ଼ିଆ), Hindi (हिन्दी), Hinglish, or English",
      "Generate a Complete BES-121 Master Guess Paper PDF with Top 18 Solved Qs",
      "30 Free Study Credits on sign-in — no credit card required",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU B.Ed BES-121?", a: "Piaget vs Vygotsky cognitive theories, Erikson's psychosocial stages, Kohlberg's moral development, socialization agencies, and adolescent identity & teacher's role." },
    ],
  },
  {
    slug: "ignou-bes-122-contemporary-india-education-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-122 Contemporary India and Education Important Questions & Notes",
    metaDescription:
      "Master IGNOU B.Ed BES-122 Contemporary India & Education! NEP 2020, NCF 2005, Kothari Commission, RTE Act 2009, Constitutional Provisions, Gandhi, Tagore & Vivekananda notes.",
    heroBadge: "IGNOU B.Ed • BES-122 Core",
    h1: "IGNOU B.Ed BES-122 Contemporary India & Education: Commissions, NEP & Notes",
    subtitle:
      "Revise Indian constitutional articles on education, Kothari Commission, NPE 1986, RTE 2009, NEP 2020, and educational philosophies of Gandhi, Tagore, Dewey & Krishnamurti fast.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-122",
    featuredChapters: [
      { title: "BES-122 Block 1: Constitutional Values, RTE Act 2009, Equality, Social Justice & Marginalized Groups", summary: "Articles 21A, 29, 30, 45, 46, gender equity, and universalization of elementary education." },
      { title: "BES-122 Block 2: Educational Thinkers — Gandhi (Nai Talim), Tagore, Vivekananda, Dewey & Paulo Freire", summary: "Comparative thinker table for guaranteed 12-mark and 20-mark B.Ed essays." },
      { title: "BES-122 Block 3 & 4: Education Commissions (Radhakrishnan, Mudaliar, Kothari), NCF 2005 & NEP 2020", summary: "Chronological recommendations, SSA/RMSA, privatization debates, and teacher autonomy." },
    ],
    highlights: [
      "Ready-to-write tables comparing commissions, policies & educational philosophers",
      "Voice narration in Odia, Hindi, English, and 95+ languages",
      "1-Click Printable BES-122 Master Guess Paper PDF + AI Answer Grader (/20)",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "Is NEP 2020 and RTE 2009 important for IGNOU BES-122?", a: "Yes — Constitutional articles, RTE 2009, Kothari Commission, NCF 2005, NEP 2020, and Indian thinkers (Gandhi/Tagore) appear almost every TEE session." },
    ],
  },
  {
    slug: "ignou-bes-123-learning-and-teaching-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-123 Learning and Teaching Important Questions & Solved TEE Notes",
    metaDescription:
      "Score 70+ in IGNOU B.Ed BES-123 Learning & Teaching! Behaviourism (Skinner, Pavlov), Constructivism (Piaget, Vygotsky), Motivation, Transfer of Learning, Micro-Teaching & ICT notes.",
    heroBadge: "IGNOU B.Ed • BES-123 Core",
    h1: "IGNOU B.Ed BES-123 Learning & Teaching: Theories, Pedagogy & TEE Notes",
    subtitle:
      "Master learning theories, constructive classroom strategies, intrinsic vs extrinsic motivation, phases of teaching, reflective teaching, and ICT integration in one focused revision session.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-123",
    featuredChapters: [
      { title: "BES-123 Block 1 & 2: Learning Theories — Behaviourism (Thorndike, Pavlov, Skinner), Cognitivism & Constructivism", summary: "Classroom applications, 5E instructional model, Bruner's discovery learning & Ausubel." },
      { title: "BES-123 Block 3: Learner Diversity, Motivation, Learning Styles, Memory & Transfer of Learning", summary: "Maslow's hierarchy, Gardner's multiple intelligences, and inclusive classroom tactics." },
      { title: "BES-123 Block 4: Teaching as a Profession — Phases/Levels of Teaching, Micro-Teaching & ICT Tools", summary: "Memory/Understanding/Reflective levels, Flanders interaction, and teacher as researcher." },
    ],
    highlights: [
      "Clear theory-to-classroom-practice examples that IGNOU B.Ed examiners reward",
      "Switch instantly between English, Odia, Hindi, and Hinglish narration",
      "Complete BES-123 Master Guess Paper PDF + Mock Quiz ready in 1 click",
      "30 Free Study Credits on sign-in, no card required",
    ],
    faqs: [
      { q: "What are the highest-scoring topics in IGNOU BES-123?", a: "Constructivist classroom (5E model), Skinner vs Piaget vs Vygotsky, Levels & Phases of Teaching, Motivation strategies, and Role of Teacher as a Reflective Practitioner." },
    ],
  },
  {
    slug: "ignou-bes-124-language-across-curriculum-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-124 Language Across the Curriculum Important Questions & Notes",
    metaDescription:
      "Pass IGNOU B.Ed BES-124 Language Across the Curriculum fast! Multilingualism, Three-Language Formula, LSRW skills, reading comprehension strategies, discourse & home vs school language.",
    heroBadge: "IGNOU B.Ed • BES-124 Core",
    h1: "IGNOU B.Ed BES-124 Language Across the Curriculum: Important Questions & Notes",
    subtitle:
      "Revise multilingualism as a classroom resource, home language vs school language, LSRW skills, schema theory of reading, and writing-to-learn across science/social science classrooms.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-124",
    featuredChapters: [
      { title: "BES-124 Block 1: Nature of Language, Multilingualism in India & Three-Language Formula", summary: "Home language vs standard language, deficit theory critique, and dialect respect." },
      { title: "BES-124 Block 2: Classroom Discourse, Questioning Techniques & LSRW Integration Across Subjects", summary: "Listening, Speaking, Reading (Skimming/Scanning/SQ3R), and Process Writing stages." },
      { title: "BES-124 Block 3: Reading Comprehension in Science/Maths/Social Science & Assessing Language Skills", summary: "Expository vs narrative texts, graphic organizers, and rubric-based evaluation." },
    ],
    highlights: [
      "Concise 500-word B.Ed answer blueprints tailored to BES-124 50-mark TEE pattern",
      "Available in Odia, Hindi, English, Bengali & 95+ languages",
      "Generate a Complete BES-124 Master Guess Paper PDF in seconds",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "How is IGNOU B.Ed BES-124 evaluated?", a: "BES-124 is a 50-mark (2-hour) TEE paper focusing on multilingual classrooms, LSRW skills, classroom discourse, and reading/writing strategies across school subjects." },
    ],
  },
  {
    slug: "ignou-bes-125-understanding-disciplines-subjects-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-125 Understanding Disciplines and Subjects Important Questions & Notes",
    metaDescription:
      "Master IGNOU B.Ed BES-125 Understanding Disciplines & Subjects! Nature of knowledge, interdisciplinary vs multidisciplinary curriculum, subject framing, textbooks & NCF 2005.",
    heroBadge: "IGNOU B.Ed • BES-125 Core",
    h1: "IGNOU B.Ed BES-125 Understanding Disciplines & Subjects: Important Questions",
    subtitle:
      "Clarify epistemological foundations of school subjects, disciplinary vs interdisciplinary approaches, paradigm shifts (Kuhn), and textbook selection criteria in clean exam-ready notes.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-125",
    featuredChapters: [
      { title: "BES-125 Block 1: Nature of Knowledge, Academic Disciplines vs School Subjects & Paradigm Shifts", summary: "Paul Hirst's forms of knowledge, Thomas Kuhn, and socio-political framing of curricula." },
      { title: "BES-125 Block 2: Interdisciplinary, Multidisciplinary & Transdisciplinary Approaches in Schooling", summary: "Clear distinction tables, STEM/Social Science integration, and NCF 2005 linkage." },
      { title: "BES-125 Block 3: Curriculum Design, Textbook Evaluation Criteria & Learner-Centered Syllabus", summary: "Hidden curriculum, critical pedagogy, and textbook bias analysis for B.Ed TEE." },
    ],
    highlights: [
      "Simplifies abstract epistemology into crisp, score-maximizing B.Ed diagrams & tables",
      "Listen in Odia, Hindi, Hinglish, or English voice narration",
      "1-Click BES-125 Master Guess Paper PDF + AI Answer Evaluation (/20)",
      "30 Free Study Credits on sign-in — no card needed",
    ],
    faqs: [
      { q: "What are the top repeated questions in IGNOU BES-125?", a: "Difference between Academic Discipline & School Subject, Interdisciplinary vs Multidisciplinary approaches, Socio-historical framing of school subjects, and Criteria for evaluating school textbooks." },
    ],
  },
  {
    slug: "ignou-bes-141-pedagogy-of-science-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-141 Pedagogy of Science Important Questions, Lesson Plans & Notes",
    metaDescription:
      "Ace IGNOU B.Ed BES-141 Pedagogy of Science! Nature of Science, Bloom's Taxonomy, Inquiry/5E/Heuristic methods, Science Lab management, Lesson Planning & CCE evaluation notes.",
    heroBadge: "IGNOU B.Ed • BES-141 Science",
    h1: "IGNOU B.Ed BES-141 Pedagogy of Science: Lesson Plans, Methods & TEE Notes",
    subtitle:
      "Master scientific temper, revised Bloom's taxonomy objectives, 5E constructivist lesson plans, improvised science apparatus, and formative/summative assessment in one streamlined guide.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-141",
    featuredChapters: [
      { title: "BES-141 Block 1: Nature of Science, Scientific Method, Scientific Attitude & NCF 2005 Science Aims", summary: "Process vs product of science, validity criteria, and Bloom's cognitive objectives." },
      { title: "BES-141 Block 2: Teaching Methods — Inquiry, Discovery, Heuristic, Project, Laboratory & 5E Lesson Plan", summary: "Ready-to-write 5E Constructivist Science Lesson Plan template for guaranteed 12-mark TEE Qs." },
      { title: "BES-141 Block 3 & 4: Science Lab Organization, Improvised Apparatus, Science Clubs & CCE Assessment", summary: "Lab safety, rubrics, diagnostic testing, remedial teaching, and achievement test blueprints." },
    ],
    highlights: [
      "Includes ready-to-adapt 5E & Herbartian Science Lesson Plan formats for full marks",
      "Available in English, Odia, Hindi & 95+ languages",
      "Generate a Complete BES-141 Master Guess Paper PDF instantly",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "Does IGNOU BES-141 always ask for a lesson plan or teaching method?", a: "Yes — almost every BES-141 paper asks you to design a 5E constructivist lesson plan on a Class 8–10 science topic or compare Inquiry, Heuristic, and Project methods." },
    ],
  },
  {
    slug: "ignou-bes-144-pedagogy-of-english-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU B.Ed BES-144 Pedagogy of English Important Questions, Lesson Plans & Notes",
    metaDescription:
      "Crack IGNOU B.Ed BES-144 Pedagogy of English! CLT, Direct/Bilingual/Grammar-Translation methods, Teaching Prose, Poetry & Grammar, LSRW skills, Lesson Plans & Language Testing.",
    heroBadge: "IGNOU B.Ed • BES-144 English",
    h1: "IGNOU B.Ed BES-144 Pedagogy of English: Methods, LSRW & Lesson Plan Notes",
    subtitle:
      "Prepare Communicative Language Teaching (CLT), teaching prose/poetry/grammar, developing LSRW skills, remedial English teaching, and Class 8–10 lesson plans with crisp B.Ed structures.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BES-144",
    featuredChapters: [
      { title: "BES-144 Block 1: Role of English in India, Second Language Acquisition (Krashen) & Teaching Methods", summary: "Grammar-Translation, Direct, Audio-Lingual, Structural, and Communicative (CLT) compared." },
      { title: "BES-144 Block 2: Developing Listening, Speaking, Reading (Intensive/Extensive) & Writing Skills", summary: "Phonetics/pronunciation drills, skimming vs scanning, and process writing activities." },
      { title: "BES-144 Block 3 & 4: Teaching Prose, Poetry & Functional Grammar + Lesson Plans & Language Testing", summary: "Step-by-step Prose & Poetry lesson plan formats, rubrics, and diagnostic assessment." },
    ],
    highlights: [
      "Ready-to-write Prose, Poetry & Grammar B.Ed lesson plan outlines",
      "Explained clearly in English, Odia, Hindi, or Hinglish narration",
      "1-Click Printable BES-144 Master Guess Paper PDF + AI Answer Grader (/20)",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU BES-144?", a: "Communicative Language Teaching (CLT) vs Grammar-Translation, Krashen's Monitor Model, Teaching Poetry vs Prose, Developing Reading/Writing skills, and Designing an English Lesson Plan." },
    ],
  },
  {
    slug: "ignou-begae-182-english-communication-skills-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEGAE-182 English Communication Skills Important Questions, Dialogues & Solved Notes",
    metaDescription:
      "Pass IGNOU Compulsory AECC BEGAE-182 English Communication Skills! Barriers to communication, verbal/non-verbal cues, group discussions, presentations, formal letters, reports & reading strategies.",
    heroBadge: "IGNOU Compulsory AECC • BEGAE-182",
    h1: "IGNOU BEGAE-182 English Communication Skills: Important Questions & Formats",
    subtitle:
      "One of IGNOU's highest-enrolled compulsory UG papers (BAG, BCOMG, BSCG). Revise communication models, barriers, formal letters, meeting minutes, presentations & reading skills in one night.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BEGAE-182",
    featuredChapters: [
      { title: "BEGAE-182 Block 1: Understanding Communication — Process, Verbal vs Non-Verbal, Barriers & Macro Functions", summary: "7 Cs of communication, kinesics/proxemics, and overcoming semantic/psychological barriers." },
      { title: "BEGAE-182 Block 2: Listening, Speaking, Group Discussions (GD), Interviews & Effective Presentations", summary: "GD dos/don'ts, visual aids, body language, and formal conversation dialogues." },
      { title: "BEGAE-182 Block 3: Reading Comprehension (SQ3R, Skimming/Scanning) & Formal Writing Formats", summary: "Official letters, job applications, CVs, memos, reports, and essay structure." },
    ],
    highlights: [
      "Covers all 3 BEGAE-182 blocks with exact 50-mark TEE writing formats",
      "Understand every concept effortlessly in Hindi, Hinglish, Odia, or English",
      "Generate a Complete BEGAE-182 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "How many marks is IGNOU BEGAE-182 and what always comes in the exam?", a: "BEGAE-182 is a 50-mark (2-hour) paper. Barriers to communication, Non-verbal communication, Group Discussion/Presentation tips, Dialogue writing, and Formal Letter/Report writing appear almost every session." },
    ],
  },
  {
    slug: "ignou-bhdae-182-hindi-bhasha-sampreshan-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BHDAE-182 हिंदी भाषा और संप्रेषण (Hindi Bhasha aur Sampreshan) Important Questions & Notes",
    metaDescription:
      "IGNOU Compulsory AECC BHDAE-182 हिंदी भाषा और संप्रेषण के सबसे महत्वपूर्ण प्रश्न और नोट्स! संप्रेषण के प्रकार, मौखिक/लिखित संप्रेषण, भाषा के विविध रूप, पल्लवन, संक्षेपण और पत्र लेखन।",
    heroBadge: "IGNOU Compulsory Hindi AECC • BHDAE-182",
    h1: "IGNOU BHDAE-182 हिंदी भाषा और संप्रेषण: महत्वपूर्ण प्रश्न एवं 1-नाइट नोट्स",
    subtitle:
      "IGNOU BAG/BCOMG/BSCG के अनिवार्य हिंदी पेपर BHDAE-182 की पूरी तैयारी — संप्रेषण की अवधारणा, हिंदी ध्वनि/वाक्य रचना, संक्षेपण, पल्लवन और संवाद लेखन आसान हिंदी वॉइस ब्लैकबोर्ड पर।",
    defaultLanguage: "hi-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BHDAE-182",
    featuredChapters: [
      { title: "BHDAE-182 खंड 1: संप्रेषण की अवधारणा, प्रक्रिया, तत्व, प्रकार (मौखिक/लिखित/आंगिक) और बाधाएं", summary: "संप्रेषण के मॉडल, प्रभावी संप्रेषण के गुण और सामाजिक/सांस्कृतिक संदर्भ।" },
      { title: "BHDAE-182 खंड 2: हिंदी भाषा का स्वरूप, वर्ण/ध्वनि व्यवस्था, शब्द-निर्माण और वाक्य रचना", summary: "स्वर-व्यंजन वर्गीकरण, संज्ञा-सर्वनाम, कारक, काल और शुद्ध वाक्य संरचना।" },
      { title: "BHDAE-182 खंड 3: लेखन कौशल — संक्षेपण, पल्लवन, प्रतिवेदन, संवाद लेखन और औपचारिक पत्र", summary: "परीक्षा में पूरे अंक दिलाने वाले उदाहरण और प्रारूप (Templates)।" },
    ],
    highlights: [
      "शुद्ध देवनागरी हिंदी में पॉइंट-वाइज मॉडल उत्तर और वॉइस लेक्चर",
      "पिछले वर्षों के BHDAE-182 प्रश्न-पत्र PDF अपलोड कर तुरंत हल पाएं",
      "1-क्लिक में संपूर्ण BHDAE-182 Master Guess Paper PDF तैयार करें",
      "साइन-अप पर 30 Free Study Credits — कोई कार्ड नहीं",
    ],
    faqs: [
      { q: "IGNOU BHDAE-182 में सबसे ज़्यादा कौन से प्रश्न पूछे जाते हैं?", a: "संप्रेषण की परिभाषा व तत्व, मौखिक बनाम लिखित संप्रेषण, संप्रेषण की बाधाएं, हिंदी ध्वनि व्यवस्था, संक्षेपण और पल्लवन के नियम लगभग हर परीक्षा में आते हैं।" },
    ],
  },
  {
    slug: "ignou-begla-136-english-at-the-workplace-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BEGLA-136 English at the Workplace Important Questions, CV, Emails & Solved Papers",
    metaDescription:
      "Score high in IGNOU BEGLA-136 English at the Workplace! Job applications, CVs, interview dialogues, workplace emails, presentations, meeting minutes & business grammar solved.",
    heroBadge: "IGNOU UG English • BEGLA-136",
    h1: "IGNOU BEGLA-136 English at the Workplace: CV, Emails, Presentations & Notes",
    subtitle:
      "Master professional CV & cover letter formats, workplace etiquette, job interview Q&A, business emails, meeting agendas, and workplace grammar drills for full IGNOU TEE marks.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BEGLA-136",
    featuredChapters: [
      { title: "BEGLA-136 Block 1 & 2: Exploring the Job Market — Resume/CV Writing, Cover Letters & Interview Dialogues", summary: "Full-marks resume layouts, STAR interview answers, and polite workplace requests." },
      { title: "BEGLA-136 Block 3: Workplace Communication — Business Emails, Memos, Agendas & Minutes of Meeting", summary: "Ready-to-copy templates for 10-mark and 15-mark workplace writing tasks." },
      { title: "BEGLA-136 Block 4: Business Presentations, Customer Handling & Workplace Grammar (Active/Passive, Modals)", summary: "Signposting phrases, polite tone transformations, and past TEE grammar exercises." },
    ],
    highlights: [
      "Exact scoring templates for CVs, emails, memos, agendas & presentations",
      "Clear voice explanations in English, Hindi, Hinglish, or Odia",
      "Generate a Complete BEGLA-136 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on signup — zero card required",
    ],
    faqs: [
      { q: "What writing formats must I memorize for IGNOU BEGLA-136?", a: "CV/Resume, Job Application Cover Letter, Formal Workplace Email, Presentation Outline, and Job Interview Dialogue — all covered with solved samples on AshuTeacher." },
    ],
  },
  {
    slug: "ignou-meg-02-british-drama-important-questions-rtc-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA English MEG-02 British Drama Important Questions, RTC & Critical Essays",
    metaDescription:
      "Master IGNOU MEG-02 British Drama! Doctor Faustus, Hamlet, A Midsummer Night's Dream, The Alchemist, Playboy of the Western World, Pygmalion, Murder in the Cathedral & Look Back in Anger.",
    heroBadge: "IGNOU MA English • MEG-02 Core",
    h1: "IGNOU MEG-02 British Drama: RTC Keys, Character Studies & 20-Mark Essays",
    subtitle:
      "Crack every MEG-02 compulsory Reference-to-Context (RTC) dialogue and 20-mark drama essay across Marlowe, Shakespeare, Jonson, Synge, Shaw, Eliot, Beckett, and Osborne.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MEG-02",
    featuredChapters: [
      { title: "MEG-02 Renaissance Drama: Marlowe's Doctor Faustus, Shakespeare's Hamlet & Midsummer Night's Dream", summary: "Tragic flaw, Renaissance humanism, soliloquies, and guaranteed RTC cues." },
      { title: "MEG-02 Comedy & Irish Revival: Ben Jonson's The Alchemist, Synge's Playboy & Shaw's Pygmalion", summary: "Comedy of humours, class critique, phonetic satire, and character arcs." },
      { title: "MEG-02 Modern & Absurd Drama: Eliot's Murder in the Cathedral, Osborne's Look Back in Anger & Beckett's Godot", summary: "Theatre of the Absurd, Angry Young Man, verse drama, and 20-mark critical essays." },
    ],
    highlights: [
      "Fast RTC dialogue identification sheet covering all 9 MEG-02 plays",
      "Ready-to-write 20-mark essays with quotable lines & critical perspectives",
      "Listen in English, Hindi, or Odia while revising late at night",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "Which plays are safest to focus on for IGNOU MEG-02?", a: "Doctor Faustus, Hamlet, The Alchemist, Pygmalion, Waiting for Godot, and Look Back in Anger give the highest coverage for both RTC and 20-mark essays." },
    ],
  },
  {
    slug: "ignou-meg-03-british-novel-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA English MEG-03 British Novel Important Questions, Themes & Critical Notes",
    metaDescription:
      "Ace IGNOU MA English MEG-03 British Novel! Tom Jones, Pride and Prejudice, Wuthering Heights, Great Expectations, Middlemarch, Heart of Darkness, A Portrait of the Artist & A Passage to India.",
    heroBadge: "IGNOU MA English • MEG-03 Core",
    h1: "IGNOU MEG-03 British Novel: Plot, Narrative Technique & 20-Mark TEE Essays",
    subtitle:
      "Master all 9 prescribed MEG-03 novels — Fielding, Jane Austen, Emily Brontë, Dickens, George Eliot, Conrad, Joyce, Forster & Spark — with crisp thematic frameworks and textual quotes.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MEG-03",
    featuredChapters: [
      { title: "MEG-03 18th & Early 19th Century: Tom Jones, Pride and Prejudice & Wuthering Heights", summary: "Comic epic in prose, irony & marriage market, Gothic passion, and framed narration." },
      { title: "MEG-03 Victorian Realism: Dickens' Great Expectations & George Eliot's Middlemarch", summary: "Bildungsroman, class guilt, provincial realism, and feminist critique." },
      { title: "MEG-03 Modernist & Colonial Fiction: Heart of Darkness, Portrait of the Artist, Passage to India & Prime of Miss Jean Brodie", summary: "Stream of consciousness, colonial critique, epiphany, and unreliable perspectives." },
    ],
    highlights: [
      "Structured 20-mark university essays with critical quotes & historical context",
      "Understand dense modernist novels calmly in Hindi, Odia, or English",
      "AI Examiner mode scores your handwritten MEG-03 essays out of /20",
      "30 Free Study Credits on signup — no credit card required",
    ],
    faqs: [
      { q: "How many novels should I prepare deeply for IGNOU MEG-03?", a: "Preparing 6 core novels deeply (Tom Jones, Pride and Prejudice, Wuthering Heights, Great Expectations, Heart of Darkness, A Passage to India) safely covers your 5 required TEE questions." },
    ],
  },
  {
    slug: "ignou-meg-04-aspects-of-language-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MA English MEG-04 Aspects of Language Important Questions, Phonetics & Syntax Notes",
    metaDescription:
      "Crack IGNOU MA English MEG-04 Aspects of Language! Phonetics & IPA transcription, Morphology, Syntax/IC Analysis, Sociolinguistics, Indian English, Language Planning & Stylistics.",
    heroBadge: "IGNOU MA English • MEG-04 Linguistics",
    h1: "IGNOU MEG-04 Aspects of Language: Phonetics, Morphology, Syntax & TEE Notes",
    subtitle:
      "MEG-04 is one of the highest-scoring MA English papers once you master IPA phonetic symbols, morphemes, phrase-structure trees, bilingualism, and Indian English features.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MEG-04",
    featuredChapters: [
      { title: "MEG-04 Phonetics & Phonology: Speech Organs, Consonants/Vowels, Stress, Intonation & IPA Transcription", summary: "Place/manner of articulation tables, syllable structure, and minimal pairs." },
      { title: "MEG-04 Morphology & Syntax: Free/Bound Morphemes, Word Formation, IC Analysis & Transformational Grammar", summary: "Chomsky's deep vs surface structure, inflection vs derivation, and tree diagrams." },
      { title: "MEG-04 Sociolinguistics & Varieties: Pidgins/Creoles, Bilingualism, Indian English & Language Planning", summary: "Code-switching, Standard English debate, Sapir-Whorf, and stylistics." },
    ],
    highlights: [
      "Clean consonant/vowel articulation tables and syntax diagrams for top marks",
      "Step-by-step IPA transcription & morphology practice on a voice blackboard",
      "Generate a Complete MEG-04 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "Is MEG-04 harder or more scoring than literature papers?", a: "MEG-04 is very scoring because linguistics answers (Phonetics tables, Morphology rules, Bilingualism, Indian English) are objective and diagram-rich." },
    ],
  },
  {
    slug: "ignou-bpsc-132-indian-government-politics-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BAG BPSC-132 Indian Government and Politics Important Questions & Notes",
    metaDescription:
      "Master IGNOU BAG BPSC-132 Indian Government & Politics! Fundamental Rights, DPSP, Parliament, Supreme Court, Federalism, Caste, Gender, Secularism, Party System & Social Movements.",
    heroBadge: "IGNOU BAG Pol Science • BPSC-132",
    h1: "IGNOU BPSC-132 Indian Government & Politics: Articles, Institutions & Notes",
    subtitle:
      "Revise the Indian Constitution, Fundamental Rights vs DPSP, Prime Minister & Parliament, Judicial Review, Centre-State relations, and caste/gender/secularism debates in Hindi, English, or Odia.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BPSC-132",
    featuredChapters: [
      { title: "BPSC-132 Constitutional Framework: Approaches to Indian Politics, Fundamental Rights & DPSP", summary: "Liberal vs Marxist vs Gandhian perspectives, Articles 12–51, and Basic Structure." },
      { title: "BPSC-132 Institutions: Legislature (Parliament), Executive (President/PM), Judiciary & Federalism", summary: "Judicial activism, coalition politics, Sarkaria Commission, and Article 356." },
      { title: "BPSC-132 Social Dynamics: Caste, Class, Gender, Religion/Secularism, Party System & Social Movements", summary: "Chipko, Narmada Bachao, Dalit & Women's movements, and regional parties." },
    ],
    highlights: [
      "Article-backed 20-mark & 10-mark answers structured for IGNOU TEE",
      "Study in Hindi (हिन्दी), Odia (ଓଡ଼ିଆ), English, or Hinglish",
      "1-Click Printable BPSC-132 Master Guess Paper PDF + Mock Quiz",
      "30 Free Study Credits on sign-in — no card required",
    ],
    faqs: [
      { q: "Can I revise IGNOU BPSC-132 in Hindi or Odia?", a: "Yes! Switch the language selector to Hindi or Odia for full native-script constitutional notes and voice lessons." },
    ],
  },
  {
    slug: "ignou-bsoc-102-sociology-of-india-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BSOC-102 Sociology of India-I Important Questions & Solved TEE Notes",
    metaDescription:
      "Ace IGNOU BSOC-102 Sociology of India! Colonial discourse, Caste & Varna (M.N. Srinivas, Dumont, Ambedkar), Tribes, Village Studies, Kinship, Family, Marriage & Agrarian Classes.",
    heroBadge: "IGNOU BA Sociology • BSOC-102",
    h1: "IGNOU BSOC-102 Sociology of India: Caste, Tribes, Village & Kinship Notes",
    subtitle:
      "Master M.N. Srinivas' Sanskritization & Dominant Caste, Louis Dumont's Homo Hierarchicus, Ambedkar's caste critique, tribal integration debates, and Indian family/kinship systems.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU BSOC-102",
    featuredChapters: [
      { title: "BSOC-102 Block 1: India as an Object of Study — Colonial, Nationalist & Subaltern Perspectives", summary: "Orientalism, Indological view (Ghurye), fieldwork view (Srinivas), and Dalit critique." },
      { title: "BSOC-102 Block 2: Social Institutions — Caste & Varna, Dominant Caste, Sanskritization & Tribes", summary: "Ambedkar vs Gandhi, Verrier Elwin vs Ghurye tribal debate, and agrarian classes." },
      { title: "BSOC-102 Block 3: Village India, Joint vs Nuclear Family, Marriage & Kinship (North vs South India)", summary: "Irawati Karve's kinship zones, village self-sufficiency myth, and changing family forms." },
    ],
    highlights: [
      "Must-cite Indian sociologists (Srinivas, Ghurye, Karve, Beteille, Dumont, Ambedkar)",
      "Voice narration in English, Hindi, Odia & 95+ languages",
      "Generate a Complete BSOC-102 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on sign-in — no credit card required",
    ],
    faqs: [
      { q: "What are the top repeated questions in IGNOU BSOC-102?", a: "Colonial discourse on Indian society, Varna vs Caste, M.N. Srinivas on Sanskritization & Village Studies, North vs South Indian Kinship (Irawati Karve), and Tribal integration." },
    ],
  },
  {
    slug: "ignou-mpc-006-statistics-in-psychology-solved-numericals",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MAPC MPC-006 Statistics in Psychology Solved Numericals, Formulas & TEE Guide",
    metaDescription:
      "Clear IGNOU MA Psychology MPC-006 Statistics! Step-by-step solved numericals for Mean/SD, Pearson r, Spearman rho, t-test, One-Way ANOVA, Chi-Square, Mann-Whitney U & Kruskal-Wallis.",
    heroBadge: "IGNOU MA Psychology • High-Backlog Stats",
    h1: "IGNOU MPC-006 Statistics in Psychology: Step-by-Step Solved Numericals",
    subtitle:
      "MPC-006 is the #1 backlog paper for IGNOU MAPC learners. Watch every parametric & non-parametric test (t-test, ANOVA, Chi-Square, Mann-Whitney U, Wilcoxon, Spearman) solved line-by-line in LaTeX.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MPC-006",
    featuredChapters: [
      { title: "MPC-006 Block 1: Parametric vs Non-Parametric Statistics, Normal Probability Curve & Correlation (Pearson r, Spearman rho)", summary: "Step-by-step rank-order and product-moment correlation tables with interpretation." },
      { title: "MPC-006 Block 2: Hypothesis Testing — Independent/Paired t-test, One-Way & Two-Way ANOVA", summary: "Worked Sum of Squares (SSB, SSW), F-ratio tables, and degrees of freedom rules." },
      { title: "MPC-006 Block 3 & 4: Non-Parametric Tests — Chi-Square, Mann-Whitney U, Kruskal-Wallis & Kendall's Tau", summary: "Guaranteed 10-mark non-parametric calculations solved cleanly for non-math learners." },
    ],
    highlights: [
      "Designed for psychology students without a math background — zero skipped steps",
      "Upload any previous-year MPC-006 question paper PDF for complete worked tables",
      "1-Click Printable MPC-006 Complete Formula & Solved Guess Paper PDF",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "Which numericals almost always appear in IGNOU MPC-006?", a: "One-Way ANOVA, Pearson r / Spearman rho correlation, Independent t-test, Chi-Square test of independence, and Mann-Whitney U / Kruskal-Wallis test." },
    ],
  },
  {
    slug: "ignou-dece-02-child-health-nutrition-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU DECE-02 Child Health and Nutrition Important Questions & Notes (English/Hindi/Odia)",
    metaDescription:
      "Revise IGNOU DECE-02 Child Health & Nutrition fast! Balanced diet, macronutrients, vitamins/deficiency diseases (PEM, Anaemia, Vitamin A), Immunization schedule, ORS & ICDS notes.",
    heroBadge: "IGNOU Diploma • DECE-02 Core",
    h1: "IGNOU DECE-02 Child Health & Nutrition: Important Questions & Revision Notes",
    subtitle:
      "Master maternal & infant nutrition, breastfeeding & weaning, PEM (Kwashiorkor vs Marasmus), immunization schedules, growth monitoring charts, and common childhood illnesses in English, Hindi, or Odia.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "IGNOU DECE-02",
    featuredChapters: [
      { title: "DECE-02 Block 1 & 2: Concept of Health, Nutrients (Carbs, Proteins, Vitamins, Minerals) & Balanced Diet Planning", summary: "Food groups, meal planning for preschoolers, and pregnancy/lactation nutrition." },
      { title: "DECE-02 Block 3 & 4: Malnutrition & Deficiency Diseases — PEM (Kwashiorkor/Marasmus), Anaemia, Vitamin A & Iodine", summary: "Symptoms, clinical signs, prevention, and ICDS supplementary nutrition." },
      { title: "DECE-02 Block 5–7: National Immunization Schedule, Growth Charts, Diarrhoea/ORS & Common Childhood Infections", summary: "Exact vaccination timeline table and home-care management for full TEE marks." },
    ],
    highlights: [
      "Clean nutrient, deficiency & vaccination tables easy to memorize before exams",
      "Listen in clear Odia (ଓଡ଼ିଆ), Hindi (हिन्दी), or English on mobile",
      "1-Click Printable DECE-02 Master Guess Paper PDF + MCQ Practice",
      "30 Free Study Credits on signup — no card required",
    ],
    faqs: [
      { q: "What are the most repeated questions in IGNOU DECE-02?", a: "Kwashiorkor vs Marasmus (PEM), Iron-deficiency Anaemia & Vitamin A deficiency, Importance of Breastfeeding & Complementary Feeding, Immunization Schedule, and Diarrhoea/ORS management." },
    ],
  },
  {
    slug: "ignou-blie-229-ict-in-libraries-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU BLIS BLIE-229 ICT in Libraries Important Questions, Koha, DSpace & TEE Notes",
    metaDescription:
      "Master IGNOU BLIS BLIE-229 ICT in Libraries! Library Automation (Koha, SOUL), Digital Libraries (DSpace, Greenstone), MARC 21, Dublin Core, Barcode/RFID & Web 2.0 Library Services.",
    heroBadge: "IGNOU BLIS • BLIE-229 Core",
    h1: "IGNOU BLIS BLIE-229 ICT in Libraries: Koha, DSpace, MARC 21 & TEE Notes",
    subtitle:
      "Revise library automation workflows, open-source ILS (Koha), institutional repositories (DSpace), bibliographic standards (MARC 21, ISO 2709, Dublin Core), and RFID/Web 2.0 services fast.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU BLIE-229",
    featuredChapters: [
      { title: "BLIE-229 Block 1: Library Automation — Planning, Acquisition, Cataloguing, Circulation & Serials Control", summary: "Housekeeping modules, retrospective conversion, and Barcode vs RFID technologies." },
      { title: "BLIE-229 Block 2: Library Software (Koha, SOUL, NewGenLib) & Standards (MARC 21, Z39.50, Dublin Core)", summary: "Open-source vs proprietary ILS, metadata schemas, and interoperability protocols." },
      { title: "BLIE-229 Block 3 & 4: Digital Libraries (DSpace, Greenstone), OAI-PMH, Library 2.0 & Institutional Repositories", summary: "Digitization workflow, copyright/open-access issues, and cloud library services." },
    ],
    highlights: [
      "Covers both theory and practical Koha/DSpace/MARC 21 exam questions",
      "Explained clearly in English, Hindi, Odia & 95+ languages",
      "Generate a Complete BLIE-229 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on sign-in, no credit card needed",
    ],
    faqs: [
      { q: "What topics are repeated most in IGNOU BLIE-229?", a: "Library automation housekeeping modules, Koha ILS features, DSpace digital repository architecture, MARC 21 vs Dublin Core, Barcode/RFID, and Library 2.0 tools." },
    ],
  },
  {
    slug: "ignou-mmpc-002-human-resource-management-important-questions",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-002 Human Resource Management Important Questions & Case Notes",
    metaDescription:
      "Crack IGNOU MBA MMPC-002 Human Resource Management! HRP, Job Analysis, Recruitment & Selection, Training & Development, Performance Appraisal (360-degree, BARS), Compensation & Industrial Relations.",
    heroBadge: "IGNOU MBA • MMPC-002 Sem 1 Core",
    h1: "IGNOU MBA MMPC-002 Human Resource Management: Frameworks & TEE Notes",
    subtitle:
      "Master HR Planning, recruitment/selection funnels, Kirkpatrick training evaluation, performance appraisal methods, job evaluation, and collective bargaining with corporate case examples.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-002",
    featuredChapters: [
      { title: "MMPC-002 Block 1 & 2: Strategic HRM, HR Planning, Job Analysis/Design, Recruitment & Selection", summary: "Job description vs specification, selection tests, interviews, and onboarding." },
      { title: "MMPC-002 Block 3: Training & Development, Career Planning & Performance Appraisal (MBO, BARS, 360°)", summary: "Training needs analysis, appraisal biases, and talent retention frameworks." },
      { title: "MMPC-002 Block 4: Compensation, Job Evaluation, Employee Welfare, Industrial Relations & Grievance Handling", summary: "Wage theories, collective bargaining, trade unions, and modern HR analytics." },
    ],
    highlights: [
      "Executive MBA-level 20-mark essays with corporate diagrams & HR case studies",
      "Listen in English, Hindi, or Odia while commuting or revising at night",
      "1-Click Printable MMPC-002 Master Guess Paper PDF + Viva Practice",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "What are the most expected questions in IGNOU MMPC-002?", a: "HR Planning process, Job Analysis vs Job Evaluation, Recruitment & Selection methods, Performance Appraisal techniques (360-degree, BARS, MBO), Training evaluation, and Collective Bargaining." },
    ],
  },
  {
    slug: "ignou-mmpc-003-business-environment-important-questions-notes",
    category: "IGNOU & Distance Learning",
    title: "IGNOU MBA MMPC-003 Business Environment Important Questions & Solved TEE Notes",
    metaDescription:
      "Ace IGNOU MBA MMPC-003 Business Environment! PESTLE/SWOT scanning, Fiscal & Monetary Policy (RBI), Economic Reforms (LPG 1991), SEBI, Competition Act, WTO, FDI & Balance of Payments.",
    heroBadge: "IGNOU MBA • MMPC-003 Sem 1 Core",
    h1: "IGNOU MBA MMPC-003 Business Environment: Policy, Economy & TEE Notes",
    subtitle:
      "Revise macro-environmental scanning, Indian economic reforms, RBI monetary policy tools, SEBI & capital markets, CSR, FDI, and WTO global trade frameworks in crisp MBA structures.",
    defaultLanguage: "en-IN",
    defaultLevel: "Advanced",
    subjectLabel: "IGNOU MMPC-003",
    featuredChapters: [
      { title: "MMPC-003 Block 1: Environmental Scanning (PESTLE/ETOP), Socio-Cultural Factors & Corporate Social Responsibility", summary: "Internal vs external business environment, business ethics, and corporate governance." },
      { title: "MMPC-003 Block 2 & 3: Economic Reforms (1991 LPG), Fiscal Policy, RBI Monetary Policy & Financial Markets (SEBI)", summary: "Repo/CRR/SLR tools, GST, Competition Act 2002, and MSME/Startup policy." },
      { title: "MMPC-003 Block 4: Global Environment — Balance of Payments (BoP), FDI/FPI, EXIM Policy & WTO Agreements", summary: "TRIPS/TRIMS/GATS, multinational corporations, and India's global trade trends." },
    ],
    highlights: [
      "Structured MBA frameworks linking theory with current Indian economic policies",
      "Available in English, Hindi, Hinglish, and Odia narration",
      "Generate a Complete MMPC-003 Master Guess Paper PDF in 1 click",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "Which chapters carry the most marks in IGNOU MMPC-003?", a: "Environmental scanning (PESTLE), Economic Reforms & Industrial Policy, Fiscal vs Monetary Policy (RBI), Financial Markets/SEBI, Balance of Payments & FDI, and WTO." },
    ],
  },
  {
    slug: "cbse-class-12-physics-important-derivations-numericals-board-exam",
    category: "School & Boards",
    title: "CBSE Class 12 Physics Important Derivations, Formulas & Solved Board Numericals (2027)",
    metaDescription:
      "Score 95+ in CBSE Class 12 Physics Board Exam! All 14 NCERT chapters — Gauss Law, Kirchhoff, Moving Coil Galvanometer, AC Circuits, Ray/Wave Optics, Dual Nature & Semiconductors solved in LaTeX.",
    heroBadge: "CBSE Class 12 Boards • Physics Solver",
    h1: "CBSE Class 12 Physics: Top Derivations, Numericals & 1-Night Board Revision",
    subtitle:
      "Master every guaranteed 3-mark and 5-mark CBSE Class 12 Physics derivation, ray diagram, and NCERT numerical step-by-step on an interactive LaTeX Voice Blackboard in English, Hindi, or Hinglish.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE 12 Physics",
    featuredChapters: [
      { title: "Class 12 Electrostatics & Current Electricity: Gauss's Law, Dipole Torque, Kirchhoff's Laws & Wheatstone Bridge", summary: "Guaranteed board derivations + capacitor & circuit numericals in crisp LaTeX." },
      { title: "Class 12 Magnetism, EMI & AC Circuits: Biot-Savart, Moving Coil Galvanometer, Transformer & LCR Resonance", summary: "Phasor diagrams, impedance triangles, and step-by-step 5-mark proofs." },
      { title: "Class 12 Optics & Modern Physics: Lens Maker's Formula, YDSE, Bohr Model & P-N Junction Rectifier", summary: "High-weightage ray/wave optics derivations and semiconductor circuit diagrams." },
    ],
    highlights: [
      "Every CBSE Class 12 derivation written step-by-step in clean LaTeX equations",
      "Upload any pre-board or sample paper photo/PDF for instant step-by-step marking-scheme solutions",
      "Generate a Complete Class 12 Physics Master Guess Paper & All-Formulas PDF",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Does AshuTeacher cover all 5-mark CBSE Class 12 Physics derivations?", a: "Yes — Gauss's Law applications, Moving Coil Galvanometer, Transformer, LCR Circuit, Lens Maker's Formula, Prism Formula, Compound Microscope/Telescope, YDSE, and Full-Wave Rectifier." },
    ],
  },
  {
    slug: "cbse-class-12-chemistry-organic-named-reactions-important-questions",
    category: "School & Boards",
    title: "CBSE Class 12 Chemistry Named Reactions, Conversions & Important Board Questions (2027)",
    metaDescription:
      "Ace CBSE Class 12 Chemistry Board Exam! All Organic Named Reactions (Aldol, Cannizzaro, Reimer-Tiemann, Gabriel, Hoffmann), Conversions, Electrochemistry (Nernst), Kinetics & Coordination Compounds.",
    heroBadge: "CBSE Class 12 Boards • Chemistry Hub",
    h1: "CBSE Class 12 Chemistry: Named Reactions, Organic Conversions & Numericals",
    subtitle:
      "Conquer Organic Chemistry conversions, chemical distinction tests (Tollens, Fehling, Hinsberg, Iodoform), Nernst equation numericals, and CFT/VBT coordination compounds on a live Voice Blackboard.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE 12 Chemistry",
    featuredChapters: [
      { title: "Class 12 Physical Chemistry: Solutions (Colligative), Electrochemistry (Nernst) & First-Order Chemical Kinetics", summary: "Formula sheet + guaranteed 3-mark board numericals solved step-by-step." },
      { title: "Class 12 Inorganic Chemistry: d & f Block Reasoning Questions + Coordination Compounds (IUPAC, VBT, CFT)", summary: "Lanthanoid contraction, KMnO4/K2Cr2O7 reactions, hybridization & crystal field splitting." },
      { title: "Class 12 Organic Chemistry: All 25 NCERT Named Reactions, Distinguishing Tests & Multi-Step Conversions", summary: "Aldol, Cannizzaro, Kolbe, Reimer-Tiemann, HVZ, Gabriel Phthalimide, and Carbylamine." },
    ],
    highlights: [
      "Complete 1-page NCERT Named Reactions & Distinction Tests Cheat Sheet",
      "Snap a photo of any tough organic conversion or pre-board question for instant solution",
      "Switch explanations to Hinglish, Hindi, Odia, or English voice narration",
      "30 Free Study Credits on sign-in, no card needed",
    ],
    faqs: [
      { q: "How can I revise Class 12 Organic Chemistry in 2 days before boards?", a: "Use AshuTeacher to generate a Master Named-Reactions & Distinction-Tests PDF, then drill 15 high-frequency multi-step NCERT conversions interactively." },
    ],
  },
  {
    slug: "cbse-class-12-accountancy-solved-questions-ratios-cash-flow-board",
    category: "School & Boards",
    title: "CBSE Class 12 Accountancy Solved Questions: Partnership, Shares, Ratios & Cash Flow (2027)",
    metaDescription:
      "Score 95+ in CBSE Class 12 Accountancy Board Exam! Partnership Admission/Retirement/Dissolution, Issue & Forfeiture of Shares, Accounting Ratios & Cash Flow Statement (AS-3) solved step-by-step.",
    heroBadge: "CBSE Class 12 Commerce • Accountancy",
    h1: "CBSE Class 12 Accountancy: Journal Entries, Shares, Ratios & Cash Flow Solved",
    subtitle:
      "Master Revaluation & Partner Capital Accounts, Pro-Rata Share Allotment & Forfeiture journal entries, Comparative/Common-Size statements, and AS-3 Cash Flow working notes clearly.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE 12 Accountancy",
    featuredChapters: [
      { title: "Class 12 Partnership Accounting: Goodwill, Admission, Retirement/Death & Dissolution of Firm", summary: "Sacrificing/gaining ratio, hidden goodwill, Revaluation A/c, and Realisation A/c." },
      { title: "Class 12 Company Accounts: Issue of Shares (Pro-Rata), Forfeiture & Reissue + Issue of Debentures", summary: "Step-by-step Calls-in-Arrears, Capital Reserve working notes, and collateral security." },
      { title: "Class 12 Financial Statement Analysis: Accounting Ratios & Cash Flow Statement (Operating/Investing/Financing)", summary: "Provision for Tax & Fixed Asset working notes formatted for full CBSE 6-mark questions." },
    ],
    highlights: [
      "Neatly formatted Journal Entries, Ledger Tables & CBSE Marking-Scheme Working Notes",
      "Upload any pre-board Accountancy paper photo/PDF for complete worked solutions",
      "Voice explanations in Hinglish, Hindi, English, or Odia",
      "30 Free Study Credits on signup — zero credit card required",
    ],
    faqs: [
      { q: "Does AshuTeacher show step-by-step Capital Reserve and Cash Flow working notes?", a: "Yes — every pro-rata share forfeiture and AS-3 Cash Flow question includes full working notes so you never lose step-marking in CBSE Boards." },
    ],
  },
  {
    slug: "cbse-class-10-maths-standard-important-questions-formula-sheet",
    category: "School & Boards",
    title: "CBSE Class 10 Maths (Standard & Basic) Important Questions, Formulas & Solved Proofs (2027)",
    metaDescription:
      "Crack CBSE Class 10 Maths Board Exam! Real Numbers, Polynomials, Quadratic Equations, AP, Triangles (BPT), Trigonometry Identities, Heights & Distances, Surface Areas, Statistics & Probability.",
    heroBadge: "CBSE Class 10 Boards • Maths Solver",
    h1: "CBSE Class 10 Maths: Important Questions, Theorems & All-Chapter Formulas",
    subtitle:
      "Watch BPT (Thales Theorem), Trigonometric Identity proofs, Quadratic word problems, AP sums, Median/Mode tables, and Case-Study questions solved clearly in LaTeX with voice narration.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE 10 Maths",
    featuredChapters: [
      { title: "Class 10 Algebra: Irrationality Proofs, Linear Equations, Quadratic Word Problems & Arithmetic Progressions", summary: "Guaranteed 3-mark and 5-mark board word problems solved step-by-step." },
      { title: "Class 10 Geometry & Trigonometry: BPT Theorem, Circles Tangents, Trig Identities & Heights & Distances", summary: "Exact NCERT board theorem proofs + angle-of-elevation diagram walkthroughs." },
      { title: "Class 10 Mensuration, Statistics & Probability: Combination of Solids, Missing Frequency Median & Dice/Cards", summary: "Zero-mistake calculation tables and CBSE case-study practice questions." },
    ],
    highlights: [
      "Every single algebra step and proof rendered in crystal-clear LaTeX math",
      "Snap a photo of any tough NCERT Exemplar or pre-board question for step-by-step hints or solutions",
      "1-Click Printable Class 10 Maths Master Guess Paper & Formula Sheet PDF",
      "30 Free Study Credits on sign-in, no card required",
    ],
    faqs: [
      { q: "Can students use Socratic Mode to practice Class 10 Maths without spoiling answers?", a: "Yes! Turn on Socratic 'Guide Me' Mode so AshuTeacher gives progressive hints and lets the student solve each equation step themselves." },
    ],
  },
  {
    slug: "cbse-class-10-science-important-questions-diagrams-notes",
    category: "School & Boards",
    title: "CBSE Class 10 Science Important Questions, Reactions, Ray Diagrams & NCERT Notes (2027)",
    metaDescription:
      "Score 95+ in CBSE Class 10 Science Board Exam! Chemical Equations, Acids-Bases-Salts, Carbon Compounds, Life Processes, Control & Coordination, Heredity, Light Ray Diagrams & Electricity.",
    heroBadge: "CBSE Class 10 Boards • Science Hub",
    h1: "CBSE Class 10 Science: Balanced Reactions, Ray Diagrams & NCERT Board Notes",
    subtitle:
      "Revise all 13 NCERT Class 10 Science chapters — balanced chemical equations, Carbon IUPAC & soap micelles, Human Heart/Nephron processes, Mirror/Lens ray diagrams, and Ohm's Law circuits.",
    defaultLanguage: "en-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "CBSE 10 Science",
    featuredChapters: [
      { title: "Class 10 Chemistry: Balancing Equations, Chlor-Alkali/Plaster of Paris, Metals Extraction & Carbon Compounds", summary: "Esterification, saponification, homologous series, and NCERT activity questions." },
      { title: "Class 10 Biology: Life Processes (Heart, Nephron, Photosynthesis), Hormones, Reproduction & Mendel's Crosses", summary: "Monohybrid/dihybrid Punnett squares, reflex arc, and board keyword checklists." },
      { title: "Class 10 Physics: Light (Mirror/Lens Numericals & Ray Diagrams), Human Eye, Electricity & Magnetic Effects", summary: "Sign conventions, series/parallel circuit numericals, solenoid & Fleming's rules." },
    ],
    highlights: [
      "Covers NCERT activities, assertion-reason MCQs, and 5-mark board case studies",
      "Understand tricky concepts calmly in Hinglish, Hindi, Odia, or English voice",
      "Generate a Complete Class 10 Science Master Guess Paper PDF + Mock Quiz",
      "Starts free with 30 Study Credits (no credit card required)",
    ],
    faqs: [
      { q: "Does AshuTeacher cover CBSE Class 10 Assertion-Reason and Case-Based questions?", a: "Yes — generate timed Class 10 Science MCQ/Assertion-Reason quizzes in the Practice Arena or build a complete Master Guess Paper PDF in 1 click." },
    ],
  },
  {
    slug: "bangladesh-ssc-2027-physics-higher-math-suggestion-solved-bengali",
    category: "World National Exams (Localized)",
    htmlLang: "bn",
    title: "বাংলাদেশ SSC 2027 পদার্থবিজ্ঞান, উচ্চতর গণিত ও রসায়ন সাজেশন ও সৃজনশীল সমাধান (AI টিউটর)",
    metaDescription:
      "SSC 2027 পরীক্ষার শেষ মুহূর্তের প্রস্তুতি! পদার্থবিজ্ঞান, উচ্চতর গণিত, রসায়ন ও হিসাববিজ্ঞানের সৃজনশীল (CQ) ও বহুনির্বাচনি (MCQ) প্রশ্ন ধাপে ধাপে বাংলায় শিখুন লাইভ AI ভয়েস ব্ল্যাকবোর্ডে।",
    heroBadge: "🇧🇩 বাংলাদেশ SSC 2027 • বাংলা AI ব্ল্যাকবোর্ড",
    h1: "SSC 2027 সাজেশন ও সৃজনশীল সমাধান: পদার্থবিজ্ঞান, উচ্চতর গণিত ও রসায়ন",
    subtitle:
      "জানুয়ারি ২০২৭ SSC পরীক্ষার আগে গতি, চলবিদ্যুৎ, ত্রিকোণমিতি, অসীম ধারা, মোলের ধারণা ও জৈব যৌগের কঠিন সৃজনশীল প্রশ্ন ধাপে ধাপে বাংলায় বুঝুন এবং প্রিন্টেবল Master Guess Paper PDF তৈরি করুন।",
    defaultLanguage: "bn-BD",
    defaultLevel: "Intermediate",
    subjectLabel: "BD SSC 2027 (বাংলা)",
    featuredChapters: [
      { title: "SSC পদার্থবিজ্ঞান ২০২৭: গতি, বল, কাজ-ক্ষমতা-শক্তি, আলোর প্রতিফলন ও চলবিদ্যুৎ সৃজনশীল", summary: "বোর্ড পরীক্ষার নিশ্চিত গাণিতিক সমস্যা ও সূত্রের ব্যাখ্যা।" },
      { title: "SSC উচ্চতর গণিত ২০২৭: অসীম ধারা, দ্বিপদী বিস্তৃতি, ত্রিকোণমিতি ও স্থানাঙ্ক জ্যামিতি", summary: "ধাপে ধাপে LaTeX গাণিতিক প্রমাণ ও সৃজনশীল সমাধান।" },
      { title: "SSC রসায়ন ও হিসাববিজ্ঞান ২০২৭: মোলের ধারণা, জৈব যৌগ, জাবেদা ও আর্থিক বিবরণী", summary: "রাসায়নিক বিক্রিয়া, গাণিতিক ছক ও বহুনির্বাচনি অনুশীলন।" },
    ],
    highlights: [
      "সম্পূর্ণ বাংলায় (বাংলা লিপি) ধাপে ধাপে সৃজনশীল ও গাণিতিক সমাধান",
      "যেকোনো বোর্ড প্রশ্ন বা টেস্ট পেপারের ছবি/PDF আপলোড করলেই তাৎক্ষণিক উত্তর",
      "নিজের প্রস্তুতি যাচাই করতে ফ্রি ৫-প্রশ্নের SSC 2027 স্পিড কুইজ (লগইন ছাড়াই)",
      "সাইন-আপে ৩০টি ফ্রি স্টাডি ক্রেডিট — কোনো কার্ড লাগবে না",
    ],
    faqs: [
      { q: "SSC 2027 এর সৃজনশীল (CQ) ও গাণিতিক সমস্যা কি বাংলায় সমাধান করা যাবে?", a: "হ্যাঁ! AshuTeacher-এ বাংলা (Bangladesh) সিলেক্ট করে যেকোনো অধ্যায় বা টেস্ট পেপারের ছবি দিলে ধাপে ধাপে বাংলায় ব্যাখ্যা ও প্রিন্টেবল PDF পাওয়া যায়।" },
    ],
  },
  {
    slug: "bangladesh-hsc-2027-calculus-organic-chemistry-physics-bengali",
    category: "World National Exams (Localized)",
    htmlLang: "bn",
    title: "বাংলাদেশ HSC 2027 ও BUET/DU ভর্তি: ক্যালকুলাস, পদার্থবিজ্ঞান ও জৈব রসায়ন AI টিউটর",
    metaDescription:
      "HSC 2027 বিজ্ঞান ও ব্যবসায় শিক্ষা শিক্ষার্থীদের জন্য উচ্চতর গণিত (অন্তরীকরণ, যোগজীকরণ, ম্যাট্রিক্স), ভেক্টর, তড়িৎ, জৈব রসায়ন ও ICT প্রোগ্রামিং (C/HTML) লাইভ বাংলা ভয়েস ব্ল্যাকবোর্ডে শিখুন।",
    heroBadge: "🇧🇩 বাংলাদেশ HSC 2027 & BUET/DU",
    h1: "HSC 2027 উচ্চতর গণিত, পদার্থবিজ্ঞান, জৈব রসায়ন ও ICT — বাংলা AI ব্ল্যাকবোর্ড",
    subtitle:
      "অন্তরীকরণ-যোগজীকরণ, ভেক্টর, স্থির/চল তড়িৎ, জৈব রসায়নের নামীয় বিক্রিয়া (অ্যালডল, ক্যানিজারো) এবং HSC ICT-এর C প্রোগ্রামিং ও লজিক গেট বাংলায় সহজভাবে আয়ত্ত করুন।",
    defaultLanguage: "bn-BD",
    defaultLevel: "Advanced",
    subjectLabel: "BD HSC 2027 (বাংলা)",
    featuredChapters: [
      { title: "HSC উচ্চতর গণিত: ম্যাট্রিক্স ও নির্ণায়ক, অন্তরীকরণ (Differentiation) ও যোগজীকরণ (Integration)", summary: "বোর্ড ও BUET/DU ভর্তি পরীক্ষার উচ্চ-মানের ক্যালকুলাস সমাধান।" },
      { title: "HSC পদার্থবিজ্ঞান ও জৈব রসায়ন: ভেক্টর, তাপগতিবিদ্যা, তড়িৎ ও অ্যারোমেটিক বিক্রিয়া", summary: "ক্রিয়া-কৌশল (Mechanism), সূত্র ও গাণিতিক সৃজনশীল ব্যাখ্যা।" },
      { title: "HSC ICT সম্পূর্ণ: সংখ্যা পদ্ধতি, লজিক গেট, HTML টেবিল ও C প্রোগ্রামিং (লুপ ও অ্যারে)", summary: "কোড ও সার্কিট ডায়াগ্রামসহ পরীক্ষায় নিশ্চিত কমন টপিক।" },
    ],
    highlights: [
      "উচ্চমাধ্যমিক ও ভর্তি পরীক্ষার কঠিন STEM টপিক বাংলায় লাইভ ভয়েসসহ",
      "যেকোনো বোর্ড প্রশ্নপত্রের ছবি তুলে ধাপে ধাপে সমাধান দেখুন",
      "১ ক্লিকে প্রিন্টেবল HSC 2027 Master Guess Paper PDF তৈরি করুন",
      "শুরু করুন ৩০টি ফ্রি ক্রেডিট নিয়ে (কোনো কার্ডের প্রয়োজন নেই)",
    ],
    faqs: [
      { q: "HSC ICT-এর C প্রোগ্রামিং ও লজিক গেট কি এখানে শেখা যাবে?", a: "অবশ্যই — AshuTeacher বাংলায় সংখ্যা রূপান্তর, সত্যক সারণি, HTML ও C প্রোগ্রাম লাইন-বাই-লাইন বুঝিয়ে দেয়।" },
    ],
  },
  {
    slug: "odisha-chse-plus-2-bse-matric-2027-physics-maths-odia-notes",
    category: "Regional Languages",
    htmlLang: "or",
    title: "ଓଡ଼ିଶା CHSE +2 ଓ BSE ମାଟ୍ରିକ୍ 2027 ପଦାର୍ଥ ବିଜ୍ଞାନ, ଗଣିତ ଓ ରସାୟନ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପ୍ରଶ୍ନ (Odia AI)",
    metaDescription:
      "ଓଡ଼ିଶା CHSE +2 (Science/Commerce/Arts) ଓ BSE 10th Matric 2027 ପରୀକ୍ଷା ପାଇଁ ପଦାର୍ଥ ବିଜ୍ଞାନ, ଗଣିତ, ରସାୟନ ଓ ଆକାଉଣ୍ଟାନ୍ସିର ସମ୍ପୂର୍ଣ୍ଣ ନୋଟ୍ସ ଓ ସମାଧାନ ଓଡ଼ିଆ ଓ ସମ୍ବଲପୁରୀରେ ପାଆନ୍ତୁ।",
    heroBadge: "🇮🇳 ଓଡ଼ିଶା CHSE +2 & BSE Matric 2027",
    h1: "ଓଡ଼ିଶା CHSE +2 ଓ ମାଟ୍ରିକ୍ 2027: ଓଡ଼ିଆ AI ଭଏସ୍ ବ୍ଲାକବୋର୍ଡ ଓ ଗେସ୍ ପେପର୍ PDF",
    subtitle:
      "ଫେବୃଆରୀ-ମାର୍ଚ୍ଚ ୨୦୨୭ ଓଡ଼ିଶା ବୋର୍ଡ ପରୀକ୍ଷା ପୂର୍ବରୁ Gauss Law, Kirchhoff, Matrices, Calculus, Organic Chemistry ଏବଂ ମାଟ୍ରିକ୍ ଗଣିତ/ବିଜ୍ଞାନ ଓଡ଼ିଆ ଓ ସମ୍ବଲପୁରୀରେ ସହଜରେ ପଢ଼ନ୍ତୁ।",
    defaultLanguage: "or-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Odisha CHSE +2 (ଓଡ଼ିଆ)",
    featuredChapters: [
      { title: "CHSE +2 Physics (ଓଡ଼ିଆରେ): Gauss Law, Kirchhoff Rules, Transformer, Optics ଓ Semiconductors", summary: "୭-ମାର୍କ ଲଙ୍ଗ୍ କ୍ୱେଶ୍ଚିନ୍ ଡେରିଭେସନ୍ ଓ ନ୍ୟୁମେରିକାଲ୍ ସମାଧାନ।" },
      { title: "CHSE +2 Mathematics (ଓଡ଼ିଆରେ): Matrices, Continuity, Integration, Vectors ଓ Linear Programming", summary: "ପ୍ରତିଟି ଗଣିତ ସୋପାନ ସ୍ପଷ୍ଟ LaTeX ଓ ଓଡ଼ିଆ ବ୍ୟାଖ୍ୟା ସହିତ।" },
      { title: "BSE ଓଡ଼ିଶା ମାଟ୍ରିକ୍ (10th) 2027: ଦ୍ୱିଘାତ ସମୀକରଣ, ତ୍ରିକୋଣମିତି, ଜ୍ୟାମିତି ଓ ରାସାୟନିକ ପ୍ରତିକ୍ରିୟା", summary: "ଓଡ଼ିଶା ମାଧ୍ୟମିକ ବୋର୍ଡ ପାଇଁ ସର୍ବାଧିକ ସମ୍ଭାବ୍ୟ ପ୍ରଶ୍ନ ଓ ଉତ୍ତର।" },
    ],
    highlights: [
      "ଓଡ଼ିଆ (ଓଡ଼ିଆ ଲିପି) ଏବଂ ସମ୍ବଲପୁରୀରେ ଉଚ୍ଚତର ବିଜ୍ଞାନ ଓ ଗଣିତର ପ୍ରଥମ AI ବ୍ଲାକବୋର୍ଡ",
      "ପୁରୁଣା CHSE/BSE ପ୍ରଶ୍ନପତ୍ରର ଫଟୋ ଅପଲୋଡ୍ କରି ତୁରନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ଉତ୍ତର ପାଆନ୍ତୁ",
      "₹29 UPI (GPay / PhonePe / Paytm) ରେ ସମ୍ପୂର୍ଣ୍ଣ Master Guess Paper PDF",
      "ସାଇନ୍-ଅପ୍‌ରେ ୩୦ଟି ମାଗଣା କ୍ରେଡିଟ୍ — କୌଣସି କାର୍ଡ ଦରକାର ନାହିଁ",
    ],
    faqs: [
      { q: "CHSE +2 Science ର କଠିନ Physics ଓ Calculus କ'ଣ ଓଡ଼ିଆରେ ବୁଝିହେବ?", a: "ହଁ! AshuTeacher ପ୍ରତ୍ୟେକ ଇଂରାଜୀ ଫର୍ମୁଲା ଓ LaTeX ସମୀକରଣକୁ ଅତି ସରଳ ଓଡ଼ିଆ କିମ୍ବା ସମ୍ବଲପୁରୀ ଭାଷାରେ ବୁଝାଇଦିଏ।" },
    ],
  },
  {
    slug: "west-bengal-wbchse-hs-madhyamik-2027-science-maths-bengali",
    category: "Regional Languages",
    htmlLang: "bn",
    title: "পশ্চিমবঙ্গ WBCHSE উচ্চ মাধ্যমিক ও মাধ্যমিক 2027 সাজেশন — পদার্থবিদ্যা, গণিত ও রসায়ন (বাংলা AI)",
    metaDescription:
      "পশ্চিমবঙ্গ উচ্চ মাধ্যমিক (HS) ও মাধ্যমিক (WBBSE) 2027 পরীক্ষার জন্য পদার্থবিদ্যা, গণিত (ক্যালকুলাস, ভেক্টর), জৈব রসায়ন ও অ্যাকাউন্ট্যান্সির সম্পূর্ণ নোটস ও সাজেশন বাংলায়।",
    heroBadge: "🇮🇳 West Bengal WBCHSE HS & Madhyamik 2027",
    h1: "WBCHSE উচ্চ মাধ্যমিক ও মাধ্যমিক 2027: বাংলা AI ভয়েস ব্ল্যাকবোর্ড ও সাজেশন PDF",
    subtitle:
      "ফেব্রুয়ারি-মার্চ ২০২৭ পরীক্ষার আগে স্থির তড়িৎ, আলোকবিজ্ঞান, ক্যালকুলাস, অর্গানিক রিঅ্যাকশন এবং মাধ্যমিকের উপপাদ্য ও ত্রিকোণমিতি ধাপে ধাপে বাংলায় আয়ত্ত করুন।",
    defaultLanguage: "bn-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "WBCHSE HS 2027 (বাংলা)",
    featuredChapters: [
      { title: "WBCHSE HS Physics & Chemistry: স্থির তড়িৎ, তড়িৎচুম্বকীয় আবেশ, জৈব নামীয় বিক্রিয়া ও রাসায়নিক গতিবিদ্যা", summary: "উচ্চ মাধ্যমিকের ৫-নম্বরের নিশ্চিত প্রমাণ ও রূপান্তর।" },
      { title: "WBCHSE HS Mathematics: ম্যাট্রিক্স, অবকলন, সমাকলন, অবকল সমীকরণ ও ভেক্টর", summary: "ধাপে ধাপে LaTeX সমাধান এবং বোর্ডের সম্ভাব্য অঙ্ক।" },
      { title: "WBBSE মাধ্যমিক 2027: জ্যামিতি উপপাদ্য, দ্বিঘাত সমীকরণ, ত্রিকোণমিতি ও ভৌতবিজ্ঞান", summary: "মাধ্যমিক পরীক্ষার্থীদের জন্য ১-রাতের সম্পূর্ণ রিভিশন।" },
    ],
    highlights: [
      "WBCHSE ও WBBSE সিলেবাস অনুযায়ী বাংলায় নিখুঁত ব্যাখ্যা ও নোটস",
      "অ্যান্ড্রয়েড ফোনে প্রশ্নপত্রের ছবি তুলে সরাসরি সমাধান দেখুন",
      "₹29 UPI (GPay / PhonePe) এর মাধ্যমে সম্পূর্ণ Master Guess Paper PDF",
      "৩০টি ফ্রি স্টাডি ক্রেডিট — কোনো কার্ড লাগবে না",
    ],
    faqs: [
      { q: "WBCHSE উচ্চ মাধ্যমিকের জৈব রসায়ন ও ক্যালকুলাস কি বাংলায় শেখা যাবে?", a: "হ্যাঁ, বাংলা (India) সিলেক্ট করে প্রতিটি সমীকরণ ও বিক্রিয়া ধাপে ধাপে বাংলায় বুঝুন এবং PDF প্রিন্ট করুন।" },
    ],
  },
  {
    slug: "maharashtra-hsc-ssc-2027-physics-maths-chemistry-marathi-notes",
    category: "Regional Languages",
    htmlLang: "mr",
    title: "महाराष्ट्र बोर्ड HSC (12वी) व SSC (10वी) 2027 महत्त्वाचे प्रश्न व नोट्स — भौतिकशास्त्र, गणित (मराठी AI)",
    metaDescription:
      "महाराष्ट्र राज्य मंडळ HSC 12वी व SSC 10वी 2027 बोर्ड परीक्षेसाठी Rotational Dynamics, Thermodynamics, Calculus, Organic Chemistry आणि बीजगणित-भूमिती मराठीत शिका AI व्हॉइस ब्लॅकबोर्डवर।",
    heroBadge: "🇮🇳 महाराष्ट्र HSC & SSC 2027 • मराठी AI",
    h1: "महाराष्ट्र HSC (12वी) व SSC (10वी) 2027: मराठी AI व्हॉइस ब्लॅकबोर्ड व गेस पेपर PDF",
    subtitle:
      "फेब्रुवारी-मार्च २०२७ बोर्ड परीक्षेसाठी भौतिकशास्त्र, गणित, रसायनशास्त्र, अकाउंटन्सी आणि MHT-CET चे कठीण प्रकरणे सोप्या मराठीत समजावून घ्या व Master Guess Paper PDF डाउनलोड करा.",
    defaultLanguage: "mr-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Maharashtra HSC 2027 (मराठी)",
    featuredChapters: [
      { title: "HSC 12वी Physics (मराठीत): Rotational Dynamics, Thermodynamics, Wave Optics व AC Circuits", summary: "बोर्डाचे ३ व ४ मार्कांचे हमखास डेरिव्हेशन्स आणि न्यूमेरिकल्स." },
      { title: "HSC 12वी Maths & Chemistry: Logic, Matrices, Integration, Ionic Equilibria व Named Reactions", summary: "LaTeX समीकरणे आणि MHT-CET शॉर्टकट्ससह सोपे स्पष्टीकरण." },
      { title: "SSC 10वी (मराठीत): वर्गसमीकरणे, भूमिती प्रमेये (Pythagoras/BPT) व विज्ञान भाग १-२", summary: "१०वी बोर्डातील वारंवार विचारले जाणारे प्रश्न व आकृत्या." },
    ],
    highlights: [
      "महाराष्ट्र बोर्ड HSC, SSC व MHT-CET साठी मराठीतील प्रगत STEM AI शिक्षक",
      "कोणत्याही मागील बोर्ड पेपरचा फोटो अपलोड करून पूर्ण पायरी-पायरीने उत्तर मिळवा",
      "फक्त ₹29 UPI मध्ये संपूर्ण Master Guess Paper PDF अनलॉक करा",
      "मोफत ३० स्टडी क्रेडिट्स — कार्डची गरज नाही",
    ],
    faqs: [
      { q: "महाराष्ट्र HSC 12वी चे इंग्रजी माध्यम विज्ञान मराठीत समजू शकते का?", a: "होय! AshuTeacher सर्व इंग्रजी वैज्ञानिक संज्ञा आणि LaTeX सूत्रे अचूक ठेवून संपूर्ण संकल्पना सोप्या मराठीत समजावून सांगते." },
    ],
  },
  {
    slug: "gujarat-gseb-std-12-10-2027-science-maths-gujarati-notes",
    category: "Regional Languages",
    htmlLang: "gu",
    title: "ગુજરાત GSEB ધોરણ 12 અને 10 બોર્ડ 2027 IMP પ્રશ્નો — ભૌતિકવિજ્ઞાન, ગણિત, રસાયણવિજ્ઞાન (Gujarati AI)",
    metaDescription:
      "GSEB Std 12 Science/Commerce અને Std 10 (SSC) 2027 બોર્ડ પરીક્ષા માટે IMP દાખલા, થીયરી, ઓર્ગેનિક પ્રક્રિયાઓ, એકાઉન્ટ્સ અને GUJCET તૈયારી ગુજરાતી AI વોઇસ બ્લેકબોર્ડ પર કરો.",
    heroBadge: "🇮🇳 ગુજરાત GSEB Std 12 & 10 (2027)",
    h1: "GSEB ધોરણ 12 અને 10 બોર્ડ 2027: ગુજરાતી AI વોઇસ બ્લેકબોર્ડ અને IMP પેપર PDF",
    subtitle:
      "ફેબ્રુઆરી-માર્ચ ૨૦૨૭ GSEB બોર્ડ અને GUJCET પહેલાં Electrostatics, Optics, Calculus, Organic Chemistry અને Accounts ના બધા જ IMP પ્રશ્નો શુદ્ધ ગુજરાતીમાં સમજો.",
    defaultLanguage: "gu-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Gujarat GSEB 2027 (ગુજરાતી)",
    featuredChapters: [
      { title: "GSEB ધોરણ 12 ભૌતિકવિજ્ઞાન અને રસાયણવિજ્ઞાન: ગાઉસનો નિયમ, કિર્ચોફ, નર્ન્સ્ટ સમીકરણ અને ઓર્ગેનિક પ્રક્રિયાઓ", summary: "બોર્ડના 3 અને 4 ગુણના મોસ્ટ IMP દાખલા અને થીયરી." },
      { title: "GSEB ધોરણ 12 ગણિત અને નામાના મૂળતત્વો (Accounts): સંકલન, શ્રેણિક, શેરમૂડી અને રોકડ પ્રવાહ પત્રક", summary: "સ્ટેપ-બાય-સ્ટેપ LaTeX ગણતરી અને એકાઉન્ટ્સના કોષ્ટકો." },
      { title: "GSEB ધોરણ 10 બોર્ડ 2027: ત્રિકોણમિતિ, પાયથાગોરસ/થેલ્સ પ્રમેય, કાર્બન સંયોજનો અને વિદ્યુત", summary: "ધોરણ 10 બોર્ડમાં 90+ લાવવા માટેનું 1-રાતનું રિવિઝન." },
    ],
    highlights: [
      "ગુજરાતી લિપિમાં ધોરણ 10, 12 Science/Commerce અને GUJCET નો પ્રથમ AI બ્લેકબોર્ડ",
      "કોઈપણ જૂના GSEB પેપરનો ફોટો અપલોડ કરી તરત જ સંપૂર્ણ ઉકેલ મેળવો",
      "₹29 UPI (GPay / PhonePe) દ્વારા સંપૂર્ણ IMP Master Guess Paper PDF",
      "સાઇન-અપ પર 30 ફ્રી સ્ટડી ક્રેડિટ્સ — કોઈ કાર્ડ જરૂરી નથી",
    ],
    faqs: [
      { q: "શું GSEB બોર્ડના દાખલા અને પ્રમેય ગુજરાતીમાં સ્ટેપ-બાય-સ્ટેપ સમજાવશે?", a: "હા! AshuTeacher ગુજરાતીમાં દરેક સૂત્ર અને ગણતરી સ્પષ્ટ રીતે બ્લેકબોર્ડ પર લખીને વોઇસ સાથે સમજાવે છે." },
    ],
  },
  {
    slug: "tamil-nadu-12th-10th-samacheer-2027-physics-maths-tamil-notes",
    category: "Regional Languages",
    htmlLang: "ta",
    title: "தமிழ்நாடு 12th (+2) & 10th Samacheer 2027 முக்கிய வினாக்கள் — இயற்பியல், கணிதம், வேதியியல் (Tamil AI)",
    metaDescription:
      "தமிழ்நாடு சமச்சீர் கல்வி +2 & 10ம் வகுப்பு 2027 பொதுத்தேர்வுக்கு இயற்பியல், கணிதம் (Matrices, Calculus, Complex Numbers), வேதியியல் & கணக்குப்பதிவியல் தமிழில் AI குரல் கரும்பலகையில் படியுங்கள்.",
    heroBadge: "🇮🇳 தமிழ்நாடு +2 & 10th Samacheer 2027",
    h1: "தமிழ்நாடு +2 & 10ம் வகுப்பு 2027: தமிழ் AI குரல் கரும்பலகை & முக்கிய வினா PDF",
    subtitle:
      "மார்ச் 2027 பொதுத்தேர்வுக்கு 5-மதிப்பெண் இயற்பியல் நிரூபணங்கள், கணிதத் தொகுப்பு, கரிம வேதியியல் வினைகள் மற்றும் 10ம் வகுப்பு கணிதத்தைத் தமிழில் தெளிவாகக் கற்றுக்கொள்ளுங்கள்.",
    defaultLanguage: "ta-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Tamil Nadu +2 2027 (தமிழ்)",
    featuredChapters: [
      { title: "TN +2 இயற்பியல் (தமிழில்): நிலைமின்னியல், மின்னோட்டவியல், காந்தவியல் & ஒளியியல் 5-மதிப்பெண் வினாக்கள்", summary: "பொதுத்தேர்வில் அடிக்கடி கேட்கப்படும் நிரூபணங்கள் & கணக்குகள்." },
      { title: "TN +2 கணிதம் & வேதியியல்: அணிகள், கலப்பெண்கள், தொகை நுண்கணிதம் & கரிம வினைகள்", summary: "தெளிவான LaTeX சமன்பாடுகள் மற்றும் படிப்படியான தீர்வுகள்." },
      { title: "TN 10th சமச்சீர் 2027: உறவுகளும் சார்புகளும், முக்கோணவியல், வடிவியல் & அறிவியல் கணக்குகள்", summary: "100/100 எடுக்க உதவும் முழுமையான மாதிரி வினா-விடை PDF." },
    ],
    highlights: [
      "தமிழ்நாடு சமச்சீர் கல்வி பாடத்திட்டத்திற்கு ஏற்ப சுத்தமான தமிழில் AI விளக்கம்",
      "கடந்த ஆண்டு வினாத்தாள் PDF/புகைப்படம் பதிவேற்றினால் உடனடி தீர்வு",
      "₹29 UPI மூலம் முழுமையான Master Guess Paper PDF உடனே பெறுங்கள்",
      "இலவசமாக 30 Study Credits — கிரெடிட் கார்டு தேவையில்லை",
    ],
    faqs: [
      { q: "தமிழ்நாடு +2 பொதுத்தேர்வு 5-மதிப்பெண் கணக்குகள் தமிழில் கிடைக்குமா?", a: "ஆம்! AshuTeacher-இல் தமிழ் தேர்ந்தெடுத்து எந்தப் பாடத்தையும் படிப்படியாகக் கற்று, அச்சிடக்கூடிய PDF ஆகப் பெறலாம்." },
    ],
  },
  {
    slug: "ap-telangana-inter-2nd-year-2027-maths-physics-chemistry-telugu",
    category: "Regional Languages",
    htmlLang: "te",
    title: "AP & Telangana Inter 2nd Year & SSC 2027 Important Questions — Maths 2A/2B, Physics, Chemistry (Telugu AI)",
    metaDescription:
      "AP (BIEAP) మరియు Telangana (TSBIE) Inter 2nd Year 2027 పరీక్షలకు Maths 2A/2B, Physics (8-Mark LAQs), Chemistry & EAMCET/EAPCET తెలుగులో AI వాయిస్ బ్లాక్‌బోర్డ్‌పై నేర్చుకోండి.",
    heroBadge: "🇮🇳 AP & TS Inter 2nd Year 2027 (తెలుగు)",
    h1: "AP & TS Inter 2027 (Maths 2A/2B, Physics, Chemistry): తెలుగు AI వాయిస్ బ్లాక్‌బోర్డ్",
    subtitle:
      "మార్చి 2027 BIEAP/TSBIE పరీక్షల కోసం 8-మార్కుల Physics LAQs, Maths 2A/2B (De Moivre's, Circles, Integration), Organic Chemistry మరియు EAPCET షార్ట్‌కట్స్ తెలుగులో సులభంగా చదవండి.",
    defaultLanguage: "te-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "AP/TS Inter 2027 (తెలుగు)",
    featuredChapters: [
      { title: "Inter Maths 2A & 2B (తెలుగులో): De Moivre's Theorem, Quadratic Equations, Circles & Definite Integration", summary: "ఖచ్చితంగా వచ్చే 7-మార్కుల LAQలు మరియు 4-మార్కుల SAQల పూర్తి పరిష్కారం." },
      { title: "Inter Physics & Chemistry (తెలుగులో): Waves, Current Electricity, Nuclei, p-Block & Organic Conversions", summary: "8-మార్కుల డెరివేషన్లు, రియాక్షన్లు మరియు ఫార్ములా చీట్ షీట్." },
      { title: "AP/TS 10th SSC 2027: Trigonometry, Coordinate Geometry, Chemical Equations & Electricity", summary: "10/10 GPA కోసం ముఖ్యమైన ప్రశ్నలు మరియు మాక్ క్విజ్." },
    ],
    highlights: [
      "BIEAP & TSBIE పరీక్షా పద్ధతిలో 8-మార్కుల & 7-మార్కుల స్టెప్-బై-స్టెప్ సమాధానాలు",
      "తెలుగు లేదా ఇంగ్లీష్ వాయిస్‌లో కష్టమైన గణితం & ఫిజిక్స్ సులభంగా అర్థం చేసుకోండి",
      "₹29 UPI తో పూర్తి Inter Master Guess Paper PDF డౌన్‌లోడ్ చేసుకోండి",
      "సైన్-అప్ చేస్తే 30 ఫ్రీ స్టడీ క్రెడిట్స్ — కార్డ్ అవసరం లేదు",
    ],
    faqs: [
      { q: "Inter Maths 2A/2B మరియు Physics 8-మార్కుల ప్రశ్నలు తెలుగులో వివరిస్తుందా?", a: "అవును! ప్రతి సమీకరణాన్ని LaTeX లో స్పష్టంగా చూపిస్తూ, పూర్తి వివరణను తెలుగులో వాయిస్‌తో అందిస్తుంది." },
    ],
  },
  {
    slug: "karnataka-2nd-puc-sslc-2027-physics-maths-chemistry-kannada",
    category: "Regional Languages",
    htmlLang: "kn",
    title: "ಕರ್ನಾಟಕ 2nd PUC & SSLC 2027 ಪ್ರಮುಖ ಪ್ರಶ್ನೆಗಳು — ಭೌತಶಾಸ್ತ್ರ, ಗಣಿತ, ರಸಾಯನಶಾಸ್ತ್ರ (Kannada AI)",
    metaDescription:
      "Karnataka KSEAB 2nd PUC ಮತ್ತು SSLC 2027 ಬೋರ್ಡ್ ಪರೀಕ್ಷೆಗಳಿಗೆ Physics 5-Mark Derivations, Matrices, Calculus, Organic Chemistry & KCET ಶಾರ್ಟ್‌ಕಟ್ಸ್ ಕನ್ನಡದಲ್ಲಿ AI ಬ್ಲ್ಯಾಕ್‌ಬೋರ್ಡ್ ಮೇಲೆ ಕಲಿಯಿರಿ.",
    heroBadge: "🇮🇳 ಕರ್ನಾಟಕ 2nd PUC & SSLC 2027 (ಕನ್ನಡ)",
    h1: "ಕರ್ನಾಟಕ 2nd PUC & SSLC 2027: ಕನ್ನಡ AI ವಾಯ್ಸ್ ಬ್ಲ್ಯಾಕ್‌ಬೋರ್ಡ್ & ಮಾದರಿ ಪತ್ರಿಕೆ PDF",
    subtitle:
      "ಮಾರ್ಚ್ 2027 KSEAB ಬೋರ್ಡ್ ಪರೀಕ್ಷೆ ಮತ್ತು KCET ಗಾಗಿ ಭೌತಶಾಸ್ತ್ರದ 5-ಅಂಕದ ನಿರೂಪಣೆಗಳು, ಕಲನಶಾಸ್ತ್ರ (Calculus), ಸಾವಯವ ರಸಾಯನಶಾಸ್ತ್ರ ಮತ್ತು SSLC ಗಣಿತವನ್ನು ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಅಭ್ಯಸಿಸಿ.",
    defaultLanguage: "kn-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Karnataka 2nd PUC (ಕನ್ನಡ)",
    featuredChapters: [
      { title: "2nd PUC Physics (ಕನ್ನಡದಲ್ಲಿ): Electrostatics, Moving Charges, AC Generator, Ray Optics & Semiconductors", summary: "ಖಚಿತ 5-ಅಂಕದ ನಿರೂಪಣೆಗಳು ಮತ್ತು ಲೆಕ್ಕಗಳ ಹಂತ-ಹಂತದ ಬಿಡಿಸುವಿಕೆ." },
      { title: "2nd PUC Maths & Chemistry: Matrices, Integration, Differential Equations, Electrochemistry & Named Reactions", summary: "KSEAB ಅಂಕಗಳ ವಿತರಣೆ ಮತ್ತು KCET ತಂತ್ರಗಳೊಂದಿಗೆ." },
      { title: "Karnataka SSLC (10th) 2027: Arithmetic Progressions, Triangles Theorems, Trigonometry & Science Diagrams", summary: "SSLC ಪರೀಕ್ಷೆಯಲ್ಲಿ 95+ ಗಳಿಸಲು ಸಂಪೂರ್ಣ ಪುನರಾವರ್ತನೆ." },
    ],
    highlights: [
      "KSEAB 2nd PUC, SSLC ಮತ್ತು KCET ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕನ್ನಡದಲ್ಲೇ ಪ್ರಗತ STEM AI ಶಿಕ್ಷಕ",
      "ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ತಕ್ಷಣ ಸಂಪೂರ್ಣ ಉತ್ತರ ಪಡೆಯಿರಿ",
      "₹29 UPI ನಲ್ಲಿ ಸಂಪೂರ್ಣ Master Guess Paper PDF ಅನ್‌ಲಾಕ್ ಮಾಡಿ",
      "ಉಚಿತ 30 ಸ್ಟಡಿ ಕ್ರೆಡಿಟ್‌ಗಳು — ಯಾವುದೇ ಕಾರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ",
    ],
    faqs: [
      { q: "2nd PUC Physics ಮತ್ತು Maths ಪ್ರಶ್ನೆಗಳನ್ನು ಕನ್ನಡದಲ್ಲಿ ಕಲಿಯಬಹುದೇ?", a: "ಹೌದು, ಕನ್ನಡ ಆಯ್ಕೆ ಮಾಡಿಕೊಂಡು ಎಲ್ಲಾ ಸೂತ್ರಗಳು ಮತ್ತು ಹಂತಗಳನ್ನು ಸ್ಪಷ್ಟ ಕನ್ನಡ ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಕಲಿಯಬಹುದು." },
    ],
  },
  {
    slug: "assam-ahsec-hs-seba-hslc-2027-science-maths-assamese-notes",
    category: "Regional Languages",
    htmlLang: "as",
    title: "অসম AHSEC HS (দ্বাদশ) আৰু SEBA HSLC (মেট্ৰিক) 2027 গুৰুত্বপূৰ্ণ প্ৰশ্ন — বিজ্ঞান, গণিত (Assamese AI)",
    metaDescription:
      "অসম AHSEC উচ্চতৰ মাধ্যমিক (HS) আৰু SEBA HSLC মেট্ৰিক 2027 পৰীক্ষাৰ বাবে পদাৰ্থ বিজ্ঞান, গণিত (Calculus, Matrices), ৰসায়ন বিজ্ঞান আৰু ইংৰাজীৰ নোটছ অসমীয়াত AI ভইচ ব্লেকবৰ্ডত শিকক।",
    heroBadge: "🇮🇳 অসম AHSEC HS & SEBA HSLC 2027",
    h1: "অসম AHSEC HS আৰু SEBA মেট্ৰিক 2027: অসমীয়া AI ভইচ ব্লেকবৰ্ড আৰু গেছ পেপাৰ PDF",
    subtitle:
      "ফেব্ৰুৱাৰী-মাৰ্চ ২০২৭ পৰীক্ষাৰ বাবে পদাৰ্থ বিজ্ঞান, উচ্চতৰ গণিত, জৈৱ ৰসায়ন আৰু মেট্ৰিকৰ জ্যামিতি-ত্ৰিকোণমিতি অতি সহজ অসমীয়া ভাষাত বুজক আৰু Master Guess Paper PDF প্ৰিণ্ট কৰক।",
    defaultLanguage: "as-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Assam AHSEC 2027 (অসমীয়া)",
    featuredChapters: [
      { title: "AHSEC HS Physics & Chemistry (অসমীয়াত): স্থিৰ বিদ্যুৎ, আলোক বিজ্ঞান, ৰাসায়নিক গতিবিদ্যা আৰু জৈৱ বিক্ৰিয়া", summary: "বৰ্ড পৰীক্ষাৰ নিশ্চিত ৫ নম্বৰৰ প্ৰশ্ন আৰু গাণিতিক সমস্যা।" },
      { title: "AHSEC HS Mathematics (অসমীয়াত): মেট্ৰিক্স, অৱকলন, সমাকলন, ভেক্টৰ আৰু সম্ভাৱিতা", summary: "প্ৰতিটো অংকৰ ধাপে ধাপে LaTeX আৰু অসমীয়া ব্যাখ্যা।" },
      { title: "SEBA HSLC মেট্ৰিক 2027: দ্বিঘাত সমীকৰণ, ত্ৰিকোণমিতি, উপপাদ্য আৰু সাধাৰণ বিজ্ঞান", summary: "মেট্ৰিকত ষ্টাৰ মাৰ্ক পাবলৈ সম্পূৰ্ণ ১-ৰাতিৰ ৰিভিজন।" },
    ],
    highlights: [
      "অসমীয়া লিপিত উচ্চতৰ বিজ্ঞান আৰু গণিতৰ বাবে প্ৰথম AI ব্লেকবৰ্ড",
      "যিকোনো পুৰণি প্ৰশ্নকাকতৰ ফটো আপলোড কৰি তৎক্ষণাত উত্তৰ পাওক",
      "₹29 UPI ৰে সম্পূৰ্ণ Master Guess Paper PDF ডাউনলোড কৰক",
      "চাইন-আপত ৩০টা ফ্ৰী ক্ৰেডিট — কোনো কাৰ্ডৰ প্ৰয়োজন নাই",
    ],
    faqs: [
      { q: "AHSEC HS আৰু SEBA HSLC ৰ বিজ্ঞান-গণিত অসমীয়াত বুজিব পাৰিনে?", a: "নিশ্চয়! AshuTeacher-ত অসমীয়া বাছনি কৰি যিকোনো অধ্যায় ভইচসহ অসমীয়াত শিকক।" },
    ],
  },
  {
    slug: "nigeria-jamb-utme-2027-physics-chemistry-maths-past-questions-ai",
    category: "World National Exams (Localized)",
    htmlLang: "en",
    title: "Nigeria JAMB UTME 2027 Past Questions & AI Voice Tutor (English, Naija Pidgin, Yoruba, Hausa, Igbo)",
    metaDescription:
      "Score 300+ in JAMB UTME 2027 (Mock Feb 20, Main Mar 15–25)! Practice JAMB Physics, Chemistry, Mathematics, Biology & Use of English with live step-by-step explanations in English, Nigerian Pidgin, Yoruba, Hausa or Igbo.",
    heroBadge: "🇳🇬 Nigeria JAMB UTME 2027 • Mock Feb 20 • Main Mar 15",
    h1: "JAMB UTME 2027 CBT Tutor: Score 300+ in Physics, Chemistry & Maths",
    subtitle:
      "Struggling with JAMB Physics projectiles, Organic Chemistry stoichiometry, or Calculus? Watch every past question solved step-by-step on a live Voice Blackboard in English, Nigerian Pidgin, Yoruba, Hausa, or Igbo — plus take our zero-login 5-question CBT speed drill below.",
    defaultLanguage: "pcm-NG",
    defaultLevel: "Advanced",
    subjectLabel: "Nigeria JAMB 2027",
    featuredChapters: [
      { title: "JAMB 2027 Physics High-Yield: Projectiles, Gas Laws, Current Electricity, Lenses & Radioactivity", summary: "Fast 45-second CBT calculation shortcuts and repeated JAMB formula traps." },
      { title: "JAMB 2027 Chemistry: Stoichiometry, Electrolysis, Acids/Bases, Equilibrium & Organic Reactions", summary: "Step-by-step balancing, Faraday's laws, and IUPAC naming drills." },
      { title: "JAMB 2027 Mathematics & Use of English: Calculus, Matrices, Permutations, Concord & Lexis", summary: "Guaranteed high-scoring UTME question templates explained clearly." },
    ],
    highlights: [
      "First AI Blackboard that breaks down tough JAMB STEM concepts in Naija Pidgin, Yoruba, Hausa, Igbo & English",
      "Free zero-login 5-question JAMB 2027 Speed Drill with WhatsApp & Facebook scorecard",
      "Snap a photo of any Remix/Lamlad/past JAMB question for instant step-by-step solution",
      "30 Free Study Credits on sign-up — no credit card needed",
    ],
    faqs: [
      { q: "When is JAMB UTME 2027 and can AshuTeacher explain Physics in Pidgin, Yoruba, Hausa or Igbo?", a: "JAMB UTME 2027 Mock is Feb 20 and Main UTME runs March 15–25, 2027. Pick English, Nigerian Pidgin, Yoruba, Hausa, or Igbo in the language picker to understand every formula calmly." },
    ],
  },
  {
    slug: "west-africa-waec-wassce-2027-further-maths-physics-chemistry-solved",
    category: "World National Exams (Localized)",
    htmlLang: "en",
    title: "WAEC WASSCE 2027 Theory & Practical Solver: Maths, Further Maths, Physics & Chemistry AI",
    metaDescription:
      "Clear WAEC WASSCE 2027 (May 11 – June 18) with A1! Step-by-step theory derivations, worked numericals & past-paper solutions for Mathematics, Further Maths, Physics, Chemistry, Biology & Economics.",
    heroBadge: "🇳🇬🇬🇭🇸🇱 WAEC WASSCE 2027 • May 11 – Jun 18",
    h1: "WAEC WASSCE 2027 A1 Revision Hub: Theory, Further Maths & Practical Solver",
    subtitle:
      "Prepare for West Africa's May–June 2027 WASSCE exams with full marking-scheme theory steps, Further Maths calculus & mechanics, Organic Chemistry, and Financial Accounting explained in English, Pidgin, Yoruba, Hausa, or Igbo.",
    defaultLanguage: "en-GB",
    defaultLevel: "Intermediate",
    subjectLabel: "WAEC WASSCE 2027",
    featuredChapters: [
      { title: "WAEC 2027 Mathematics & Further Maths: Circle Theorems, Trigonometry, Calculus, Vectors & Mechanics", summary: "Full step-by-step WAEC Paper 2 theory proofs to earn every method mark." },
      { title: "WAEC 2027 Physics & Chemistry: Waves, Electricity, Volumetric Titration & Organic Synthesis", summary: "Alternative-to-practical calculations, graph slopes, and balanced equations." },
      { title: "WAEC 2027 Biology & Economics: Genetics Crosses, Ecology, Elasticity & National Income", summary: "Clean labeled concepts and essay structures examiners reward." },
    ],
    highlights: [
      "Written strictly to WAEC Paper 2 theory marking-scheme standards (M-marks & A-marks)",
      "Upload photos of past WAEC question papers for instant full worked solutions",
      "Switch explanations to English, Nigerian Pidgin, Yoruba, Hausa, or Igbo",
      "30 Free Study Credits on signup + Printable Master Guess Paper PDF",
    ],
    faqs: [
      { q: "Does AshuTeacher cover WAEC Paper 2 Theory and Alternative-to-Practical questions?", a: "Yes — upload a photo of any WAEC theory or practical question paper in Solver mode to get step-by-step calculations, diagrams, and full marking-scheme explanations." },
    ],
  },
  {
    slug: "philippines-prc-let-2027-profed-gened-reviewer-taglish-ai",
    category: "World National Exams (Localized)",
    htmlLang: "tl",
    title: "PRC LET (LEPT) March 2027 Free AI Reviewer — ProfEd, GenEd & Majorship (Taglish / English)",
    metaDescription:
      "Pass the March 21, 2027 PRC LET (LEPT) on your first take! Interactive ProfEd (Assessment, Theories, RA 7836), GenEd (Math, English, Rizal) & Majorship drills with clear Taglish/English rationalizations.",
    heroBadge: "🇵🇭 Philippines PRC LET • March 21, 2027",
    h1: "PRC LET (LEPT) March 2027 Reviewer: ProfEd, GenEd & Majorship AI Coach",
    subtitle:
      "Review smarter than ₱10,000 review centers! Practice Board-style ProfEd, GenEd, and Majorship questions with crystal-clear Taglish or English rationalizations, take our zero-login 5-Q drill below, and print your Master Reviewer PDF.",
    defaultLanguage: "fil-PH",
    defaultLevel: "Advanced",
    subjectLabel: "PH PRC LET 2027",
    featuredChapters: [
      { title: "LET 2027 ProfEd Core: Piaget/Vygotsky/Erikson, Assessment (Item Analysis), Curriculum & RA 7836/4670", summary: "High-frequency situational board scenarios with exact PRC rationalization keys." },
      { title: "LET 2027 GenEd Mastery: Mathematics in the Modern World, Purposive Communication, Science & Rizal (RA 1425)", summary: "Fast computation tricks, grammar rules, and Philippine Constitution essentials." },
      { title: "LET 2027 Majorship Focus: English, Mathematics, Biological/Physical Sciences, Social Studies & TLE", summary: "Deep-dive conceptual lessons and active-recall 3D flashcards." },
    ],
    highlights: [
      "Clear Taglish & English rationalizations explaining WHY each option is right or wrong",
      "Zero-login 5-question PRC LET Speed Drill below — share your score in LET Facebook groups!",
      "Upload photos of printed LET review books/drills for instant AI rationalizations",
      "30 Free Study Credits on sign-up + affordable one-time Peso passes (zero subscriptions)",
    ],
    faqs: [
      { q: "When is the 2027 PRC LET and does AshuTeacher explain rationalizations in Taglish?", a: "Batch 1 of the 2027 PRC LET is on March 21, 2027 (Batch 2 on Sept 19, 2027). Select Filipino/Tagalog to get natural Taglish explanations for ProfEd, GenEd, and Majorship." },
    ],
  },
  {
    slug: "philippines-prc-nle-nursing-2027-np1-np5-reviewer-taglish-ai",
    category: "World National Exams (Localized)",
    htmlLang: "tl",
    title: "PNLE Nursing Board Exam May 2027 AI Reviewer — NP1–NP5 Med-Surg, OB, Pedia & Pharma (Taglish)",
    metaDescription:
      "Top the May 17–18, 2027 Philippine Nurse Licensure Exam (PNLE)! Master NP1–NP5: ABG analysis, Fluid & Electrolytes, Maternal/Child, Pharmacology, Psychiatric Nursing & RA 9173 in Taglish or English.",
    heroBadge: "🇵🇭 Philippines PNLE Nursing • May 17–18, 2027",
    h1: "PNLE May 2027 Nursing Board AI Reviewer: NP1–NP5 Rationalizations (Taglish)",
    subtitle:
      "Master Nursing Priority (ABC / Maslow), ABG interpretation, MgSO4 & Digoxin antidotes, OB/Pedia stages, and Med-Surg pathophysiology on a live Voice Blackboard in Taglish or English.",
    defaultLanguage: "fil-PH",
    defaultLevel: "Advanced",
    subjectLabel: "PH PNLE Nursing 2027",
    featuredChapters: [
      { title: "PNLE NP3 & NP4 Med-Surg: ABG Analysis, Fluid & Electrolytes, Cardiac/ECG & Respiratory Priorities", summary: "NCLEX/PNLE-style prioritization frameworks and lethal lab-value red flags." },
      { title: "PNLE NP2 Maternal & Child Health: Stages of Labor, Preeclampsia, APGAR & Pediatric Communicable Diseases", summary: "High-yield OB/Pedia tables and drug toxicity antidotes." },
      { title: "PNLE NP1 & NP5: Community Health (DOH Programs), Psychiatric Nursing Communication & Jurisprudence (RA 9173)", summary: "Therapeutic communication rules, defense mechanisms, and nursing ethics." },
    ],
    highlights: [
      "Built for Future RNs — explains tough pathophysiology & pharmacology in crisp Taglish/English",
      "Free zero-login 5-question PNLE Nursing Board Drill right on this page",
      "1-Click Printable NP1–NP5 Master Reviewer PDF + 3D Drug/Lab Flashcards",
      "30 Free Study Credits on sign-in, no credit card required",
    ],
    faqs: [
      { q: "Does AshuTeacher cover all 5 PNLE Nursing Practice areas (NP1 to NP5)?", a: "Yes — type any NP1–NP5 topic or upload a nursing practice test photo to get step-by-step rationalizations, priority rules, and printable cheat sheets." },
    ],
  },
  {
    slug: "nepal-see-2083-neb-class-12-optional-maths-science-nepali-notes",
    category: "World National Exams (Localized)",
    htmlLang: "ne",
    title: "नेपाल SEE २०८३ र कक्षा १२ (NEB) — Optional Maths, Science, Calculus र Accountancy (नेपाली AI)",
    metaDescription:
      "नेपाल SEE २०८३ (चैत) र कक्षा १२ NEB (वैशाख) परीक्षाको लागि Compulsory/Optional Maths, Science, Physics, Organic Chemistry र Accountancy नेपाली AI भ्वाइस ब्ल्याकबोर्डमा सिक्नुहोस्।",
    heroBadge: "🇳🇵 नेपाल SEE २०८३ & NEB कक्षा १२",
    h1: "नेपाल SEE २०८३ र NEB कक्षा १२: नेपाली AI भ्वाइस ब्ल्याकबोर्ड र मोडल प्रश्न PDF",
    subtitle:
      "SEE को Optional Maths (Matrices, Trigonometry, Vectors), Compulsory Maths, Science र कक्षा १२ NEB को Calculus, Mechanics र Accountancy सरल नेपाली भाषामा बुझ्नुहोस् र Master Guess Paper PDF बनाउनुहोस्।",
    defaultLanguage: "ne-IN",
    defaultLevel: "Intermediate",
    subjectLabel: "Nepal SEE & NEB (नेपाली)",
    featuredChapters: [
      { title: "SEE २०८३ Optional & Compulsory Maths (नेपालीमा): Trigonometry Proofs, Matrices, Vectors & Compound Interest", summary: "बोर्ड परीक्षामा सधैं सोधिने ४ र ५ अंकका गणित प्रश्नहरूको स्पष्ट समाधान।" },
      { title: "SEE २०८३ Science: गुरुत्वाकर्षण, चाप, प्रकाश (Lens), विद्युत, आनुवंशिकी (Genetics) र रसायनशास्त्र", summary: "सूत्र, कारण दिनुहोस् र संख्यात्मक समस्याहरूको नेपाली व्याख्या।" },
      { title: "NEB कक्षा १२ (Science & Management): Calculus, Modern Physics, Organic Chemistry & Financial Accounting", summary: "NEB र IOE Pulchowk इन्जिनियरिङ प्रवेश परीक्षाको आधारभूत तयारी।" },
    ],
    highlights: [
      "नेपाली लिपिमा SEE, NEB र IOE को लागि उच्चस्तरीय गणित र विज्ञान सिकाउने AI ब्ल्याकबोर्ड",
      "लगइन बिना नै तलको ५-प्रश्नको निःशुल्क SEE/NEB तयारी क्विज खेल्नुहोस्",
      "जुनसुकै प्रश्नपत्रको फोटो अपलोड गरी तुरुन्तै चरणबद्ध समाधान पाउनुहोस्",
      "साइन-अपमा ३० निःशुल्क स्टडी क्रेडिट — कुनै कार्ड चाहिँदैन",
    ],
    faqs: [
      { q: "के SEE Optional Maths र NEB Class 12 Calculus नेपालीमा बुझ्न सकिन्छ?", a: "हो! AshuTeacher ले हरेक LaTeX गणितीय चरण र वैज्ञानिक नियमलाई सरल नेपाली भाषामा बुझाउँछ।" },
    ],
  },
  {
    slug: "indonesia-utbk-snbt-2027-penalaran-matematika-tps-soal-pembahasan",
    category: "World National Exams (Localized)",
    htmlLang: "id",
    title: "UTBK-SNBT 2027: Penalaran Matematika, TPS Kuantitatif & Literasi — Tutor AI Bahasa Indonesia",
    metaDescription:
      "Lolos PTN impian di UTBK-SNBT 2027 (20–29 April 2027)! Latihan soal Penalaran Matematika, Pengetahuan Kuantitatif (TPS), Logika Deduktif & Literasi lengkap dengan papan tulis suara AI Bahasa Indonesia.",
    heroBadge: "🇮🇩 Indonesia UTBK-SNBT 2027 • 20–29 April",
    h1: "UTBK-SNBT 2027: Penalaran Matematika, TPS & Pembahasan Cepat AI (Bahasa Indonesia)",
    subtitle:
      "Kuasai soal HOTS Penalaran Matematika, Peluang, Statistika, Aljabar TPS, dan Literasi dalam Bahasa Indonesia bersama papan tulis suara AI — coba Tryout Kilat 5 soal gratis di bawah tanpa login!",
    defaultLanguage: "id-ID",
    defaultLevel: "Advanced",
    subjectLabel: "Indonesia UTBK 2027",
    featuredChapters: [
      { title: "UTBK 2027 Penalaran Matematika: Peluang, Kombinatorika, Statistika, Fungsi & Pertidaksamaan", summary: "Trik pengerjaan cepat soal cerita HOTS dalam 60 detik." },
      { title: "UTBK 2027 TPS Pengetahuan Kuantitatif & Penalaran Umum: Logika Silogisme, Geometri & Matriks", summary: "Strategi menaklukkan soal kecukupan data (P vs Q) dan ekuivalensi logika." },
      { title: "UTBK 2027 Literasi Bahasa Indonesia & Inggris: Gagasan Pokok, Inferensi & Sikap Penulis", summary: "Teknik skimming cepat untuk teks panjang UTBK." },
    ],
    highlights: [
      "Pembahasan langkah demi langkah dengan rumus LaTeX rapi dalam Bahasa Indonesia",
      "Tryout Kilat 5 soal UTBK-SNBT 2027 gratis tanpa login + kartu skor siap bagikan",
      "Foto soal tryout atau PDF latihan untuk langsung dibahas AI Tutor",
      "30 Kredit Belajar Gratis saat daftar — tanpa kartu kredit",
    ],
    faqs: [
      { q: "Kapan jadwal UTBK-SNBT 2027 dan apakah AshuTeacher mendukung soal TPS?", a: "UTBK-SNBT 2027 dijadwalkan pada 20–29 April 2027. Anda bisa mengetik topik TPS/Penalaran Matematika atau mengunggah foto soal untuk pembahasan lengkap dalam Bahasa Indonesia." },
    ],
  },
  {
    slug: "morocco-2eme-bac-2027-maths-physique-pc-svt-sm-darija-arabic",
    category: "World National Exams (Localized)",
    htmlLang: "ar",
    isRtl: true,
    title: "الباكالوريا المغرب 2027 (2ème Bac PC / SVT / SM) — دروس وتمارين الرياضيات والفيزياء بالدارجة والعربية",
    metaDescription:
      "استعد للامتحان الوطني للباكالوريا 2027 (2ème Bac PC, SVT, Sciences Maths)! شرح الدوال اللوغاريتمية والأسية، الأعداد العقدية، المتتاليات، الكهرباء RC/RL/RLC والميكانيك بالدارجة المغربية والعربية والفرنسية.",
    heroBadge: "🇲🇦 المغرب 2ème Bac 2027 • PC / SVT / SM",
    h1: "الباكالوريا المغرب 2027 (2ème Bac): الرياضيات والفيزياء بالدارجة والعربية والفرنسية",
    subtitle:
      "فهم دروس 2ème Bac (الدوال ln/exp، الأعداد العقدية، التكامل، الموجات، النووي، RC/RLC والميكانيك) بشرح واضح بالدارجة المغربية أو العربية مع مصطلحات فرنسية ورموز LaTeX — جرب اختبار الـ 5 أسئلة المجاني أسفله!",
    defaultLanguage: "ary-MA",
    defaultLevel: "Advanced",
    subjectLabel: "Morocco 2ème Bac 2027",
    featuredChapters: [
      { title: "2ème Bac Maths: Limites, Fonctions ln/exp, Suites Numériques, Nombres Complexes & Calcul Intégral", summary: "تمارين الامتحانات الوطنية السابقة خطوة بخطوة مع شرح بالدارجة أو العربية." },
      { title: "2ème Bac Physique: Ondes Mécaniques/Lumineuses, Décroissance Radioactive, RC/RL/RLC & Lois de Newton", summary: "جميع العلاقات الأساسية ومنهجية الإجابة في الامتحان الوطني." },
      { title: "2ème Bac Chimie: Suivi Temporel, Acide-Base (pH, pKa), Piles & Estérification-Hydrolyse", summary: "جدول التقدم (Tableau d'avancement) والتمارين المتكررة في الوطني." },
    ],
    highlights: [
      "أول سبورة ذكية بالصوت تشرح دروس 2ème Bac PC/SVT/SM بالدارجة المغربية والعربية والفرنسية",
      "صوّر أي تمرين من الامتحانات الوطنية السابقة واحصل على الحل الكامل فوراً",
      "اختبار سريع مجاني من 5 أسئلة بدون تسجيل لمعرفة مستواك قبل الامتحان",
      "30 رصيداً مجانياً عند التسجيل بدون بطاقة بنكية",
    ],
    faqs: [
      { q: "هل يشرح AshuTeacher دروس الباكالوريا المغربية (خيار فرنسي) بالدارجة المغربية؟", a: "نعم! يحافظ على المصطلحات العلمية والرموز بالفرنسية وLaTeX مع شرح الفكرة والخطوات بالدارجة المغربية أو العربية الفصحى." },
    ],
  },
  {
    slug: "saudi-uae-qudurat-tahsili-2027-quantitative-physics-math-arabic",
    category: "World National Exams (Localized)",
    htmlLang: "ar",
    isRtl: true,
    title: "اختبار القدرات الكمي والتحصيلي 2027 — شرح رياضيات وفيزياء وكيمياء بالسبورة الصوتية الذكية",
    metaDescription:
      "حقق +95 في اختبار القدرات (كمي) والتحصيلي 2027 (السعودية والخليج)! شرح سريع للنسب، الهندسة، التفاضل والتكامل، الفيزياء، الكيمياء والأحياء على سبورة ذكية بالصوت العربي.",
    heroBadge: "🇸🇦🇦🇪 قدرات وتحصيلي 2027 • السعودية والخليج",
    h1: "القدرات الكمي والتحصيلي 2027: سبورة ذكية بالصوت العربي لحل التجميعات خطوة بخطوة",
    subtitle:
      "اتقن استراتيجيات الحل السريع في القدرات الكمي وأهم تجميعات التحصيلي (رياضيات، فيزياء، كيمياء، أحياء) بشرح عربي واضح ومعادلات LaTeX — اختبر جاهزيتك الآن في 5 أسئلة مجانية بدون تسجيل!",
    defaultLanguage: "ar-SA",
    defaultLevel: "Advanced",
    subjectLabel: "Gulf Qudurat/Tahsili",
    featuredChapters: [
      { title: "القدرات الكمي: اختصارات النسب المئوية، الهندسة السريعة، الجذور، الأسس والمسائل الكلامية", summary: "طرق الحل في أقل من 40 ثانية مع أمثلة من أهم التجميعات." },
      { title: "التحصيلي رياضيات: التفاضل والتكامل، النهايات، المصفوفات، المتجهات والاحتمالات", summary: "شرح القوانين الأساسية وحل مسائل التحصيلي المتكررة." },
      { title: "التحصيلي فيزياء وكيمياء: قوانين نيوتن، الكهرباء، البصريات، الاتزان الكيميائي والعضوية", summary: "ملخصات ذهبية قابلة للطباعة PDF لليلة الاختبار." },
    ],
    highlights: [
      "شرح عربي فصيح وواضح لمعادلات القدرات والتحصيلي بالصوت والكتابة",
      "ارفع صورة أي سؤال من التجميعات لتحصل على الحل المختصر فوراً",
      "اختبار جاهزية مجاني من 5 أسئلة مع بطاقة نتيجة للمشاركة",
      "30 رصيداً مجانياً عند التسجيل + باقات فورية بدون اشتراك شهري",
    ],
    faqs: [
      { q: "هل يناسب AshuTeacher طلاب القدرات والتحصيلي في السعودية والإمارات؟", a: "نعم، يغطي الكمي والتحصيلي (رياضيات وفيزياء وكيمياء وأحياء) ويدعم العملات المحلية (ريال سعودي ودرهم إماراتي) مع 30 رصيداً مجانياً للبدء." },
    ],
  },
  {
    slug: "east-africa-swahili-amharic-kcse-necta-esslce-2027-stem-ai-tutor",
    category: "World National Exams (Localized)",
    htmlLang: "sw",
    title: "East Africa AI STEM Tutor in Swahili (Kiswahili) & Amharic (አማርኛ) — KCSE, NECTA & Ethiopia ESSLCE 2027",
    metaDescription:
      "First AI Voice Blackboard teaching Calculus, Physics, Organic Chemistry, Biology & Programming in Kiswahili (Kenya KCSE / Tanzania NECTA) and Amharic (አማርኛ — Ethiopia ESSLCE 2027). Free zero-login drill + 30 Free Credits.",
    heroBadge: "🇰🇪🇹🇿🇪🇹 Kiswahili & አማርኛ • KCSE / NECTA / ESSLCE 2027",
    h1: "Master KCSE, NECTA & Ethiopia ESSLCE STEM in Kiswahili, Amharic (አማርኛ) & English",
    subtitle:
      "Most AI tutors ignore African languages for advanced math and science. Watch Calculus, Mechanics, Electrochemistry, Genetics, and Python explained clearly on a live Voice Blackboard in Kiswahili, Amharic (አማርኛ), Somali, or English.",
    defaultLanguage: "sw-KE",
    defaultLevel: "Advanced",
    subjectLabel: "Swahili/Amharic STEM",
    featuredChapters: [
      { title: "Advanced Maths (Kiswahili / አማርኛ / English): Calculus, Matrices, Vectors, Trigonometry & Probability", summary: "Full step-by-step KCSE, NECTA Form 4/6 & ESSLCE Grade 12 proofs." },
      { title: "Physics Mastery: Newton's Laws, Electricity, Waves, Optics & Radioactivity", summary: "Worked numerical derivations with clear LaTeX equations." },
      { title: "Chemistry & Biology: Mole Concept, Organic Chemistry, Electrochemistry & Genetics", summary: "High-yield exam equations, pathways, and 1-night printable PDFs." },
    ],
    highlights: [
      "Breaks the English-only barrier with native Kiswahili & Amharic (አማርኛ) STEM explanations",
      "Free zero-login 5-question East Africa STEM Readiness Drill below",
      "Snap a photo of any KCSE, NECTA, or ESSLCE past paper for step-by-step worked answers",
      "30 Free Study Credits on sign-in — no credit card required",
    ],
    faqs: [
      { q: "Can Ethiopian students study ESSLCE Grade 12 Physics and Calculus in Amharic (አማርኛ)?", a: "Yes! Select Amharic (አማርኛ) or Swahili (Kiswahili) in AshuTeacher to keep scientific symbols accurate while explaining every step clearly in your mother tongue." },
    ],
  },
  {
    slug: "sri-lanka-sinhala-gce-al-uzbekistan-dtm-2027-maths-physics-ai",
    category: "World National Exams (Localized)",
    htmlLang: "si",
    title: "Sri Lanka GCE A/L (සිංහල / தமிழ்) & Uzbekistan DTM (Oʻzbek) 2027 — Combined Maths, Physics & Chemistry AI",
    metaDescription:
      "Ultra-rare native AI Voice Blackboard for Sri Lanka GCE A/L Combined Mathematics, Physics & Chemistry in Sinhala (සිංහල) & Tamil, plus Uzbekistan DTM Mathematics, Physics & Coding in Uzbek (Oʻzbekcha).",
    heroBadge: "🇱🇰🇺🇿 සිංහල GCE A/L (Aug 2027) & Oʻzbek DTM",
    h1: "GCE A/L (සිංහල) & Uzbekistan DTM (Oʻzbekcha) Advanced Maths & Physics AI Blackboard",
    subtitle:
      "Master Sri Lanka G.C.E. A/L Combined Maths (Pure & Applied), Physics Mechanics/Fields, Organic Chemistry in Sinhala (සිංහල) or Tamil — and Uzbekistan DTM Higher Maths, Physics & Python in Uzbek (Oʻzbekcha).",
    defaultLanguage: "si-LK",
    defaultLevel: "Advanced",
    subjectLabel: "Sinhala A/L & Uzbek DTM",
    featuredChapters: [
      { title: "GCE A/L Combined Mathematics (සිංහල / English): Calculus, Complex Numbers, Statics, Dynamics & Probability", summary: "Full past-paper structured & essay problem derivations in crisp LaTeX." },
      { title: "GCE A/L Physics & Chemistry (සිංහල): Mechanics, Fields, Electronics, Energetics & Organic Conversions", summary: "Step-by-step island-rank problem-solving techniques and formula sheets." },
      { title: "Uzbekistan DTM 2027 (Oʻzbek tilida): Matematika (Integrallar, Geometriya), Fizika va Dasturlash", summary: "DTM milliy sertifikat va kirish imtihonlari uchun tezkor yechimlar." },
    ],
    highlights: [
      "One of the world's only AI Voice Blackboards solving A/L & DTM STEM in Sinhala (සිංහල) and Uzbek (Oʻzbek)",
      "Zero-login 5-question STEM Readiness Drill below + instant shareable scorecard",
      "Upload any GCE A/L or DTM past paper photo/PDF for complete worked solutions",
      "30 Free Study Credits on sign-in — zero credit card required",
    ],
    faqs: [
      { q: "Does AshuTeacher support Sri Lanka GCE A/L Combined Maths in Sinhala script (සිංහල)?", a: "Yes! Choose Sinhala (සිංහල), Tamil (தமிழ்), or Uzbek (Oʻzbek) in the language selector to study every derivation in authentic native script." },
    ],
  },
];

export function getSeoLandingPageBySlug(slug: string): SeoLandingPage | undefined {
  return SEO_LANDING_PAGES.find((p) => p.slug === slug);
}

export function isSeoFeaturedChapter(topicTitle: string): boolean {
  const clean = String(topicTitle || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  if (!clean) return false;
  return SEO_LANDING_PAGES.some((page) =>
    page.featuredChapters.some(
      (ch) =>
        ch.title.trim().toLowerCase().replace(/\s+/g, " ") === clean
    )
  );
}
