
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
  // GK Questions (30 Professional Questions)
  { id: 'gk-01', subjectId: 'gk', questionText: 'भारतीय संविधान का कौन सा अनुच्छेद अस्पृश्यता के उन्मूलन से संबंधित है?', options: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19'], correctAnswer: 'अनुच्छेद 17', explanation: 'अनुच्छेद 17 अस्पृश्यता को समाप्त करता है।', tags: ['Polity'] },
  { id: 'gk-02', subjectId: 'gk', questionText: 'सत्यमेव जयते किस उपनिषद से लिया गया है?', options: ['कठोपनिषद', 'मुण्डकोपनिषद', 'छान्दोग्य उपनिषद', 'इनमें से कोई नहीं'], correctAnswer: 'मुण्डकोपनिषद', explanation: 'यह मुण्डकोपनिषद से लिया गया है।', tags: ['History'] },
  { id: 'gk-03', subjectId: 'gk', questionText: 'विटामिन C का रासायनिक नाम क्या है?', options: ['रेटिनॉल', 'एस्कॉर्बिक एसिड', 'कैल्सीफेरॉल', 'टोकोफेरॉल'], correctAnswer: 'एस्कॉर्बिक एसिड', explanation: 'विटामिन C को एस्कॉर्बिक एसिड कहा जाता है।', tags: ['Science'] },
  { id: 'gk-04', subjectId: 'gk', questionText: 'लोदी वंश का संस्थापक कौन था?', options: ['इब्राहिम लोदी', 'सिकंदर लोदी', 'बहलोल लोदी', 'खिज्र खान'], correctAnswer: 'बहलोल लोदी', explanation: 'बहलोल लोदी ने लोदी वंश की स्थापना की थी।', tags: ['History'] },
  { id: 'gk-05', subjectId: 'gk', questionText: 'भारत में पहली बार जनगणना कब हुई थी?', options: ['1872', '1881', '1891', '1901'], correctAnswer: '1872', explanation: 'लॉर्ड मेयो के समय 1872 में पहली बार जनगणना हुई थी।', tags: ['History'] },
  { id: 'gk-06', subjectId: 'gk', questionText: 'अमीर खुसरो किसका दरबारी कवि था?', options: ['अकबर', 'अलाउद्दीन खिलजी', 'महमूद गजनवी', 'कुतुबुद्दीन ऐबक'], correctAnswer: 'अलाउद्दीन खिलजी', explanation: 'अमीर खुसरो अलाउद्दीन खिलजी के दरबारी कवि थे।', tags: ['History'] },
  { id: 'gk-07', subjectId: 'gk', questionText: 'काजीरंगा नेशनल पार्क कहाँ स्थित है?', options: ['असम', 'राजस्थान', 'उत्तराखंड', 'मध्य प्रदेश'], correctAnswer: 'असम', explanation: 'असम में स्थित यह पार्क एक सींग वाले गैंडे के लिए प्रसिद्ध है।', tags: ['Geography'] },
  { id: 'gk-08', subjectId: 'gk', questionText: 'राज्यसभा के सदस्य का कार्यकाल कितने वर्ष का होता है?', options: ['4 वर्ष', '5 वर्ष', '6 वर्ष', '2 वर्ष'], correctAnswer: '6 वर्ष', explanation: 'राज्यसभा सदस्यों का कार्यकाल 6 वर्ष का होता है।', tags: ['Polity'] },
  { id: 'gk-09', subjectId: 'gk', questionText: 'भारतीय रिजर्व बैंक की स्थापना कब हुई थी?', options: ['1935', '1947', '1950', '1955'], correctAnswer: '1935', explanation: '1 अप्रैल 1935 को RBI की स्थापना हुई थी।', tags: ['Economics'] },
  { id: 'gk-10', subjectId: 'gk', questionText: 'कंचनजंगा पर्वत शिखर भारत के किस राज्य में स्थित है?', options: ['सिक्किम', 'अरुणाचल प्रदेश', 'हिमाचल प्रदेश', 'उत्तराखंड'], correctAnswer: 'सिक्किम', explanation: 'यह सिक्किम में स्थित है।', tags: ['Geography'] },
  { id: 'gk-11', subjectId: 'gk', questionText: 'हीराकुंड बांध किस नदी पर बना है?', options: ['गंगा', 'यमुना', 'महानदी', 'गोदावरी'], correctAnswer: 'महानदी', explanation: 'यह ओडिशा में महानदी पर बना है।', tags: ['Geography'] },
  { id: 'gk-12', subjectId: 'gk', questionText: 'स्वतंत्र भारत के प्रथम गवर्नर जनरल कौन थे?', options: ['राजगोपालाचारी', 'लॉर्ड माउंटबेटन', 'जवाहरलाल नेहरू', 'राजेंद्र प्रसाद'], correctAnswer: 'लॉर्ड माउंटबेटन', explanation: 'लॉर्ड माउंटबेटन स्वतंत्र भारत के पहले गवर्नर जनरल थे।', tags: ['History'] },
  { id: 'gk-13', subjectId: 'gk', questionText: 'इंसुलिन का प्रयोग किस बीमारी के उपचार में होता है?', options: ['कैंसर', 'एड्स', 'मधुमेह', 'एनीमिया'], correctAnswer: 'मधुमेह', explanation: 'डायबिटीज (मधुमेह) के लिए इंसुलिन जरूरी है।', tags: ['Science'] },
  { id: 'gk-14', subjectId: 'gk', questionText: 'विश्व पर्यावरण दिवस कब मनाया जाता है?', options: ['5 जून', '10 दिसंबर', '22 अप्रैल', '15 अगस्त'], correctAnswer: '5 जून', explanation: 'हर साल 5 जून को पर्यावरण दिवस मनाया जाता है।', tags: ['General'] },
  { id: 'gk-15', subjectId: 'gk', questionText: 'अजंता की गुफाएं किस राज्य में स्थित हैं?', options: ['महाराष्ट्र', 'गुजरात', 'राजस्थान', 'मध्य प्रदेश'], correctAnswer: 'महाराष्ट्र', explanation: 'ये महाराष्ट्र के औरंगाबाद जिले में हैं।', tags: ['History/Art'] },
  { id: 'gk-16', subjectId: 'gk', questionText: 'नोबेल पुरस्कार जीतने वाले पहले भारतीय कौन थे?', options: ['सी वी रमन', 'मदर टेरेसा', 'रवींद्रनाथ टैगोर', 'अमर्त्य सेन'], correctAnswer: 'रवींद्रनाथ टैगोर', explanation: '1913 में साहित्य के लिए उन्हें नोबेल मिला था।', tags: ['General'] },
  { id: 'gk-17', subjectId: 'gk', questionText: 'भारत का मैनचेस्टर किसे कहा जाता है?', options: ['मुंबई', 'सूरत', 'अहमदाबाद', 'कानपुर'], correctAnswer: 'अहमदाबाद', explanation: 'अहमदाबाद को भारत का मैनचेस्टर कहा जाता है।', tags: ['Geography'] },
  { id: 'gk-18', subjectId: 'gk', questionText: 'गौतम बुद्ध ने अपना पहला उपदेश कहाँ दिया था?', options: ['बोधगया', 'सारनाथ', 'कुशीनगर', 'लुम्बिनी'], correctAnswer: 'सारनाथ', explanation: 'सारनाथ में बुद्ध ने पहला उपदेश दिया था।', tags: ['History'] },
  { id: 'gk-19', subjectId: 'gk', questionText: 'वायुमंडल में सबसे अधिक गैस कौन सी है?', options: ['ऑक्सीजन', 'नाइट्रोजन', 'कार्बन डाइऑक्साइड', 'हाइड्रोजन'], correctAnswer: 'नाइट्रोजन', explanation: 'नाइट्रोजन लगभग 78% है।', tags: ['Science'] },
  { id: 'gk-20', subjectId: 'gk', questionText: 'पोंगल किस राज्य का प्रमुख त्यौहार है?', options: ['केरल', 'तमिलनाडु', 'आंध्र प्रदेश', 'कर्नाटक'], correctAnswer: 'तमिलनाडु', explanation: 'पोंगल तमिलनाडु का फसल उत्सव है।', tags: ['Culture'] },
  { id: 'gk-21', subjectId: 'gk', questionText: 'अकबरनामा किसने लिखा था?', options: ['अकबर', 'बीरबल', 'अबुल फजल', 'फैजी'], correctAnswer: 'अबुल फजल', explanation: 'अबुल फजल ने अकबर की जीवनी अकबरनामा लिखी थी।', tags: ['History'] },
  { id: 'gk-22', subjectId: 'gk', questionText: 'भारत के किस राज्य को चीनी का कटोरा कहा जाता है?', options: ['उत्तर प्रदेश', 'पंजाब', 'बिहार', 'हरियाणा'], correctAnswer: 'उत्तर प्रदेश', explanation: 'उत्तर प्रदेश सबसे बड़ा गन्ना उत्पादक राज्य है।', tags: ['Geography'] },
  { id: 'gk-23', subjectId: 'gk', questionText: 'लोकसभा का सदस्य बनने के लिए न्यूनतम आयु कितनी होनी चाहिए?', options: ['18 वर्ष', '21 वर्ष', '25 वर्ष', '30 वर्ष'], correctAnswer: '25 वर्ष', explanation: 'लोकसभा चुनाव लड़ने के लिए न्यूनतम आयु 25 वर्ष है।', tags: ['Polity'] },
  { id: 'gk-24', subjectId: 'gk', questionText: 'बाणभट्ट किसके दरबारी कवि थे?', options: ['चंद्रगुप्त मौर्य', 'हर्षवर्धन', 'अशोक', 'कनिष्क'], correctAnswer: 'हर्षवर्धन', explanation: 'बाणभट्ट राजा हर्षवर्धन के दरबारी कवि थे।', tags: ['History'] },
  { id: 'gk-25', subjectId: 'gk', questionText: 'सूर्य के प्रकाश को पृथ्वी तक पहुँचने में कितना समय लगता है?', options: ['5 मिनट', '8 मिनट', '12 मिनट', '15 मिनट'], correctAnswer: '8 मिनट', explanation: 'लगभग 8 मिनट 20 सेकंड का समय लगता है।', tags: ['Science'] },

  // Hindi Questions (25 Professional Questions)
  { id: 'h1', subjectId: 'hindi', questionText: '‘दो वर्णों के मेल से होने वाले विकार’ को क्या कहते हैं?', options: ['संधि', 'समास', 'उपसर्ग', 'प्रत्यय'], correctAnswer: 'संधि', explanation: 'वर्णों के मेल को संधि कहते हैं।', tags: ['Sandhi'] },
  { id: 'h2', subjectId: 'hindi', questionText: '‘पवन’ शब्द का संधि विच्छेद क्या होगा?', options: ['प + वन', 'पा + वन', 'पो + अन', 'पौ + अन'], correctAnswer: 'पो + अन', explanation: 'यह अयादि संधि का उदाहरण है।', tags: ['Sandhi'] },
  { id: 'h3', subjectId: 'hindi', questionText: '‘पीताम्बर’ में कौन सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि', 'द्विगु'], correctAnswer: 'बहुव्रीहि', explanation: 'पीताम्बर (पीला है अम्बर जिसका अर्थात कृष्ण)।', tags: ['Samas'] },
  { id: 'h4', subjectId: 'hindi', questionText: '‘अंधे की लाठी’ मुहावरे का अर्थ है?', options: ['बहुत सुंदर होना', 'एकमात्र सहारा', 'मूर्ख होना', 'शक्तिशाली होना'], correctAnswer: 'एकमात्र सहारा', explanation: 'इसका अर्थ है अकेला सहारा।', tags: ['Muhavare'] },
  { id: 'h5', subjectId: 'hindi', questionText: 'जो सब कुछ जानता हो, उसे क्या कहते हैं?', options: ['अल्पज्ञ', 'बहुज्ञ', 'सर्वज्ञ', 'अज्ञ'], correctAnswer: 'सर्वज्ञ', explanation: 'सब कुछ जानने वाला सर्वज्ञ कहलाता है।', tags: ['Words'] },
  { id: 'h6', subjectId: 'hindi', questionText: '‘उत्थान’ का विलोम शब्द क्या है?', options: ['पतन', 'उन्नति', 'प्रगति', 'गच्छ'], correctAnswer: 'पतन', explanation: 'उत्थान का विलोम पतन है।', tags: ['Viloam'] },
  { id: 'h7', subjectId: 'hindi', questionText: '‘कमल’ का पर्यायवाची शब्द कौन सा है?', options: ['जलज', 'जलद', 'नीरद', 'वारिद'], correctAnswer: 'जलज', explanation: 'जलज कमल का पर्यायवाची है।', tags: ['Paryayvachi'] },
  { id: 'h8', subjectId: 'hindi', questionText: '‘आँखें दिखाना’ मुहावरे का अर्थ है?', options: ['डराना-धमकाना', 'प्रेम करना', 'आँखें आना', 'इशारा करना'], correctAnswer: 'डराना-धमकाना', explanation: 'इसका अर्थ क्रोध से देखना या डराना है।', tags: ['Muhavare'] },
  { id: 'h9', subjectId: 'hindi', questionText: '‘यथाशक्ति’ में कौन सा समास है?', options: ['अव्ययीभाव', 'तत्पुरुष', 'द्वंद्व', 'कर्मधारय'], correctAnswer: 'अव्ययीभाव', explanation: 'शक्ति के अनुसार - प्रथम पद अव्यय है।', tags: ['Samas'] },
  { id: 'h10', subjectId: 'hindi', questionText: '‘दशमुख’ में कौन सा समास है?', options: ['कर्मधारय', 'बहुव्रीहि', 'तत्पुरुष', 'द्विगु'], correctAnswer: 'बहुव्रीहि', explanation: 'दश हैं मुख जिसके अर्थात रावण।', tags: ['Samas'] },
  { id: 'h11', subjectId: 'hindi', questionText: '‘आकाश’ का पर्यायवाची शब्द है?', options: ['व्योम', 'दृग', 'विप्र', 'अम्बर'], correctAnswer: 'व्योम', explanation: 'व्योम आकाश का पर्यायवाची है।', tags: ['Paryayvachi'] },
  { id: 'h12', subjectId: 'hindi', questionText: '‘अमीर’ का विलोम शब्द क्या है?', options: ['गरीब', 'धनी', 'भिखारी', 'निर्धन'], correctAnswer: 'गरीब', explanation: 'अमीर का विलोम गरीब है।', tags: ['Viloam'] },
  { id: 'h13', subjectId: 'hindi', questionText: '‘लंबोदर’ किस प्रकार का शब्द है?', options: ['रूढ़', 'यौगिक', 'योगरूढ़', 'तत्सम'], correctAnswer: 'योगरूढ़', explanation: 'यह विशेष अर्थ देता है।', tags: ['Grammar'] },
  { id: 'h14', subjectId: 'hindi', questionText: '‘चरण कमल बंदौ हरिराई’ में कौन सा अलंकार है?', options: ['उपमा', 'रूपक', 'श्लेष', 'अतिशयोक्ति'], correctAnswer: 'रूपक', explanation: 'चरण और कमल में अभेद आरोप है।', tags: ['Alankar'] },
  { id: 'h15', subjectId: 'hindi', questionText: '‘रहिमन पानी राखिये’ में कौन सा अलंकार है?', options: ['श्लेष', 'यमक', 'अनुप्रास', 'उपमा'], correctAnswer: 'श्लेष', explanation: 'पानी शब्द के तीन अर्थ हैं।', tags: ['Alankar'] },
  { id: 'h16', subjectId: 'hindi', questionText: '‘घी के दीये जलाना’ मुहावरे का अर्थ है?', options: ['खुशियाँ मनाना', 'पूजा करना', 'प्रकाश करना', 'धनवान होना'], correctAnswer: 'खुशियाँ मनाना', explanation: 'अत्यधिक प्रसन्न होना।', tags: ['Muhavare'] },
  { id: 'h17', subjectId: 'hindi', questionText: '‘पृथ्वी’ का पर्यायवाची शब्द है?', options: ['रत्नगर्भा', 'हिरण्यगर्भा', 'वसुमती', 'स्वर्णमयी'], correctAnswer: 'रत्नगर्भा', explanation: 'रत्नगर्भा पृथ्वी का पर्यायवाची है।', tags: ['Paryayvachi'] },
  { id: 'h18', subjectId: 'hindi', questionText: '‘तरणि तनूजा तट तमाल’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'रूपक', 'श्लेष'], correctAnswer: 'अनुप्रास', explanation: 'त वर्ण की आवृत्ति हो रही है।', tags: ['Alankar'] },
  { id: 'h19', subjectId: 'hindi', questionText: '‘अरण्य रोदन’ मुहावरे का अर्थ है?', options: ['व्यर्थ प्रयास', 'चुप रहना', 'रोते रहना', 'जंगल में रहना'], correctAnswer: 'व्यर्थ प्रयास', explanation: 'ऐसा रोना जिस पर कोई ध्यान न दे।', tags: ['Muhavare'] },
  { id: 'h20', subjectId: 'hindi', questionText: '‘पुरस्कार’ का संधि विच्छेद क्या होगा?', options: ['पुर: + कार', 'पुरस + कार', 'पुरा + कार', 'पुर + कार'], correctAnswer: 'पुर: + कार', explanation: 'यह विसर्ग संधि का उदाहरण है।', tags: ['Sandhi'] },
  { id: 'h21', subjectId: 'hindi', questionText: '‘अन्वेषण’ का शुद्ध संधि विच्छेद है?', options: ['अनु + एषण', 'अन्वे + षण', 'अन + एषण', 'अनु + ऐषण'], correctAnswer: 'अनु + एषण', explanation: 'यह यण संधि का उदाहरण है।', tags: ['Sandhi'] },
  { id: 'h22', subjectId: 'hindi', questionText: '‘नयन’ का शुद्ध संधि विच्छेद है?', options: ['ने + अन', 'न + यन', 'नै + अन', 'ने + अयन'], correctAnswer: 'ने + अन', explanation: 'यह अयादि संधि का उदाहरण है।', tags: ['Sandhi'] },
  { id: 'h23', subjectId: 'hindi', questionText: '‘चतुष्पाद’ में कौन सा समास है?', options: ['द्विगु', 'द्वंद्व', 'तत्पुरुष', 'अव्ययीभाव'], correctAnswer: 'द्विगु', explanation: 'चार पैरों का समूह - संख्यावाचक विशेषण।', tags: ['Samas'] },
  { id: 'h24', subjectId: 'hindi', questionText: '‘आस्तीन का सांप’ मुहावरे का अर्थ है?', options: ['धोखेबाज मित्र', 'जहरीला होना', 'बहुत प्यारा होना', 'अदृश्य शत्रु'], correctAnswer: 'धोखेबाज मित्र', explanation: 'निकट का मित्र जो धोखा दे।', tags: ['Muhavare'] },
  { id: 'h25', subjectId: 'hindi', questionText: '‘हवा से बातें करना’ मुहावरे का अर्थ है?', options: ['बहुत तेज दौड़ना', 'हवा में उड़ना', 'मजाक करना', 'घमंड करना'], correctAnswer: 'बहुत तेज दौड़ना', explanation: 'अत्यंत तीव्र गति से चलना।', tags: ['Muhavare'] },

  // Mathematics Questions (25 Professional Questions)
  { id: 'm1', subjectId: 'math', questionText: 'यदि किसी वस्तु का क्रय मूल्य 200 रुपये है और उसे 250 रुपये में बेचा जाता है, तो लाभ प्रतिशत क्या होगा?', options: ['20%', '25%', '30%', '15%'], correctAnswer: '25%', explanation: 'लाभ = 50. लाभ% = (50/200)*100 = 25%.', tags: ['Profit/Loss'] },
  { id: 'm2', subjectId: 'math', questionText: '10, 20 और 30 का लघुत्तम समापवर्त्य (LCM) क्या होगा?', options: ['30', '40', '60', '90'], correctAnswer: '60', explanation: '60 वह छोटी संख्या है जो तीनों से विभाज्य है।', tags: ['Numbers'] },
  { id: 'm3', subjectId: 'math', questionText: 'एक वृत्त की त्रिज्या 7 सेमी है, तो उसका क्षेत्रफल क्या होगा? (π = 22/7)', options: ['154 sq cm', '44 sq cm', '144 sq cm', '150 sq cm'], correctAnswer: '154 sq cm', explanation: 'Area = πr² = (22/7)*7*7 = 154.', tags: ['Geometry'] },
  { id: 'm4', subjectId: 'math', questionText: 'यदि 5x - 7 = 13 है, तो x का मान क्या होगा?', options: ['4', '5', '3', '2'], correctAnswer: '4', explanation: '5x = 20 => x = 4.', tags: ['Algebra'] },
  { id: 'm5', subjectId: 'math', questionText: 'दो संख्याओं का अनुपात 3:4 है और उनका योग 70 है। बड़ी संख्या क्या है?', options: ['30', '40', '50', '35'], correctAnswer: '40', explanation: '7x = 70 => x = 10. बड़ी संख्या = 4*10 = 40.', tags: ['Ratio'] },
  { id: 'm6', subjectId: 'math', questionText: '800 रुपये पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज क्या होगा?', options: ['40', '80', '100', '60'], correctAnswer: '80', explanation: 'SI = (800*5*2)/100 = 80.', tags: ['Interest'] },
  { id: 'm7', subjectId: 'math', questionText: 'एक आयत की लंबाई 10 मीटर और चौड़ाई 5 मीटर है, तो उसका परिमाप क्या होगा?', options: ['30 m', '15 m', '50 m', '25 m'], correctAnswer: '30 m', explanation: 'Perimeter = 2(L+B) = 2(10+5) = 30.', tags: ['Geometry'] },
  { id: 'm8', subjectId: 'math', questionText: 'संख्या 121 का वर्गमूल क्या है?', options: ['10', '11', '12', '13'], correctAnswer: '11', explanation: '11 * 11 = 121.', tags: ['Numbers'] },
  { id: 'm9', subjectId: 'math', questionText: 'प्रथम 10 सम संख्याओं का औसत क्या होगा?', options: ['10', '11', '12', '10.5'], correctAnswer: '11', explanation: 'औसत = n + 1 = 11.', tags: ['Average'] },
  { id: 'm10', subjectId: 'math', questionText: 'एक ट्रेन 72 किमी/घंटा की चाल से चल रही है, उसकी चाल मीटर/सेकंड में क्या होगी?', options: ['15 m/s', '20 m/s', '25 m/s', '30 m/s'], correctAnswer: '20 m/s', explanation: '72 * (5/18) = 20.', tags: ['Speed'] },
  { id: 'm11', subjectId: 'math', questionText: 'एक घन का आयतन 64 घन सेमी है, तो उसकी भुजा की लंबाई क्या होगी?', options: ['2 cm', '4 cm', '6 cm', '8 cm'], correctAnswer: '4 cm', explanation: 'भुजा³ = 64 => भुजा = 4.', tags: ['Geometry'] },
  { id: 'm12', subjectId: 'math', questionText: '0.25 को प्रतिशत में बदलें:', options: ['2.5%', '25%', '0.25%', '250%'], correctAnswer: '25%', explanation: '0.25 * 100 = 25%.', tags: ['Percent'] },
  { id: 'm13', subjectId: 'math', questionText: 'यदि A:B = 2:3 और B:C = 4:5 है, तो A:B:C क्या होगा?', options: ['8:12:15', '2:4:5', '2:3:5', '8:10:15'], correctAnswer: '8:12:15', explanation: 'A:B=8:12, B:C=12:15.', tags: ['Ratio'] },
  { id: 'm14', subjectId: 'math', questionText: '900 का 30% क्या होगा?', options: ['270', '300', '210', '250'], correctAnswer: '270', explanation: '900 * 0.3 = 270.', tags: ['Percent'] },
  { id: 'm15', subjectId: 'math', questionText: 'प्रथम 5 अभाज्य संख्याओं का योग क्या है?', options: ['26', '28', '24', '30'], correctAnswer: '28', explanation: '2+3+5+7+11 = 28.', tags: ['Numbers'] },
  { id: 'm16', subjectId: 'math', questionText: 'यदि x² = 256, तो x का मान क्या है?', options: ['14', '15', '16', '18'], correctAnswer: '16', explanation: '16 * 16 = 256.', tags: ['Numbers'] },
  { id: 'm17', subjectId: 'math', questionText: 'एक मोबाइल 6000 रुपये में खरीदा और 7200 में बेचा, लाभ % बताओ:', options: ['10%', '15%', '20%', '25%'], correctAnswer: '20%', explanation: 'लाभ = 1200. (1200/6000)*100 = 20%.', tags: ['Profit/Loss'] },
  { id: 'm18', subjectId: 'math', questionText: '10 मीटर/सेकंड की चाल से 180 मीटर लंबी ट्रेन खंभे को पार करेगी:', options: ['10s', '15s', '18s', '20s'], correctAnswer: '18s', explanation: '180/10 = 18.', tags: ['Speed'] },
  { id: 'm19', subjectId: 'math', questionText: 'प्रथम 10 विषम संख्याओं का योग क्या होगा?', options: ['100', '110', '120', '90'], correctAnswer: '100', explanation: 'Sum = n² = 10² = 100.', tags: ['Numbers'] },
  { id: 'm20', subjectId: 'math', questionText: 'यदि 12 संतरों का मूल्य 60 रुपये है, तो 5 संतरों का मूल्य क्या होगा?', options: ['20', '25', '30', '15'], correctAnswer: '25', explanation: '1 संतरा = 5 रुपये, 5 संतरे = 25 रुपये।', tags: ['Misc'] },
  { id: 'm21', subjectId: 'math', questionText: 'किसी संख्या का 40%, 120 है। वह संख्या क्या है?', options: ['200', '300', '400', '500'], correctAnswer: '300', explanation: 'x * 0.4 = 120 => x = 300.', tags: ['Percent'] },
  { id: 'm22', subjectId: 'math', questionText: 'दो संख्याओं का म.स. (HCF) 12 है और उनका ल.स. (LCM) 72 है। यदि एक संख्या 24 है, तो दूसरी क्या है?', options: ['36', '48', '60', '72'], correctAnswer: '36', explanation: 'LCM * HCF = a * b => 72 * 12 = 24 * b => b = 36.', tags: ['Numbers'] },
  { id: 'm23', subjectId: 'math', questionText: 'एक गोले का व्यास 14 सेमी है, उसका पृष्ठीय क्षेत्रफल क्या होगा?', options: ['616 sq cm', '154 sq cm', '308 sq cm', '440 sq cm'], correctAnswer: '616 sq cm', explanation: 'Area = 4πr² = 4 * (22/7) * 7 * 7 = 616.', tags: ['Geometry'] },
  { id: 'm24', subjectId: 'math', questionText: '8, 12, 16 और 20 का औसत क्या है?', options: ['12', '14', '15', '16'], correctAnswer: '14', explanation: '(8+12+16+20)/4 = 56/4 = 14.', tags: ['Average'] },
  { id: 'm25', subjectId: 'math', questionText: '25% का 25% कितना होगा?', options: ['0.0625', '0.625', '6.25', '62.5'], correctAnswer: '0.0625', explanation: '0.25 * 0.25 = 0.0625.', tags: ['Percent'] },

  // Reasoning Questions (25 Professional Questions)
  { id: 'r1', subjectId: 'reasoning', questionText: 'यदि कूट भाषा में "APPLE" को "EQQPI" लिखा जाता है, तो "ORANGE" को क्या लिखा जाएगा?', options: ['SVETIK', 'SWEUJK', 'SVEUJK', 'TVETIK'], correctAnswer: 'SVEUJK', explanation: 'प्रत्येक अक्षर में +4 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r2', subjectId: 'reasoning', questionText: 'विषम शब्द चुनिए:', options: ['आंख', 'कान', 'नाक', 'हाथ'], correctAnswer: 'हाथ', explanation: 'हाथ ज्ञानेंद्रिय नहीं है।', tags: ['Odd'] },
  { id: 'r3', subjectId: 'reasoning', questionText: 'श्रृंखला पूर्ण करें: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], correctAnswer: '42', explanation: '+4, +6, +8, +10, +12 पैटर्न।', tags: ['Series'] },
  { id: 'r4', subjectId: 'reasoning', questionText: 'यदि दक्षिण-पूर्व उत्तर बन जाए, तो पश्चिम क्या बन जाएगा?', options: ['उत्तर-पूर्व', 'दक्षिण-पूर्व', 'दक्षिण-पश्चिम', 'उत्तर-पश्चिम'], correctAnswer: 'दक्षिण-पूर्व', explanation: '135 डिग्री घुमाव।', tags: ['Direction'] },
  { id: 'r5', subjectId: 'reasoning', questionText: 'A, B का भाई है। C, A का पिता है। D, C का भाई है। B का D से क्या संबंध है?', options: ['पुत्र', 'भतीजा/भतीजी', 'भाई', 'पिता'], correctAnswer: 'भतीजा/भतीजी', explanation: 'B, पिता के भाई (चाचा) का बच्चा है।', tags: ['Relation'] },
  { id: 'r6', subjectId: 'reasoning', questionText: 'कलम : लिखना :: सुई : ?', options: ['धागा', 'दर्जी', 'सिलना', 'कपड़ा'], correctAnswer: 'सिलना', explanation: 'कलम से लिखते हैं, सुई से सिलते हैं।', tags: ['Analogy'] },
  { id: 'r7', subjectId: 'reasoning', questionText: 'विषम संख्या चुनें: 27, 64, 125, 144', options: ['27', '64', '125', '144'], correctAnswer: '144', explanation: '144 वर्ग है, बाकी सब घन हैं।', tags: ['Odd'] },
  { id: 'r8', subjectId: 'reasoning', questionText: 'यदि 1 जनवरी को सोमवार था, तो 31 जनवरी को क्या दिन होगा?', options: ['सोमवार', 'मंगलवार', 'बुधवार', 'रविवार'], correctAnswer: 'बुधवार', explanation: '30 दिन का अंतर = 2 शेष। सोम + 2 = बुध।', tags: ['Calendar'] },
  { id: 'r9', subjectId: 'reasoning', questionText: 'कुर्सी : फर्नीचर :: शर्ट : ?', options: ['कपड़ा', 'दर्जी', 'पहनावा', 'कॉटन'], correctAnswer: 'पहनावा', explanation: 'कुर्सी फर्नीचर है, शर्ट पहनावा है।', tags: ['Analogy'] },
  { id: 'r10', subjectId: 'reasoning', questionText: 'श्रृंखला पूर्ण करें: Z, X, V, T, R, ?', options: ['P', 'Q', 'O', 'N'], correctAnswer: 'P', explanation: '-2 पैटर्न।', tags: ['Series'] },
  { id: 'r11', subjectId: 'reasoning', questionText: 'डॉक्टर : अस्पताल :: शिक्षक : ?', options: ['किताब', 'छात्र', 'विद्यालय', 'कक्षा'], correctAnswer: 'विद्यालय', explanation: 'कार्यस्थल का संबंध।', tags: ['Analogy'] },
  { id: 'r12', subjectId: 'reasoning', questionText: 'लुप्त संख्या ज्ञात करें: 5, 10, 17, 26, ?', options: ['35', '37', '39', '41'], correctAnswer: '37', explanation: 'n²+1 पैटर्न।', tags: ['Series'] },
  { id: 'r13', subjectId: 'reasoning', questionText: 'एक पुरुष का परिचय देते हुए महिला ने कहा, "इसकी पत्नी मेरी माँ की इकलौती पुत्री है।" महिला पुरुष की क्या है?', options: ['बहन', 'माता', 'पत्नी', 'पुत्री'], correctAnswer: 'पत्नी', explanation: 'महिला स्वयं के बारे में बात कर रही है।', tags: ['Relation'] },
  { id: 'r14', subjectId: 'reasoning', questionText: 'विषम चुनिए:', options: ['जनवरी', 'मार्च', 'मई', 'जून'], correctAnswer: 'जून', explanation: 'जून में 30 दिन हैं।', tags: ['Odd'] },
  { id: 'r15', subjectId: 'reasoning', questionText: 'यदि "WATER" को "XBUFS" लिखा जाए, तो "FIRE" को क्या लिखेंगे?', options: ['GJSF', 'GJSE', 'HKTG', 'FITF'], correctAnswer: 'GJSF', explanation: '+1 पैटर्न।', tags: ['Coding'] },
  { id: 'r16', subjectId: 'reasoning', questionText: 'A, B से छोटा है लेकिन C से लंबा है। सबसे छोटा कौन है?', options: ['A', 'B', 'C', 'ज्ञात नहीं'], correctAnswer: 'C', explanation: 'B > A > C.', tags: ['Logic'] },
  { id: 'r17', subjectId: 'reasoning', questionText: '6 : 18 :: 4 : ?', options: ['12', '16', '8', '10'], correctAnswer: '8', explanation: '6*3=18, 4*2=8 या (6²/2)=18, (4²/2)=8.', tags: ['Analogy'] },
  { id: 'r18', subjectId: 'reasoning', questionText: 'विषम चुनिए:', options: ['शेर', 'बाघ', 'चीता', 'गाय'], correctAnswer: 'गाय', explanation: 'गाय शाकाहारी है।', tags: ['Odd'] },
  { id: 'r19', subjectId: 'reasoning', questionText: 'श्रृंखला: 1, 4, 9, 16, 25, ?', options: ['30', '35', '36', '40'], correctAnswer: '36', explanation: '6² = 36.', tags: ['Series'] },
  { id: 'r20', subjectId: 'reasoning', questionText: 'यदि उत्तर को पूर्व कहा जाए, तो पश्चिम को क्या कहेंगे?', options: ['उत्तर', 'दक्षिण', 'पूर्व', 'पश्चिम'], correctAnswer: 'उत्तर', explanation: '90 डिग्री दक्षिणावर्त घुमाव।', tags: ['Direction'] },
  { id: 'r21', subjectId: 'reasoning', questionText: 'किसी कूट भाषा में "TEN" को "26" लिखा जाता है, तो "NET" को क्या लिखा जाएगा?', options: ['26', '24', '22', '20'], correctAnswer: '26', explanation: 'अक्षरों का योग समान रहेगा।', tags: ['Coding'] },
  { id: 'r22', subjectId: 'reasoning', questionText: 'लुप्त पद ज्ञात करें: ABC, FGH, KLM, ?', options: ['PQR', 'QRS', 'OPQ', 'STU'], correctAnswer: 'PQR', explanation: '+5 अक्षरों का गैप।', tags: ['Series'] },
  { id: 'r23', subjectId: 'reasoning', questionText: 'किताब : पन्ने :: महाद्वीप : ?', options: ['जंगल', 'देश', 'नदी', 'समुद्र'], correctAnswer: 'देश', explanation: 'पन्ने किताब का हिस्सा हैं, देश महाद्वीप का।', tags: ['Analogy'] },
  { id: 'r24', subjectId: 'reasoning', questionText: 'विषम चुनिए:', options: ['जनवरी', 'मई', 'अगस्त', 'सितंबर'], correctAnswer: 'सितंबर', explanation: 'सितंबर में 30 दिन हैं, बाकी में 31।', tags: ['Odd'] },
  { id: 'r25', subjectId: 'reasoning', questionText: 'यदि 12 मार्च को रविवार है, तो 25 मार्च को क्या होगा?', options: ['शनिवार', 'रविवार', 'सोमवार', 'मंगलवार'], correctAnswer: 'शनिवार', explanation: '13 दिन का अंतर = 6 शेष दिन। रवि + 6 = शनि।', tags: ['Calendar'] },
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
