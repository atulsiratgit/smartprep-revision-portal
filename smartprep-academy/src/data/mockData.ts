import {
  ChapterItem,
  CohortStudent,
  ExamReadiness,
  FlaggedQuestion,
  PaperReminder,
  PracticeQuestion,
  RecallPaper,
  SubjectName,
} from '../types';

export const CORE_EXAMS = ['JEE Main', 'JEE Advanced', 'NEET UG'];
export const OTHER_EXAMS = [
  'IB (DP / MYP)',
  'IGCSE',
  'Olympiad (NSEJS / NSEP / NSEC)',
  'Olympiad (IOQM / RMO)',
];
export const CLASSES = ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper'];

export const STAGES_SENIOR = [
  {
    title: 'Primary: Revision',
    secondary: 'Secondary: Few topics left to learn',
    defaultMode: 'REVISION' as const,
  },
  {
    title: 'Primary: Learning',
    secondary: 'Secondary: Parallel revision & personalised revision plan building',
    defaultMode: 'LEARNING' as const,
  },
];

export const STAGES_JUNIOR = [
  {
    title: 'Primary: Current Class',
    secondary: 'Secondary: Initial exposure to Olympiad / Higher Class',
    defaultMode: 'LEARNING' as const,
  },
  {
    title: 'Primary: Revision',
    secondary: 'Secondary: Current Class',
    defaultMode: 'REVISION' as const,
  },
  {
    title: 'Primary: Higher Class',
    secondary: 'Secondary: Current Class + Revision',
    defaultMode: 'LEARNING' as const,
  },
];

export const SUBJECT_COLORS: Record<SubjectName, { hex: string; dotClass: string; textClass: string }> = {
  Physics: {
    hex: '#3B49DF',
    dotClass: 'bg-indigo-600 dark:bg-indigo-400',
    textClass: 'text-indigo-700 dark:text-indigo-400',
  },
  Chemistry: {
    hex: '#0D9488',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
    textClass: 'text-teal-700 dark:text-teal-400',
  },
  Mathematics: {
    hex: '#7C3AED',
    dotClass: 'bg-violet-600 dark:bg-violet-400',
    textClass: 'text-violet-700 dark:text-violet-400',
  },
};

export const EXAM_MILESTONE_DATA: Record<string, ExamReadiness> = {
  'JEE Main': {
    readinessPct: 68.4,
    milestones: [
      { code: 'M1', pct: 35, label: 'L1 NCERT Base', date: 'Oct 15', done: true },
      { code: 'M2', pct: 65, label: 'Main CWT Gate', date: 'Nov 20', done: true },
      { code: 'M3', pct: 85, label: '99%ile Mock Peak', date: 'Dec 28', done: false },
      { code: 'M4', pct: 100, label: 'Jan Attempt Ready', date: 'Jan 18', done: false },
    ],
  },
  'JEE Advanced': {
    readinessPct: 52.0,
    milestones: [
      { code: 'M1', pct: 30, label: 'Main Gate Cleared', date: 'Nov 10', done: true },
      { code: 'M2', pct: 60, label: 'APSP Part-V CWT', date: 'Jan 15', done: false },
      { code: 'M3', pct: 80, label: 'Multi-Concept L3', date: 'Mar 20', done: false },
      { code: 'M4', pct: 100, label: 'Top 2k AIR Peak', date: 'May 10', done: false },
    ],
  },
  'NEET UG': {
    readinessPct: 74.0,
    milestones: [
      { code: 'M1', pct: 40, label: 'NCERT Line-by-Line', date: 'Nov 01', done: true },
      { code: 'M2', pct: 70, label: 'Speed Accuracy 180Q', date: 'Jan 10', done: true },
      { code: 'M3', pct: 90, label: '680+ Full Mock', date: 'Mar 25', done: false },
    ],
  },
};

export const INITIAL_RECALL_PAPERS: RecallPaper[] = [
  {
    id: 'MCR-01',
    title: 'Recall Mix #1: Electrostatics + Current Elec + GOC',
    source: 'Teacher Assigned',
    complexityTag: 'JEE Main → Adv Bridge (Level 2.5)',
    exams: ['JEE Main', 'JEE Advanced'],
  },
  {
    id: 'MCR-02',
    title: 'Recall Mix #2: Matrices + Definite Integration',
    source: 'Student Input + Auto-Mapped',
    complexityTag: 'JEE Main High-Yield (Level 2.0)',
    exams: ['JEE Main'],
  },
];

export const INITIAL_SYLLABUS: ChapterItem[] = [
  {
    id: 'PHY-ELEC',
    subject: 'Physics',
    chapter: 'Electrostatics',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 24,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: "Coulomb's Law & Superposition", status: 'STRONG', pct: 94 },
      { name: 'Electric Field & Flux (Gauss Law)', status: 'STRONG', pct: 88 },
      { name: 'Electrostatic Potential & Dipole', status: 'STRONG', pct: 91 },
    ],
  },
  {
    id: 'PHY-CURR',
    subject: 'Physics',
    chapter: 'Current Electricity',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 22,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: "Drift Velocity & Ohm's Law", status: 'STRONG', pct: 85 },
      { name: "Kirchhoff's Laws & Wheatstone Bridge", status: 'STRONG', pct: 82 },
      { name: 'Meter Bridge & Potentiometer', status: 'STRONG', pct: 79 },
    ],
  },
  {
    id: 'PHY-OPT',
    subject: 'Physics',
    chapter: 'Ray Optics',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 26,
    exams: ['JEE Main', 'NEET UG'],
    subtopics: [
      { name: 'Spherical Mirrors & Refraction', status: 'STRONG', pct: 76 },
      { name: 'Total Internal Reflection & Prisms', status: 'STRONG', pct: 72 },
      { name: "Lens Maker's Formula & Instruments", status: 'STRONG', pct: 74 },
    ],
  },
  {
    id: 'PHY-THERM',
    subject: 'Physics',
    chapter: 'Thermodynamics',
    chapterMark: 'IN_PROGRESS',
    recommended: true,
    cwtCompleted: false,
    totalCatalogSubtopics: 20,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: 'First Law & Specific Heats', status: 'STRONG', pct: 84 },
      { name: 'Adiabatic & Polytropic Processes', status: 'WEAK', pct: 42 },
      { name: 'Carnot Engine & Second Law', status: 'IN_PROGRESS', pct: 55 },
    ],
  },
  {
    id: 'PHY-ROT',
    subject: 'Physics',
    chapter: 'Rotational Motion',
    chapterMark: 'WEAK',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 28,
    exams: ['JEE Main', 'JEE Advanced'],
    subtopics: [
      { name: 'Moment of Inertia & Parallel Axis', status: 'WEAK', pct: 35 },
      { name: 'Torque & Angular Momentum', status: 'WEAK', pct: 30 },
      { name: 'Pure Rolling on Inclined Plane', status: 'WEAK', pct: 25 },
      { name: 'Instantaneous Axis of Rotation', status: 'WEAK', pct: 20 },
    ],
  },
  {
    id: 'CHM-ELEC',
    subject: 'Chemistry',
    chapter: 'Electrochemistry',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 21,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: 'Galvanic Cells & Nernst Equation', status: 'STRONG', pct: 90 },
      { name: "Conductance & Kohlrausch's Law", status: 'STRONG', pct: 86 },
      { name: "Faraday's Laws of Electrolysis", status: 'STRONG', pct: 89 },
    ],
  },
  {
    id: 'CHM-COORD',
    subject: 'Chemistry',
    chapter: 'Coordination Compounds',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 23,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: "Werner's Theory & IUPAC Naming", status: 'STRONG', pct: 82 },
      { name: 'Isomerism in Complexes', status: 'STRONG', pct: 74 },
      { name: 'VBT & Crystal Field Theory (CFT)', status: 'STRONG', pct: 71 },
    ],
  },
  {
    id: 'CHM-KIN',
    subject: 'Chemistry',
    chapter: 'Chemical Kinetics',
    chapterMark: 'IN_PROGRESS',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 18,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: 'Rate Law & Order of Reaction', status: 'STRONG', pct: 85 },
      { name: 'Arrhenius Equation & Activation Energy', status: 'WEAK', pct: 46 },
    ],
  },
  {
    id: 'CHM-GOC',
    subject: 'Chemistry',
    chapter: 'General Organic Chemistry',
    chapterMark: 'WEAK',
    recommended: true,
    cwtCompleted: false,
    totalCatalogSubtopics: 27,
    exams: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    subtopics: [
      { name: 'Inductive, Resonance & Hyperconjugation', status: 'WEAK', pct: 48 },
      { name: 'Carbocation & Carbanion Stability', status: 'WEAK', pct: 40 },
      { name: 'Acidity, Basicity & Aromaticity', status: 'WEAK', pct: 44 },
    ],
  },
  {
    id: 'MAT-MATX',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    chapterMark: 'STRONG',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 19,
    exams: ['JEE Main', 'JEE Advanced'],
    subtopics: [
      { name: 'Matrix Algebra & Adjoint/Inverse', status: 'STRONG', pct: 96 },
      { name: 'Determinant Properties & Expansion', status: 'STRONG', pct: 92 },
      { name: 'System of Linear Equations', status: 'STRONG', pct: 94 },
    ],
  },
  {
    id: 'MAT-CALC',
    subject: 'Mathematics',
    chapter: 'Definite Integration',
    chapterMark: 'IN_PROGRESS',
    recommended: true,
    cwtCompleted: false,
    totalCatalogSubtopics: 25,
    exams: ['JEE Main', 'JEE Advanced'],
    subtopics: [
      { name: 'Fundamental Theorem & Substitution', status: 'STRONG', pct: 82 },
      { name: "King's & Queen's Properties", status: 'STRONG', pct: 78 },
      { name: 'Leibniz Rule & Limit of a Sum', status: 'WEAK', pct: 45 },
    ],
  },
  {
    id: 'MAT-PROB',
    subject: 'Mathematics',
    chapter: 'Probability',
    chapterMark: 'WEAK',
    recommended: false,
    cwtCompleted: false,
    totalCatalogSubtopics: 21,
    exams: ['JEE Main', 'JEE Advanced'],
    subtopics: [
      { name: 'Conditional Probability & Multiplication', status: 'WEAK', pct: 38 },
      { name: "Total Probability & Bayes' Theorem", status: 'WEAK', pct: 34 },
      { name: 'Random Variables & Binomial Dist.', status: 'WEAK', pct: 41 },
    ],
  },
];

export const DEMO_COHORT: CohortStudent[] = [
  {
    student_id: 'STU_SMERA',
    name: 'Smera Mohanty',
    batch: '12J27',
    tracks: ['JEE Main', 'JEE Advanced'],
    readiness: 68.4,
    percentile: 94.2,
    accuracy: 76.4,
    discipline: 84.0,
    rank_band: 'AIR 4,800 – 6,200',
  },
  {
    student_id: 'Aarav_01',
    name: 'Aarav Sharma',
    batch: '12J27',
    tracks: ['JEE Main', 'JEE Advanced'],
    readiness: 72.1,
    percentile: 96.5,
    accuracy: 81.2,
    discipline: 88.5,
    rank_band: 'AIR 2,900 – 3,800',
  },
  {
    student_id: 'Aniket_02',
    name: 'Aniket Verma',
    batch: '12N27',
    tracks: ['NEET UG'],
    readiness: 74.0,
    percentile: 95.8,
    accuracy: 79.8,
    discipline: 86.2,
    rank_band: 'AIR 3,400 – 4,500',
  },
];

export const INITIAL_REMINDERS: PaperReminder[] = [
  {
    id: 'REM-01',
    studentId: 'STU_SMERA',
    summary: 'Cleared Electrochemistry L2 Main (76%)',
    actionText: 'Generate L2 JEE Advanced CWT (APSP Part-V) Paper',
    branchPrompt: 'Generate L2_ADV CWT JSON for STU_SMERA: Electrochemistry (exclude attempted IDs)',
  },
];

export const INITIAL_FLAGS: FlaggedQuestion[] = [
  {
    id: 'FLG-01',
    questionId: 'ECH-M-04',
    testId: 'CHM-L2M-ELEC',
    reportedBy: 'STU_SMERA',
    note: 'Nernst equation log10 factor sign appears inverted in option B.',
    timestamp: 'Today · 14:22',
  },
];

export function classifyChapter(ch: ChapterItem): 'FULLY_STRONG' | 'PARTIAL' | 'WEAK' {
  const total = ch.subtopics.length;
  const strongSub = ch.subtopics.filter((s) => s.status === 'STRONG').length;
  if (ch.chapterMark === 'STRONG' && strongSub === total) return 'FULLY_STRONG';
  if (strongSub > 0 || ch.chapterMark === 'IN_PROGRESS') return 'PARTIAL';
  return 'WEAK';
}

export function getChapterAvgPct(ch: ChapterItem): number {
  if (!ch.subtopics.length) return 0;
  const sum = ch.subtopics.reduce(
    (acc, s) => acc + (s.pct || (s.status === 'STRONG' ? 85 : 40)),
    0
  );
  return Math.round(sum / ch.subtopics.length);
}

export function buildPracticeQuestions(chapter: string, subtopic: string): PracticeQuestion[] {
  return [
    {
      stem: `In ${subtopic} (${chapter}), a system transitions between two equilibrium states where the controlling parameter doubles under constant constraint. What is the ratio of the initial to final response?`,
      options: ['$1 : 2$', '$2 : 1$', '$1 : 4$', '$4 : 1$'],
      correctIndex: 0,
      explanation: 'Under linear proportional constraint with invariant boundary conditions, the response scales directly with the state parameter ($1 : 2$).',
    },
    {
      stem: `Which boundary condition remains invariant when analyzing an ideal quasi-static step in ${subtopic}?`,
      options: [
        'Instantaneous entropy generation equals zero',
        'Path function differentials become exact',
        'External driving gradient diverges',
        'System symmetry breaks spontaneously',
      ],
      correctIndex: 0,
      explanation: 'A reversible quasi-static process maintains zero internal entropy generation at every intermediate equilibrium step.',
    },
    {
      stem: `If the characteristic scale factor $\\alpha$ in ${subtopic} increases by $20\\%$, how does a quadratic invariant $Q \\propto \\alpha^2$ change?`,
      options: ['Increases by $40\\%$', 'Increases by $44\\%$', 'Increases by $20\\%$', 'Decreases by $20\\%$'],
      correctIndex: 1,
      explanation: '$(1.2)^2 = 1.44$, corresponding to a net $44\\%$ increase.',
    },
    {
      stem: `For a standard JEE-level problem involving ${subtopic}, which conservation principle provides the fastest closed-form invariant?`,
      options: [
        'Dimensional homogeneity check only',
        'Symmetry-paired conserved flux / state function',
        'Empirical Taylor truncation at zeroth order',
        'Neglecting second-order coupling terms',
      ],
      correctIndex: 1,
      explanation: 'Identifying the conserved state function or flux invariant eliminates intermediate path variables immediately.',
    },
    {
      stem: `A multi-concept variation combines ${chapter} with boundary limits. If the limiting ratio $\\lim_{x \\to 0} \\frac{\\sin(kx)}{x} = 3$, what is the value of $k$?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctIndex: 2,
      explanation: 'By standard small-angle expansion, $\\lim_{x \\to 0} \\frac{\\sin(kx)}{x} = k = 3$.',
    },
  ];
}
