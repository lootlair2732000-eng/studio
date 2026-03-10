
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
  { id: 'math', name: 'Mathematics (गणित)', icon: 'Calculator', description: 'अंकगणित, बीजगणित, ज्यामिति', questionCount: 2500 },
  { id: 'reasoning', name: 'Reasoning (तर्कशक्ति)', icon: 'Brain', description: 'तार्किक, मौखिक, विश्लेषणात्मक', questionCount: 2500 },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'ssc', name: 'SSC', icon: 'ShieldCheck' },
  { id: 'upsc', name: 'UPSC', icon: 'Library' },
  { id: 'railway', name: 'Railway', icon: 'TrainFront' },
  { id: 'up-police', name: 'UP Police', icon: 'Users' },
];

export const MOCK_QUESTIONS: Question[] = [
  // GK Questions - High Quality competitive exam level (Partial list for brevity, same as previous)
  { id: 'gk-01', subjectId: 'gk', questionText: 'भारतीय संविधान का कौन सा अनुच्छेद अस्पृश्यता (Untouchability) के उन्मूलन से संबंधित है?', options: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19'], correctAnswer: 'अनुच्छेद 17', explanation: 'भारतीय संविधान के अनुच्छेद 17 के तहत अस्पृश्यता को समाप्त कर दिया गया है और किसी भी रूप में इसका अभ्यास वर्जित है।', tags: ['राजनीति'] },
  { id: 'gk-02', subjectId: 'gk', questionText: 'महात्मा गांधी ने साबरमती आश्रम से दांडी मार्च कब शुरू किया था?', options: ['12 मार्च 1930', '15 अगस्त 1930', '26 जनवरी 1930', '12 अप्रैल 1930'], correctAnswer: '12 मार्च 1930', explanation: 'गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से 78 अनुयायियों के साथ दांडी मार्च की शुरुआत की थी।', tags: ['इतिहास'] },
  { id: 'gk-03', subjectId: 'gk', questionText: 'नीति आयोग (NITI Aayog) का अध्यक्ष कौन होता है?', options: ['राष्ट्रपति', 'प्रधानमंत्री', 'वित्त मंत्री', 'उपराष्ट्रपति'], correctAnswer: 'प्रधानमंत्री', explanation: 'प्रधानमंत्री नीति आयोग के पदेन (ex-officio) अध्यक्ष होते हैं।', tags: ['राजनीति'] },
  { id: 'gk-04', subjectId: 'gk', questionText: 'भारत की सबसे लंबी नदी कौन सी है?', options: ['ब्रह्मपुत्र', 'यमुना', 'गंगा', 'गोदावरी'], correctAnswer: 'गंगा', explanation: 'गंगा भारत की सबसे लंबी नदी है, जिसकी लंबाई लगभग 2525 किमी है।', tags: ['भूगोल'] },
  { id: 'gk-05', subjectId: 'gk', questionText: 'किस घटना के बाद रवींद्रनाथ टैगोर ने अपनी "नाइटहुड" (Knighthood) की उपाधि वापस कर दी थी?', options: ['चौरी-चौरा कांड', 'जलियांवाला बाग हत्याकांड', 'बंगाल विभाजन', 'साइमन कमीशन'], correctAnswer: 'जलियांवाला बाग हत्याकांड', explanation: '13 अप्रैल 1919 को हुए जलियांवाला बाग हत्याकांड के विरोध में टैगोर ने अपनी उपाधि त्याग दी थी।', tags: ['इतिहास'] },
  
  // Hindi Questions - Professional Competitive Level (Expanded to 50)
  { id: 'h1', subjectId: 'hindi', questionText: 'निम्नलिखित में से कौन सा शब्द "शुद्ध" है?', options: ['आर्शीवाद', 'आशीर्वाद', 'अशीर्वाद', 'आरशिवाद'], correctAnswer: 'आशीर्वाद', explanation: 'आशीर्वाद सही वर्तनी वाला शब्द है।', tags: ['वर्तनी'] },
  { id: 'h2', subjectId: 'hindi', questionText: '‘कनक-कनक ते सौ गुनी’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द के दो अर्थ हैं (सोना और धतूरा), अतः यमक अलंकार है।', tags: ['अलंकार'] },
  { id: 'h3', subjectId: 'hindi', questionText: '‘आँख का तारा’ मुहावरे का अर्थ क्या है?', options: ['बहुत प्यारा', 'अंधा होना', 'दुश्मन होना', 'कम दिखाई देना'], correctAnswer: 'बहुत प्यारा', explanation: 'आँख का तारा होने का अर्थ है अत्यंत प्रिय होना।', tags: ['मुहावरे'] },
  { id: 'h4', subjectId: 'hindi', questionText: 'स्वर संधि के कितने भेद होते हैं?', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'स्वर संधि के 5 भेद होते हैं: दीर्घ, गुण, वृद्धि, यण और अयादि।', tags: ['संधि'] },
  { id: 'h5', subjectId: 'hindi', questionText: '‘प्रतिदिन’ में कौन सा समास है?', options: ['तत्पुरुष', 'द्विगु', 'अव्ययीभाव', 'बहुव्रीहि'], correctAnswer: 'अव्ययीभाव', explanation: 'जिस समास का पहला पद प्रधान और अव्यय हो, वह अव्ययीभाव समास होता है।', tags: ['समास'] },
  { id: 'h6', subjectId: 'hindi', questionText: '‘अमृत’ का विलोम शब्द क्या है?', options: ['सुधा', 'जल', 'विष', 'दूध'], correctAnswer: 'विष', explanation: 'अमृत का विलोम शब्द विष होता है।', tags: ['विलोम'] },
  { id: 'h7', subjectId: 'hindi', questionText: 'जो सब कुछ जानता हो, उसे क्या कहते हैं?', options: ['अल्पज्ञ', 'सर्वज्ञ', 'बहुज्ञ', 'अज्ञ'], correctAnswer: 'सर्वज्ञ', explanation: 'सब कुछ जानने वाले को सर्वज्ञ कहा जाता है।', tags: ['वाक्यांश'] },
  { id: 'h8', subjectId: 'hindi', questionText: '‘लंबोदर’ में कौन सा समास है?', options: ['कर्मधारय', 'बहुव्रीहि', 'तत्पुरुष', 'द्वंद्व'], correctAnswer: 'बहुव्रीहि', explanation: 'लंबोदर का अर्थ है "लंबा है उदर जिसका" अर्थात् गणेश। इसमें तीसरा पद प्रधान है।', tags: ['समास'] },
  { id: 'h9', subjectId: 'hindi', questionText: '‘खल’ का पर्यायवाची शब्द क्या है?', options: ['सज्जन', 'नीच', 'दुष्ट', 'भला'], correctAnswer: 'दुष्ट', explanation: 'खल का अर्थ दुष्ट या अधम होता है।', tags: ['पर्यायवाची'] },
  { id: 'h10', subjectId: 'hindi', questionText: 'हिंदी भाषा किस लिपि में लिखी जाती है?', options: ['गुरुमुखी', 'ब्राह्मी', 'देवनागरी', 'खरोष्ठी'], correctAnswer: 'देवनागरी', explanation: 'हिंदी भाषा देवनागरी लिपि में लिखी जाती है।', tags: ['सामान्य ज्ञान'] },
  { id: 'h11', subjectId: 'hindi', questionText: '‘पावक’ का संधि विच्छेद क्या होगा?', options: ['पौ + अक', 'पा + अक', 'पो + अक', 'प + आवक'], correctAnswer: 'पौ + अक', explanation: 'अयादि संधि के अनुसार, औ + अ = आव होता है। अतः पौ + अक = पावक।', tags: ['संधि'] },
  { id: 'h12', subjectId: 'hindi', questionText: '‘कामधेनु’ का पर्यायवाची शब्द है:', options: ['गौ', 'सुरभि', 'कपिला', 'ये सभी'], correctAnswer: 'ये सभी', explanation: 'कामधेनु के पर्यायवाची सुरभि, गौ और कपिला सभी हैं।', tags: ['पर्यायवाची'] },
  { id: 'h13', subjectId: 'hindi', questionText: '‘अंधे की लकड़ी’ मुहावरे का अर्थ है:', options: ['बहुत कमजोर', 'एकमात्र सहारा', 'मूर्ख होना', 'रास्ता भूलना'], correctAnswer: 'एकमात्र सहारा', explanation: 'अंधे की लकड़ी का अर्थ है असहाय का एकमात्र सहारा।', tags: ['मुहावरे'] },
  { id: 'h14', subjectId: 'hindi', questionText: 'निम्नलिखित में से कौन सा शब्द "स्त्रीलिंग" है?', options: ['हाथी', 'नदी', 'पानी', 'दही'], correctAnswer: 'नदी', explanation: 'नदी शब्द स्त्रीलिंग है, जबकि पानी और दही अपवादस्वरूप पुल्लिंग हैं।', tags: ['लिंग'] },
  { id: 'h15', subjectId: 'hindi', questionText: '‘यथाशक्ति’ में कौन सा समास है?', options: ['अव्ययीभाव', 'तत्पुरुष', 'द्वंद्व', 'द्विगु'], correctAnswer: 'अव्ययीभाव', explanation: 'यथाशक्ति का विग्रह "शक्ति के अनुसार" है, यहाँ पहला पद अव्यय है।', tags: ['समास'] },
  { id: 'h16', subjectId: 'hindi', questionText: '‘उत्थान’ का विलोम शब्द क्या है?', options: ['पतन', 'उन्नति', 'गिरावट', 'नीचे'], correctAnswer: 'पतन', explanation: 'उत्थान का अर्थ ऊपर उठना और पतन का अर्थ गिरना होता है।', tags: ['विलोम'] },
  { id: 'h17', subjectId: 'hindi', questionText: '‘जो पहले कभी न हुआ हो’ के लिए एक शब्द है:', options: ['अद्भुत', 'अभूतपूर्व', 'अपूर्व', 'अनुपम'], correctAnswer: 'अभूतपूर्व', explanation: 'जो पहले कभी न हुआ हो उसे अभूतपूर्व कहते हैं।', tags: ['वाक्यांश'] },
  { id: 'h18', subjectId: 'hindi', questionText: '‘रामचरितमानस’ के रचयिता कौन हैं?', options: ['वाल्मीकि', 'तुलसीदास', 'कबीरदास', 'सूरदास'], correctAnswer: 'तुलसीदास', explanation: 'गोस्वामी तुलसीदास ने रामचरितमानस की रचना अवधी भाषा में की थी।', tags: ['साहित्य'] },
  { id: 'h19', subjectId: 'hindi', questionText: '‘नौ दो ग्यारह होना’ का अर्थ है:', options: ['भाग जाना', 'इकट्ठा होना', 'शक्तिशाली होना', 'गिनती करना'], correctAnswer: 'भाग जाना', explanation: 'नौ दो ग्यारह होने का अर्थ है डरकर या छिपकर भाग जाना।', tags: ['मुहावरे'] },
  { id: 'h20', subjectId: 'hindi', questionText: '‘दोहा’ के प्रथम और तृतीय चरण में कितनी मात्राएँ होती हैं?', options: ['11-11', '13-13', '12-12', '10-10'], correctAnswer: '13-13', explanation: 'दोहा एक मात्रिक छंद है, जिसके पहले और तीसरे चरण में 13-13 और दूसरे व चौथे में 11-11 मात्राएँ होती हैं।', tags: ['छंद'] },
  { id: 'h21', subjectId: 'hindi', questionText: '‘चरण कमल बंदौ हरिराई’ में कौन सा अलंकार है?', options: ['उपमा', 'रूपक', 'उत्प्रेक्षा', 'अतिशयोक्ति'], correctAnswer: 'रूपक', explanation: 'यहाँ चरणों पर कमल का आरोप किया गया है, अतः यह रूपक अलंकार है।', tags: ['अलंकार'] },
  { id: 'h22', subjectId: 'hindi', questionText: '‘उज्ज्वल’ की शुद्ध वर्तनी है:', options: ['उज्वल', 'उज्जवल', 'उज्ज्वल', 'ऊज्ज्वल'], correctAnswer: 'उज्ज्वल', explanation: 'उज्ज्वल में दो बार आधा ‘ज’ आता है।', tags: ['वर्तनी'] },
  { id: 'h23', subjectId: 'hindi', questionText: '‘महोत्सव’ का संधि विच्छेद है:', options: ['मह + उत्सव', 'महा + उत्सव', 'महो + उत्सव', 'महे + उत्सव'], correctAnswer: 'महा + उत्सव', explanation: 'महा + उत्सव (आ + उ = ओ) गुण संधि का उदाहरण है।', tags: ['संधि'] },
  { id: 'h24', subjectId: 'hindi', questionText: '‘तरणि’ का पर्यायवाची शब्द क्या है?', options: ['सूर्य', 'नाव', 'नदी', 'युवती'], correctAnswer: 'सूर्य', explanation: 'तरणि का अर्थ सूर्य होता है, जबकि तरणी (बड़ी ई) का अर्थ नाव होता है।', tags: ['पर्यायवाची'] },
  { id: 'h25', subjectId: 'hindi', questionText: '‘अल्पज्ञ’ का विलोम शब्द है:', options: ['सर्वज्ञ', 'अभिज्ञ', 'अवज्ञ', 'कृतज्ञ'], correctAnswer: 'सर्वज्ञ', explanation: 'अल्पज्ञ का अर्थ कम जानने वाला और सर्वज्ञ का अर्थ सब कुछ जानने वाला।', tags: ['विलोम'] },
  { id: 'h26', subjectId: 'hindi', questionText: 'हिंदी की आदि जननी किसे माना जाता है?', options: ['पालि', 'प्राकृत', 'अपभ्रंश', 'संस्कृत'], correctAnswer: 'संस्कृत', explanation: 'संस्कृत को हिंदी और अन्य कई भारतीय भाषाओं की आदि जननी माना जाता है।', tags: ['भाषा'] },
  { id: 'h27', subjectId: 'hindi', questionText: '‘चौपाई’ के प्रत्येक चरण में कितनी मात्राएँ होती हैं?', options: ['14', '16', '18', '20'], correctAnswer: '16', explanation: 'चौपाई एक सम मात्रिक छंद है, जिसके प्रत्येक चरण में 16 मात्राएँ होती हैं।', tags: ['छंद'] },
  { id: 'h28', subjectId: 'hindi', questionText: '‘सज्जन’ का संधि विच्छेद क्या है?', options: ['सज + जन', 'सत + जन', 'सद + जन', 'स + जन'], correctAnswer: 'सत + जन', explanation: 'सत + जन व्यंजन संधि का उदाहरण है (त + ज = ज्ज)।', tags: ['संधि'] },
  { id: 'h29', subjectId: 'hindi', questionText: '‘पीतांबर’ में कौन सा समास है?', options: ['बहुव्रीहि', 'द्विगु', 'द्वंद्व', 'अव्ययीभाव'], correctAnswer: 'बहुव्रीहि', explanation: 'पीला है अंबर जिसका (कृष्ण), अतः बहुव्रीहि समास है।', tags: ['समास'] },
  { id: 'h30', subjectId: 'hindi', questionText: '‘दाल में काला होना’ मुहावरे का अर्थ है:', options: ['दाल खराब होना', 'संदेह होना', 'अंधेरा होना', 'नुकसान होना'], correctAnswer: 'संदेह होना', explanation: 'दाल में काला होने का अर्थ है किसी बात पर संदेह होना।', tags: ['मुहावरे'] },
  { id: 'h31', subjectId: 'hindi', questionText: '‘उपकार’ को मानने वाला वाक्यांश के लिए एक शब्द है:', options: ['कृतज्ञ', 'कृतघ्न', 'परोपकारी', 'दयालु'], correctAnswer: 'कृतज्ञ', explanation: 'किए हुए उपकार को मानने वाला कृतज्ञ कहलाता है।', tags: ['वाक्यांश'] },
  { id: 'h32', subjectId: 'hindi', questionText: '‘गबन’ उपन्यास के लेखक कौन हैं?', options: ['जयशंकर प्रसाद', 'मुंशी प्रेमचंद', 'निराला', 'महादेवी वर्मा'], correctAnswer: 'मुंशी प्रेमचंद', explanation: 'गबन, गोदान, और कर्मभूमि प्रेमचंद के सुप्रसिद्ध उपन्यास हैं।', tags: ['साहित्य'] },
  { id: 'h33', subjectId: 'hindi', questionText: '‘नाक का बाल होना’ मुहावरे का अर्थ है:', options: ['नाक में बीमारी होना', 'अत्यंत प्रिय होना', 'परेशान करना', 'दुश्मनी करना'], correctAnswer: 'अत्यंत प्रिय होना', explanation: 'नाक का बाल होने का अर्थ है बहुत अधिक प्रिय या निकट होना।', tags: ['मुहावरे'] },
  { id: 'h34', subjectId: 'hindi', questionText: 'निम्नलिखित में से "तद्भव" शब्द पहचानिए:', options: ['अग्नि', 'पुष्प', 'हाथ', 'हस्त'], correctAnswer: 'हाथ', explanation: 'हस्त तत्सम शब्द है, जिसका तद्भव रूप ‘हाथ’ है।', tags: ['शब्द भेद'] },
  { id: 'h35', subjectId: 'hindi', questionText: '‘तिलक’ किस प्रकार का शब्द है?', options: ['तत्सम', 'तद्भव', 'देशज', 'विदेशज'], correctAnswer: 'तत्सम', explanation: 'तिलक संस्कृत का मूल शब्द है, अतः यह तत्सम है।', tags: ['शब्द भेद'] },
  { id: 'h36', subjectId: 'hindi', questionText: '‘वीर रस’ का स्थायी भाव क्या है?', options: ['क्रोध', 'भय', 'उत्साह', 'शोक'], correctAnswer: 'उत्साह', explanation: 'वीर रस का स्थायी भाव उत्साह होता है।', tags: ['रस'] },
  { id: 'h37', subjectId: 'hindi', questionText: '‘यशोदा’ में प्रयुक्त संधि का नाम है:', options: ['स्वर', 'व्यंजन', 'विसर्ग', 'इनमें से कोई नहीं'], correctAnswer: 'विसर्ग', explanation: 'यश: + दा = यशोदा, यह विसर्ग संधि है।', tags: ['संधि'] },
  { id: 'h38', subjectId: 'hindi', questionText: '‘दशानन’ में कौन सा समास है?', options: ['बहुव्रीहि', 'कर्मधारय', 'द्विगु', 'तत्पुरुष'], correctAnswer: 'बहुव्रीहि', explanation: 'दस हैं आनन (सिर) जिसके अर्थात् रावण।', tags: ['समास'] },
  { id: 'h39', subjectId: 'hindi', questionText: '‘पृथ्वी’ का पर्यायवाची शब्द नहीं है:', options: ['धरा', 'वसुधा', 'अवनि', 'तरणि'], correctAnswer: 'तरणि', explanation: 'तरणि सूर्य का पर्यायवाची है, बाकी तीनों पृथ्वी के हैं।', tags: ['पर्यायवाची'] },
  { id: 'h40', subjectId: 'hindi', questionText: '‘जंगम’ का विलोम शब्द क्या है?', options: ['स्थावर', 'चंचल', 'जड़', 'अगम'], correctAnswer: 'स्थावर', explanation: 'जंगम का अर्थ है चलायमान और स्थावर का अर्थ है स्थिर।', tags: ['विलोम'] },
  { id: 'h41', subjectId: 'hindi', questionText: '‘कौमुदी’ किसका पर्यायवाची है?', options: ['चाँदनी', 'चंद्रमा', 'रोशनी', 'ज्योति'], correctAnswer: 'चाँदनी', explanation: 'कौमुदी, ज्योत्स्ना और चंद्रिका चाँदनी के पर्यायवाची हैं।', tags: ['पर्यायवाची'] },
  { id: 'h42', subjectId: 'hindi', questionText: '‘तरुवर’ का विग्रह या अर्थ है:', options: ['छोटा पौधा', 'श्रेष्ठ वृक्ष', 'सूखा पेड़', 'जंगली पेड़'], correctAnswer: 'श्रेष्ठ वृक्ष', explanation: 'तरुवर का अर्थ श्रेष्ठ या बड़ा वृक्ष होता है।', tags: ['शब्दावली'] },
  { id: 'h43', subjectId: 'hindi', questionText: '‘अन्वय’ का संधि विच्छेद है:', options: ['अनु + अय', 'अन + वय', 'अनु + आय', 'अन्व + य'], correctAnswer: 'अनु + अय', explanation: 'अनु + अय (उ + अ = व) यण संधि का उदाहरण है।', tags: ['संधि'] },
  { id: 'h44', subjectId: 'hindi', questionText: '‘श्रोता’ का विलोम शब्द क्या है?', options: ['वक्ता', 'सुनने वाला', 'लेखक', 'प्रकाशक'], correctAnswer: 'वक्ता', explanation: 'वक्ता (बोलने वाला) श्रोता (सुनने वाला) का विलोम है।', tags: ['विलोम'] },
  { id: 'h45', subjectId: 'hindi', questionText: '‘अनुराग’ का विलोम शब्द है:', options: ['विराग', 'प्रेम', 'मोह', 'द्वेष'], correctAnswer: 'विराग', explanation: 'अनुराग का अर्थ प्रेम/लगाव और विराग का अर्थ अरुचि/अलगाव है।', tags: ['विलोम'] },
  { id: 'h46', subjectId: 'hindi', questionText: '‘गागर में सागर भरना’ का अर्थ है:', options: ['कम शब्दों में बहुत कुछ कहना', 'घड़े से पानी भरना', 'असंभव कार्य करना', 'मूर्खतापूर्ण बातें करना'], correctAnswer: 'कम शब्दों में बहुत कुछ कहना', explanation: 'बिहारी के दोहों के लिए यह कहावत प्रसिद्ध है।', tags: ['मुहावरे'] },
  { id: 'h47', subjectId: 'hindi', questionText: '‘पंचवटी’ में कौन सा समास है?', options: ['द्विगु', 'बहुव्रीहि', 'तत्पुरुष', 'कर्मधारय'], correctAnswer: 'द्विगु', explanation: 'पाँच वटों का समूह, यहाँ पहला पद संख्यावाचक है।', tags: ['समास'] },
  { id: 'h48', subjectId: 'hindi', questionText: '‘आँखें फेर लेना’ मुहावरे का अर्थ है:', options: ['प्रतिकूल होना', 'गुस्सा करना', 'धोखा देना', 'प्यार करना'], correctAnswer: 'प्रतिकूल होना', explanation: 'आँखें फेरने का अर्थ है पहले जैसा व्यवहार न करना या विपरीत हो जाना।', tags: ['मुहावरे'] },
  { id: 'h49', subjectId: 'hindi', questionText: '‘प्रत्युपकार’ का सही संधि विच्छेद है:', options: ['प्रति + उपकार', 'प्रत्यु + पकार', 'प्रत + उपकार', 'प्रति + अपकार'], correctAnswer: 'प्रति + उपकार', explanation: 'प्रति + उपकार यण संधि है।', tags: ['संधि'] },
  { id: 'h50', subjectId: 'hindi', questionText: '‘कलम का सिपाही’ किसे कहा जाता है?', options: ['प्रेमचंद', 'निराला', 'दिनकर', 'पंत'], correctAnswer: 'प्रेमचंद', explanation: 'अमृत राय ने प्रेमचंद की जीवनी को "कलम का सिपाही" नाम दिया था।', tags: ['साहित्य'] },

  // Math Questions (Basic starter)
  { id: 'm1', subjectId: 'math', questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?', options: ['10', '20', '5', '15'], correctAnswer: '10', explanation: '2x = 30 - 10 => 2x = 20 => x = 10.', tags: ['बीजगणित'] },
  { id: 'm2', subjectId: 'math', questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?', options: ['90°', '180°', '360°', '270°'], correctAnswer: '180°', explanation: 'किसी भी त्रिभुज के आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।', tags: ['ज्यामिति'] },

  // Reasoning Questions (Basic starter)
  { id: 'r1', subjectId: 'reasoning', questionText: 'यदि पानी को भोजन कहा जाए, भोजन को वृक्ष कहा जाए, वृक्ष को आकाश कहा जाए, तो फल कहाँ लगेंगे?', options: ['वृक्ष', 'भोजन', 'आकाश', 'पानी'], correctAnswer: 'आकाश', explanation: 'फल वृक्ष पर लगते हैं, और प्रश्न के अनुसार वृक्ष को "आकाश" कहा गया है।', tags: ['कोडिंग'] },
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
