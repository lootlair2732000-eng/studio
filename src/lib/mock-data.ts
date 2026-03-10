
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
  { id: 'reasoning', name: 'Reasoning (तर्कशक्ति)', icon: 'Brain', description: 'तार्किक, मौखिक, विश्लेषणात्मक', questionCount: 2500 },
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

  // Mathematics Questions - Professional Level (Expanded)
  { id: 'm1', subjectId: 'math', questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?', options: ['10', '20', '5', '15'], correctAnswer: '10', explanation: '2x = 30 - 10 => 2x = 20 => x = 10.', tags: ['बीजगणित'] },
  { id: 'm2', subjectId: 'math', questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?', options: ['90°', '180°', '360°', '270°'], correctAnswer: '180°', explanation: 'किसी भी त्रिभुज के आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।', tags: ['ज्यामिति'] },
  { id: 'm3', subjectId: 'math', questionText: '150 का 20% कितना होगा?', options: ['25', '30', '35', '40'], correctAnswer: '30', explanation: '150 * (20/100) = 30.', tags: ['प्रतिशत'] },
  { id: 'm4', subjectId: 'math', questionText: 'एक वस्तु को 500 रुपये में खरीदकर 600 रुपये में बेचा गया। लाभ प्रतिशत क्या है?', options: ['10%', '15%', '20%', '25%'], correctAnswer: '20%', explanation: 'लाभ = 600 - 500 = 100. लाभ% = (100/500) * 100 = 20%.', tags: ['लाभ-हानि'] },
  { id: 'm5', subjectId: 'math', questionText: 'प्रथम 5 अभाज्य संख्याओं का औसत क्या है?', options: ['5.2', '5.4', '5.6', '5.8'], correctAnswer: '5.6', explanation: 'प्रथम 5 अभाज्य संख्याएँ: 2, 3, 5, 7, 11. योग = 28. औसत = 28/5 = 5.6.', tags: ['औसत'] },
  { id: 'm6', subjectId: 'math', questionText: 'यदि किसी वृत्त की त्रिज्या 7 सेमी है, तो उसका क्षेत्रफल क्या होगा? (π = 22/7)', options: ['144 वर्ग सेमी', '154 वर्ग सेमी', '164 वर्ग सेमी', '174 वर्ग सेमी'], correctAnswer: '154 वर्ग सेमी', explanation: 'क्षेत्रफल = πr² = (22/7) * 7 * 7 = 154 वर्ग सेमी.', tags: ['क्षेत्रमिति'] },
  { id: 'm7', subjectId: 'math', questionText: 'A एक काम को 10 दिन में और B उसी काम को 15 दिन में करता है। दोनों मिलकर कितने दिन में करेंगे?', options: ['5 दिन', '6 दिन', '7 दिन', '8 दिन'], correctAnswer: '6 दिन', explanation: '1/10 + 1/15 = (3+2)/30 = 5/30 = 1/6. अतः 6 दिन.', tags: ['कार्य-समय'] },
  { id: 'm8', subjectId: 'math', questionText: 'दो संख्याओं का अनुपात 3:5 है और उनका योग 80 है। बड़ी संख्या क्या है?', options: ['30', '40', '50', '60'], correctAnswer: '50', explanation: '3x + 5x = 80 => 8x = 80 => x = 10. बड़ी संख्या = 5x = 50.', tags: ['अनुपात'] },
  { id: 'm9', subjectId: 'math', questionText: 'एक रेलगाड़ी 72 किमी/घंटा की चाल से चल रही है। उसकी चाल मीटर/सेकंड में क्या होगी?', options: ['15 मी/से', '20 मी/से', '25 मी/से', '30 मी/से'], correctAnswer: '20 मी/से', explanation: '72 * (5/18) = 4 * 5 = 20 मी/से.', tags: ['चाल-समय'] },
  { id: 'm10', subjectId: 'math', questionText: 'किस धन का 10% वार्षिक ब्याज की दर से 2 वर्ष का साधारण ब्याज 200 रुपये होगा?', options: ['800 रुपये', '1000 रुपये', '1200 रुपये', '1500 रुपये'], correctAnswer: '1000 रुपये', explanation: 'ब्याज = (P*R*T)/100 => 200 = (P*10*2)/100 => 200 = P/5 => P = 1000.', tags: ['ब्याज'] },
  { id: 'm11', subjectId: 'math', questionText: 'यदि (a+b) = 8 और ab = 15 है, तो a² + b² का मान क्या होगा?', options: ['30', '34', '38', '42'], correctAnswer: '34', explanation: 'a² + b² = (a+b)² - 2ab = 8² - 2(15) = 64 - 30 = 34.', tags: ['बीजगणित'] },
  { id: 'm12', subjectId: 'math', questionText: 'सबसे छोटी विषम संयुक्त संख्या (Odd Composite Number) कौन सी है?', options: ['3', '5', '7', '9'], correctAnswer: '9', explanation: '9 सबसे छोटी विषम संख्या है जिसके दो से अधिक गुणनखंड हैं।', tags: ['संख्या पद्धति'] },
  { id: 'm13', subjectId: 'math', questionText: 'एक घन का आयतन 64 घन सेमी है। उसकी भुजा की लंबाई क्या होगी?', options: ['2 सेमी', '4 सेमी', '6 सेमी', '8 सेमी'], correctAnswer: '4 सेमी', explanation: 'भुजा³ = 64 => भुजा = 4 सेमी.', tags: ['क्षेत्रमिति'] },
  { id: 'm14', subjectId: 'math', questionText: '√625 का मान क्या है?', options: ['15', '25', '35', '45'], correctAnswer: '25', explanation: '25 * 25 = 625.', tags: ['वर्ग-वर्गमूल'] },
  { id: 'm15', subjectId: 'math', questionText: 'यदि किसी आयत की लंबाई 12 सेमी और चौड़ाई 8 सेमी है, तो उसका परिमाप क्या होगा?', options: ['20 सेमी', '30 सेमी', '40 सेमी', '50 सेमी'], correctAnswer: '40 सेमी', explanation: 'परिमाप = 2(l + b) = 2(12 + 8) = 2 * 20 = 40 सेमी.', tags: ['क्षेत्रमिति'] },
  { id: 'm16', subjectId: 'math', questionText: '0.125 को भिन्न (Fraction) में बदलें:', options: ['1/4', '1/8', '1/10', '1/12'], correctAnswer: '1/8', explanation: '125/1000 = 1/8.', tags: ['भिन्न'] },
  { id: 'm17', subjectId: 'math', questionText: 'दो लगातार सम संख्याओं का योग 26 है। छोटी संख्या क्या है?', options: ['10', '12', '14', '16'], correctAnswer: '12', explanation: 'x + (x+2) = 26 => 2x = 24 => x = 12.', tags: ['बीजगणित'] },
  { id: 'm18', subjectId: 'math', questionText: '3, 4 और 6 का लघुत्तम समापवर्त्य (LCM) क्या है?', options: ['12', '18', '24', '36'], correctAnswer: '12', explanation: '12 वह सबसे छोटी संख्या है जो 3, 4 और 6 तीनों से विभाज्य है।', tags: ['LCM'] },
  { id: 'm19', subjectId: 'math', questionText: 'एक बेलन (Cylinder) के आधार की त्रिज्या 7 सेमी और ऊँचाई 10 सेमी है। उसका वक्र पृष्ठीय क्षेत्रफल क्या होगा?', options: ['440 वर्ग सेमी', '540 वर्ग सेमी', '640 वर्ग सेमी', '740 वर्ग सेमी'], correctAnswer: '440 वर्ग सेमी', explanation: 'वक्र पृष्ठ = 2πrh = 2 * (22/7) * 7 * 10 = 440 वर्ग सेमी.', tags: ['क्षेत्रमिति'] },
  { id: 'm20', subjectId: 'math', questionText: 'यदि 10 पुस्तकों का क्रय मूल्य 8 पुस्तकों के विक्रय मूल्य के बराबर है, तो लाभ प्रतिशत क्या है?', options: ['20%', '25%', '30%', '33.33%'], correctAnswer: '25%', explanation: 'लाभ = 2 वस्तु. लाभ% = (2/8) * 100 = 25%.', tags: ['लाभ-हानि'] },
  { id: 'm21', subjectId: 'math', questionText: 'एक पिता की आयु उसके पुत्र की आयु की 3 गुनी है। यदि उनकी आयु का योग 48 है, तो पुत्र की आयु क्या है?', options: ['10 वर्ष', '12 वर्ष', '14 वर्ष', '16 वर्ष'], correctAnswer: '12 वर्ष', explanation: 'x + 3x = 48 => 4x = 48 => x = 12.', tags: ['आयु'] },
  { id: 'm22', subjectId: 'math', questionText: '250 मीटर लंबी रेलगाड़ी एक खंभे को 15 सेकंड में पार करती है। रेलगाड़ी की चाल क्या है?', options: ['50 किमी/घंटा', '60 किमी/घंटा', '70 किमी/घंटा', '80 किमी/घंटा'], correctAnswer: '60 किमी/घंटा', explanation: 'चाल = 250/15 मी/से. किमी/घंटा में = (250/15) * (18/5) = 50 * (6/5) = 60 किमी/घंटा.', tags: ['चाल-समय'] },
  { id: 'm23', subjectId: 'math', questionText: 'Sin 30° का मान क्या होता है?', options: ['0', '1/2', '√3/2', '1'], correctAnswer: '1/2', explanation: 'त्रिकोणमिति सारणी के अनुसार Sin 30° = 1/2.', tags: ['त्रिकोणमिति'] },
  { id: 'm24', subjectId: 'math', questionText: 'प्रथम 10 प्राकृतिक संख्याओं का योग क्या होगा?', options: ['45', '50', '55', '60'], correctAnswer: '55', explanation: 'योग = n(n+1)/2 = 10(11)/2 = 55.', tags: ['संख्या पद्धति'] },
  { id: 'm25', subjectId: 'math', questionText: 'एक वर्ग का क्षेत्रफल 225 वर्ग मीटर है। उसका विकर्ण (Diagonal) क्या होगा?', options: ['15 मीटर', '15√2 मीटर', '30 मीटर', '20 मीटर'], correctAnswer: '15√2 मीटर', explanation: 'भुजा = √225 = 15. विकर्ण = भुजा * √2 = 15√2 मीटर.', tags: ['क्षेत्रमिति'] },
  { id: 'm26', subjectId: 'math', questionText: '1000 रुपये का 10% वार्षिक चक्रवर्धि ब्याज की दर से 2 वर्ष का मिश्रधन क्या होगा?', options: ['1200 रुपये', '1210 रुपये', '1220 रुपये', '1250 रुपये'], correctAnswer: '1210 रुपये', explanation: 'मिश्रधन = 1000(1 + 10/100)² = 1000(1.1)² = 1000 * 1.21 = 1210.', tags: ['ब्याज'] },
  { id: 'm27', subjectId: 'math', questionText: 'यदि 4, 8, 12, x का औसत 10 है, तो x का मान क्या है?', options: ['14', '16', '18', '20'], correctAnswer: '16', explanation: '(4+8+12+x)/4 = 10 => 24 + x = 40 => x = 16.', tags: ['औसत'] },
  { id: 'm28', subjectId: 'math', questionText: 'एक समबाहु त्रिभुज (Equilateral Triangle) की भुजा 6 सेमी है। उसका क्षेत्रफल क्या होगा?', options: ['9√3 वर्ग सेमी', '12√3 वर्ग सेमी', '18√3 वर्ग सेमी', '36√3 वर्ग सेमी'], correctAnswer: '9√3 वर्ग सेमी', explanation: 'क्षेत्रफल = (√3/4) * भुजा² = (√3/4) * 36 = 9√3 वर्ग सेमी.', tags: ['क्षेत्रमिति'] },
  { id: 'm29', subjectId: 'math', questionText: 'दो संख्याओं का महत्तम समापवर्तक (HCF) 12 और लघुत्तम समापवर्त्य (LCM) 72 है। यदि एक संख्या 24 है, तो दूसरी क्या है?', options: ['30', '36', '42', '48'], correctAnswer: '36', explanation: 'HCF * LCM = n1 * n2 => 12 * 72 = 24 * n2 => n2 = 36.', tags: ['LCM-HCF'] },
  { id: 'm30', subjectId: 'math', questionText: '0.4 का वर्गमूल क्या है?', options: ['0.2', '0.02', '0.632', '0.16'], correctAnswer: '0.632', explanation: '√0.4 = √40/100 ≈ 6.32/10 = 0.632.', tags: ['वर्गमूल'] },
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
