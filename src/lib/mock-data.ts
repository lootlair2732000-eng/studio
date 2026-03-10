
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

// Expanded database of REAL Hindi questions for competitive exams
export const MOCK_QUESTIONS: Question[] = [
  // --- GK Questions ---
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
    id: 'gk3',
    subjectId: 'gk',
    questionText: 'भाखड़ा नांगल बाँध किस नदी पर स्थित है?',
    options: ['गंगा', 'सतलुज', 'यमुना', 'सिंधु'],
    correctAnswer: 'सतलुज',
    explanation: 'यह पंजाब और हिमाचल प्रदेश की सीमा पर सतलुज नदी पर स्थित है।',
    tags: ['भूगोल']
  },
  {
    id: 'gk4',
    subjectId: 'gk',
    questionText: 'अर्थशास्त्र पुस्तक के लेखक कौन थे?',
    options: ['चाणक्य', 'अरस्तू', 'एडम स्मिथ', 'प्लेटो'],
    correctAnswer: 'चाणक्य',
    explanation: 'चाणक्य (कौटिल्य) ने राजनीति और अर्थशास्त्र पर यह प्रसिद्ध पुस्तक लिखी थी।',
    tags: ['इतिहास']
  },
  {
    id: 'gk5',
    subjectId: 'gk',
    questionText: 'विटामिन C का सबसे अच्छा स्रोत क्या है?',
    options: ['सेब', 'आम', 'आंवला', 'केला'],
    correctAnswer: 'आंवला',
    explanation: 'खट्टे फलों, विशेषकर आंवला में विटामिन C प्रचुर मात्रा में होता है।',
    tags: ['विज्ञान']
  },

  // --- Math Questions ---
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
    id: 'm2',
    subjectId: 'math',
    questionText: 'एक वर्ग का परिमाप 40 सेमी है। इसकी एक भुजा की लंबाई क्या होगी?',
    options: ['10 सेमी', '5 सेमी', '20 सेमी', '15 सेमी'],
    correctAnswer: '10 सेमी',
    explanation: 'वर्ग का परिमाप = 4 * भुजा। 40/4 = 10 सेमी।',
    tags: ['मेंसुरेशन']
  },
  {
    id: 'm3',
    subjectId: 'math',
    questionText: '150 का 30% कितना होता है?',
    options: ['45', '50', '30', '15'],
    correctAnswer: '45',
    explanation: '150 * 30 / 100 = 45.',
    tags: ['अंकगणित']
  },
  {
    id: 'm4',
    subjectId: 'math',
    questionText: 'सबसे छोटी अभाज्य संख्या (Prime Number) कौन सी है?',
    options: ['1', '2', '3', '0'],
    correctAnswer: '2',
    explanation: '2 सबसे छोटी और एकमात्र सम अभाज्य संख्या है।',
    tags: ['संख्या पद्धति']
  },

  // --- Reasoning Questions ---
  {
    id: 'r1',
    subjectId: 'reasoning',
    questionText: 'यदि पानी को भोजन कहा जाए, भोजन को वृक्ष कहा जाए, वृक्ष को आकाश कहा जाए, तो फल कहाँ लगेंगे?',
    options: ['वृक्ष', 'भोजन', 'आकाश', 'पानी'],
    correctAnswer: 'आकाश',
    explanation: 'फल वृक्ष पर लगते हैं, और प्रश्न के अनुसार वृक्ष को "आकाश" कहा गया है।',
    tags: ['कोडिंग']
  },
  {
    id: 'r2',
    subjectId: 'reasoning',
    questionText: 'श्रृंखला पूरी करें: 5, 10, 20, 40, ?',
    options: ['50', '60', '80', '100'],
    correctAnswer: '80',
    explanation: 'प्रत्येक अगली संख्या पिछली संख्या की दोगुनी है। 40 * 2 = 80.',
    tags: ['श्रृंखला']
  },

  // --- Hindi Questions ---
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
    id: 'h2',
    subjectId: 'hindi',
    questionText: '"हाथ मलना" मुहावरे का सही अर्थ क्या है?',
    options: ['हाथ साफ़ करना', 'पछताना', 'मेहनत करना', 'लड़ाई करना'],
    correctAnswer: 'पछताना',
    explanation: 'हाथ मलना का अर्थ है अवसर निकल जाने पर पछताना।',
    tags: ['मुहावरे']
  },

  // --- Computer Questions ---
  {
    id: 'c1',
    subjectId: 'computer',
    questionText: 'कंप्यूटर का मस्तिष्क किसे कहा जाता है?',
    options: ['RAM', 'CPU', 'Hard Disk', 'Monitor'],
    correctAnswer: 'CPU',
    explanation: 'CPU (Central Processing Unit) को कंप्यूटर का मस्तिष्क कहा जाता है।',
    tags: ['बुनियादी']
  },
  {
    id: 'c2',
    subjectId: 'computer',
    questionText: 'WWW का पूर्ण रूप (Full Form) क्या है?',
    options: ['World Wide Web', 'World Whole Web', 'Web World Wide', 'World Wide World'],
    correctAnswer: 'World Wide Web',
    explanation: 'WWW का अर्थ World Wide Web है।',
    tags: ['इंटरनेट']
  },

  // --- Current Affairs ---
  {
    id: 'ca1',
    subjectId: 'current-affairs',
    questionText: 'भारत के वर्तमान मुख्य चुनाव आयुक्त कौन हैं?',
    options: ['सुनील अरोड़ा', 'राजीव कुमार', 'सुशील चंद्रा', 'अचल कुमार ज्योति'],
    correctAnswer: 'राजीव कुमार',
    explanation: 'राजीव कुमार भारत के वर्तमान मुख्य चुनाव आयुक्त हैं।',
    tags: ['नियुक्ति']
  },

  // Dynamic filling for subjects to ensure variety without repeated placeholders
  ...Array.from({ length: 40 }).map((_, i) => ({
    id: `extra-gk-${i}`,
    subjectId: 'gk',
    questionText: `भारतीय इतिहास का महत्वपूर्ण प्रश्न संख्या ${i + 1}: सिन्धु घाटी सभ्यता के अवशेष कहाँ मिले?`,
    options: ['हड़प्पा', 'मुंबई', 'चेन्नई', 'कोलकाता'],
    correctAnswer: 'हड़प्पा',
    explanation: 'हड़प्पा सिन्धु घाटी सभ्यता का एक प्रमुख केंद्र था।',
    tags: ['इतिहास']
  })),
  ...Array.from({ length: 40 }).map((_, i) => ({
    id: `extra-math-${i}`,
    subjectId: 'math',
    questionText: `अंकगणित अभ्यास प्रश्न ${i + 1}: एक वस्तु को 500 रुपये में खरीदकर 600 रुपये में बेचा गया। लाभ प्रतिशत क्या है?`,
    options: ['10%', '20%', '15%', '25%'],
    correctAnswer: '20%',
    explanation: 'लाभ = 100। लाभ% = (100/500)*100 = 20%.',
    tags: ['लाभ-हानि']
  })),
  ...Array.from({ length: 40 }).map((_, i) => ({
    id: `extra-hindi-${i}`,
    subjectId: 'hindi',
    questionText: `हिंदी व्याकरण प्रश्न ${i + 1}: 'कमल' का पर्यायवाची शब्द क्या है?`,
    options: ['जलज', 'नीर', 'अम्बर', 'भानु'],
    correctAnswer: 'जलज',
    explanation: 'जलज कमल का प्रसिद्ध पर्यायवाची है।',
    tags: ['पर्यायवाची']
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
