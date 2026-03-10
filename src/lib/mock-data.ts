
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
  isGenerated?: boolean;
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
  // GK Questions
  { id: 'gk1', subjectId: 'gk', questionText: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?', options: ['प्रतिभा पाटिल', 'इन्दिरा गांधी', 'सुषमा स्वराज', 'सरोजिनी नायडू'], correctAnswer: 'इन्दिरा गांधी', explanation: 'इन्दिरा गांधी भारत की पहली और एकमात्र महिला प्रधानमंत्री थीं।', tags: ['इतिहास'] },
  { id: 'gk2', subjectId: 'gk', questionText: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन सा है?', options: ['उत्तर प्रदेश', 'मध्य प्रदेश', 'राजस्थान', 'महाराष्ट्र'], correctAnswer: 'राजस्थान', explanation: 'राजस्थान भारत का सबसे बड़ा राज्य है (क्षेत्रफल के आधार पर)।', tags: ['भूगोल'] },
  { id: 'gk3', subjectId: 'gk', questionText: 'भारतीय संविधान के जनक के रूप में किसे जाना जाता है?', options: ['महात्मा गांधी', 'डॉ. बी.आर. अंबेडकर', 'जवाहरलाल नेहरू', 'सरदार पटेल'], correctAnswer: 'डॉ. बी.आर. अंबेडकर', explanation: 'डॉ. भीमराव अंबेडकर को भारतीय संविधान का मुख्य वास्तुकार माना जाता है।', tags: ['राजनीति'] },
  { id: 'gk4', subjectId: 'gk', questionText: 'भारत का राष्ट्रीय जलीय जीव कौन सा है?', options: ['मगरमच्छ', 'कछुआ', 'गंगा डॉल्फिन', 'मछली'], correctAnswer: 'गंगा डॉल्फिन', explanation: 'गंगा नदी की डॉल्फिन भारत का राष्ट्रीय जलीय जीव है।', tags: ['पर्यावरण'] },
  
  // Hindi Questions
  { id: 'h1', subjectId: 'hindi', questionText: 'निम्नलिखित में से कौन सा शब्द "शुद्ध" है?', options: ['आर्शीवाद', 'आशीर्वाद', 'अशीर्वाद', 'आरशिवाद'], correctAnswer: 'आशीर्वाद', explanation: 'आशीर्वाद सही वर्तनी वाला शब्द है।', tags: ['वर्तनी'] },
  { id: 'h2', subjectId: 'hindi', questionText: '‘कनक-कनक ते सौ गुनी’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द के दो अर्थ हैं (सोना और धतूरा), अतः यमक अलंकार है।', tags: ['अलंकार'] },
  { id: 'h3', subjectId: 'hindi', questionText: '‘आँख का तारा’ मुहावरे का अर्थ क्या है?', options: ['बहुत प्यारा', 'अंधा होना', 'दुश्मन होना', 'कम दिखाई देना'], correctAnswer: 'बहुत प्यारा', explanation: 'आँख का तारा होने का अर्थ है अत्यंत प्रिय होना।', tags: ['मुहावरे'] },
  
  // Math Questions
  { id: 'm1', subjectId: 'math', questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?', options: ['10', '20', '5', '15'], correctAnswer: '10', explanation: '2x = 30 - 10 => 2x = 20 => x = 10.', tags: ['बीजगणित'] },
  { id: 'm2', subjectId: 'math', questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?', options: ['90°', '180°', '360°', '270°'], correctAnswer: '180', explanation: 'किसी भी त्रिभुज के आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।', tags: ['ज्यामिति'] },
  
  // Reasoning Questions
  { id: 'r1', subjectId: 'reasoning', questionText: 'यदि पानी को भोजन कहा जाए, भोजन को वृक्ष कहा जाए, वृक्ष को आकाश कहा जाए, तो फल कहाँ लगेंगे?', options: ['वृक्ष', 'भोजन', 'आकाश', 'पानी'], correctAnswer: 'आकाश', explanation: 'फल वृक्ष पर लगते हैं, और प्रश्न के अनुसार वृक्ष को "आकाश" कहा गया है।', tags: ['कोडिंग'] },
  { id: 'r2', subjectId: 'reasoning', questionText: 'विषम शब्द चुनें: सेब, संतरा, आलू, अंगूर', options: ['सेब', 'संतरा', 'आलू', 'अंगूर'], correctAnswer: 'आलू', explanation: 'आलू एक सब्जी है, जबकि बाकी सभी फल हैं।', tags: ['वर्गीकरण'] }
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
