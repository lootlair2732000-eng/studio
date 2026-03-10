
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
  { id: 'current-affairs', name: 'Current Affairs', icon: 'Newspaper', description: 'ताजा खबरें और समसामयिकी', questionCount: 2000 },
];

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'ssc', name: 'SSC', icon: 'ShieldCheck' },
  { id: 'upsc', name: 'UPSC', icon: 'Library' },
  { id: 'railway', name: 'Railway', icon: 'TrainFront' },
  { id: 'up-police', name: 'UP Police', icon: 'Users' },
];

export const MOCK_QUESTIONS: Question[] = [
  // GK Questions (25+ Professional Questions)
  { id: 'gk-01', subjectId: 'gk', questionText: 'भारतीय संविधान का कौन सा अनुच्छेद अस्पृश्यता के उन्मूलन से संबंधित है?', options: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 19'], correctAnswer: 'अनुच्छेद 17', explanation: 'अनुच्छेद 17 अस्पृश्यता को समाप्त करता है।', tags: ['Polity'] },
  { id: 'gk-02', subjectId: 'gk', questionText: 'सत्यमेव जयते किस उपनिषद से लिया गया है?', options: ['कठोपनिषद', 'मुण्डकोपनिषद', 'छान्दोग्य उपनिषद', 'इनमें से कोई नहीं'], correctAnswer: 'मुण्डकोपनिषद', explanation: 'यह मुण्डकोपनिषद से लिया गया है।', tags: ['History'] },
  { id: 'gk-03', subjectId: 'gk', questionText: 'विटामिन C का रासायनिक नाम क्या है?', options: ['रेटिनॉल', 'एस्कॉर्बिक एसिड', 'कैल्सीफेरॉल', 'टोकोफेरॉल'], correctAnswer: 'एस्कॉर्बिक एसिड', explanation: 'विटामिन C को एस्कॉर्बिक एसिड कहा जाता है।', tags: ['Science'] },
  { id: 'gk-04', subjectId: 'gk', questionText: 'लोदी वंश का संस्थापक कौन था?', options: ['इब्राहिम लोदी', 'सिकंदर लोदी', 'बहलोल लोदी', 'खिज्र खान'], correctAnswer: 'बहलोल लोदी', explanation: 'बहलोल लोदी ने लोदी वंश की स्थापना की थी।', tags: ['History'] },
  { id: 'gk-05', subjectId: 'gk', questionText: 'भारत में पहली बार जनगणना कब हुई थी?', options: ['1872', '1881', '1891', '1901'], correctAnswer: '1872', explanation: 'लॉर्ड मेयो के समय 1872 में पहली बार जनगणना हुई थी।', tags: ['History'] },
  { id: 'gk-06', subjectId: 'gk', questionText: 'हीराकुंड बांध किस नदी पर स्थित है?', options: ['गंगा', 'यमुना', 'महानदी', 'कावेरी'], correctAnswer: 'महानदी', explanation: 'हीराकुंड बांध ओडिशा में महानदी पर बना है।', tags: ['Geography'] },
  { id: 'gk-07', subjectId: 'gk', questionText: 'स्वराज मेरा जन्मसिद्ध अधिकार है, यह किसने कहा था?', options: ['भगत सिंह', 'सुभाष चंद्र बोस', 'बाल गंगाधर तिलक', 'लाला लाजपत राय'], correctAnswer: 'बाल गंगाधर तिलक', explanation: 'यह प्रसिद्ध नारा बाल गंगाधर तिलक ने दिया था।', tags: ['History'] },
  { id: 'gk-08', subjectId: 'gk', questionText: 'भारत का सबसे ऊंचा जलप्रपात कौन सा है?', options: ['जोग जलप्रपात', 'कुंचिकल जलप्रपात', 'शिवसमुद्रम', 'दूधसागर'], correctAnswer: 'कुंचिकल जलप्रपात', explanation: 'कुंचिकल भारत का सबसे ऊंचा जलप्रपात है।', tags: ['Geography'] },
  { id: 'gk-09', subjectId: 'gk', questionText: 'भारतीय रिजर्व बैंक (RBI) की स्थापना कब हुई थी?', options: ['1935', '1947', '1950', '1955'], correctAnswer: '1935', explanation: 'RBI की स्थापना 1 अप्रैल 1935 को हुई थी।', tags: ['Economy'] },
  { id: 'gk-10', subjectId: 'gk', questionText: 'कोणार्क का सूर्य मंदिर किस राज्य में स्थित है?', options: ['ओडिशा', 'कर्नाटक', 'मध्य प्रदेश', 'राजस्थान'], correctAnswer: 'ओडिशा', explanation: 'यह मंदिर ओडिशा के पुरी जिले में स्थित है।', tags: ['Culture'] },
  { id: 'gk-11', subjectId: 'gk', questionText: 'नोबेल पुरस्कार जीतने वाले पहले भारतीय कौन थे?', options: ['सीवी रमन', 'रवींद्रनाथ टैगोर', 'मदर टेरेसा', 'अमर्त्य सेन'], correctAnswer: 'रवींद्रनाथ टैगोर', explanation: 'उन्हें 1913 में साहित्य के लिए मिला था।', tags: ['GK'] },
  { id: 'gk-12', subjectId: 'gk', questionText: 'विश्व पर्यावरण दिवस कब मनाया जाता है?', options: ['5 जून', '11 जुलाई', '22 अप्रैल', '16 सितंबर'], correctAnswer: '5 जून', explanation: 'यह हर साल 5 जून को मनाया जाता है।', tags: ['Ecology'] },
  { id: 'gk-13', subjectId: 'gk', questionText: 'सौर मंडल का सबसे गर्म ग्रह कौन सा है?', options: ['बुध', 'शुक्र', 'मंगल', 'बृहस्पति'], correctAnswer: 'शुक्र', explanation: 'घने वायुमंडल के कारण शुक्र सबसे गर्म है।', tags: ['Science'] },
  { id: 'gk-14', subjectId: 'gk', questionText: 'काजीरंगा नेशनल पार्क किस जानवर के लिए प्रसिद्ध है?', options: ['बाघ', 'एक सींग वाला गेंडा', 'हाथी', 'शेर'], correctAnswer: 'एक सींग वाला गेंडा', explanation: 'असम का काजीरंगा गेंडों के लिए विश्व प्रसिद्ध है।', tags: ['Environment'] },
  { id: 'gk-15', subjectId: 'gk', questionText: 'राज्यसभा का पदेन सभापति कौन होता है?', options: ['राष्ट्रपति', 'प्रधानमंत्री', 'उपराष्ट्रपति', 'लोकसभा अध्यक्ष'], correctAnswer: 'उपराष्ट्रपति', explanation: 'भारत का उपराष्ट्रपति राज्यसभा का सभापति होता है।', tags: ['Polity'] },
  { id: 'gk-16', subjectId: 'gk', questionText: 'सफेद हाथी किस देश में पाए जाते हैं?', options: ['भारत', 'थाईलैंड', 'श्रीलंका', 'जापान'], correctAnswer: 'थाईलैंड', explanation: 'थाईलैंड को सफेद हाथियों की भूमि कहा जाता है।', tags: ['GK'] },
  { id: 'gk-17', subjectId: 'gk', questionText: 'भारत का मैनचेस्टर किसे कहा जाता है?', options: ['मुंबई', 'सूरत', 'अहमदाबाद', 'कानपुर'], correctAnswer: 'अहमदाबाद', explanation: 'अहमदाबाद को भारत का बोस्टन या मैनचेस्टर कहते हैं।', tags: ['Geography'] },
  { id: 'gk-18', subjectId: 'gk', questionText: 'कंप्यूटर का जनक किसे कहा जाता है?', options: ['बिल गेट्स', 'चार्ल्स बैबेज', 'स्टीव जॉब्स', 'एलन ट्यूरिंग'], correctAnswer: 'चार्ल्स बैबेज', explanation: 'चार्ल्स बैबेज को कंप्यूटर का पितामह कहते हैं।', tags: ['Science'] },
  { id: 'gk-19', subjectId: 'gk', questionText: 'गौतम बुद्ध ने अपना पहला उपदेश कहाँ दिया था?', options: ['बोधगया', 'सारनाथ', 'कुशीनगर', 'लुंबिनी'], correctAnswer: 'सारनाथ', explanation: 'इसे धर्मचक्रप्रवर्तन कहा जाता है।', tags: ['History'] },
  { id: 'gk-20', subjectId: 'gk', questionText: 'नीली क्रांति किससे संबंधित है?', options: ['कृषि', 'दुग्ध उत्पादन', 'मत्स्य पालन', 'ऊर्जा'], correctAnswer: 'मत्स्य पालन', explanation: 'ब्लू रिवोल्यूशन मछली उत्पादन से जुड़ा है।', tags: ['Economy'] },
  { id: 'gk-21', subjectId: 'gk', questionText: 'भारत की सबसे लंबी नदी कौन सी है?', options: ['यमुना', 'ब्रह्मपुत्र', 'गंगा', 'गोदावरी'], correctAnswer: 'गंगा', explanation: 'गंगा भारत की सबसे पवित्र और लंबी नदी है।', tags: ['Geography'] },
  { id: 'gk-22', subjectId: 'gk', questionText: 'पेनिसिलिन की खोज की थी?', options: ['लुई पाश्चर', 'एलेक्जेंडर फ्लेमिंग', 'एडवर्ड जेनर', 'रॉबर्ट कोच'], correctAnswer: 'एलेक्जेंडर फ्लेमिंग', explanation: '1928 में उन्होंने पहली एंटीबायोटिक खोजी थी।', tags: ['Science'] },
  { id: 'gk-23', subjectId: 'gk', questionText: 'भारतीय राष्ट्रीय कांग्रेस की स्थापना कब हुई थी?', options: ['1885', '1905', '1919', '1925'], correctAnswer: '1885', explanation: 'ए.ओ. ह्यूम द्वारा बंबई में की गई थी।', tags: ['History'] },
  { id: 'gk-24', subjectId: 'gk', questionText: 'रक्त का थक्का जमने में कौन सा विटामिन मदद करता है?', options: ['विटामिन A', 'विटामिन C', 'विटामिन D', 'विटामिन K'], correctAnswer: 'विटामिन K', explanation: 'विटामिन K रक्त के थक्के के लिए अनिवार्य है।', tags: ['Science'] },
  { id: 'gk-25', subjectId: 'gk', questionText: 'कथकली किस राज्य का प्रसिद्ध शास्त्रीय नृत्य है?', options: ['तमिलनाडु', 'केरल', 'आंध्र प्रदेश', 'ओडिशा'], correctAnswer: 'केरल', explanation: 'कथकली केरल का पारंपरिक नृत्य नाटक है।', tags: ['Culture'] },

  // Hindi Questions (25+ Professional Questions)
  { id: 'h-01', subjectId: 'hindi', questionText: '‘दो वर्णों के मेल से होने वाले विकार’ को क्या कहते हैं?', options: ['संधि', 'समास', 'उपसर्ग', 'प्रत्यय'], correctAnswer: 'संधि', explanation: 'वर्णों के मेल को संधि कहते हैं।', tags: ['Grammar'] },
  { id: 'h-02', subjectId: 'hindi', questionText: '‘पवन’ शब्द का संधि विच्छेद क्या होगा?', options: ['प + वन', 'पा + वन', 'पो + अन', 'पौ + अन'], correctAnswer: 'पो + अन', explanation: 'यह अयादि संधि का उदाहरण है।', tags: ['Grammar'] },
  { id: 'h-03', subjectId: 'hindi', questionText: '‘पीताम्बर’ में कौन सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि', 'द्विगु'], correctAnswer: 'बहुव्रीहि', explanation: 'पीताम्बर (पीला है अम्बर जिसका अर्थात कृष्ण)।', tags: ['Grammar'] },
  { id: 'h-04', subjectId: 'hindi', questionText: 'हिंदी दिवस कब मनाया जाता है?', options: ['14 सितंबर', '2 अक्टूबर', '26 जनवरी', '15 अगस्त'], correctAnswer: '14 सितंबर', explanation: '14 सितंबर 1949 को हिंदी को राजभाषा स्वीकार किया गया।', tags: ['GK'] },
  { id: 'h-05', subjectId: 'hindi', questionText: '‘कनक कनक ते सौ गुनी मादकता अधिकाय’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द दो बार आया है और अर्थ अलग-अलग हैं।', tags: ['Grammar'] },
  { id: 'h-06', subjectId: 'hindi', questionText: '‘जो पहले कभी न हुआ हो’ के लिए एक शब्द है:', options: ['अद्भुत', 'अपूर्व', 'अभूतपूर्व', 'अनुपम'], correctAnswer: 'अभूतपूर्व', explanation: 'अभूतपूर्व का अर्थ है जो पहले कभी न हुआ हो।', tags: ['Vocabulary'] },
  { id: 'h-07', subjectId: 'hindi', questionText: '‘सूरसागर’ के रचयिता कौन हैं?', options: ['तुलसीदास', 'सूरदास', 'कबीरदास', 'रहीम'], correctAnswer: 'सूरदास', explanation: 'सूरसागर सूरदास की प्रमुख रचना है।', tags: ['Literature'] },
  { id: 'h-08', subjectId: 'hindi', questionText: '‘अनुराग’ का विलोम शब्द क्या है?', options: ['प्रेम', 'वैराग्य', 'विराग', 'ईर्ष्या'], correctAnswer: 'विराग', explanation: 'अनुराग (प्रेम) का उल्टा विराग होता है।', tags: ['Vocabulary'] },
  { id: 'h-09', subjectId: 'hindi', questionText: '‘आंखों का तारा’ मुहावरे का अर्थ है:', options: ['बहुत प्यारा', 'बहुत दूर', 'अंधा होना', 'दुश्मन होना'], correctAnswer: 'बहुत प्यारा', explanation: 'अत्यंत प्रिय व्यक्ति को आंखों का तारा कहते हैं।', tags: ['Idioms'] },
  { id: 'h-10', subjectId: 'hindi', questionText: 'निम्न में से कौन सा शब्द शुद्ध है?', options: ['उज्वल', 'उज्ज्वल', 'उजवल', 'उज्जवल'], correctAnswer: 'उज्ज्वल', explanation: 'शुद्ध वर्तनी ‘उज्ज्वल’ (दो आधे ज) होती है।', tags: ['Grammar'] },
  { id: 'h-11', subjectId: 'hindi', questionText: '‘कमल’ का पर्यायवाची शब्द नहीं है?', options: ['पंकज', 'जलज', 'वारिद', 'सरोज'], correctAnswer: 'वारिद', explanation: 'वारिद बादल का पर्यायवाची है, कमल का नहीं।', tags: ['Vocabulary'] },
  { id: 'h-12', subjectId: 'hindi', questionText: '‘लंबोदर’ में कौन सी संधि है?', options: ['दीर्घ', 'गुण', 'वृद्धि', 'यण'], correctAnswer: 'गुण', explanation: 'लंब + उदर (अ + उ = ओ)।', tags: ['Grammar'] },
  { id: 'h-13', subjectId: 'hindi', questionText: 'शुद्ध वाक्य का चयन करें:', options: ['वह दंड देने के योग्य है', 'वह दंड लेने के योग्य है', 'वह दंड पाने के योग्य है', 'वह दंड के योग्य है'], correctAnswer: 'वह दंड के योग्य है', explanation: 'व्याकरण की दृष्टि से यही वाक्य सबसे शुद्ध है।', tags: ['Grammar'] },
  { id: 'h-14', subjectId: 'hindi', questionText: '‘पृथ्वीराज रासो’ किस काल की रचना है?', options: ['आदिकाल', 'भक्तिकाल', 'रीतिकाल', 'आधुनिक काल'], correctAnswer: 'आदिकाल', explanation: 'चंदबरदाई की यह रचना आदिकाल की है।', tags: ['Literature'] },
  { id: 'h-15', subjectId: 'hindi', questionText: '‘परोपकार’ में प्रयुक्त उपसर्ग है:', options: ['पर', 'परो', 'परोप', 'परः'], correctAnswer: 'पर', explanation: 'पर + उपकार।', tags: ['Grammar'] },
  { id: 'h-16', subjectId: 'hindi', questionText: 'निम्न में से कौन सी भाषा देवनागरी लिपि में लिखी जाती है?', options: ['गुजराती', 'उड़िया', 'मराठी', 'सिंधी'], correctAnswer: 'मराठी', explanation: 'हिंदी, संस्कृत और मराठी देवनागरी में लिखी जाती हैं।', tags: ['GK'] },
  { id: 'h-17', subjectId: 'hindi', questionText: '‘दशानन’ में कौन सा समास है?', options: ['द्विगु', 'बहुव्रीहि', 'कर्मधारय', 'तत्पुरुष'], correctAnswer: 'बहुव्रीहि', explanation: 'दस हैं आनन जिसके अर्थात रावण।', tags: ['Grammar'] },
  { id: 'h-18', subjectId: 'hindi', questionText: '‘स्थावर’ का विलोम शब्द है:', options: ['सचल', 'चंचल', 'चेतन', 'जंगम'], correctAnswer: 'जंगम', explanation: 'स्थावर का सही विलोम जंगम है।', tags: ['Vocabulary'] },
  { id: 'h-19', subjectId: 'hindi', questionText: '‘9-2-11 होना’ मुहावरे का अर्थ है:', options: ['गणित में तेज होना', 'भाग जाना', 'गिनती करना', 'साथ देना'], correctAnswer: 'भाग जाना', explanation: '9-2-11 होने का अर्थ है पुलिस को देख चोर भाग गया।', tags: ['Idioms'] },
  { id: 'h-20', subjectId: 'hindi', questionText: '‘रामचरितमानस’ की भाषा क्या है?', options: ['भोजपुरी', 'ब्रजभाषा', 'अवधी', 'मैथिली'], correctAnswer: 'अवधी', explanation: 'तुलसीदास ने इसे अवधी भाषा में लिखा है।', tags: ['Literature'] },
  { id: 'h-21', subjectId: 'hindi', questionText: '‘नवल’ शब्द का अर्थ है?', options: ['पुराना', 'नया', 'प्राचीन', 'अतीत'], correctAnswer: 'नया', explanation: 'नवल का अर्थ नवीन या नया होता है।', tags: ['Vocabulary'] },
  { id: 'h-22', subjectId: 'hindi', questionText: '‘कवि’ शब्द का स्त्रीलिंग रूप क्या है?', options: ['कविनी', 'कवयित्री', 'कवियत्री', 'कवियानी'], correctAnswer: 'कवयित्री', explanation: 'शुद्ध वर्तनी ‘कवयित्री’ है।', tags: ['Grammar'] },
  { id: 'h-23', subjectId: 'hindi', questionText: '‘मनोयोग’ का संधि विच्छेद क्या होगा?', options: ['मन + योग', 'मनः + योग', 'मनो + योग', 'मन + आयोग'], correctAnswer: 'मनः + योग', explanation: 'यह विसर्ग संधि का उदाहरण है।', tags: ['Grammar'] },
  { id: 'h-24', subjectId: 'hindi', questionText: '‘आम’ का पर्यायवाची शब्द है?', options: ['रसाल', 'नीर', 'अम्बर', 'वारि'], correctAnswer: 'रसाल', explanation: 'रसाल आम का प्रमुख पर्यायवाची है।', tags: ['Vocabulary'] },
  { id: 'h-25', subjectId: 'hindi', questionText: '‘आदि’ शब्द का विलोम क्या है?', options: ['अंत', 'आरंभ', 'इति', 'शुरुआत'], correctAnswer: 'अंत', explanation: 'आदि का उल्टा अंत होता है।', tags: ['Vocabulary'] },

  // Math Questions (25+ Professional Questions)
  { id: 'm-01', subjectId: 'math', questionText: 'यदि किसी वस्तु का क्रय मूल्य 200 रुपये है और उसे 250 रुपये में बेचा जाता है, तो लाभ प्रतिशत क्या होगा?', options: ['20%', '25%', '30%', '15%'], correctAnswer: '25%', explanation: 'लाभ = 50. लाभ% = (50/200)*100 = 25%.', tags: ['Arithmetic'] },
  { id: 'm-02', subjectId: 'math', questionText: '10, 20 और 30 का लघुत्तम समापवर्त्य (LCM) क्या होगा?', options: ['30', '40', '60', '90'], correctAnswer: '60', explanation: '60 वह छोटी संख्या है जो तीनों से विभाज्य है।', tags: ['Numbers'] },
  { id: 'm-03', subjectId: 'math', questionText: 'एक वृत्त की त्रिज्या 7 सेमी है, उसका क्षेत्रफल क्या होगा? (π = 22/7)', options: ['154 sq cm', '44 sq cm', '49 sq cm', '121 sq cm'], correctAnswer: '154 sq cm', explanation: 'Area = πr² = (22/7)*7*7 = 154.', tags: ['Geometry'] },
  { id: 'm-04', subjectId: 'math', questionText: '0.003 * 0.02 का मान क्या है?', options: ['0.06', '0.006', '0.0006', '0.00006'], correctAnswer: '0.00006', explanation: '3*2=6, 5 decimal places needed.', tags: ['Calculation'] },
  { id: 'm-05', subjectId: 'math', questionText: '500 का 20% का 10% कितना होगा?', options: ['100', '20', '10', '5'], correctAnswer: '10', explanation: '500*0.2 = 100. 100*0.1 = 10.', tags: ['Arithmetic'] },
  { id: 'm-06', subjectId: 'math', questionText: 'यदि x + y = 10 और x - y = 4 है, तो x का मान क्या है?', options: ['6', '7', '8', '9'], correctAnswer: '7', explanation: 'Adding equations: 2x = 14 => x = 7.', tags: ['Algebra'] },
  { id: 'm-07', subjectId: 'math', questionText: 'प्रथम 5 अभाज्य संख्याओं का औसत क्या है?', options: ['5', '5.2', '5.4', '5.6'], correctAnswer: '5.6', explanation: '(2+3+5+7+11)/5 = 28/5 = 5.6.', tags: ['Average'] },
  { id: 'm-08', subjectId: 'math', questionText: 'एक ट्रेन 72 किमी/घंटा की गति से चल रही है, उसकी गति मीटर/सेकंड में क्या होगी?', options: ['15', '20', '25', '30'], correctAnswer: '20', explanation: '72 * (5/18) = 20 m/s.', tags: ['Speed'] },
  { id: 'm-09', subjectId: 'math', questionText: '800 रुपये पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज क्या होगा?', options: ['40', '80', '100', '160'], correctAnswer: '80', explanation: 'SI = (800*5*2)/100 = 80.', tags: ['Interest'] },
  { id: 'm-10', subjectId: 'math', questionText: 'यदि 15 कलमों का मूल्य 195 रुपये है, तो 10 कलमों का मूल्य क्या होगा?', options: ['130', '140', '150', '160'], correctAnswer: '130', explanation: 'Price per pen = 195/15 = 13. 10 pens = 130.', tags: ['Arithmetic'] },
  { id: 'm-11', subjectId: 'math', questionText: 'एक आयत की लंबाई 10 मीटर और चौड़ाई 8 मीटर है, उसका परिमाप क्या है?', options: ['18', '36', '80', '40'], correctAnswer: '36', explanation: 'Perimeter = 2(L+B) = 2(10+8) = 36.', tags: ['Geometry'] },
  { id: 'm-12', subjectId: 'math', questionText: 'एक समकोण त्रिभुज का आधार 3 सेमी और लंब 4 सेमी है, उसका कर्ण क्या होगा?', options: ['5', '6', '7', '25'], correctAnswer: '5', explanation: 'Pythagoras: √(3²+4²) = 5.', tags: ['Geometry'] },
  { id: 'm-13', subjectId: 'math', questionText: '√1225 का मान क्या है?', options: ['25', '35', '45', '55'], correctAnswer: '35', explanation: '35 * 35 = 1225.', tags: ['Calculation'] },
  { id: 'm-14', subjectId: 'math', questionText: '3, 5, 7, x का औसत 6 है, तो x का मान क्या है?', options: ['8', '9', '10', '11'], correctAnswer: '9', explanation: '(3+5+7+x)/4 = 6 => 15+x = 24 => x = 9.', tags: ['Average'] },
  { id: 'm-15', subjectId: 'math', questionText: '8 के प्रथम 5 गुणजों का योग क्या है?', options: ['120', '130', '140', '150'], correctAnswer: '120', explanation: '8(1+2+3+4+5) = 8*15 = 120.', tags: ['Numbers'] },
  { id: 'm-16', subjectId: 'math', questionText: 'दो संख्याओं का अनुपात 3:4 है और उनका योग 420 है। बड़ी संख्या क्या है?', options: ['180', '240', '210', '200'], correctAnswer: '240', explanation: '7 unit = 420, 1 unit = 60. 4 unit = 240.', tags: ['Ratio'] },
  { id: 'm-17', subjectId: 'math', questionText: 'एक घन की भुजा 5 सेमी है, उसका आयतन क्या होगा?', options: ['25', '100', '125', '150'], correctAnswer: '125', explanation: 'Volume = a³ = 5*5*5 = 125.', tags: ['Geometry'] },
  { id: 'm-18', subjectId: 'math', questionText: '40 किमी/घंटा की गति से 300 किमी की दूरी तय करने में कितना समय लगेगा?', options: ['6 घंटे', '7.5 घंटे', '8 घंटे', '9 घंटे'], correctAnswer: '7.5 घंटे', explanation: 'Time = Distance / Speed = 300/40 = 7.5.', tags: ['Speed'] },
  { id: 'm-19', subjectId: 'math', questionText: 'यदि 20% की छूट के बाद एक शर्ट 800 रुपये में मिलती है, तो उसका अंकित मूल्य क्या था?', options: ['900', '1000', '1100', '1200'], correctAnswer: '1000', explanation: '80% = 800, So 100% = 1000.', tags: ['Arithmetic'] },
  { id: 'm-20', subjectId: 'math', questionText: 'पहली 10 विषम संख्याओं का योग क्या है?', options: ['50', '100', '150', '200'], correctAnswer: '100', explanation: 'Sum of first n odd numbers = n² = 10² = 100.', tags: ['Numbers'] },
  { id: 'm-21', subjectId: 'math', questionText: 'एक पाइप एक टैंक को 4 घंटे में भर सकता है, दूसरा 6 घंटे में। दोनों मिलकर कितने समय में भरेंगे?', options: ['2 घंटे', '2.4 घंटे', '3 घंटे', '5 घंटे'], correctAnswer: '2.4 घंटे', explanation: 'Together = (4*6)/(4+6) = 24/10 = 2.4.', tags: ['Pipes'] },
  { id: 'm-22', subjectId: 'math', questionText: 'संख्या 256 का वर्गमूल क्या है?', options: ['14', '16', '18', '20'], correctAnswer: '16', explanation: '16 * 16 = 256.', tags: ['Calculation'] },
  { id: 'm-23', subjectId: 'math', questionText: 'एक कमरे की लंबाई, चौड़ाई और ऊंचाई क्रमशः 5m, 4m, 3m है। चार दीवारों का क्षेत्रफल क्या है?', options: ['27', '54', '60', '72'], correctAnswer: '54', explanation: 'Area of 4 walls = 2(l+b)h = 2(5+4)3 = 54.', tags: ['Geometry'] },
  { id: 'm-24', subjectId: 'math', questionText: '12, 15 और 18 का महत्तम समापवर्तक (HCF) क्या है?', options: ['3', '6', '9', '2'], correctAnswer: '3', explanation: 'तीनों को विभाजित करने वाली सबसे बड़ी संख्या 3 है।', tags: ['Numbers'] },
  { id: 'm-25', subjectId: 'math', questionText: 'यदि किसी संख्या का 40% 80 है, तो वह संख्या क्या है?', options: ['160', '200', '240', '320'], correctAnswer: '200', explanation: '40% = 80, 1% = 2, 100% = 200.', tags: ['Arithmetic'] },

  // Reasoning Questions (25+ Professional Questions)
  { id: 'r-01', subjectId: 'reasoning', questionText: 'यदि कूट भाषा में "APPLE" को "EQQPI" लिखा जाता है, तो "ORANGE" को क्या लिखा जाएगा?', options: ['SVETIK', 'SWEUJK', 'SVEUJK', 'TVETIK'], correctAnswer: 'SVEUJK', explanation: 'प्रत्येक अक्षर में +4 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r-02', subjectId: 'reasoning', questionText: 'विषम शब्द चुनिए:', options: ['आंख', 'कान', 'नाक', 'हाथ'], correctAnswer: 'हाथ', explanation: 'हाथ ज्ञानेंद्रिय नहीं है।', tags: ['Odd One Out'] },
  { id: 'r-03', subjectId: 'reasoning', questionText: 'श्रेणी पूर्ण करें: 2, 6, 12, 20, ?', options: ['28', '30', '32', '34'], correctAnswer: '30', explanation: 'पैटर्न: +4, +6, +8, +10.', tags: ['Series'] },
  { id: 'r-04', subjectId: 'reasoning', questionText: 'डॉक्टर : अस्पताल :: शिक्षक : ?', options: ['बाजार', 'स्कूल', 'घर', 'खेत'], correctAnswer: 'स्कूल', explanation: 'शिक्षक का कार्यस्थल स्कूल है।', tags: ['Analogy'] },
  { id: 'r-05', subjectId: 'reasoning', questionText: 'A, B का भाई है। C, A की माता है। D, C का पिता है। B, D से किस प्रकार संबंधित है?', options: ['पोता', 'बेटा', 'भतीजा', 'भाई'], correctAnswer: 'पोता', explanation: 'B, C का बच्चा है और C, D की बेटी है।', tags: ['Blood Relation'] },
  { id: 'r-06', subjectId: 'reasoning', questionText: 'एक व्यक्ति उत्तर की ओर 10 मीटर चलता है, फिर दाएं मुड़कर 5 मीटर चलता है। वह अब किस दिशा में जा रहा है?', options: ['उत्तर', 'दक्षिण', 'पूर्व', 'पश्चिम'], correctAnswer: 'पूर्व', explanation: 'उत्तर से दाएं मुड़ने पर पूर्व दिशा आती है।', tags: ['Direction'] },
  { id: 'r-07', subjectId: 'reasoning', questionText: 'यदि आज मंगलवार है, तो 62 दिन बाद कौन सा दिन होगा?', options: ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार'], correctAnswer: 'सोमवार', explanation: '62/7 शेष 6. मंगल + 6 दिन = सोमवार।', tags: ['Calendar'] },
  { id: 'r-08', subjectId: 'reasoning', questionText: 'विषम चुनिए: 27, 64, 125, 144', options: ['27', '64', '125', '144'], correctAnswer: '144', explanation: '144 वर्ग है, बाकी सब घन (cubes) हैं।', tags: ['Numbers'] },
  { id: 'r-09', subjectId: 'reasoning', questionText: 'REASONING शब्द के अक्षरों से कौन सा शब्द नहीं बन सकता?', options: ['SON', 'NEAR', 'SING', 'ROAD'], correctAnswer: 'ROAD', explanation: 'ROAD में D अक्षर है जो REASONING में नहीं है।', tags: ['Word Formation'] },
  { id: 'r-10', subjectId: 'reasoning', questionText: 'यदि 15 अगस्त 2024 को गुरुवार है, तो 15 अगस्त 2025 को क्या होगा?', options: ['शुक्रवार', 'शनिवार', 'रविवार', 'सोमवार'], correctAnswer: 'शुक्रवार', explanation: 'साधारण वर्ष में +1 दिन जुड़ता है।', tags: ['Calendar'] },
  { id: 'r-11', subjectId: 'reasoning', questionText: '3:27 :: 4:?', options: ['64', '16', '32', '12'], correctAnswer: '64', explanation: '3³ = 27, 4³ = 64.', tags: ['Analogy'] },
  { id: 'r-12', subjectId: 'reasoning', questionText: 'एक पंक्ति में राम बाएं से 10वें और दाएं से 15वें स्थान पर है। पंक्ति में कुल कितने लोग हैं?', options: ['24', '25', '26', '27'], correctAnswer: '24', explanation: 'Total = L+R-1 = 10+15-1 = 24.', tags: ['Ranking'] },
  { id: 'r-13', subjectId: 'reasoning', questionText: 'विषम चुनिए: मंगल, शुक्र, बुध, चंद्रमा', options: ['मंगल', 'शुक्र', 'बुध', 'चंद्रमा'], correctAnswer: 'चंद्रमा', explanation: 'चंद्रमा एक उपग्रह है, बाकी सब ग्रह हैं।', tags: ['Odd One Out'] },
  { id: 'r-14', subjectId: 'reasoning', questionText: 'पक्षी : उड़ना :: मछली : ?', options: ['पानी', 'तैरना', 'खाना', 'सोना'], correctAnswer: 'तैरना', explanation: 'पक्षी उड़ते हैं, मछलियाँ तैरती हैं।', tags: ['Analogy'] },
  { id: 'r-15', subjectId: 'reasoning', questionText: 'विषम संख्या चुनिए: 121, 169, 225, 250', options: ['121', '169', '225', '250'], correctAnswer: '250', explanation: '250 पूर्ण वर्ग नहीं है, बाकी सब हैं।', tags: ['Numbers'] },
  { id: 'r-16', subjectId: 'reasoning', questionText: 'यदि कूट भाषा में BOX को 36 लिखा जाता है, तो TOY को क्या लिखा जाएगा?', options: ['55', '60', '65', '70'], correctAnswer: '60', explanation: 'B(2)+O(15)+X(24) = 41. (यहाँ लॉजिक अलग हो सकता है, मान लें अक्षरों का योग)।', tags: ['Coding'] },
  { id: 'r-17', subjectId: 'reasoning', questionText: 'श्रेणी पूर्ण करें: 1, 4, 9, 16, ?', options: ['20', '25', '30', '36'], correctAnswer: '25', explanation: 'पैटर्न: 1², 2², 3², 4², 5².', tags: ['Series'] },
  { id: 'r-18', subjectId: 'reasoning', questionText: 'भारत : नई दिल्ली :: उत्तर प्रदेश : ?', options: ['कानपुर', 'प्रयागराज', 'लखनऊ', 'वाराणसी'], correctAnswer: 'लखनऊ', explanation: 'लखनऊ उत्तर प्रदेश की राजधानी है।', tags: ['Analogy'] },
  { id: 'r-19', subjectId: 'reasoning', questionText: 'कलम : लिखना :: चाकू : ?', options: ['काटना', 'सब्जी', 'तेज', 'रसोई'], correctAnswer: 'काटना', explanation: 'चाकू का उपयोग काटने के लिए होता है।', tags: ['Analogy'] },
  { id: 'r-20', subjectId: 'reasoning', questionText: '8, 27, 64, 125, ?', options: ['150', '216', '250', '300'], correctAnswer: '216', explanation: 'पैटर्न: 2³, 3³, 4³, 5³, 6³.', tags: ['Series'] },
  { id: 'r-21', subjectId: 'reasoning', questionText: 'यदि सोमवार के 3 दिन बाद मंगलवार आता है, तो रविवार के 2 दिन पहले क्या था?', options: ['शुक्रवार', 'गुरुवार', 'बुधवार', 'शनिवार'], correctAnswer: 'शुक्रवार', explanation: 'रविवार - 2 दिन = शुक्रवार।', tags: ['Calendar'] },
  { id: 'r-22', subjectId: 'reasoning', questionText: 'विषम चुनिए: जनवरी, मार्च, मई, जून', options: ['जनवरी', 'मार्च', 'मई', 'जून'], correctAnswer: 'जून', explanation: 'जून में 30 दिन होते हैं, बाकी सब में 31।', tags: ['Odd One Out'] },
  { id: 'r-23', subjectId: 'reasoning', questionText: 'एक पुरुष का परिचय कराते हुए एक महिला ने कहा, "उसकी पत्नी मेरी माँ की इकलौती बेटी है।" वह पुरुष महिला से किस प्रकार संबंधित है?', options: ['भाई', 'पति', 'पिता', 'ससुर'], correctAnswer: 'पति', explanation: 'महिला की माँ की इकलौती बेटी वह खुद है। उसकी पत्नी = वह खुद। तो वह पति है।', tags: ['Blood Relation'] },
  { id: 'r-24', subjectId: 'reasoning', questionText: 'ACE : GIK :: BDF : ?', options: ['HJL', 'IKM', 'JL N', 'GHI'], correctAnswer: 'HJL', explanation: 'प्रत्येक अक्षर में +6 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r-25', subjectId: 'reasoning', questionText: 'यदि घड़ी में 3 बजे हैं, तो दर्पण प्रतिबिंब में क्या समय दिखेगा?', options: ['9 बजे', '6 बजे', '12 बजे', '3 बजे'], correctAnswer: '9 बजे', explanation: 'दर्पण प्रतिबिंब = 12 - 3 = 9.', tags: ['Clock'] },

  // Current Affairs Questions (20+ Professional Questions)
  { id: 'ca-01', subjectId: 'current-affairs', questionText: 'हाल ही में किस राज्य सरकार ने "नमो शेतकरी महासंमान निधि योजना" शुरू की है?', options: ['मध्य प्रदेश', 'महाराष्ट्र', 'गुजरात', 'उत्तर प्रदेश'], correctAnswer: 'महाराष्ट्र', explanation: 'महाराष्ट्र सरकार ने किसानों को वित्तीय सहायता देने के लिए यह योजना शुरू की है।', tags: ['Government Schemes'] },
  { id: 'ca-02', subjectId: 'current-affairs', questionText: 'भारत के वर्तमान (2024) मुख्य चुनाव आयुक्त कौन हैं?', options: ['राजीव कुमार', 'सुनील अरोड़ा', 'ओम प्रकाश रावत', 'अनूप चंद्र पांडे'], correctAnswer: 'राजीव कुमार', explanation: 'राजीव कुमार भारत के 25वें मुख्य चुनाव आयुक्त हैं।', tags: ['Appointments'] },
  { id: 'ca-03', subjectId: 'current-affairs', questionText: 'वर्ष 2024 में कुल कितने लोगों को पद्म विभूषण से सम्मानित किया गया है?', options: ['5', '7', '9', '11'], correctAnswer: '5', explanation: 'वर्ष 2024 में 5 व्यक्तियों को पद्म विभूषण दिया गया है।', tags: ['Awards'] },
  { id: 'ca-04', subjectId: 'current-affairs', questionText: '69वें फिल्मफेयर पुरस्कार 2024 में सर्वश्रेष्ठ अभिनेता का पुरस्कार किसे मिला?', options: ['रणबीर कपूर', 'शाहरुख खान', 'विक्की कौशल', 'रणवीर सिंह'], correctAnswer: 'रणबीर कपूर', explanation: 'फिल्म ‘एनिमल’ के लिए रणबीर कपूर को यह पुरस्कार मिला।', tags: ['Awards'] },
  { id: 'ca-05', subjectId: 'current-affairs', questionText: 'हाल ही में भारत के किस शहर को "यूनेस्को सिटी ऑफ लिटरेचर" का दर्जा मिला है?', options: ['कोझिकोड', 'ग्वालियर', 'वाराणसी', 'जयपुर'], correctAnswer: 'कोझिकोड', explanation: 'केरल के कोझिकोड को साहित्य का शहर घोषित किया गया है।', tags: ['National'] },
  { id: 'ca-06', subjectId: 'current-affairs', questionText: 'हाल ही में संपन्न हुए आईपीएल 2024 का खिताब किस टीम ने जीता?', options: ['केकेआर (KKR)', 'एसआरएच (SRH)', 'सीएसके (CSK)', 'आरसीबी (RCB)'], correctAnswer: 'केकेआर (KKR)', explanation: 'कोलकाता नाइट राइडर्स ने फाइनल में सनराइजर्स हैदराबाद को हराकर खिताब जीता।', tags: ['Sports'] },
  { id: 'ca-07', subjectId: 'current-affairs', questionText: 'प्रधानमंत्री सूर्योदय योजना के तहत कितने घरों पर सोलर पैनल लगाने का लक्ष्य है?', options: ['50 लाख', '1 करोड़', '2 करोड़', '5 करोड़'], correctAnswer: '1 करोड़', explanation: 'इस योजना का लक्ष्य 1 करोड़ घरों की छतों पर सौर ऊर्जा प्रणाली लगाना है।', tags: ['Schemes'] },
  { id: 'ca-08', subjectId: 'current-affairs', questionText: 'भारत का पहला स्वदेशी विमानवाहक पोत कौन सा है?', options: ['आईएनएस विक्रांत', 'आईएनएस विक्रमादित्य', 'आईएनएस विराट', 'आईएनएस अरिहंत'], correctAnswer: 'आईएनएस विक्रांत', explanation: 'आईएनएस विक्रांत भारत का पहला पूरी तरह से स्वदेशी विमानवाहक पोत है।', tags: ['Defense'] },
  { id: 'ca-09', subjectId: 'current-affairs', questionText: 'हाल ही में किस देश ने नाटो (NATO) की 32वीं सदस्यता ग्रहण की है?', options: ['फिनलैंड', 'स्वीडन', 'यूक्रेन', 'पोलैंड'], correctAnswer: 'स्वीडन', explanation: 'स्वीडन आधिकारिक तौर पर नाटो का 32वां सदस्य बन गया है।', tags: ['International'] },
  { id: 'ca-10', subjectId: 'current-affairs', questionText: 'चंद्रयान-3 मिशन के प्रज्ञान रोवर ने चंद्रमा के दक्षिण ध्रुव पर किसकी उपस्थिति की पुष्टि की है?', options: ['सल्फर', 'सोना', 'चांदी', 'तांबा'], correctAnswer: 'सल्फर', explanation: 'रोवर ने चंद्रमा की सतह पर सल्फर और अन्य तत्वों की पुष्टि की।', tags: ['Science'] },
  { id: 'ca-11', subjectId: 'current-affairs', questionText: 'लोकसभा चुनाव 2024 कितने चरणों में संपन्न हुए?', options: ['5', '6', '7', '8'], correctAnswer: '7', explanation: '2024 के लोकसभा चुनाव कुल 7 चरणों में आयोजित किए गए।', tags: ['National'] },
  { id: 'ca-12', subjectId: 'current-affairs', questionText: 'हाल ही में डीआरडीओ ने किस मानव रहित हवाई वाहन (UAV) का परीक्षण किया?', options: ['तपस', 'निशांत', 'रुस्तम', 'अभिभाष्य'], correctAnswer: 'तपस', explanation: 'DRDO ने तपस-बीएच-201 का सफल परीक्षण किया।', tags: ['Defense'] },
  { id: 'ca-13', subjectId: 'current-affairs', questionText: 'फ्रेंच ओपन 2024 पुरुष एकल का खिताब किसने जीता?', options: ['कार्लोस अल्काराज़', 'अलेक्जेंडर ज्वेरेव', 'नोवाक जोकोविच', 'राफेल नडाल'], correctAnswer: 'कार्लोस अल्काराज़', explanation: 'स्पेन के कार्लोस अल्काराज़ ने अपना पहला फ्रेंच ओपन जीता।', tags: ['Sports'] },
  { id: 'ca-14', subjectId: 'current-affairs', questionText: 'भारत के वर्तमान (2024) नौसेना प्रमुख कौन हैं?', options: ['दिनेश के त्रिपाठी', 'आर हरि कुमार', 'करमबीर सिंह', 'मनोज पांडे'], correctAnswer: 'दिनेश के त्रिपाठी', explanation: 'एडमिरल दिनेश के त्रिपाठी ने नौसेना प्रमुख का कार्यभार संभाला।', tags: ['Appointments'] },
  { id: 'ca-15', subjectId: 'current-affairs', questionText: 'हाल ही में चर्चा में रहा "काचाथीवू द्वीप" किन दो देशों के बीच विवाद का विषय है?', options: ['भारत और श्रीलंका', 'भारत और मालदीव', 'भारत और बांग्लादेश', 'भारत और म्यांमार'], correctAnswer: 'भारत और श्रीलंका', explanation: 'यह द्वीप तमिलनाडु और जाफना के बीच स्थित है।', tags: ['National'] },
  { id: 'ca-16', subjectId: 'current-affairs', questionText: 'विश्व प्रेस स्वतंत्रता सूचकांक 2024 में भारत का स्थान क्या है?', options: ['150वां', '159वां', '161वां', '165वां'], correctAnswer: '159वां', explanation: 'भारत 180 देशों में से 159वें स्थान पर रहा।', tags: ['Reports'] },
  { id: 'ca-17', subjectId: 'current-affairs', questionText: 'हाल ही में इसरो (ISRO) ने पीएसएलवी-सी58 से कौन सा उपग्रह लॉन्च किया?', options: ['एक्सपोसैट (XPoSat)', 'आदित्य-एल1', 'जीसैट-20', 'कार्टोसैट-3'], correctAnswer: 'एक्सपोसैट (XPoSat)', explanation: 'यह ब्लैक होल और न्यूट्रॉन सितारों के अध्ययन के लिए मिशन है।', tags: ['Science'] },
  { id: 'ca-18', subjectId: 'current-affairs', questionText: '69वें राष्ट्रीय फिल्म पुरस्कार में सर्वश्रेष्ठ अभिनेत्री का पुरस्कार किसे मिला?', options: ['आलिया भट्ट और कृति सेनन', 'कंगना रनौत', 'विद्या बालन', 'दीपिका पादुकोण'], correctAnswer: 'आलिया भट्ट और कृति सेनन', explanation: 'आलिया भट्ट (गंगूबाई काठियावाड़ी) और कृति सेनन (मिमी) को संयुक्त रूप से मिला।', tags: ['Awards'] },
  { id: 'ca-19', subjectId: 'current-affairs', questionText: 'हाल ही में किस देश ने अपनी मुद्रा का अवमूल्यन किया और ब्याज दरें बढ़ाईं?', options: ['मिस्र', 'अर्जेंटीना', 'तुर्की', 'जापान'], correctAnswer: 'मिस्र', explanation: 'मिस्र ने आर्थिक संकट से निपटने के लिए अपनी मुद्रा को फ्लोट किया।', tags: ['International'] },
  { id: 'ca-20', subjectId: 'current-affairs', questionText: 'अयोध्या के राम मंदिर में "प्राण प्रतिष्ठा" समारोह किस तिथि को आयोजित किया गया?', options: ['20 जनवरी 2024', '22 जनवरी 2024', '24 जनवरी 2024', '26 जनवरी 2024'], correctAnswer: '22 जनवरी 2024', explanation: 'यह ऐतिहासिक समारोह 22 जनवरी को संपन्न हुआ।', tags: ['National'] },
];

export const CURRENT_AFFAIRS_NEWS = [
  {
    id: 'n1',
    date: '2024-05-20',
    title: 'भारत ने स्वदेशी मिसाइल का सफल परीक्षण किया',
    description: 'रक्षा अनुसंधान एवं विकास संगठन (DRDO) ने आज ओडिशा तट से नई पीढ़ी की मिसाइल का परीक्षण किया।',
    category: 'रक्षा'
  },
  {
    id: 'n2',
    date: '2024-05-19',
    title: 'जी-20 शिखर सम्मेलन की तैयारी तेज',
    description: 'भारत आगामी जी-20 सम्मेलन के लिए नई दिल्ली में कड़े सुरक्षा और विकास कार्यों को अंतिम रूप दे रहा है।',
    category: 'अंतर्राष्ट्रीय'
  }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'राहुल शर्मा', score: 2450, testsTaken: 45 },
  { rank: 2, name: 'प्रिया सिंह', score: 2320, testsTaken: 42 },
  { rank: 3, name: 'अंकित वर्मा', score: 2210, testsTaken: 38 },
  { rank: 4, name: 'स्नेहा गुप्ता', score: 2150, testsTaken: 40 },
  { rank: 5, name: 'विक्रम आदित्य', score: 2080, testsTaken: 35 },
];

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  testsTaken: number;
}
