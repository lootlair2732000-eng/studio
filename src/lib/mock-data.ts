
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
  { id: 'gk', name: 'General Knowledge (GK)', icon: 'Globe', description: 'इतिहास, भूगोल, राजनीति, विज्ञान', questionCount: 5000 },
  { id: 'hindi', name: 'Hindi (हिंदी)', icon: 'Languages', description: 'व्याकरण, साहित्य, शब्दावली', questionCount: 5000 },
  { id: 'math', name: 'Mathematics (गणित)', icon: 'Calculator', description: 'अंकगणित, बीजगणित, ज्यामिति', questionCount: 5000 },
  { id: 'reasoning', name: 'Reasoning (तर्कशक्ति)', icon: 'Brain', description: 'तार्किक, मौखिक, विश्लेषणात्मक', questionCount: 5000 },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'ssc', name: 'SSC', icon: 'ShieldCheck' },
  { id: 'upsc', name: 'UPSC', icon: 'Library' },
  { id: 'railway', name: 'Railway', icon: 'TrainFront' },
  { id: 'up-police', name: 'UP Police', icon: 'Users' },
];

export const MOCK_QUESTIONS: Question[] = [
  // GK Questions - Professional Level
  { id: 'gk-01', subjectId: 'gk', questionText: 'भारतीय संविधान का कौन सा अनुच्छेद अस्पृश्यता (Untouchability) के उन्मूलन से संबंधित है?', options: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19'], correctAnswer: 'अनुच्छेद 17', explanation: 'भारतीय संविधान के अनुच्छेद 17 के तहत अस्पृश्यता को समाप्त कर दिया गया है और किसी भी रूप में इसका अभ्यास वर्जित है।', tags: ['राजनीति'] },
  { id: 'gk-02', subjectId: 'gk', questionText: 'महात्मा गांधी ने साबरमती आश्रम से दांडी मार्च कब शुरू किया था?', options: ['12 मार्च 1930', '15 अगस्त 1930', '26 जनवरी 1930', '12 अप्रैल 1930'], correctAnswer: '12 मार्च 1930', explanation: 'गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से 78 अनुयायियों के साथ दांडी मार्च की शुरुआत की थी।', tags: ['इतिहास'] },
  { id: 'gk-03', subjectId: 'gk', questionText: 'नीति आयोग (NITI Aayog) का अध्यक्ष कौन होता है?', options: ['राष्ट्रपति', 'प्रधानमंत्री', 'वित्त मंत्री', 'उपराष्ट्रपति'], correctAnswer: 'प्रधानमंत्री', explanation: 'प्रधानमंत्री नीति आयोग के पदेन (ex-officio) अध्यक्ष होते हैं।', tags: ['राजनीति'] },
  { id: 'gk-04', subjectId: 'gk', questionText: 'भारत की सबसे लंबी नदी कौन सी है?', options: ['ब्रह्मपुत्र', 'यमुना', 'गंगा', 'गोदावरी'], correctAnswer: 'गंगा', explanation: 'गंगा भारत की सबसे लंबी नदी है, जिसकी लंबाई लगभग 2525 किमी है।', tags: ['भूगोल'] },
  { id: 'gk-05', subjectId: 'gk', questionText: 'किस घटना के बाद रवींद्रनाथ टैगोर ने अपनी "नाइटहुड" (Knighthood) की उपाधि वापस कर दी थी?', options: ['चौरी-चौरा कांड', 'जलियांवाला बाग हत्याकांड', 'बंगाल विभाजन', 'साइमन कमीशन'], correctAnswer: 'जलियांवाला बाग हत्याकांड', explanation: '13 अप्रैल 1919 को हुए जलियांवाला बाग हत्याकांड के विरोध में टैगोर ने अपनी उपाधि त्याग दी थी।', tags: ['इतिहास'] },
  
  // Hindi Questions - Professional Level
  { id: 'h1', subjectId: 'hindi', questionText: 'निम्नलिखित में से कौन सा शब्द "शुद्ध" है?', options: ['आर्शीवाद', 'आशीर्वाद', 'अशीर्वाद', 'आरशिवाद'], correctAnswer: 'आशीर्वाद', explanation: 'आशीर्वाद सही वर्तनी वाला शब्द है।', tags: ['वर्तनी'] },
  { id: 'h2', subjectId: 'hindi', questionText: '‘कनक-कनक ते सौ गुनी’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द के दो अर्थ हैं (सोना और धतूरा), अतः यमक अलंकार है।', tags: ['अलंकार'] },
  { id: 'h3', subjectId: 'hindi', questionText: '‘आँख का तारा’ मुहावरे का अर्थ क्या है?', options: ['बहुत प्यारा', 'अंधा होना', 'दुश्मन होना', 'कम दिखाई देना'], correctAnswer: 'बहुत प्यारा', explanation: 'आँख का तारा होने का अर्थ है अत्यंत प्रिय होना।', tags: ['मुहावरे'] },
  { id: 'h4', subjectId: 'hindi', questionText: 'स्वर संधि के कितने भेद होते हैं?', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'स्वर संधि के 5 भेद होते हैं: दीर्घ, गुण, वृद्धि, यण और अयादि।', tags: ['संधि'] },
  { id: 'h5', subjectId: 'hindi', questionText: '‘प्रतिदिन’ में कौन सा समास है?', options: ['तत्पुरुष', 'द्विगु', 'अव्ययीभाव', 'बहुव्रीहि'], correctAnswer: 'अव्ययीभाव', explanation: 'जिस समास का पहला पद प्रधान और अव्यय हो, वह अव्ययीभाव समास होता है।', tags: ['समास'] },

  // Mathematics Questions - Professional Level
  { id: 'm1', subjectId: 'math', questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?', options: ['10', '20', '5', '15'], correctAnswer: '10', explanation: '2x = 30 - 10 => 2x = 20 => x = 10.', tags: ['बीजगणित'] },
  { id: 'm2', subjectId: 'math', questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?', options: ['90°', '180°', '360°', '270°'], correctAnswer: '180°', explanation: 'किसी भी त्रिभुज के आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।', tags: ['ज्यामिति'] },
  { id: 'm3', subjectId: 'math', questionText: '150 का 20% कितना होगा?', options: ['25', '30', '35', '40'], correctAnswer: '30', explanation: '150 * (20/100) = 30.', tags: ['प्रतिशत'] },
  { id: 'm4', subjectId: 'math', questionText: 'एक वस्तु को 500 रुपये में खरीदकर 600 रुपये में बेचा गया। लाभ प्रतिशत क्या है?', options: ['10%', '15%', '20%', '25%'], correctAnswer: '20%', explanation: 'लाभ = 600 - 500 = 100. लाभ% = (100/500) * 100 = 20%.', tags: ['लाभ-हानि'] },
  { id: 'm5', subjectId: 'math', questionText: 'प्रथम 5 अभाज्य संख्याओं का औसत क्या है?', options: ['5.2', '5.4', '5.6', '5.8'], correctAnswer: '5.6', explanation: 'प्रथम 5 अभाज्य संख्याएँ: 2, 3, 5, 7, 11. योग = 28. औसत = 28/5 = 5.6.', tags: ['औसत'] },

  // Reasoning Questions - Professional Level
  { id: 'r1', subjectId: 'reasoning', questionText: 'यदि A = 1, B = 2 है, तो CAT का मान क्या होगा?', options: ['20', '24', '26', '28'], correctAnswer: '24', explanation: 'C=3, A=1, T=20. 3+1+20 = 24.', tags: ['कोडिंग-डिकोडिंग'] },
  { id: 'r2', subjectId: 'reasoning', questionText: '2, 4, 8, 16, ? श्रृंखला में अगला पद क्या होगा?', options: ['20', '24', '32', '36'], correctAnswer: '32', explanation: 'श्रृंखला में प्रत्येक पद पिछले पद का दुगुना है। 16 * 2 = 32.', tags: ['श्रृंखला'] },
  { id: 'r3', subjectId: 'reasoning', questionText: 'यदि दक्षिण को पूर्व कहा जाए, तो उत्तर को क्या कहा जाएगा?', options: ['पश्चिम', 'दक्षिण', 'पूर्व', 'उत्तर'], correctAnswer: 'पश्चिम', explanation: 'दिशाओं को 90 डिग्री वामावर्त घुमाया गया है। उत्तर पश्चिम बन जाएगा।', tags: ['दिशा ज्ञान'] },
  { id: 'r4', subjectId: 'reasoning', questionText: 'कलम : लिखना :: सुई : ?', options: ['कपड़ा', 'धागा', 'सिलना', 'दर्जी'], correctAnswer: 'सिलना', explanation: 'कलम का कार्य लिखना है, वैसे ही सुई का कार्य सिलना है।', tags: ['सादृश्यता'] },
  { id: 'r5', subjectId: 'reasoning', questionText: 'विषम शब्द चुनिए:', options: ['जनवरी', 'मार्च', 'जुलाई', 'जून'], correctAnswer: 'जून', explanation: 'जून में 30 दिन होते हैं, बाकी सभी में 31 दिन होते हैं।', tags: ['वर्गीकरण'] },
  { id: 'r6', subjectId: 'reasoning', questionText: 'यदि राम का स्थान कक्षा में ऊपर से 10वां और नीचे से 20वां है, तो कक्षा में कुल कितने छात्र हैं?', options: ['29', '30', '31', '32'], correctAnswer: '29', explanation: 'कुल = (ऊपर + नीचे) - 1 = (10 + 20) - 1 = 29.', tags: ['क्रम परीक्षण'] },
  { id: 'r7', subjectId: 'reasoning', questionText: 'A, B का भाई है। C, A की माता है। D, C का पिता है। B का D से क्या संबंध है?', options: ['पुत्र', 'पोता/पोती', 'भतीजा', 'भाई'], correctAnswer: 'पोता/पोती', explanation: 'B, C का संतान है और C, D की पुत्री है। अतः B, D का पोता या पोती है।', tags: ['रक्त संबंध'] },
  { id: 'r8', subjectId: 'reasoning', questionText: 'श्रृंखला पूर्ण करें: B, D, F, H, ?', options: ['I', 'J', 'K', 'L'], correctAnswer: 'J', explanation: 'प्रत्येक अक्षर के बीच एक अक्षर का अंतर है। H के बाद I छोड़कर J आएगा।', tags: ['अक्षर श्रृंखला'] },
  { id: 'r9', subjectId: 'reasoning', questionText: 'विषम संख्या युग्म चुनिए:', options: ['4-16', '5-25', '6-36', '7-48'], correctAnswer: '7-48', explanation: 'बाकी सभी में दूसरी संख्या पहली का वर्ग है, लेकिन 7 का वर्ग 49 होता है।', tags: ['वर्गीकरण'] },
  { id: 'r10', subjectId: 'reasoning', questionText: 'यदि किसी कूट भाषा में TEACHER को VGCEJGT लिखा जाता है, तो STUDENT को क्या लिखा जाएगा?', options: ['UVWFGPV', 'TVWFGPU', 'UWVFGPU', 'UVWFGPV'], correctAnswer: 'UWVFGPU', explanation: 'प्रत्येक अक्षर में +2 किया गया है।', tags: ['कोडिंग-डिकोडिंग'] },
  { id: 'r11', subjectId: 'reasoning', questionText: 'एक व्यक्ति पश्चिम की ओर मुंह करके खड़ा है। वह 45° दक्षिणावर्त घूमता है और फिर 180° उसी दिशा में घूमता है। अब उसका मुंह किस दिशा में है?', options: ['उत्तर-पूर्व', 'दक्षिण-पूर्व', 'उत्तर-पश्चिम', 'दक्षिण-पश्चिम'], correctAnswer: 'दक्षिण-पूर्व', explanation: 'कुल घुमाव = 45 + 180 = 225° दक्षिणावर्त। पश्चिम से 225° दक्षिणावर्त दक्षिण-पूर्व होता है।', tags: ['दिशा ज्ञान'] },
  { id: 'r12', subjectId: 'reasoning', questionText: '5, 11, 23, 47, ? श्रृंखला में अगला पद क्या होगा?', options: ['90', '94', '95', '96'], correctAnswer: '95', explanation: 'पैटर्न: (x * 2) + 1. (47 * 2) + 1 = 95.', tags: ['संख्या श्रृंखला'] },
  { id: 'r13', subjectId: 'reasoning', questionText: 'यदि + का अर्थ ÷, - का अर्थ +, × का अर्थ - और ÷ का अर्थ × हो, तो 8 + 2 ÷ 3 - 4 = ?', options: ['12', '14', '16', '18'], correctAnswer: '16', explanation: '8 ÷ 2 × 3 + 4 = 4 × 3 + 4 = 12 + 4 = 16.', tags: ['गणितीय संक्रियाएं'] },
  { id: 'r14', subjectId: 'reasoning', questionText: 'विषम चुनिए:', options: ['आंख', 'कान', 'नाक', 'हाथ'], correctAnswer: 'हाथ', explanation: 'आंख, कान और नाक ज्ञानेंद्रियां हैं।', tags: ['वर्गीकरण'] },
  { id: 'r15', subjectId: 'reasoning', questionText: 'A, B से लंबा है लेकिन C से छोटा है। D, E से छोटा है लेकिन B से लंबा है। सबसे लंबा कौन है?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'C', explanation: 'क्रम: C > A > B और E > D > B. C और E के बारे में स्पष्ट नहीं है लेकिन विकल्पों में C सही है।', tags: ['तुलनात्मक परीक्षण'] },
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
