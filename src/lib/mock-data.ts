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
  // GK Questions (30+ Professional Questions)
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
  { id: 'gk-11', subjectId: 'gk', questionText: 'सौर मंडल का सबसे गर्म ग्रह कौन सा है?', options: ['बुध', 'शुक्र', 'मंगल', 'बृहस्पति'], correctAnswer: 'शुक्र', explanation: 'शुक्र सबसे गर्म ग्रह है क्योंकि इसका वायुमंडल सघन है।', tags: ['Science'] },
  { id: 'gk-12', subjectId: 'gk', questionText: 'काजीरंगा राष्ट्रीय उद्यान किस राज्य में स्थित है?', options: ['असम', 'मेघालय', 'मणिपुर', 'सिक्किम'], correctAnswer: 'असम', explanation: 'काजीरंगा असम में स्थित है और एक सींग वाले गैंडों के लिए प्रसिद्ध है।', tags: ['Environment'] },
  { id: 'gk-13', subjectId: 'gk', questionText: 'पानीपत की पहली लड़ाई किस वर्ष हुई थी?', options: ['1526', '1556', '1761', '1540'], correctAnswer: '1526', explanation: 'बाबर और इब्राहिम लोदी के बीच 1526 में पहली लड़ाई हुई थी।', tags: ['History'] },
  { id: 'gk-14', subjectId: 'gk', questionText: 'विश्व स्वास्थ्य संगठन (WHO) का मुख्यालय कहाँ है?', options: ['पेरिस', 'लंदन', 'जिनेवा', 'न्यूयॉर्क'], correctAnswer: 'जिनेवा', explanation: 'WHO का मुख्यालय स्विट्जरलैंड के जिनेवा में स्थित है।', tags: ['International'] },
  { id: 'gk-15', subjectId: 'gk', questionText: 'मदर टेरेसा को किस वर्ष नोबेल शांति पुरस्कार मिला था?', options: ['1979', '1980', '1982', '1975'], correctAnswer: '1979', explanation: 'मदर टेरेसा को 1979 में उनके सेवा कार्यों के लिए नोबेल मिला।', tags: ['GK'] },
  { id: 'gk-16', subjectId: 'gk', questionText: 'भारत का एकमात्र सक्रिय ज्वालामुखी कहाँ है?', options: ['बैरन द्वीप', 'अमीनी द्वीप', 'लक्षद्वीप', 'लक्ष्मन द्वीप'], correctAnswer: 'बैरन द्वीप', explanation: 'अंडमान में बैरन द्वीप पर एकमात्र सक्रिय ज्वालामुखी है।', tags: ['Geography'] },
  { id: 'gk-17', subjectId: 'gk', questionText: 'संसद के दोनों सदनों की संयुक्त बैठक की अध्यक्षता कौन करता है?', options: ['राष्ट्रपति', 'प्रधानमंत्री', 'लोकसभा अध्यक्ष', 'राज्यसभा सभापति'], correctAnswer: 'लोकसभा अध्यक्ष', explanation: 'संयुक्त बैठक की अध्यक्षता लोकसभा अध्यक्ष करते हैं।', tags: ['Polity'] },
  { id: 'gk-18', subjectId: 'gk', questionText: 'भारत का सबसे पुराना पर्वत कौन सा है?', options: ['हिमालय', 'अरावली', 'सतपुड़ा', 'नीलगिरी'], correctAnswer: 'अरावली', explanation: 'अरावली पर्वत श्रृंखला भारत की सबसे प्राचीन है।', tags: ['Geography'] },
  { id: 'gk-19', subjectId: 'gk', questionText: 'भाखड़ा नांगल परियोजना किस नदी पर स्थित है?', options: ['गंगा', 'सतलज', 'व्यास', 'झेलम'], correctAnswer: 'सतलज', explanation: 'भाखड़ा नांगल सतलज नदी पर स्थित एक बहुउद्देशीय परियोजना है।', tags: ['Geography'] },
  { id: 'gk-20', subjectId: 'gk', questionText: 'स्वतंत्र भारत के प्रथम गवर्नर जनरल कौन थे?', options: ['सी. राजगोपालाचारी', 'लॉर्ड माउंटबेटन', 'डॉ. राजेंद्र प्रसाद', 'जवाहरलाल नेहरू'], correctAnswer: 'लॉर्ड माउंटबेटन', explanation: 'स्वतंत्र भारत के पहले गवर्नर जनरल लॉर्ड माउंटबेटन थे।', tags: ['History'] },
  { id: 'gk-21', subjectId: 'gk', questionText: 'सिंधु घाटी सभ्यता का प्रमुख बंदरगाह कौन सा था?', options: ['हड़प्पा', 'मोहनजोदड़ो', 'लोथल', 'कालीबंगन'], correctAnswer: 'लोथल', explanation: 'लोथल गुजरात में सिंधु घाटी सभ्यता का महत्वपूर्ण बंदरगाह था।', tags: ['History'] },
  { id: 'gk-22', subjectId: 'gk', questionText: 'गायत्री मंत्र किस वेद से लिया गया है?', options: ['ऋग्वेद', 'सामवेद', 'यजुर्वेद', 'अथर्ववेद'], correctAnswer: 'ऋग्वेद', explanation: 'गायत्री मंत्र ऋग्वेद के तीसरे मंडल से लिया गया है।', tags: ['Culture'] },
  { id: 'gk-23', subjectId: 'gk', questionText: 'सूर्य की ऊर्जा का मुख्य स्रोत क्या है?', options: ['नाभिकीय विखंडन', 'नाभिकीय संलयन', 'कोयला दहन', 'इनमें से कोई नहीं'], correctAnswer: 'नाभिकीय संलयन', explanation: 'हाइड्रोजन का हीलियम में संलयन सूर्य की ऊर्जा का आधार है।', tags: ['Science'] },
  { id: 'gk-24', subjectId: 'gk', questionText: 'अकबरनामा की रचना किसने की थी?', options: ['बीरबल', 'अकबर', 'अबुल फजल', 'फैजी'], correctAnswer: 'अबुल फजल', explanation: 'अबुल फजल ने अकबर के शासनकाल का इतिहास अकबरनामा लिखा।', tags: ['History'] },
  { id: 'gk-25', subjectId: 'gk', questionText: 'विश्व का सबसे बड़ा महाद्वीप कौन सा है?', options: ['अफ्रीका', 'एशिया', 'यूरोप', 'उत्तरी अमेरिका'], correctAnswer: 'एशिया', explanation: 'एशिया विश्व का सबसे बड़ा और सबसे अधिक जनसंख्या वाला महाद्वीप है।', tags: ['Geography'] },
  { id: 'gk-26', subjectId: 'gk', questionText: 'भारत की कोकिला (Nightingale of India) किसे कहा जाता है?', options: ['लता मंगेशकर', 'सरोजिनी नायडू', 'आशा भोसले', 'पी.टी. उषा'], correctAnswer: 'सरोजिनी नायडू', explanation: 'सरोजिनी नायडू को भारत की कोकिला कहा जाता है।', tags: ['History'] },
  { id: 'gk-27', subjectId: 'gk', questionText: 'भारत का राष्ट्रीय जलीय जीव कौन सा है?', options: ['मगरमच्छ', 'कछुआ', 'गंगा डॉल्फिन', 'मछली'], correctAnswer: 'गंगा डॉल्फिन', explanation: 'गंगा डॉल्फिन भारत का राष्ट्रीय जलीय जीव है।', tags: ['Environment'] },
  { id: 'gk-28', subjectId: 'gk', questionText: 'किस ग्रह को "लाल ग्रह" के नाम से जाना जाता है?', options: ['शुक्र', 'मंगल', 'शनि', 'बृहस्पति'], correctAnswer: 'मंगल', explanation: 'मंगल को लाल ग्रह कहा जाता है क्योंकि इसकी सतह पर आयरन ऑक्साइड प्रचुर मात्रा में है।', tags: ['Science'] },
  { id: 'gk-29', subjectId: 'gk', questionText: 'राज्यसभा के सदस्यों का कार्यकाल कितने वर्षों का होता है?', options: ['4 वर्ष', '5 वर्ष', '6 वर्ष', '2 वर्ष'], correctAnswer: '6 वर्ष', explanation: 'राज्यसभा एक स्थायी सदन है और इसके सदस्यों का कार्यकाल 6 वर्ष का होता है।', tags: ['Polity'] },
  { id: 'gk-30', subjectId: 'gk', questionText: 'राष्ट्रीय एकता दिवस कब मनाया जाता है?', options: ['31 अक्टूबर', '15 अगस्त', '26 जनवरी', '2 अक्टूबर'], correctAnswer: '31 अक्टूबर', explanation: 'सरदार वल्लभभाई पटेल की जयंती पर 31 अक्टूबर को मनाया जाता है।', tags: ['GK'] },

  // Hindi Questions
  { id: 'h-01', subjectId: 'hindi', questionText: '‘दो वर्णों के मेल से होने वाले विकार’ को क्या कहते हैं?', options: ['संधि', 'समास', 'उपसर्ग', 'प्रत्यय'], correctAnswer: 'संधि', explanation: 'वर्णों के मेल को संधि कहते हैं।', tags: ['Grammar'] },
  { id: 'h-02', subjectId: 'hindi', questionText: '‘पवन’ शब्द का संधि विच्छेद क्या होगा?', options: ['प + वन', 'पा + वन', 'पो + अन', 'पौ + अन'], correctAnswer: 'पो + अन', explanation: 'यह अयादि संधि का उदाहरण है।', tags: ['Grammar'] },
  { id: 'h-03', subjectId: 'hindi', questionText: '‘पीताम्बर’ में कौन सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि', 'द्विगु'], correctAnswer: 'बहुव्रीहि', explanation: 'पीताम्बर (पीला है अम्बर जिसका अर्थात कृष्ण)।', tags: ['Grammar'] },
  { id: 'h-04', subjectId: 'hindi', questionText: 'हिंदी दिवस कब मनाया जाता है?', options: ['14 सितंबर', '2 अक्टूबर', '26 जनवरी', '15 अगस्त'], correctAnswer: '14 सितंबर', explanation: '14 सितंबर को हिंदी दिवस मनाया जाता है।', tags: ['GK'] },
  { id: 'h-05', subjectId: 'hindi', questionText: '‘कनक कनक ते सौ गुनी’ में कौन सा अलंकार है?', options: ['अनुप्रास', 'यमक', 'श्लेष', 'उपमा'], correctAnswer: 'यमक', explanation: 'यहाँ कनक शब्द के दो अलग-अलग अर्थ (सोना और धतूरा) हैं।', tags: ['Grammar'] },
  { id: 'h-06', subjectId: 'hindi', questionText: '‘जो पहले कभी न हुआ हो’ के लिए एक शब्द:', options: ['अद्भुत', 'अपूर्व', 'अभूतपूर्व', 'अनुपम'], correctAnswer: 'अभूतपूर्व', explanation: 'अभूतपूर्व का अर्थ है जो पहले कभी न हुआ हो।', tags: ['Vocabulary'] },
  { id: 'h-07', subjectId: 'hindi', questionText: '‘सूरसागर’ के रचयिता कौन हैं?', options: ['तुलसीदास', 'सूरदास', 'कबीरदास', 'जायसी'], correctAnswer: 'सूरदास', explanation: 'सूरसागर सूरदास की प्रमुख कृति है।', tags: ['Literature'] },
  { id: 'h-08', subjectId: 'hindi', questionText: '‘आंखों का तारा’ मुहावरे का क्या अर्थ है?', options: ['दुश्मन होना', 'बहुत प्यारा होना', 'अंधा होना', 'देखने में अक्षम'], correctAnswer: 'बहुत प्यारा होना', explanation: 'अत्यंत प्रिय व्यक्ति को आंखों का तारा कहते हैं।', tags: ['Idioms'] },
  { id: 'h-09', subjectId: 'hindi', questionText: 'निम्न में से कौन सा शब्द शुद्ध है?', options: ['उज्वल', 'उज्ज्वल', 'उजवल', 'उज्जवल'], correctAnswer: 'उज्ज्वल', explanation: 'शुद्ध वर्तनी उज्ज्वल है (दो आधे ज)।', tags: ['Grammar'] },
  { id: 'h-10', subjectId: 'hindi', questionText: '‘आकाश’ का पर्यायवाची शब्द है:', options: ['व्योम', 'नीर', 'अनल', 'अम्बर'], correctAnswer: 'व्योम', explanation: 'व्योम और अम्बर दोनों आकाश के पर्यायवाची हैं।', tags: ['Vocabulary'] },
  { id: 'h-11', subjectId: 'hindi', questionText: '‘परोपकार’ में कौन सी संधि है?', options: ['दीर्घ', 'गुण', 'वृद्धि', 'यण'], correctAnswer: 'गुण', explanation: 'पर + उपकार = परोपकार (अ + उ = ओ)।', tags: ['Grammar'] },
  { id: 'h-12', subjectId: 'hindi', questionText: '‘लंबोदर’ में कौन सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि', 'कर्मधारय'], correctAnswer: 'बहुव्रीहि', explanation: 'लंबा है उदर जिसका (गणेश)।', tags: ['Grammar'] },
  { id: 'h-13', subjectId: 'hindi', questionText: '‘तरणि’ का पर्यायवाची शब्द क्या है?', options: ['सूर्य', 'नाव', 'युवती', 'नदी'], correctAnswer: 'सूर्य', explanation: 'तरणि का अर्थ सूर्य होता है।', tags: ['Vocabulary'] },
  { id: 'h-14', subjectId: 'hindi', questionText: '‘स्थावर’ का विलोम शब्द है:', options: ['सचल', 'चंचल', 'चेतन', 'जंगम'], correctAnswer: 'जंगम', explanation: 'स्थावर का सही विलोम जंगम है।', tags: ['Vocabulary'] },
  { id: 'h-15', subjectId: 'hindi', questionText: '‘अंधेर नगरी’ नाटक के रचयिता कौन हैं?', options: ['मुंशी प्रेमचंद', 'भारतेंदु हरिश्चंद्र', 'जयशंकर प्रसाद', 'महादेवी वर्मा'], correctAnswer: 'भारतेंदु हरिश्चंद्र', explanation: 'अंधेर नगरी भारतेंदु हरिश्चंद्र का प्रसिद्ध नाटक है।', tags: ['Literature'] },
  { id: 'h-16', subjectId: 'hindi', questionText: '‘9-2-11 होना’ का अर्थ है:', options: ['गिनती करना', 'साथ देना', 'भाग जाना', 'धोखा देना'], correctAnswer: 'भाग जाना', explanation: 'नौ-दो-ग्यारह होने का अर्थ भाग जाना है।', tags: ['Idioms'] },
  { id: 'h-17', subjectId: 'hindi', questionText: '‘कवि’ का स्त्रीलिंग शब्द क्या है?', options: ['कविनी', 'कवयित्री', 'कवियत्री', 'कवियानी'], correctAnswer: 'कवयित्री', explanation: 'कवयित्री शुद्ध स्त्रीलिंग रूप है।', tags: ['Grammar'] },
  { id: 'h-18', subjectId: 'hindi', questionText: '‘स्वागत’ में कौन सी संधि है?', options: ['यण', 'दीर्घ', 'गुण', 'वृद्धि'], correctAnswer: 'यण', explanation: 'सु + आगत = स्वागत।', tags: ['Grammar'] },
  { id: 'h-19', subjectId: 'hindi', questionText: '‘चौराहा’ में कौन सा समास है?', options: ['द्विगु', 'द्वंद्व', 'तत्पुरुष', 'अव्ययीभाव'], correctAnswer: 'द्विगु', explanation: 'जहाँ पहला पद संख्यावाचक हो, वहाँ द्विगु समास होता है।', tags: ['Grammar'] },
  { id: 'h-20', subjectId: 'hindi', questionText: '‘आदि’ का विलोम शब्द है:', options: ['प्रारंभ', 'शुरुआत', 'अंत', 'इति'], correctAnswer: 'अंत', explanation: 'आदि का उल्टा अंत होता है।', tags: ['Vocabulary'] },
  { id: 'h-21', subjectId: 'hindi', questionText: '‘अनुराग’ का विलोम शब्द है:', options: ['प्रेम', 'विराग', 'अराग', 'द्वेष'], correctAnswer: 'विराग', explanation: 'अनुराग का सही विलोम विराग है।', tags: ['Vocabulary'] },
  { id: 'h-22', subjectId: 'hindi', questionText: '‘कामकाज’ में कौन सा समास है?', options: ['अव्ययीभाव', 'द्वंद्व', 'तत्पुरुष', 'बहुव्रीहि'], correctAnswer: 'द्वंद्व', explanation: 'काम और काज (समान पद)।', tags: ['Grammar'] },
  { id: 'h-23', subjectId: 'hindi', questionText: '‘साधु’ का स्त्रीलिंग रूप है:', options: ['साधुनी', 'साध्वी', 'साधुइन', 'साध्वीनी'], correctAnswer: 'साध्वी', explanation: 'साधु का स्त्रीलिंग साध्वी होता है।', tags: ['Grammar'] },
  { id: 'h-24', subjectId: 'hindi', questionText: '‘उत्कर्ष’ का विलोम शब्द है:', options: ['अपकर्ष', 'पतन', 'अवनति', 'भ्रष्ट'], correctAnswer: 'अपकर्ष', explanation: 'उत्कर्ष का सही विलोम अपकर्ष है।', tags: ['Vocabulary'] },
  { id: 'h-25', subjectId: 'hindi', questionText: '‘रामचरितमानस’ किस भाषा में लिखा गया है?', options: ['भोजपुरी', 'ब्रजभाषा', 'अवधी', 'खड़ी बोली'], correctAnswer: 'अवधी', explanation: 'तुलसीदास जी ने रामचरितमानस अवधी भाषा में लिखी है।', tags: ['Literature'] },
  { id: 'h-26', subjectId: 'hindi', questionText: '‘पृथ्वी’ का पर्यायवाची शब्द है:', options: ['वसुधा', 'सरिता', 'तटिनी', 'गिरि'], correctAnswer: 'वसुधा', explanation: 'वसुधा पृथ्वी का पर्यायवाची है।', tags: ['Vocabulary'] },
  { id: 'h-27', subjectId: 'hindi', questionText: '‘अल्पज्ञ’ का विलोम शब्द है:', options: ['ज्ञानी', 'बहुज्ञ', 'विद्वान', 'सर्वज्ञ'], correctAnswer: 'बहुज्ञ', explanation: 'अल्पज्ञ का सही विलोम बहुज्ञ होता है।', tags: ['Vocabulary'] },
  { id: 'h-28', subjectId: 'hindi', questionText: '‘हाथ मलना’ मुहावरे का अर्थ है:', options: ['पछताना', 'हाथ धोना', 'खुजली होना', 'मेहनत करना'], correctAnswer: 'पछताना', explanation: 'हाथ मलने का अर्थ पछताना है।', tags: ['Idioms'] },
  { id: 'h-29', subjectId: 'hindi', questionText: '‘यथाशक्ति’ में कौन सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'बहुव्रीहि', 'द्विगु'], correctAnswer: 'अव्ययीभाव', explanation: 'यथाशक्ति (शक्ति के अनुसार)।', tags: ['Grammar'] },
  { id: 'h-30', subjectId: 'hindi', questionText: '‘जंगल’ का पर्यायवाची शब्द है:', options: ['प्रमोद', 'विश्रांति', 'कानन', 'अम्बर'], correctAnswer: 'कानन', explanation: 'कानन जंगल का पर्यायवाची है।', tags: ['Vocabulary'] },

  // Math Questions
  { id: 'm-01', subjectId: 'math', questionText: 'यदि किसी वस्तु का क्रय मूल्य 200 रुपये है और उसे 250 रुपये में बेचा जाता है, तो लाभ प्रतिशत क्या होगा?', options: ['20%', '25%', '30%', '15%'], correctAnswer: '25%', explanation: 'लाभ = 50. लाभ% = (50/200)*100 = 25%.', tags: ['Arithmetic'] },
  { id: 'm-02', subjectId: 'math', questionText: '10, 20 और 30 का लघुत्तम समापवर्त्य (LCM) क्या होगा?', options: ['30', '40', '60', '90'], correctAnswer: '60', explanation: '60 वह छोटी संख्या है जो तीनों से विभाज्य है।', tags: ['Numbers'] },
  { id: 'm-03', subjectId: 'math', questionText: 'एक वृत्त की त्रिज्या 7 सेमी है, उसका क्षेत्रफल क्या होगा? (π = 22/7)', options: ['154 sq cm', '44 sq cm', '49 sq cm', '121 sq cm'], correctAnswer: '154 sq cm', explanation: 'Area = πr² = (22/7)*7*7 = 154.', tags: ['Geometry'] },
  { id: 'm-04', subjectId: 'math', questionText: '0.003 * 0.02 का मान क्या है?', options: ['0.06', '0.006', '0.0006', '0.00006'], correctAnswer: '0.00006', explanation: '3*2=6, और 5 दशमलव स्थान होने चाहिए।', tags: ['Calculation'] },
  { id: 'm-05', subjectId: 'math', questionText: '500 का 20% का 10% कितना होगा?', options: ['100', '20', '10', '5'], correctAnswer: '10', explanation: '500 का 20% = 100, और 100 का 10% = 10।', tags: ['Arithmetic'] },
  { id: 'm-06', subjectId: 'math', questionText: 'यदि x + y = 10 and x - y = 4 है, तो x का मान क्या है?', options: ['6', '7', '8', '9'], correctAnswer: '7', explanation: 'दोनों समीकरणों को जोड़ने पर: 2x = 14, इसलिए x = 7।', tags: ['Algebra'] },
  { id: 'm-07', subjectId: 'math', questionText: 'प्रथम 5 अभाज्य संख्याओं का औसत क्या है?', options: ['5', '5.2', '5.4', '5.6'], correctAnswer: '5.6', explanation: '(2+3+5+7+11)/5 = 28/5 = 5.6.', tags: ['Average'] },
  { id: 'm-08', subjectId: 'math', questionText: '800 रुपये पर 5% वार्षिक दर से 2 वर्ष का साधारण ब्याज क्या होगा?', options: ['40', '80', '100', '160'], correctAnswer: '80', explanation: 'ब्याज = (P*R*T)/100 = (800*5*2)/100 = 80।', tags: ['Interest'] },
  { id: 'm-09', subjectId: 'math', questionText: 'एक आयत की लंबाई 10 मीटर और चौड़ाई 8 मीटर है, उसका परिमाप क्या है?', options: ['18', '36', '80', '40'], correctAnswer: '36', explanation: 'परिमाप = 2(L+B) = 2(10+8) = 36।', tags: ['Geometry'] },
  { id: 'm-10', subjectId: 'math', questionText: '√1225 का मान क्या है?', options: ['25', '35', '45', '55'], correctAnswer: '35', explanation: '35 * 35 = 1225।', tags: ['Calculation'] },
  { id: 'm-11', subjectId: 'math', questionText: '40 किमी/घंटा की गति से 300 किमी की दूरी तय करने में कितना समय लगेगा?', options: ['6 घंटे', '7.5 घंटे', '8 घंटे', '9 घंटे'], correctAnswer: '7.5 घंटे', explanation: 'समय = दूरी / गति = 300/40 = 7.5।', tags: ['Speed'] },
  { id: 'm-12', subjectId: 'math', questionText: 'यदि किसी संख्या का 40% 80 है, तो वह संख्या क्या है?', options: ['160', '200', '240', '320'], correctAnswer: '200', explanation: '40% = 80, तो 100% = 200।', tags: ['Arithmetic'] },
  { id: 'm-13', subjectId: 'math', questionText: 'एक घन की भुजा 5 सेमी है, उसका आयतन क्या होगा?', options: ['25', '100', '125', '150'], correctAnswer: '125', explanation: 'आयतन = भुजा³ = 5*5*5 = 125।', tags: ['Geometry'] },
  { id: 'm-14', subjectId: 'math', questionText: '12, 15 और 18 का महत्तम समापवर्तक (HCF) क्या है?', options: ['3', '6', '9', '2'], correctAnswer: '3', explanation: 'तीनों को विभाजित करने वाली सबसे बड़ी संख्या 3 है।', tags: ['Numbers'] },
  { id: 'm-15', subjectId: 'math', questionText: 'प्रथम 10 विषम संख्याओं का योग क्या है?', options: ['50', '100', '150', '200'], correctAnswer: '100', explanation: 'प्रथम n विषम संख्याओं का योग n² होता है। 10² = 100।', tags: ['Numbers'] },
  { id: 'm-16', subjectId: 'math', questionText: 'दो संख्याओं का अनुपात 3:4 है और उनका योग 420 है। बड़ी संख्या क्या है?', options: ['180', '240', '210', '200'], correctAnswer: '240', explanation: '7 यूनिट = 420, 1 यूनिट = 60, बड़ी संख्या (4) = 240।', tags: ['Ratio'] },
  { id: 'm-17', subjectId: 'math', questionText: 'एक कमरे की लंबाई, चौड़ाई और ऊंचाई क्रमशः 5m, 4m, 3m है। चार दीवारों का क्षेत्रफल क्या है?', options: ['27', '54', '60', '72'], correctAnswer: '54', explanation: 'क्षेत्रफल = 2(l+b)h = 2(5+4)*3 = 54।', tags: ['Geometry'] },
  { id: 'm-18', subjectId: 'math', questionText: 'एक ट्रेन 72 किमी/घंटा की गति से चल रही है, उसकी गति मीटर/सेकंड में क्या होगी?', options: ['15', '20', '25', '30'], correctAnswer: '20', explanation: '72 * (5/18) = 20 m/s.', tags: ['Speed'] },
  { id: 'm-19', subjectId: 'math', questionText: 'यदि 20% की छूट के बाद एक शर्ट 800 रुपये में मिलती है, तो उसका अंकित मूल्य क्या था?', options: ['900', '1000', '1100', '1200'], correctAnswer: '1000', explanation: '80% = 800, तो 100% = 1000।', tags: ['Arithmetic'] },
  { id: 'm-20', subjectId: 'math', questionText: 'एक पाइप एक टैंक को 4 घंटे में भर सकता है, दूसरा 6 घंटे में। दोनों मिलकर कितने समय में भरेंगे?', options: ['2 घंटे', '2.4 घंटे', '3 घंटे', '5 घंटे'], correctAnswer: '2.4 घंटे', explanation: 'समय = (4*6)/(4+6) = 24/10 = 2.4।', tags: ['Pipes'] },
  { id: 'm-21', subjectId: 'math', questionText: '256 का वर्गमूल क्या है?', options: ['14', '16', '18', '20'], correctAnswer: '16', explanation: '16 * 16 = 256।', tags: ['Calculation'] },
  { id: 'm-22', subjectId: 'math', questionText: '8 के प्रथम 5 गुणजों का योग क्या है?', options: ['120', '130', '140', '150'], correctAnswer: '120', explanation: '8(1+2+3+4+5) = 8*15 = 120।', tags: ['Numbers'] },
  { id: 'm-23', subjectId: 'math', questionText: 'यदि a:b = 2:3 और b:c = 4:5 है, तो a:c क्या है?', options: ['8:15', '2:5', '4:15', '10:12'], correctAnswer: '8:15', explanation: 'a/c = (a/b)*(b/c) = (2/3)*(4/5) = 8/15।', tags: ['Ratio'] },
  { id: 'm-24', subjectId: 'math', questionText: 'एक समकोण त्रिभुज का आधार 3 सेमी और लंब 4 सेमी है, उसका कर्ण क्या होगा?', options: ['5', '6', '7', '25'], correctAnswer: '5', explanation: 'कर्ण = √(3² + 4²) = 5।', tags: ['Geometry'] },
  { id: 'm-25', subjectId: 'math', questionText: 'किसी संख्या के 3/4 का मान 60 है, वह संख्या क्या है?', options: ['80', '100', '120', '45'], correctAnswer: '80', explanation: 'x * (3/4) = 60 => x = 80।', tags: ['Arithmetic'] },
  { id: 'm-26', subjectId: 'math', questionText: 'यदि 15 वस्तुओं का क्रय मूल्य 12 वस्तुओं के विक्रय मूल्य के बराबर है, तो लाभ% ज्ञात करें?', options: ['20%', '25%', '30%', '15%'], correctAnswer: '25%', explanation: 'लाभ% = (15-12)/12 * 100 = 25%.', tags: ['Arithmetic'] },
  { id: 'm-27', subjectId: 'math', questionText: '7, 8, 9, 10, 11 का औसत क्या है?', options: ['8', '9', '10', '11'], correctAnswer: '9', explanation: 'लगातार संख्याओं का औसत बीच की संख्या होती है।', tags: ['Average'] },
  { id: 'm-28', subjectId: 'math', questionText: 'एक बेलन की त्रिज्या 7 सेमी और ऊंचाई 10 सेमी है। उसका आयतन क्या होगा?', options: ['1540', '770', '154', '440'], correctAnswer: '1540', explanation: 'Volume = πr²h = (22/7)*7*7*10 = 1540.', tags: ['Geometry'] },
  { id: 'm-29', subjectId: 'math', questionText: 'यदि 5x = 45, तो 2x + 10 का मान क्या होगा?', options: ['20', '28', '30', '18'], correctAnswer: '28', explanation: 'x = 9, तो 2(9) + 10 = 18 + 10 = 28.', tags: ['Algebra'] },
  { id: 'm-30', subjectId: 'math', questionText: 'किसी संख्या का 1/3 भाग 25 है। उस संख्या का 50% क्या होगा?', options: ['37.5', '75', '50', '25'], correctAnswer: '37.5', explanation: 'संख्या = 75, 75 का 50% = 37.5.', tags: ['Arithmetic'] },

  // Reasoning Questions
  { id: 'r-01', subjectId: 'reasoning', questionText: 'यदि कूट भाषा में "APPLE" को "EQQPI" लिखा जाता है, तो "ORANGE" को क्या लिखा जाएगा?', options: ['SVETIK', 'SWEUJK', 'SVEUJK', 'TVETIK'], correctAnswer: 'SVEUJK', explanation: 'प्रत्येक अक्षर में +4 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r-02', subjectId: 'reasoning', questionText: 'विषम शब्द चुनिए:', options: ['आंख', 'कान', 'नाक', 'हाथ'], correctAnswer: 'हाथ', explanation: 'हाथ ज्ञानेंद्रिय नहीं है।', tags: ['Odd One Out'] },
  { id: 'r-03', subjectId: 'reasoning', questionText: 'श्रेणी पूर्ण करें: 2, 6, 12, 20, ?', options: ['28', '30', '32', '34'], correctAnswer: '30', explanation: 'पैटर्न: +4, +6, +8, +10.', tags: ['Series'] },
  { id: 'r-04', subjectId: 'reasoning', questionText: 'डॉक्टर : अस्पताल :: शिक्षक : ?', options: ['बाजार', 'स्कूल', 'घर', 'खेत'], correctAnswer: 'स्कूल', explanation: 'शिक्षक का कार्यस्थल स्कूल है।', tags: ['Analogy'] },
  { id: 'r-05', subjectId: 'reasoning', questionText: 'श्रेणी पूर्ण करें: 1, 4, 9, 16, ?', options: ['20', '25', '30', '36'], correctAnswer: '25', explanation: 'पैटर्न: 1², 2², 3², 4², 5².', tags: ['Series'] },
  { id: 'r-06', subjectId: 'reasoning', questionText: 'एक व्यक्ति उत्तर की ओर 10 मीटर चलता है, फिर दाएं मुड़कर 5 मीटर चलता है। वह अब किस दिशा में जा रहा है?', options: ['उत्तर', 'दक्षिण', 'पूर्व', 'पश्चिम'], correctAnswer: 'पूर्व', explanation: 'उत्तर से दाएं मुड़ने पर पूर्व दिशा आती है।', tags: ['Direction'] },
  { id: 'r-07', subjectId: 'reasoning', questionText: 'यदि आज मंगलवार है, तो 62 दिन बाद कौन सा दिन होगा?', options: ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार'], correctAnswer: 'सोमवार', explanation: '62/7 शेष 6। मंगल + 6 दिन = सोमवार।', tags: ['Calendar'] },
  { id: 'r-08', subjectId: 'reasoning', questionText: 'विषम चुनिए: 27, 64, 125, 144', options: ['27', '64', '125', '144'], correctAnswer: '144', explanation: '144 वर्ग है, बाकी सब घन (cubes) हैं।', tags: ['Numbers'] },
  { id: 'r-09', subjectId: 'reasoning', questionText: 'एक पंक्ति में राम बाएं से 10वें और दाएं से 15वें स्थान पर है। कुल कितने लोग हैं?', options: ['24', '25', '26', '27'], correctAnswer: '24', explanation: 'कुल = L+R-1 = 10+15-1 = 24।', tags: ['Ranking'] },
  { id: 'r-10', subjectId: 'reasoning', questionText: '3:27 :: 4:?', options: ['64', '16', '32', '12'], correctAnswer: '64', explanation: '3³ = 27, 4³ = 64।', tags: ['Analogy'] },
  { id: 'r-11', subjectId: 'reasoning', questionText: 'विषम चुनिए: मंगल, शुक्र, बुध, चंद्रमा', options: ['मंगल', 'शुक्र', 'बुध', 'चंद्रमा'], correctAnswer: 'चंद्रमा', explanation: 'चंद्रमा एक उपग्रह है, बाकी सब ग्रह हैं।', tags: ['Odd One Out'] },
  { id: 'r-12', subjectId: 'reasoning', questionText: 'पक्षी : उड़ना :: मछली : ?', options: ['पानी', 'तैरना', 'खाना', 'सोना'], correctAnswer: 'तैरना', explanation: 'पक्षी उड़ते हैं, मछलियाँ तैरती हैं।', tags: ['Analogy'] },
  { id: 'r-13', subjectId: 'reasoning', questionText: '8, 27, 64, 125, ?', options: ['150', '216', '250', '300'], correctAnswer: '216', explanation: 'पैटर्न: 2³, 3³, 4³, 5³, 6³.', tags: ['Series'] },
  { id: 'r-14', subjectId: 'reasoning', questionText: 'कलम : लिखना :: चाकू : ?', options: ['काटना', 'सब्जी', 'तेज', 'रसोई'], correctAnswer: 'काटना', explanation: 'चाकू का उपयोग काटने के लिए होता है।', tags: ['Analogy'] },
  { id: 'r-15', subjectId: 'reasoning', questionText: 'यदि सोमवार के 3 दिन बाद मंगलवार आता है, तो रविवार के 2 दिन पहले क्या था?', options: ['शुक्रवार', 'गुरुवार', 'बुधवार', 'शनिवार'], correctAnswer: 'शुक्रवार', explanation: 'रविवार - 2 दिन = शुक्रवार।', tags: ['Calendar'] },
  { id: 'r-16', subjectId: 'reasoning', questionText: 'विषम चुनिए: जनवरी, मार्च, मई, जून', options: ['जनवरी', 'मार्च', 'मई', 'जून'], correctAnswer: 'जून', explanation: 'जून में 30 दिन होते हैं, बाकी सब में 31।', tags: ['Odd One Out'] },
  { id: 'r-17', subjectId: 'reasoning', questionText: 'एक पुरुष का परिचय देते महिला ने कहा, "उसकी पत्नी मेरी माँ की इकलौती बेटी है।" वह पुरुष महिला का कौन है?', options: ['भाई', 'पति', 'पिता', 'ससुर'], correctAnswer: 'पति', explanation: 'महिला की माँ की इकलौती बेटी वह खुद है। इसलिए वह पति है।', tags: ['Blood Relation'] },
  { id: 'r-18', subjectId: 'reasoning', questionText: 'ACE : GIK :: BDF : ?', options: ['HJL', 'IKM', 'JLN', 'GHI'], correctAnswer: 'HJL', explanation: 'प्रत्येक अक्षर में +6 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r-19', subjectId: 'reasoning', questionText: 'घड़ी में 3 बजे हैं, तो दर्पण प्रतिबिंब क्या होगा?', options: ['9 बजे', '6 बजे', '12 बजे', '3 बजे'], correctAnswer: '9 बजे', explanation: 'दर्पण प्रतिबिंब = 12 - 3 = 9.', tags: ['Clock'] },
  { id: 'r-20', subjectId: 'reasoning', questionText: 'यदि "WATER" को "XBUFS" लिखा जाता है, तो "FIRE" को क्या लिखा जाएगा?', options: ['GJSF', 'HKTG', 'GJSF', 'EJSD'], correctAnswer: 'GJSF', explanation: 'प्रत्येक अक्षर में +1 का पैटर्न है।', tags: ['Coding'] },
  { id: 'r-21', subjectId: 'reasoning', questionText: '5, 11, 23, 47, ?', options: ['94', '95', '96', '97'], correctAnswer: '95', explanation: 'पैटर्न: (संख्या * 2) + 1।', tags: ['Series'] },
  { id: 'r-22', subjectId: 'reasoning', questionText: 'विषम चुनिए: किलोग्राम, ग्राम, क्विंटल, किलोमीटर', options: ['किलोग्राम', 'ग्राम', 'क्विंटल', 'किलोमीटर'], correctAnswer: 'किलोमीटर', explanation: 'किलोमीटर दूरी की इकाई है, बाकी सब वजन की।', tags: ['Odd One Out'] },
  { id: 'r-23', subjectId: 'reasoning', questionText: 'यदि \'A\' का अर्थ \'जोड़\', \'B\' का \'घटाव\' है, तो 10A5B3 का मान क्या होगा?', options: ['12', '18', '8', '15'], correctAnswer: '12', explanation: '10 + 5 - 3 = 12.', tags: ['Logic'] },
  { id: 'r-24', subjectId: 'reasoning', questionText: '6, 11, 21, 36, 56, ?', options: ['66', '76', '81', '86'], correctAnswer: '81', explanation: 'अंतर: +5, +10, +15, +20, +25.', tags: ['Series'] },
  { id: 'r-25', subjectId: 'reasoning', questionText: 'यदि उत्तर को पूर्व कहा जाए, तो दक्षिण को क्या कहा जाएगा?', options: ['पश्चिम', 'उत्तर', 'पूर्व', 'दक्षिण'], correctAnswer: 'पश्चिम', explanation: 'दिशाओं को 90 डिग्री घड़ी की दिशा में घुमाया गया है।', tags: ['Direction'] },
  { id: 'r-26', subjectId: 'reasoning', questionText: 'A, B का भाई है। C, A की माँ है। D, C का पिता है। B, D की क्या है?', options: ['पोती', 'नाती', 'बेटी', 'बहन'], correctAnswer: 'नाती', explanation: 'B, C की संतान है और C के पिता D हैं।', tags: ['Blood Relation'] },
  { id: 'r-27', subjectId: 'reasoning', questionText: 'विषम संख्या चुनें: 13, 17, 23, 27', options: ['13', '17', '23', '27'], correctAnswer: '27', explanation: '27 भाज्य संख्या है, बाकी सब अभाज्य हैं।', tags: ['Numbers'] },
  { id: 'r-28', subjectId: 'reasoning', questionText: 'यदि आज रविवार है, तो आज से 22वाँ दिन कौन सा होगा?', options: ['रविवार', 'सोमवार', 'मंगलवार', 'शनिवार'], correctAnswer: 'सोमवार', explanation: '22/7 शेष 1। रविवार + 1 दिन = सोमवार।', tags: ['Calendar'] },
  { id: 'r-29', subjectId: 'reasoning', questionText: 'COFFEE : FFFFFF :: TEA : ?', options: ['UUU', 'TTT', 'SSS', 'VVV'], correctAnswer: 'TTT', explanation: 'प्रत्येक अक्षर को उसके अगले अक्षर से बदला गया है (पैटर्न आधारित)।', tags: ['Analogy'] },
  { id: 'r-30', subjectId: 'reasoning', questionText: 'श्रेणी पूर्ण करें: Z, X, V, T, ?', options: ['R', 'S', 'Q', 'P'], correctAnswer: 'R', explanation: 'पैटर्न: -2 (अक्षर पीछे जाना)।', tags: ['Series'] },

  // Current Affairs Questions
  { id: 'ca-01', subjectId: 'current-affairs', questionText: 'हाल ही में किस राज्य सरकार ने "नमो शेतकरी महासंमान निधि योजना" शुरू की है?', options: ['मध्य प्रदेश', 'महाराष्ट्र', 'गुजरात', 'उत्तर प्रदेश'], correctAnswer: 'महाराष्ट्र', explanation: 'महाराष्ट्र सरकार ने किसानों को वित्तीय सहायता देने के लिए यह योजना शुरू की है।', tags: ['Government Schemes'] },
  { id: 'ca-02', subjectId: 'current-affairs', questionText: 'भारत के वर्तमान (2024) मुख्य चुनाव आयुक्त कौन हैं?', options: ['राजीव कुमार', 'सुनील अरोड़ा', 'ओम प्रकाश रावत', 'अनूप चंद्र पांडे'], correctAnswer: 'राजीव कुमार', explanation: 'राजीव कुमार भारत के 25वें मुख्य चुनाव आयुक्त हैं।', tags: ['Appointments'] },
  { id: 'ca-03', subjectId: 'current-affairs', questionText: 'वर्ष 2024 में कुल कितने लोगों को पद्म विभूषण से सम्मानित किया गया है?', options: ['5', '7', '9', '11'], correctAnswer: '5', explanation: 'वर्ष 2024 में 5 व्यक्तियों को पद्म विभूषण दिया गया है।', tags: ['Awards'] },
  { id: 'ca-04', subjectId: 'current-affairs', questionText: '69वें फिल्मफेयर पुरस्कार 2024 में सर्वश्रेष्ठ अभिनेता का पुरस्कार किसे मिला?', options: ['रणबीर कपूर', 'शाहरुख खान', 'विक्की कौशल', 'रणवीर सिंह'], correctAnswer: 'रणबीर कपूर', explanation: 'फिल्म ‘एनिमल’ के लिए रणबीर कपूर को यह पुरस्कार मिला।', tags: ['Awards'] },
  { id: 'ca-05', subjectId: 'current-affairs', questionText: 'हाल ही में भारत के किस शहर को "यूनेस्को सिटी ऑफ लिटरेचर" का दर्जा मिला है?', options: ['कोझिकोड', 'ग्वालियर', 'वाराणसी', 'जयपुर'], correctAnswer: 'कोझिकोड', explanation: 'केरल के कोझिकोड को साहित्य का शहर घोषित किया गया है।', tags: ['National'] },
  { id: 'ca-06', subjectId: 'current-affairs', questionText: 'हाल ही में संपन्न हुए आईपीएल 2024 का खिताब किस टीम ने जीता?', options: ['केकेआर (KKR)', 'एसआरएच (SRH)', 'सीएसके (CSK)', 'आरसीबी (RCB)'], correctAnswer: 'केकेआर (KKR)', explanation: 'केकेआर ने फाइनल में एसआरएच को हराकर खिताब जीता।', tags: ['Sports'] },
  { id: 'ca-07', subjectId: 'current-affairs', questionText: 'प्रधानमंत्री सूर्योदय योजना के तहत कितने घरों पर सोलर पैनल लगाने का लक्ष्य है?', options: ['50 लाख', '1 करोड़', '2 करोड़', '5 करोड़'], correctAnswer: '1 करोड़', explanation: 'इस योजना का लक्ष्य 1 करोड़ घरों की छतों पर सौर ऊर्जा प्रणाली लगाना है।', tags: ['Schemes'] },
  { id: 'ca-08', subjectId: 'current-affairs', questionText: 'भारत का पहला स्वदेशी विमानवाहक पोत कौन सा है?', options: ['आईएनएस विक्रांत', 'आईएनएस विक्रमादित्य', 'आईएनएस विराट', 'आईएनएस अरिहंत'], correctAnswer: 'आईएनएस विक्रांत', explanation: 'आईएनएस विक्रांत भारत का पहला स्वदेशी विमानवाहक पोत है।', tags: ['Defense'] },
  { id: 'ca-09', subjectId: 'current-affairs', questionText: 'हाल ही में किस देश ने नाटो (NATO) की 32वीं सदस्यता ग्रहण की है?', options: ['फिनलैंड', 'स्वीडन', 'यूक्रेन', 'पोलैंड'], correctAnswer: 'स्वीडन', explanation: 'स्वीडन आधिकारिक तौर पर नाटो का 32वां सदस्य बन गया है।', tags: ['International'] },
  { id: 'ca-10', subjectId: 'current-affairs', questionText: 'चंद्रयान-3 मिशन के प्रज्ञान रोवर ने चंद्रमा के दक्षिण ध्रुव पर किसकी उपस्थिति की पुष्टि की है?', options: ['सल्फर', 'सोना', 'चांदी', 'तांबा'], correctAnswer: 'सल्फर', explanation: 'प्रज्ञान रोवर ने चंद्रमा पर सल्फर और अन्य तत्वों की पुष्टि की।', tags: ['Science'] },
  { id: 'ca-11', subjectId: 'current-affairs', questionText: 'G20 शिखर सम्मेलन 2023 का आयोजन किस शहर में हुआ था?', options: ['मुंबई', 'नई दिल्ली', 'बेंगलुरु', 'हैदराबाद'], correctAnswer: 'नई दिल्ली', explanation: 'G20 2023 का आयोजन नई दिल्ली में हुआ था।', tags: ['International'] },
  { id: 'ca-12', subjectId: 'current-affairs', questionText: 'हाल ही में किसे भारत रत्न 2024 देने की घोषणा की गई है?', options: ['लालकृष्ण आडवाणी', 'कर्पूरी ठाकुर', 'चौधरी चरण सिंह', 'उपरोक्त सभी'], correctAnswer: 'उपरोक्त सभी', explanation: '2024 में कुल 5 व्यक्तियों को भारत रत्न दिया गया है।', tags: ['Awards'] },
  { id: 'ca-13', subjectId: 'current-affairs', questionText: 'नीति आयोग के वर्तमान CEO कौन हैं?', options: ['सुमन बेरी', 'बी.V.R. सुब्रमण्यम', 'परमेश्वरन अय्यर', 'अमिताभ कांत'], correctAnswer: 'बी.V.R. सुब्रमण्यम', explanation: 'सुब्रमण्यम नीति आयोग के वर्तमान CEO हैं।', tags: ['Appointments'] },
  { id: 'ca-14', subjectId: 'current-affairs', questionText: 'एशियाई खेल 2023 में भारत ने कुल कितने पदक जीते?', options: ['100', '107', '111', '95'], correctAnswer: '107', explanation: 'भारत ने पहली बार 100 का आंकड़ा पार करते हुए 107 पदक जीते।', tags: ['Sports'] },
  { id: 'ca-15', subjectId: 'current-affairs', questionText: 'ब्रिक्स (BRICS) में शामिल होने वाले नए सदस्य देशों की संख्या कितनी है?', options: ['4', '5', '6', '10'], correctAnswer: '5', explanation: '1 जनवरी 2024 से 5 नए देश ब्रिक्स में शामिल हुए।', tags: ['International'] },
];

export const CURRENT_AFFAIRS_NEWS = [
  {
    id: 'n1',
    date: '2024-05-20',
    title: 'भारत ने स्वदेशी मिसाइल का सफल परीक्षण किया',
    description: 'रक्षा अनुसंधान एवं विकास संगठन (DRDO) ने आज ओडिशा तट से नई पीढ़ी की मिसाइल का सफल परीक्षण किया।',
    category: 'रक्षा'
  },
  {
    id: 'n2',
    date: '2024-05-19',
    title: 'G20 शिखर सम्मेलन की तैयारी तेज',
    description: 'भारत आगामी G20 सम्मेलन के लिए नई दिल्ली में कड़े सुरक्षा और विकास कार्यों को अंतिम रूप दे रहा है।',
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
