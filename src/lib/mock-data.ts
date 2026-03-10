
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
  // GK Questions (Expanded to ensure 20)
  { id: 'gk1', subjectId: 'gk', questionText: 'भारत की पहली महिला प्रधानमंत्री कौन थीं?', options: ['प्रतिभा पाटिल', 'इन्दिरा गांधी', 'सुषमा स्वराज', 'सरोजिनी नाना'], correctAnswer: 'इन्दिरा गांधी', explanation: 'इन्दिरा गांधी भारत की पहली और एकमात्र महिला प्रधानमंत्री थीं।', tags: ['इतिहास'] },
  { id: 'gk2', subjectId: 'gk', questionText: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन सा है?', options: ['उत्तर प्रदेश', 'मध्य प्रदेश', 'राजस्थान', 'महाराष्ट्र'], correctAnswer: 'राजस्थान', explanation: 'राजस्थान भारत का सबसे बड़ा राज्य है (क्षेत्रफल के आधार पर)।', tags: ['भूगोल'] },
  { id: 'gk3', subjectId: 'gk', questionText: 'भारतीय संविधान के जनक के रूप में किसे जाना जाता है?', options: ['महात्मा गांधी', 'डॉ. बी.आर. अंबेडकर', 'जवाहरलाल नेहरू', 'सरदार पटेल'], correctAnswer: 'डॉ. बी.आर. अंबेडकर', explanation: 'डॉ. भीमराव अंबेडकर को भारतीय संविधान का मुख्य वास्तुकार माना जाता है।', tags: ['राजनीति'] },
  { id: 'gk4', subjectId: 'gk', questionText: 'भारत का राष्ट्रीय जलीय जीव कौन सा है?', options: ['मगरमच्छ', 'कछुआ', 'गंगा डॉल्फिन', 'मछली'], correctAnswer: 'गंगा डॉल्फिन', explanation: 'गंगा नदी की डॉल्फिन भारत का राष्ट्रीय जलीय जीव है।', tags: ['पर्यावरण'] },
  { id: 'gk5', subjectId: 'gk', questionText: 'नोबेल पुरस्कार जीतने वाले पहले भारतीय कौन थे?', options: ['सी.वी. रमन', 'रवींद्रनाथ टैगोर', 'मदर टेरेसा', 'अमर्त्य सेन'], correctAnswer: 'रवींद्रनाथ टैगोर', explanation: '1913 में साहित्य के लिए रवींद्रनाथ टैगोर पहले भारतीय नोबेल विजेता बने।', tags: ['सामान्य ज्ञान'] },
  { id: 'gk6', subjectId: 'gk', questionText: 'स्वतंत्र भारत के पहले राष्ट्रपति कौन थे?', options: ['जवाहरलाल नेहरू', 'डॉ. राजेंद्र प्रसाद', 'डॉ. एस. राधाकृष्णन', 'वल्लभभाई पटेल'], correctAnswer: 'डॉ. राजेंद्र प्रसाद', explanation: 'डॉ. राजेंद्र प्रसाद 1950 से 1962 तक भारत के पहले राष्ट्रपति रहे।', tags: ['इतिहास'] },
  { id: 'gk7', subjectId: 'gk', questionText: 'किस नदी को "बिहार का शोक" कहा जाता है?', options: ['गंगा', 'यमुना', 'कोसी', 'सोन'], correctAnswer: 'कोसी', explanation: 'कोसी नदी अपनी बार-बार आने वाली बाढ़ के कारण बिहार का शोक कहलाती है।', tags: ['भूगोल'] },
  { id: 'gk8', subjectId: 'gk', questionText: 'विश्व का सबसे बड़ा महाद्वीप कौन सा है?', options: ['अफ्रीका', 'एशिया', 'यूरोप', 'उत्तरी अमेरिका'], correctAnswer: 'एशिया', explanation: 'एशिया क्षेत्रफल और जनसंख्या दोनों की दृष्टि से सबसे बड़ा महाद्वीप है।', tags: ['भूगोल'] },
  { id: 'gk9', subjectId: 'gk', questionText: 'सूर्य के सबसे निकट का ग्रह कौन सा है?', options: ['शुक्र', 'पृथ्वी', 'बुध', 'मंगल'], correctAnswer: 'बुध', explanation: 'बुध सौरमंडल का सबसे छोटा और सूर्य के सबसे निकट का ग्रह है।', tags: ['विज्ञान'] },
  { id: 'gk10', subjectId: 'gk', questionText: 'मानव शरीर की सबसे बड़ी हड्डी कौन सी है?', options: ['स्टेपीज', 'फीमर', 'ह्यूमरस', 'टिबिया'], correctAnswer: 'फीमर', explanation: 'फीमर (जांघ की हड्डी) मानव शरीर की सबसे बड़ी और मजबूत हड्डी है।', tags: ['विज्ञान'] },
  { id: 'gk11', subjectId: 'gk', questionText: 'पानी का रासायनिक सूत्र क्या है?', options: ['CO2', 'H2O', 'O2', 'NaCl'], correctAnswer: 'H2O', explanation: 'H2O पानी का रासायनिक सूत्र है, जिसमें हाइड्रोजन के दो और ऑक्सीजन का एक परमाणु होता है।', tags: ['विज्ञान'] },
  { id: 'gk12', subjectId: 'gk', questionText: 'कुचिपुड़ी किस राज्य का शास्त्रीय नृत्य है?', options: ['तमिलनाडु', 'केरल', 'आंध्र प्रदेश', 'ओडिशा'], correctAnswer: 'आंध्र प्रदेश', explanation: 'कुचिपुड़ी आंध्र प्रदेश का प्रसिद्ध शास्त्रीय नृत्य है।', tags: ['संस्कृति'] },
  { id: 'gk13', subjectId: 'gk', questionText: 'हीराकुंड बांध किस नदी पर बना है?', options: ['नर्मदा', 'महानदी', 'कृष्णा', 'गोदावरी'], correctAnswer: 'महानदी', explanation: 'ओडिशा में महानदी पर स्थित हीराकुंड दुनिया के सबसे लंबे मिट्टी के बांधों में से एक है।', tags: ['भूगोल'] },
  { id: 'gk14', subjectId: 'gk', questionText: 'ताजमहल किस शहर में स्थित है?', options: ['दिल्ली', 'जयपुर', 'आगरा', 'लखनऊ'], correctAnswer: 'आगरा', explanation: 'ताजमहल उत्तर प्रदेश के आगरा शहर में यमुना नदी के किनारे स्थित है।', tags: ['इतिहास'] },
  { id: 'gk15', subjectId: 'gk', questionText: 'गौतम बुद्ध का जन्म कहाँ हुआ था?', options: ['बोधगया', 'लुम्बिनी', 'सारनाथ', 'कुशीनगर'], correctAnswer: 'लुम्बिनी', explanation: 'गौतम बुद्ध का जन्म नेपाल के लुम्बिनी नामक स्थान पर हुआ था।', tags: ['इतिहास'] },
  { id: 'gk16', subjectId: 'gk', questionText: 'आर्य समाज की स्थापना किसने की थी?', options: ['राजा राममोहन राय', 'स्वामी दयानंद सरस्वती', 'स्वामी विवेकानंद', 'ज्योतिबा फुले'], correctAnswer: 'स्वामी दयानंद सरस्वती', explanation: 'स्वामी दयानंद सरस्वती ने 1875 में बंबई में आर्य समाज की स्थापना की।', tags: ['इतिहास'] },
  { id: 'gk17', subjectId: 'gk', questionText: 'हवा महल कहाँ स्थित है?', options: ['उदयपुर', 'जोधपुर', 'जयपुर', 'बीकानेर'], correctAnswer: 'जयपुर', explanation: 'हवा महल राजस्थान की राजधानी जयपुर में स्थित एक प्रसिद्ध महल है।', tags: ['पर्यटन'] },
  { id: 'gk18', subjectId: 'gk', questionText: 'लोकसभा का सदस्य बनने के लिए न्यूनतम आयु क्या है?', options: ['18 वर्ष', '21 वर्ष', '25 वर्ष', '30 वर्ष'], correctAnswer: '25 वर्ष', explanation: 'भारतीय संविधान के अनुसार लोकसभा का सदस्य बनने के लिए न्यूनतम आयु 25 वर्ष है।', tags: ['राजनीति'] },
  { id: 'gk19', subjectId: 'gk', questionText: 'राष्ट्रीय एकता दिवस कब मनाया जाता है?', options: ['2 अक्टूबर', '31 अक्टूबर', '14 नवंबर', '26 जनवरी'], correctAnswer: '31 अक्टूबर', explanation: 'सरदार वल्लभभाई पटेल की जयंती पर 31 अक्टूबर को राष्ट्रीय एकता दिवस मनाया जाता है।', tags: ['दिवस'] },
  { id: 'gk20', subjectId: 'gk', questionText: 'भारत का मैनचेस्टर किसे कहा जाता है?', options: ['मुंबई', 'अहमदाबाद', 'सूरत', 'कानपुर'], correctAnswer: 'अहमदाबाद', explanation: 'अहमदाबाद को अपने वस्त्र उद्योग के कारण भारत का मैनचेस्टर कहा जाता है।', tags: ['भूगोल'] },

  // Hindi Questions
  { id: 'h1', subjectId: 'hindi', questionText: 'निम्नलिखित में से कौन सा शब्द "शुद्ध" है?', options: ['आर्शीवाद', 'आशीर्वाद', 'अशीर्वाद', 'आरशिवाद'], correctAnswer: 'आशीर्वाद', explanation: 'आशीर्वाद सही वर्तनी वाला शब्द है।', tags: ['वर्तनी'] },
  { id: 'h2', subjectId: 'hindi', questionText: '‘कनक-कनक ते सौ गुनी’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द के दो अर्थ हैं (सोना और धतूरा), अतः यमक अलंकार है।', tags: ['अलंकार'] },
  { id: 'h3', subjectId: 'hindi', questionText: '‘आँख का तारा’ मुहावरे का अर्थ क्या है?', options: ['बहुत प्यारा', 'अंधा होना', 'दुश्मन होना', 'कम दिखाई देना'], correctAnswer: 'बहुत प्यारा', explanation: 'आँख का तारा होने का अर्थ है अत्यंत प्रिय होना।', tags: ['मुहावरे'] },
  { id: 'h4', subjectId: 'hindi', questionText: 'स्वर संधि के कितने भेद होते हैं?', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'स्वर संधि के 5 भेद होते हैं: दीर्घ, गुण, वृद्धि, यण और अयादि।', tags: ['संधि'] },
  { id: 'h5', subjectId: 'hindi', questionText: '‘प्रतिदिन’ में कौन सा समास है?', options: ['तत्पुरुष', 'द्विगु', 'अव्ययीभाव', 'बहुव्रीहि'], correctAnswer: 'अव्ययीभाव', explanation: 'जिस समास का पहला पद प्रधान और अव्यय हो, वह अव्ययीभाव समास होता है।', tags: ['समास'] },
  { id: 'h6', subjectId: 'hindi', questionText: '‘आकाश’ का पर्यायवाची शब्द क्या है?', options: ['पाताल', 'गगन', 'पवन', 'नीरज'], correctAnswer: 'गगन', explanation: 'आकाश के पर्यायवाची शब्द गगन, नभ, व्योम, अंबर आदि हैं।', tags: ['पर्यायवाची'] },
  { id: 'h7', subjectId: 'hindi', questionText: '‘अमृत’ का विलोम शब्द क्या है?', options: ['सुधा', 'जल', 'विष', 'दूध'], correctAnswer: 'विष', explanation: 'अमृत का विलोम शब्द विष होता है।', tags: ['विलोम'] },
  { id: 'h8', subjectId: 'hindi', questionText: 'जो सब कुछ जानता हो, उसे क्या कहते हैं?', options: ['अल्पज्ञ', 'सर्वज्ञ', 'बहुज्ञ', 'अज्ञ'], correctAnswer: 'सर्वज्ञ', explanation: 'सब कुछ जानने वाले को सर्वज्ञ कहा जाता है।', tags: ['वाक्यांश'] },
  { id: 'h9', subjectId: 'hindi', questionText: '‘लंबोदर’ में कौन सा समास है?', options: ['कर्मधारय', 'बहुव्रीहि', 'तत्पुरुष', 'द्वंद्व'], correctAnswer: 'बहुव्रीहि', explanation: 'लंबोदर का अर्थ है "लंबा है उदर जिसका" अर्थात् गणेश। इसमें तीसरा पद प्रधान है।', tags: ['समास'] },
  { id: 'h10', subjectId: 'hindi', questionText: 'हिंदी दिवस कब मनाया जाता है?', options: ['14 सितंबर', '10 जनवरी', '15 अगस्त', '26 जनवरी'], correctAnswer: '14 सितंबर', explanation: 'भारत में प्रत्येक वर्ष 14 सितंबर को हिंदी दिवस मनाया जाता है।', tags: ['सामान्य ज्ञान'] },
  { id: 'h11', subjectId: 'hindi', questionText: '‘नमक का दरोगा’ कहानी के लेखक कौन हैं?', options: ['जयशंकर प्रसाद', 'प्रेमचंद', 'महादेवी वर्मा', 'निराला'], correctAnswer: 'प्रेमचंद', explanation: '‘नमक का दरोगा’ मुंशी प्रेमचंद की प्रसिद्ध कहानी है।', tags: ['साहित्य'] },
  { id: 'h12', subjectId: 'hindi', questionText: 'चौपाई छंद के प्रत्येक चरण में कितनी मात्राएँ होती हैं?', options: ['11', '13', '16', '24'], correctAnswer: '16', explanation: 'चौपाई एक सम मात्रिक छंद है, जिसके प्रत्येक चरण में 16 मात्राएँ होती हैं।', tags: ['छंद'] },
  { id: 'h13', subjectId: 'hindi', questionText: '‘उत्पत्ति’ के आधार पर शब्द के कितने भेद हैं?', options: ['2', '3', '4', '5'], correctAnswer: '4', explanation: 'उत्पत्ति के आधार पर शब्द के 4 भेद हैं: तत्सम, तद्भव, देशज और विदेशज।', tags: ['शब्द'] },
  { id: 'h14', subjectId: 'hindi', questionText: '‘हाथी’ का स्त्रीलिंग शब्द क्या है?', options: ['हाथिनी', 'हथिनी', 'हाथिन', 'हथिन्या'], correctAnswer: 'हथिनी', explanation: 'हाथी का शुद्ध स्त्रीलिंग रूप हथिनी है।', tags: ['लिंग'] },
  { id: 'h15', subjectId: 'hindi', questionText: '‘कमल’ का पर्यायवाची शब्द कौन सा है?', options: ['पंकज', 'रवि', 'दिनकर', 'पुष्प'], correctAnswer: 'पंकज', explanation: 'कमल के पर्यायवाची शब्द पंकज, जलज, सरोज, नीरज आदि हैं।', tags: ['पर्यायवाची'] },
  { id: 'h16', subjectId: 'hindi', questionText: '‘अंधेर नगरी’ नाटक के रचयिता कौन हैं?', options: ['मोहन राकेश', 'भारतेंदु हरिश्चंद्र', 'प्रेमचंद', 'भीष्म साहनी'], correctAnswer: 'भारतेंदु हरिश्चंद्र', explanation: '‘अंधेर नगरी’ भारतेंदु हरिश्चंद्र का प्रसिद्ध प्रहसन नाटक है।', tags: ['साहित्य'] },
  { id: 'h17', subjectId: 'hindi', questionText: '‘कवित्री’ का शुद्ध रूप क्या है?', options: ['कवयित्री', 'कवियत्री', 'कवयत्री', 'कवत्री'], correctAnswer: 'कवयित्री', explanation: 'हिंदी में कवयित्री शब्द की शुद्ध वर्तनी "कवयित्री" है।', tags: ['वर्तनी'] },
  { id: 'h18', subjectId: 'hindi', questionText: '‘काली घटा का घमंड घटा’ में कौन सा अलंकार है?', options: ['उपमा', 'रूपक', 'यमक', 'उत्प्रेक्षा'], correctAnswer: 'यमक', explanation: 'यहाँ "घटा" शब्द दो बार आया है और दोनों के अर्थ अलग हैं (बादल और कम होना)।', tags: ['अलंकार'] },
  { id: 'h19', subjectId: 'hindi', questionText: '‘आयात’ का विलोम शब्द क्या है?', options: ['निर्यात', 'आगम', 'बाहर', 'प्राप्ति'], correctAnswer: 'निर्यात', explanation: 'आयात का विलोम शब्द निर्यात होता है।', tags: ['विलोम'] },
  { id: 'h20', subjectId: 'hindi', questionText: '‘महोत्सव’ का संधि विच्छेद क्या है?', options: ['मह + उत्सव', 'महा + उत्सव', 'महो + उत्सव', 'महत + उत्सव'], correctAnswer: 'महा + उत्सव', explanation: 'महा + उत्सव = महोत्सव (गुण स्वर संधि)।', tags: ['संधि'] },

  // Math Questions (Placeholder samples)
  { id: 'm1', subjectId: 'math', questionText: 'यदि 2x + 10 = 30 है, तो x का मान क्या होगा?', options: ['10', '20', '5', '15'], correctAnswer: '10', explanation: '2x = 30 - 10 => 2x = 20 => x = 10.', tags: ['बीजगणित'] },
  { id: 'm2', subjectId: 'math', questionText: 'एक त्रिभुज के तीनों कोणों का योग कितना होता है?', options: ['90°', '180°', '360°', '270°'], correctAnswer: '180°', explanation: 'किसी भी त्रिभुज के आंतरिक कोणों का योग हमेशा 180 डिग्री होता है।', tags: ['ज्यामिति'] },
  { id: 'm3', subjectId: 'math', questionText: '8, 12 और 16 का महत्तम समापवर्तक (HCF) क्या है?', options: ['2', '4', '6', '8'], correctAnswer: '4', explanation: '4 वह सबसे बड़ी संख्या है जो 8, 12 और 16 तीनों को विभाजित करती है।', tags: ['संख्या पद्धति'] },
  { id: 'm4', subjectId: 'math', questionText: '50 का 20% कितना होगा?', options: ['5', '10', '15', '20'], correctAnswer: '10', explanation: '(20/100) * 50 = 10.', tags: ['प्रतिशत'] },
  { id: 'm5', subjectId: 'math', questionText: 'एक वर्ग का परिमाप 40 सेमी है, उसका क्षेत्रफल क्या होगा?', options: ['80 वर्ग सेमी', '100 वर्ग सेमी', '120 वर्ग सेमी', '160 वर्ग सेमी'], correctAnswer: '100 वर्ग सेमी', explanation: 'भुजा = 40/4 = 10 सेमी। क्षेत्रफल = 10 * 10 = 100.', tags: ['क्षेत्रमिति'] },
  { id: 'm6', subjectId: 'math', questionText: 'वृत्त का क्षेत्रफल निकालने का सूत्र क्या है?', options: ['2πr', 'πr^2', '4πr', 'πd'], correctAnswer: 'πr^2', explanation: 'πr^2 वृत्त का क्षेत्रफल निकालने का मानक सूत्र है।', tags: ['क्षेत्रमिति'] },
  { id: 'm7', subjectId: 'math', questionText: 'यदि किसी वस्तु को 500 रुपये में खरीदकर 600 रुपये में बेचा जाए, तो लाभ प्रतिशत क्या होगा?', options: ['10%', '20%', '25%', '30%'], correctAnswer: '20%', explanation: 'लाभ = 100। लाभ% = (100/500)*100 = 20%.', tags: ['लाभ-हानि'] },
  { id: 'm8', subjectId: 'math', questionText: '√144 का मान क्या है?', options: ['10', '11', '12', '14'], correctAnswer: '12', explanation: '12 * 12 = 144, इसलिए 144 का वर्गमूल 12 है।', tags: ['वर्गमूल'] },
  { id: 'm9', subjectId: 'math', questionText: 'पहली पांच विषम संख्याओं का औसत क्या है?', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: '(1+3+5+7+9)/5 = 25/5 = 5.', tags: ['औसत'] },
  { id: 'm10', subjectId: 'math', questionText: 'यदि 12 पेनों की कीमत 60 रुपये है, तो 5 पेनों की कीमत क्या होगी?', options: ['20', '25', '30', '35'], correctAnswer: '25', explanation: '1 पेन की कीमत = 60/12 = 5 रुपये। 5 पेनों की कीमत = 5 * 5 = 25 रुपये।', tags: ['अनुपात'] },
  { id: 'm11', subjectId: 'math', questionText: 'एक घन के कितने किनारे (edges) होते हैं?', options: ['6', '8', '10', '12'], correctAnswer: '12', explanation: 'एक घन में 12 किनारे, 8 कोने और 6 फलक होते हैं।', tags: ['ज्यामिति'] },
  { id: 'm12', subjectId: 'math', questionText: '0.5 को प्रतिशत में बदलें।', options: ['5%', '50%', '0.5%', '500%'], correctAnswer: '50%', explanation: '0.5 * 100 = 50%.', tags: ['प्रतिशत'] },
  { id: 'm13', subjectId: 'math', questionText: '10, 20, 30 का लघुत्तम समापवर्त्य (LCM) क्या है?', options: ['30', '40', '50', '60'], correctAnswer: '60', explanation: '60 वह सबसे छोटी संख्या है जो 10, 20 और 30 तीनों से विभाज्य है।', tags: ['संख्या पद्धति'] },
  { id: 'm14', subjectId: 'math', questionText: 'आयत के परिमाप का सूत्र क्या है?', options: ['लम्बाई * चौड़ाई', '2 * (लम्बाई + चौड़ाई)', 'लम्बाई + चौड़ाई', '4 * भुजा'], correctAnswer: '2 * (लम्बाई + चौड़ाई)', explanation: '2(L+B) आयत के परिमाप का सूत्र है।', tags: ['क्षेत्रमिति'] },
  { id: 'm15', subjectId: 'math', questionText: 'यदि मूलधन 1000, दर 5% और समय 2 वर्ष है, तो साधारण ब्याज क्या होगा?', options: ['50', '100', '150', '200'], correctAnswer: '100', explanation: '(1000 * 5 * 2) / 100 = 100.', tags: ['ब्याज'] },
  { id: 'm16', subjectId: 'math', questionText: 'एक दर्जन केलों की कीमत 48 रुपये है, तो 4 केलों की कीमत क्या होगी?', options: ['12', '16', '20', '24'], correctAnswer: '16', explanation: '1 केले की कीमत = 48/12 = 4 रुपये। 4 केलों की कीमत = 4 * 4 = 16 रुपये।', tags: ['अनुपात'] },
  { id: 'm17', subjectId: 'math', questionText: '2^5 का मान क्या है?', options: ['10', '16', '32', '64'], correctAnswer: '32', explanation: '2 * 2 * 2 * 2 * 2 = 32.', tags: ['घात'] },
  { id: 'm18', subjectId: 'math', questionText: '60 मिनट का 1/4 भाग कितने मिनट होगा?', options: ['10 मिनट', '15 मिनट', '20 मिनट', '30 मिनट'], correctAnswer: '15 मिनट', explanation: '60 / 4 = 15 मिनट।', tags: ['भिन्न'] },
  { id: 'm19', subjectId: 'math', questionText: '90 डिग्री के कोण को क्या कहते हैं?', options: ['न्यून कोण', 'अधिक कोण', 'समकोण', 'ऋजु कोण'], correctAnswer: 'समकोण', explanation: '90 डिग्री के कोण को समकोण (Right Angle) कहा जाता है।', tags: ['ज्यामिति'] },
  { id: 'm20', subjectId: 'math', questionText: '0.25 + 0.75 का योग क्या है?', options: ['0.50', '1.00', '1.25', '1.50'], correctAnswer: '1.00', explanation: '0.25 + 0.75 = 1.00.', tags: ['दशमलव'] },

  // Reasoning Questions (Placeholder samples)
  { id: 'r1', subjectId: 'reasoning', questionText: 'यदि पानी को भोजन कहा जाए, भोजन को वृक्ष कहा जाए, वृक्ष को आकाश कहा जाए, तो फल कहाँ लगेंगे?', options: ['वृक्ष', 'भोजन', 'आकाश', 'पानी'], correctAnswer: 'आकाश', explanation: 'फल वृक्ष पर लगते हैं, और प्रश्न के अनुसार वृक्ष को "आकाश" कहा गया है।', tags: ['कोडिंग'] },
  { id: 'r2', subjectId: 'reasoning', questionText: 'विषम शब्द चुनें: सेब, संतरा, आलू, अंगूर', options: ['सेब', 'संतरा', 'आलू', 'अंगूर'], correctAnswer: 'आलू', explanation: 'आलू एक सब्जी है, जबकि बाकी सभी फल हैं।', tags: ['वर्गीकरण'] },
  { id: 'r3', subjectId: 'reasoning', questionText: 'श्रृंखला को पूरा करें: 2, 4, 8, 16, ?', options: ['20', '24', '32', '64'], correctAnswer: '32', explanation: 'प्रत्येक अगली संख्या पिछली संख्या की दोगुनी है।', tags: ['श्रृंखला'] },
  { id: 'r4', subjectId: 'reasoning', questionText: 'यदि "BOY" को "CPZ" लिखा जाता है, तो "GIRL" को क्या लिखा जाएगा?', options: ['HJSM', 'HKSM', 'HJSK', 'HISL'], correctAnswer: 'HJS M', explanation: 'प्रत्येक अक्षर को उसके अगले अक्षर से बदला गया है (B->C, O->P, Y->Z)।', tags: ['कोडिंग'] },
  { id: 'r5', subjectId: 'reasoning', questionText: 'एक आदमी दक्षिण की ओर 5 किमी चलता है, फिर दाएं मुड़कर 3 किमी चलता है। अब वह किस दिशा में देख रहा है?', options: ['उत्तर', 'दक्षिण', 'पूर्व', 'पश्चिम'], correctAnswer: 'पश्चिम', explanation: 'दक्षिण से दाएं मुड़ने पर दिशा पश्चिम हो जाती है।', tags: ['दिशा'] },
  { id: 'r6', subjectId: 'reasoning', questionText: 'विषम चुनें: जनवरी, मार्च, अप्रैल, मई', options: ['जनवरी', 'मार्च', 'अप्रैल', 'मई'], correctAnswer: 'अप्रैल', explanation: 'अप्रैल में 30 दिन होते हैं, जबकि बाकी सभी में 31 दिन होते हैं।', tags: ['वर्गीकरण'] },
  { id: 'r7', subjectId: 'reasoning', questionText: 'डॉक्टर : अस्पताल :: शिक्षक : ?', options: ['बाजार', 'मैदान', 'स्कूल', 'घर'], correctAnswer: 'स्कूल', explanation: 'डॉक्टर अस्पताल में काम करता है, वैसे ही शिक्षक स्कूल में काम करता है।', tags: ['सादृश्यता'] },
  { id: 'r8', subjectId: 'reasoning', questionText: '8 : 64 :: 9 : ?', options: ['72', '81', '90', '100'], correctAnswer: '81', explanation: '8 का वर्ग 64 है, उसी तरह 9 का वर्ग 81 है।', tags: ['सादृश्यता'] },
  { id: 'r9', subjectId: 'reasoning', questionText: 'यदि कल के बाद का दिन रविवार है, तो आज कौन सा दिन है?', options: ['शुक्रवार', 'शनिवार', 'गुरुवार', 'बुधवार'], correctAnswer: 'शुक्रवार', explanation: 'परसों रविवार है, तो कल शनिवार था और आज शुक्रवार है।', tags: ['कैलेंडर'] },
  { id: 'r10', subjectId: 'reasoning', questionText: 'विषम संख्या चुनें: 11, 13, 15, 17', options: ['11', '13', '15', '17'], correctAnswer: '15', explanation: '15 भाज्य संख्या है, जबकि बाकी सभी अभाज्य (prime) संख्याएँ हैं।', tags: ['वर्गीकरण'] },
  { id: 'r11', subjectId: 'reasoning', questionText: 'A, B का भाई है। C, A की माँ है। D, C का पिता है। B का D से क्या संबंध है?', options: ['पोता', 'बेटा', 'भाई', 'पिता'], correctAnswer: 'पोता', explanation: 'C माँ है, D नाना है। B नाना का नाती/पोता है।', tags: ['रक्त संबंध'] },
  { id: 'r12', subjectId: 'reasoning', questionText: 'श्रृंखला पूरा करें: Z, X, V, T, ?', options: ['S', 'R', 'Q', 'P'], correctAnswer: 'R', explanation: 'अक्षरों के बीच एक-एक का अंतर है (पीछे की ओर)।', tags: ['श्रृंखला'] },
  { id: 'r13', subjectId: 'reasoning', questionText: 'यदि घड़ी में 3 बजे हैं, तो घंटे और मिनट की सुइयों के बीच कितने डिग्री का कोण होगा?', options: ['45°', '60°', '90°', '120°'], correctAnswer: '90°', explanation: '3 बजे सुइयाँ एक-दूसरे के लंबवत होती हैं।', tags: ['घड़ी'] },
  { id: 'r14', subjectId: 'reasoning', questionText: 'विषम चुनें: सोना, चांदी, तांबा, कोयला', options: ['सोना', 'चांदी', 'तांबा', 'कोयला'], correctAnswer: 'कोयला', explanation: 'कोयला अधातु है, बाकी सभी धातुएं हैं।', tags: ['वर्गीकरण'] },
  { id: 'r15', subjectId: 'reasoning', questionText: 'पुस्तक : लेखक :: फिल्म : ?', options: ['अभिनेता', 'निर्देशक', 'दर्शक', 'कैमरामैन'], correctAnswer: 'निर्देशक', explanation: 'लेखक पुस्तक बनाता है, निर्देशक फिल्म बनाता है।', tags: ['सादृश्यता'] },
  { id: 'r16', subjectId: 'reasoning', questionText: 'यदि "RAM" को 18113 लिखा जाता है, तो "SITA" को क्या लिखा जाएगा?', options: ['199201', '189201', '199211', '188201'], correctAnswer: '199201', explanation: 'अक्षरों को उनके वर्णमाला क्रम संख्या से बदला गया है।', tags: ['कोडिंग'] },
  { id: 'r17', subjectId: 'reasoning', questionText: 'अंधेरा : चिराग :: प्यास : ?', options: ['भोजन', 'पानी', 'नींद', 'दवा'], correctAnswer: 'पानी', explanation: 'अंधेरा चिराग से दूर होता है, प्यास पानी से।', tags: ['सादृश्यता'] },
  { id: 'r18', subjectId: 'reasoning', questionText: 'नीचे दिए गए शब्दों को सार्थक क्रम में व्यवस्थित करें: 1. देश 2. जिला 3. राज्य 4. गांव', options: ['4,2,3,1', '1,3,2,4', '4,3,2,1', '2,1,3,4'], correctAnswer: '4,2,3,1', explanation: 'गांव -> जिला -> राज्य -> देश।', tags: ['क्रम'] },
  { id: 'r19', subjectId: 'reasoning', questionText: 'विषम चुनें: कान, नाक, आंख, हाथ', options: ['कान', 'नाक', 'आंख', 'हाथ'], correctAnswer: 'हाथ', explanation: 'बाकी तीनों ज्ञानेंद्रियाँ (sense organs) हैं जो चेहरे पर होती हैं।', tags: ['वर्गीकरण'] },
  { id: 'r20', subjectId: 'reasoning', questionText: 'यदि आज मंगलवार है, तो 64 दिन बाद कौन सा दिन होगा?', options: ['मंगलवार', 'बुधवार', 'गुरुवार', 'सोमवार'], correctAnswer: 'बुधवार', explanation: '64 को 7 से भाग देने पर शेष 1 बचता है। मंगलवार + 1 = बुधवार।', tags: ['कैलेंडर'] },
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
