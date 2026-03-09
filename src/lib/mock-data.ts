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
  { id: 'gk', name: 'General Knowledge', icon: 'Globe', description: 'History, Geography, Polity, Science', questionCount: 1200 },
  { id: 'reasoning', name: 'Reasoning', icon: 'Brain', description: 'Logical, Verbal, Analytical', questionCount: 850 },
  { id: 'math', name: 'Mathematics', icon: 'Calculator', description: 'Arithmetic, Algebra, Geometry', questionCount: 940 },
  { id: 'hindi', name: 'Hindi', icon: 'Languages', description: 'Grammar, Literature', questionCount: 600 },
  { id: 'english', name: 'English', icon: 'BookOpen', description: 'Grammar, Comprehension, Vocab', questionCount: 750 },
  { id: 'computer', name: 'Computer', icon: 'Monitor', description: 'Basics, OS, Networking', questionCount: 450 },
  { id: 'current-affairs', name: 'Current Affairs', icon: 'Newspaper', description: 'Daily events, National, International', questionCount: 500 },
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
    questionText: 'Who was the first woman Prime Minister of India?',
    options: ['Pratibha Patil', 'Indira Gandhi', 'Sushma Swaraj', 'Sarojini Naidu'],
    correctAnswer: 'Indira Gandhi',
    explanation: 'Indira Gandhi served as the first and only female Prime Minister of India from 1966 to 1977 and again from 1980 until her assassination in 1984.',
    tags: ['History', 'Indian Polity']
  },
  {
    id: 'q2',
    subjectId: 'math',
    questionText: 'If 2x + 5 = 15, what is the value of x?',
    options: ['5', '10', '7.5', '2'],
    correctAnswer: '5',
    explanation: 'Subtract 5 from both sides: 2x = 10. Divide by 2: x = 5.',
    tags: ['Algebra']
  },
  {
    id: 'q3',
    subjectId: 'reasoning',
    questionText: 'If A=1, B=2, C=3, then CAT = ?',
    options: ['24', '20', '32', '18'],
    correctAnswer: '24',
    explanation: 'C=3, A=1, T=20. 3+1+20 = 24.',
    tags: ['Coding-Decoding']
  },
  {
    id: 'q4',
    subjectId: 'gk',
    questionText: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
    correctAnswer: 'Mars',
    explanation: 'Mars is known as the Red Planet due to the iron oxide (rust) on its surface.',
    tags: ['Science', 'Geography']
  },
  {
    id: 'q5',
    subjectId: 'computer',
    questionText: 'Which of the following is an input device?',
    options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'],
    correctAnswer: 'Keyboard',
    explanation: 'A keyboard is used to input data into a computer, while the others are output devices.',
    tags: ['Basics']
  }
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  testsTaken: number;
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'Rahul Sharma', score: 2450, testsTaken: 45 },
  { rank: 2, name: 'Priya Singh', score: 2320, testsTaken: 42 },
  { rank: 3, name: 'Ankit Verma', score: 2210, testsTaken: 38 },
  { rank: 4, name: 'Sneha Gupta', score: 2150, testsTaken: 40 },
  { rank: 5, name: 'Vikram Aditya', score: 2080, testsTaken: 35 },
];
