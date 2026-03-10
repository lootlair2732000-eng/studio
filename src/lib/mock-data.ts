
export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  subjectId: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  tags: string[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
  questionCount: number;
}

export interface ExamCategory {
  id: string;
  name: string;
  icon: string;
}

export const SUBJECTS: Subject[] = [
  { id: 'gk', name: 'General Knowledge (GK)', icon: 'Globe', description: 'इतिहास, भूगोल, राजनीति, विज्ञान', questionCount: 1200 },
  { id: 'hindi', name: 'Hindi (हिंदी)', icon: 'Languages', description: 'व्याकरण, साहित्य', questionCount: 600 },
  { id: 'math', name: 'Mathematics (गणित)', icon: 'Calculator', description: 'अंकगणित, बीजगणित, ज्यामिति', questionCount: 940 },
  { id: 'reasoning', name: 'Reasoning (तर्कशक्ति)', icon: 'Brain', description: 'तार्किक, मौखिक, विश्लेषणात्मक', questionCount: 850 },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'ssc', name: 'SSC', icon: 'ShieldCheck' },
  { id: 'upsc', name: 'UPSC', icon: 'Library' },
  { id: 'railway', name: 'Railway', icon: 'TrainFront' },
  { id: 'up-police', name: 'UP Police', icon: 'Users' },
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'gk1',
    subjectId: 'gk',
    questionText: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?',
    options: ['प्रतिभा पाटिल', 'इन्दिरा गांधी', 'सुषमा स्वराज', 'सरोजिनी नायडू'],
    correctAnswer: 'इन्दिरा गांधी',
    explanation: 'इन्दिरा गांधी भारत की पहली और एकमात्र महिला प्रधानमंत्री थीं।',
    tags: ['इतिहास']
  },
  {
    id: 'gk2',
    subjectId: 'gk',
    questionText: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन सा है?',
    options: ['उत्तर प्रदेश', 'मध्य प्रदेश', 'राजस्थान', 'महाराष्ट्र'],
    correctAnswer: 'राजस्थान',
    explanation: 'राजस्थान भारत का सबसे बड़ा राज्य है (क्षेत्रफल के आधार पर)।',
    tags: ['भूगोल']
  },
  {
    id: 'h1',
    subjectId: 'hindi',
    questionText: 'निम्नलिखित में से कौन सा शब्द "शुद्ध" है?',
    options: ['आर्शीवाद', 'आशीर्वाद', 'अशीर्वाद', 'आरशिवाद'],
    correctAnswer: 'आशीर्वाद',
    explanation: 'आशीर्वाद सही वर्तनी वाला शब्द है।',
    tags: ['वर्तनी']
  },
  {
    id: 'm1',
    subjectId: 'math',
    questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?',
    options: ['10', '20', '5', '15'],
    correctAnswer: '10',
    explanation: '2x = 30 - 10 => 2x = 20 => x = 10.',
    tags: ['बीजगणित']
  },
  {
    id: 'r1',
    subjectId: 'reasoning',
    questionText: 'यदि पानी को भोजन कहा जाए, भोजन को वृक्ष कहा जाए, वृक्ष को आकाश कहा जाए, तो फल कहाँ लगेंगे?',
    options: ['वृक्ष', 'भोजन', 'आकाश', 'पानी'],
    correctAnswer: 'आकाश',
    explanation: 'फल वृक्ष पर लगते हैं, और प्रश्न के अनुसार वृक्ष को "आकाश" कहा गया है।',
    tags: ['कोडिंग']
  }
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  testsTaken: number;
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'राहुल शर्मा', score: 2450, testsTaken: 45 },
  { rank: 2, name: 'प्रिया सिंह', score: 2320, testsTaken: 42 },
  { rank: 3, name: 'अंकित वर्मा', score: 2210, testsTaken: 38 },
  { rank: 4, name: 'स्नेहा गुप्ता', score: 2150, testsTaken: 40 },
  { rank: 5, name: 'विक्रम आदित्य', score: 2080, testsTaken: 35 },
];
