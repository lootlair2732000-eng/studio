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
  {
    id: 'q1',
    subjectId: 'gk',
    questionText: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?',
    options: ['प्रतिभा पाटिल', 'इन्दिरा गांधी', 'सुषमा स्वराज', 'सरोजिनी नायडू'],
    correctAnswer: 'इन्दिरा गांधी',
    explanation: 'इन्दिरा गांधी ने 1966 से 1977 तक और फिर 1980 से 1984 तक भारत की पहली और एकमात्र महिला प्रधानमंत्री के रूप में कार्य किया।',
    tags: ['इतिहास', 'भारतीय राजनीति']
  },
  {
    id: 'q2',
    subjectId: 'math',
    questionText: 'यदि 2x + 5 = 15 है, तो x का मान क्या है?',
    options: ['5', '10', '7.5', '2'],
    correctAnswer: '5',
    explanation: 'दोनों तरफ से 5 घटाएं: 2x = 10. 2 से विभाजित करें: x = 5.',
    tags: ['बीजगणित']
  },
  {
    id: 'q3',
    subjectId: 'reasoning',
    questionText: 'यदि A=1, B=2, C=3, तो CAT = ?',
    options: ['24', '20', '32', '18'],
    correctAnswer: '24',
    explanation: 'C=3, A=1, T=20. 3+1+20 = 24.',
    tags: ['कोडिंग-डिकोडिंग']
  },
  {
    id: 'q4',
    subjectId: 'gk',
    questionText: 'किस ग्रह को लाल ग्रह के रूप के जाना जाता है?',
    options: ['शुक्र', 'बृहस्पति', 'मंगल', 'शनि'],
    correctAnswer: 'मंगल',
    explanation: 'मंगल को इसकी सतह पर मौजूद आयरन ऑक्साइड (जंग) के कारण लाल ग्रह के रूप में जाना जाता है।',
    tags: ['विज्ञान', 'भूगोल']
  },
  {
    id: 'q5',
    subjectId: 'computer',
    questionText: 'निम्नलिखित में से कौन सा एक इनपुट डिवाइस है?',
    options: ['मॉनिटर', 'प्रिंटर', 'कीबोर्ड', 'स्पीकर'],
    correctAnswer: 'कीबोर्ड',
    explanation: 'कीबोर्ड का उपयोग कंप्यूटर में डेटा इनपुट करने के लिए किया जाता है, जबकि अन्य आउटपुट डिवाइस हैं।',
    tags: ['बेसिक']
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
