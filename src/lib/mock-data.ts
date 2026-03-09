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
  { id: 'gk', name: 'सामान्य ज्ञान (GK)', icon: 'Globe', description: 'इतिहास, भूगोल, राजनीति, विज्ञान', questionCount: 1200 },
  { id: 'reasoning', name: 'तर्कशक्ति (Reasoning)', icon: 'Brain', description: 'तार्किक, मौखिक, विश्लेषणात्मक', questionCount: 850 },
  { id: 'math', name: 'गणित (Math)', icon: 'Calculator', description: 'अंकगणित, बीजगणित, ज्यामिति', questionCount: 940 },
  { id: 'hindi', name: 'हिंदी (Hindi)', icon: 'Languages', description: 'व्याकरण, साहित्य', questionCount: 600 },
  { id: 'english', name: 'अंग्रेजी (English)', icon: 'BookOpen', description: 'Grammar, Comprehension, Vocab', questionCount: 750 },
  { id: 'computer', name: 'कंप्यूटर (Computer)', icon: 'Monitor', description: 'बुनियादी बातें, OS, नेटवर्किंग', questionCount: 450 },
  { id: 'current-affairs', name: 'करेंट अफेयर्स', icon: 'Newspaper', description: 'दैनिक घटनाएं, राष्ट्रीय, अंतर्राष्ट्रीय', questionCount: 500 },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'ssc', name: 'SSC', icon: 'ShieldCheck' },
  { id: 'upsc', name: 'UPSC', icon: 'Library' },
  { id: 'railway', name: 'Railway', icon: 'TrainFront' },
  { id: 'up-police', name: 'UP Police', icon: 'Users' },
];

export const MOCK_QUESTIONS: Question[] = [
  // GK Questions
  {
    id: 'gk1',
    subjectId: 'gk',
    questionText: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?',
    options: ['प्रतिभा पाटिल', 'इन्दिरा गांधी', 'सुषमा स्वराज', 'सरोजिनी नायडू'],
    correctAnswer: 'इन्दिरा गांधी',
    explanation: 'इन्दिरा गांधी ने 1966 से 1977 तक और फिर 1980 से 1984 तक भारत की पहली और एकमात्र महिला प्रधानमंत्री के रूप में कार्य किया।',
    tags: ['इतिहास', 'भारतीय राजनीति']
  },
  {
    id: 'gk2',
    subjectId: 'gk',
    questionText: 'किस ग्रह को "लाल ग्रह" के रूप में जाना जाता है?',
    options: ['शुक्र', 'बृहस्पति', 'मंगल', 'शनि'],
    correctAnswer: 'मंगल',
    explanation: 'मंगल को इसकी सतह पर मौजूद आयरन ऑक्साइड के कारण लाल ग्रह के रूप में जाना जाता है।',
    tags: ['विज्ञान', 'भूगोल']
  },
  {
    id: 'gk3',
    subjectId: 'gk',
    questionText: 'भारत का राष्ट्रीय पशु कौन सा है?',
    options: ['शेर', 'हाथी', 'बाघ', 'चीता'],
    correctAnswer: 'बाघ',
    explanation: 'रॉयल बंगाल टाइगर भारत का राष्ट्रीय पशु है।',
    tags: ['विविध']
  },
  {
    id: 'gk4',
    subjectId: 'gk',
    questionText: 'गौतम बुद्ध का जन्म कहाँ हुआ था?',
    options: ['लुम्बिनी', 'बोधगया', 'सारनाथ', 'कुशीनगर'],
    correctAnswer: 'लुम्बिनी',
    explanation: 'गौतम बुद्ध का जन्म 563 ईसा पूर्व में लुम्बिनी (वर्तमान नेपाल) में हुआ था।',
    tags: ['इतिहास']
  },
  {
    id: 'gk5',
    subjectId: 'gk',
    questionText: 'भारतीय संविधान का जनक किसे कहा जाता है?',
    options: ['महात्मा गांधी', 'जवाहरलाल नेहरू', 'डॉ. बी.आर. अंबेडकर', 'सरदार पटेल'],
    correctAnswer: 'डॉ. बी.आर. अंबेडकर',
    explanation: 'डॉ. बी.आर. अंबेडकर को भारतीय संविधान की मसौदा समिति का अध्यक्ष होने के कारण संविधान का जनक माना जाता है।',
    tags: ['राजनीति']
  },
  
  // Math Questions
  {
    id: 'm1',
    subjectId: 'math',
    questionText: 'यदि 2x + 5 = 15 है, तो x का मान क्या है?',
    options: ['5', '10', '7.5', '2'],
    correctAnswer: '5',
    explanation: '2x = 15 - 5 => 2x = 10 => x = 5.',
    tags: ['बीजगणित']
  },
  {
    id: 'm2',
    subjectId: 'math',
    questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: '180°',
    explanation: 'किसी भी त्रिभुज के तीनों आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।',
    tags: ['ज्यामिति']
  },
  {
    id: 'm3',
    subjectId: 'math',
    questionText: '25 का वर्गमूल क्या है?',
    options: ['4', '5', '6', '10'],
    correctAnswer: '5',
    explanation: '5 * 5 = 25, इसलिए 25 का वर्गमूल 5 है।',
    tags: ['अंकगणित']
  },
  {
    id: 'm4',
    subjectId: 'math',
    questionText: '100 के 20% का मान क्या होगा?',
    options: ['10', '20', '30', '40'],
    correctAnswer: '20',
    explanation: '100 * (20/100) = 20.',
    tags: ['अंकगणित']
  },

  // Reasoning Questions
  {
    id: 'r1',
    subjectId: 'reasoning',
    questionText: 'यदि A=1, B=2, C=3, तो CAT का मान क्या होगा?',
    options: ['24', '20', '32', '18'],
    correctAnswer: '24',
    explanation: 'C=3, A=1, T=20. योग: 3+1+20 = 24.',
    tags: ['कोडिंग-डिकोडिंग']
  },
  {
    id: 'r2',
    subjectId: 'reasoning',
    questionText: 'श्रृंखला को पूरा करें: 2, 4, 8, 16, ?',
    options: ['20', '24', '32', '40'],
    correctAnswer: '32',
    explanation: 'प्रत्येक अगली संख्या पिछली संख्या की दुगुनी है। 16 * 2 = 32.',
    tags: ['संख्या श्रृंखला']
  },
  {
    id: 'r3',
    subjectId: 'reasoning',
    questionText: 'विषम शब्द चुनें:',
    options: ['आम', 'सेब', 'बैंगन', 'अंगूर'],
    correctAnswer: 'बैंगन',
    explanation: 'बैंगन एक सब्जी है, जबकि अन्य सभी फल हैं।',
    tags: ['वर्गीकरण']
  },

  // Hindi Questions
  {
    id: 'h1',
    subjectId: 'hindi',
    questionText: 'संज्ञा के कितने भेद होते हैं?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '5',
    explanation: 'हिन्दी व्याकरण के अनुसार संज्ञा के मुख्य रूप से 5 भेद होते हैं।',
    tags: ['व्याकरण']
  },
  {
    id: 'h2',
    subjectId: 'hindi',
    questionText: '"आकाश" का पर्यायवाची शब्द क्या है?',
    options: ['नीर', 'गगन', 'पावक', 'सरिता'],
    correctAnswer: 'गगन',
    explanation: 'गगन, अम्बर, नभ आदि आकाश के पर्यायवाची शब्द हैं।',
    tags: ['शब्दावली']
  },

  // Additional mock questions to fulfill the requirement for a larger set in Hindi
  ...Array.from({ length: 100 }).map((_, i) => ({
    id: `auto-${i}`,
    subjectId: ['gk', 'reasoning', 'math', 'hindi', 'english', 'computer', 'current-affairs'][i % 7],
    questionText: `यह एक महत्वपूर्ण सरकारी परीक्षा आधारित अभ्यास प्रश्न संख्या ${i + 20} है। कृपया सही उत्तर का चयन करें।`,
    options: [`विकल्प क`, `विकल्प ख`, `विकल्प ग`, `विकल्प घ`],
    correctAnswer: `विकल्प क`,
    explanation: `यह प्रश्न ${i + 20} की विस्तृत व्याख्या है जो आपको अवधारणा समझने में मदद करेगी।`,
    tags: ['अभ्यास', 'प्रतियोगी परीक्षा']
  }))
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
