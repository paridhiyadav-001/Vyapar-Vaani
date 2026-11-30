'use strict';

(() => {
  const STORAGE_KEY = 'vyaparvaani_jmt_v1';

  const LANG_META = {
    'hi-IN': {
      htmlLang: 'hi',
      ownerTitle: 'सेठ जी',
      customerTitle: 'प्रिय ग्राहक',
      navHome: '🎙️ होम / बोलो',
      navEnquiry: '📝 ऑर्डर/पूछताछ',
      navReminders: '🔔 याद दिलाना',
      navKhata: '📒 ग्राहक खाता',
      navBill: '🧾 बिल बनाएँ',
      navOrders: 'ऑर्डर',
      navHisab: 'हिसाब',
      navDepot: '🧱 डिपो व FAQ',
      btnGrantVoice: '🎤 माइक / 🔊 आवाज़ चालू करें',
      btnListen: 'सुनें',
      lblSpeakOrType: 'बोलें या लिखें (कोई तय फॉर्मेट ज़रूरी नहीं)',
      btnGo: 'चलाएँ',
      heroTitle: 'बोलकर चलाएँ अपना पूरा व्यापार — बिना टाइप किए',
      heroSubtitle: 'ईंट, रेत, गिट्टी, सीमेंट और सरिया का ऑर्डर, ग्राहक खाता, पक्का बिल और सेठ जी का हिसाब — सब सिर्फ़ आपकी आवाज़ से।',
      mainMicLabel: 'बोलें (माइक दबाएँ)',
      mainMicStatusIdle: 'दबाएँ और अपनी भाषा में बोलें — जैसे: "बिल बनाओ", "ग्राहक खाता दिखाओ", "कल के ऑर्डर सुनाओ"',
      listeningNow: 'सुन रहे हैं... अभी बोलें',
      trustTitle: 'इंदौर के भरोसेमंद साथी:',
      trustList: ['👷 कॉन्ट्रैक्टर्स', '🏗️ ठेकेदार', '🏢 बिल्डर्स', '📐 साइट इंजीनियर्स', '🚛 RMC प्लांट्स', '🏛️ सरकारी कार्य'],
      featKicker: 'स्मार्ट व्यापार सुविधाएँ',
      featTitle: 'हर काम सरल — ग्राहक से लेकर सेठ जी तक',
      feat1Title: 'थोक सप्लाई (Bulk Supply)',
      feat1Desc: 'ईंट, रेत, गिट्टी, सीमेंट व सरिया — बोलकर तुरंत ऑर्डर या भाव पूछें।',
      feat2Title: 'मल्टी-साइट खाता',
      feat2Desc: 'एक ठेकेदार की हर साइट का अलग और साफ़ हिसाब — कभी मिक्स नहीं।',
      feat3Title: 'प्रिंटेड पक्का बिल',
      feat3Desc: 'बोलें और सेकंडों में "|| श्री गणेशाय नमः ||" वाला प्रिंट-रेडी बिल पाएँ।',
      feat4Title: 'कैश / फ़ोनपे / बाकी',
      feat4Desc: 'भाड़ा, नकद, फ़ोनपे और शेष राशि का पूरा पारदर्शी रिकॉर्ड।',
      feat5Title: 'ऑर्डर अपडेट्स व रिमाइंडर',
      feat5Desc: 'कल की डिलीवरी और अधूरे ऑर्डर अपने आप अगले दिन के लिए याद रहें।',
      enqKicker: 'बोलकर ऑर्डर या भाव पूछें',
      enqTitle: 'आवाज़ से ऑर्डर और पूछताछ',
      remKicker: 'ज़रूरी याद दिलाना',
      remTitle: 'कल के ऑर्डर और बाकी (अधूरे) ऑर्डर',
      khataKicker: 'ग्राहक खाता व मल्टी-साइट ब्यौरा',
      khataTitle: 'ग्राहक खाता (हर साइट का अलग हिसाब)',
      billKicker: 'बोलें और पक्का बिल तैयार',
      billTitle: 'वॉइस बिल जनरेटर (बिल बनाएँ)',
      ordersKicker: 'सेठ जी लॉकर • PIN 1234',
      ordersTitle: 'ऑर्डर प्रबंधन (सप्लायर व दुकान से माल)',
      hisabKicker: 'सेठ जी मुनाफ़ा कैलकुलेटर • PIN 1234',
      hisabTitle: 'हिसाब व नेट मुनाफ़ा (1 सेकंड में गणना)',
      depotKicker: 'हमारा डिपो व मटेरियल',
      depotTitle: 'जय माँ ट्रेडर्स — MR-12, सैटेलाइट जंक्शन डिपो',
      resultsTitle: 'ठेकेदार व बिल्डर्स के अनुभव',
      faqTitle: 'अक्सर पूछे जाने वाले सवाल (FAQ)',
      lockHeading: 'यह अनुभाग केवल सेठ जी के लिए है',
      lockDesc: 'प्रिय ग्राहक केवल अपना खाता, पूछताछ और बिल देख सकते हैं। अंदरूनी ऑर्डर देखने के लिए सेठ जी पिन (1234) दर्ज करें।',
      hisabLockDesc: 'खरीद भाव और नेट मुनाफ़ा सिर्फ़ सेठ जी देख और सुन सकते हैं। कृपया पिन (1234) दर्ज करें।',
      btnUnlockSethji: '🔑 सेठ जी पिन से खोलें',
      navReplyOwner: (sec) => `सेठ जी, मैं आपको ${sec} वाले सेक्शन पर ले आया हूँ।`,
      navReplyCustomer: (sec) => `प्रिय ग्राहक, आपके लिए ${sec} सेक्शन खोल दिया गया है।`,
      ownerBlocked: 'यह सेक्शन केवल सेठ जी के लिए सुरक्षित है। कृपया पिन 1234 दर्ज करें।',
      welcomeGreeting: (roleLabel, shop) => `नमस्ते ${roleLabel}! ${shop} में आपका स्वागत है। आप माइक दबाकर बोल सकते हैं।`,
      quickChipsCustomer: [
        { label: '🧾 बिल बनाओ', cmd: 'बिल बनाओ' },
        { label: '📒 ग्राहक खाता दिखाओ', cmd: 'ग्राहक खाता दिखाओ' },
        { label: '🔔 कल के ऑर्डर सुनाओ', cmd: 'कल के ऑर्डर दिखाओ' },
        { label: '🧱 2000 ईंट ऑर्डर करना है', cmd: 'कल सुबह विजयनगर साइट पर 2000 ईंट और 1 ट्रॉली रेत भेजना है फ़ोनपे करेंगे' }
      ],
      quickChipsOwner: [
        { label: '📊 हिसाब पर ले चलो', cmd: 'सेठ जी बोल रहा हूँ, हिसाब वाले पेज पर ले चलो' },
        { label: '🚛 ऑर्डर सेक्शन खोलो', cmd: 'सेठ जी बोल रहा हूँ, ऑर्डर वाले सेक्शन पर ले चलो' },
        { label: '🔔 कल व बाकी ऑर्डर सुनाओ', cmd: 'कल के ऑर्डर और बाकी ऑर्डर बताओ' },
        { label: '🧾 बिल बनाएँ', cmd: 'बिल बनाएँ' }
      ],
      faqs: [
        { q: 'क्या बिना इंटरनेट या बिना टाइप किए भी ऐप चला सकते हैं?', a: 'हाँ! आपका पूरा खाता, ऑर्डर, बिल और हिसाब ब्राउज़र के localStorage में सुरक्षित रहता है और हर बॉक्स के पास बोलने (🎤) व सुनने (🔊) का बटन है।' },
        { q: 'अगर एक ठेकेदार की दो-तीन अलग साइट चल रही हों तो?', a: 'व्यापारवाणी हर साइट (जैसे विजयनगर साइट और राऊ साइट) को एक ही ठेकेदार कार्ड के अंदर अलग-अलग खंडों में दिखाता है ताकि हिसाब कभी न मिले।' },
        { q: 'सेठ जी का हिसाब और मुनाफ़ा ग्राहक को तो नहीं दिखेगा?', a: 'बिल्कुल नहीं! ऑर्डर और हिसाब अनुभाग केवल सेठ जी पिन (1234) से खुलते हैं। प्रिय ग्राहक केवल अपना खाता, पूछताछ और बिल देख सकते हैं।' },
        { q: 'अधूरे (बाकी) ऑर्डर का क्या होता है?', a: 'जो भी सप्लायर ऑर्डर या दुकान डिस्पैच अधूरा रहता है, वह अपने आप "बाकी ऑर्डर" रिमाइंडर सूची में अगले दिन के लिए जुड़ जाता है।' }
      ],
      results: [
        { name: 'रमेश ठेकेदार • विजयनगर व राऊ', quote: 'दोनों साइट का ईंट-रेत का हिसाब अलग रहता है, अब कभी गड़बड़ नहीं होती।' },
        { name: 'अमित बिल्डर्स • स्कीम 140', quote: 'फोन पर ही बोलकर पक्का श्री गणेशाय नमः वाला बिल और भाड़ा मिल जाता है।' },
        { name: 'विकास कंस्ट्रक्शन • MR-12', quote: 'सुबह 7 बजे ही ट्रैक्टर से सही तौल रेत-गिट्टी साइट पर पहुँच जाती है।' }
      ]
    },
    'mr-IN': {
      htmlLang: 'mr',
      ownerTitle: 'शेठजी',
      customerTitle: 'प्रिय ग्राहक',
      navHome: '🎙️ होम / बोला',
      navEnquiry: '📝 ऑर्डर/चौकशी',
      navReminders: '🔔 आठवण',
      navKhata: '📒 ग्राहक खाते',
      navBill: '🧾 बिल बनवा',
      navOrders: 'ऑर्डर',
      navHisab: 'हिशोब',
      navDepot: '🧱 डेपो व FAQ',
      btnGrantVoice: '🎤 माइक / 🔊 आवाज सुरू करा',
      btnListen: 'ऐका',
      lblSpeakOrType: 'बोला किंवा लिहा (ठराविक फॉरमॅटची गरज नाही)',
      btnGo: 'चालवा',
      heroTitle: 'बोलून चालवा तुमचा संपूर्ण व्यापार — टाइप न करता',
      heroSubtitle: 'वीट, वाळू, खडी, सिमेंट आणि सळईची ऑर्डर, ग्राहक खाते, पक्के बिल आणि शेठजींचा हिशोब — सर्व फक्त आवाजाने.',
      mainMicLabel: 'बोला (माइक दाबा)',
      mainMicStatusIdle: 'दाबा आणि मराठीत बोला — जसे: "बिल बनवा", "ग्राहक खाते दाखवा"',
      listeningNow: 'ऐकत आहोत... आता बोला',
      trustTitle: 'इंदूरचे विश्वासू भागीदार:',
      trustList: ['👷 कॉन्ट्रॅक्टर्स', '🏗️ ठेकेदार', '🏢 बिल्डर्स', '📐 साइट इंजिनिअर्स', '🚛 RMC प्लांट्स', '🏛️ सरकारी कामे'],
      featKicker: 'स्मार्ट व्यापार सुविधा',
      featTitle: 'प्रत्येक काम सोपे — ग्राहकापासून शेठजींपर्यंत',
      feat1Title: 'थोक सप्लाय',
      feat1Desc: 'वीट, वाळू, खडी, सिमेंट आणि सळई — बोलून लगेच ऑर्डर करा.',
      feat2Title: 'मल्टी-साइट खाते',
      feat2Desc: 'एका ठेकेदाराच्या प्रत्येक साइटचा वेगळा आणि स्पष्ट हिशोब.',
      feat3Title: 'प्रिंटेड पक्के बिल',
      feat3Desc: 'बोला आणि काही सेकंदात प्रिंट-रेडी बिल मिळवा.',
      feat4Title: 'कॅश / फोनपे / बाकी',
      feat4Desc: 'भाडे, रोख, फोनपे आणि बाकी रकमेची पूर्ण नोंद.',
      feat5Title: 'ऑर्डर अपडेट्स',
      feat5Desc: 'उद्याच्या ऑर्डर आणि अपूर्ण ऑर्डर आपोआप लक्षात राहतात.',
      enqKicker: 'बोलून ऑर्डर किंवा भाव विचारा',
      enqTitle: 'आवाजातून ऑर्डर आणि चौकशी',
      remKicker: 'महत्त्वाची आठवण',
      remTitle: 'उद्याच्या ऑर्डर आणि बाकी ऑर्डर',
      khataKicker: 'ग्राहक खाते व मल्टी-साइट तपशील',
      khataTitle: 'ग्राहक खाते (प्रत्येक साइटचा वेगळा हिशोब)',
      billKicker: 'बोला आणि पक्के बिल तयार',
      billTitle: 'व्हॉइस बिल जनरेटर (बिल बनवा)',
      ordersKicker: 'शेठजी लॉकर • PIN 1234',
      ordersTitle: 'ऑर्डर व्यवस्थापन',
      hisabKicker: 'शेठजी नफा कॅल्क्युलेटर • PIN 1234',
      hisabTitle: 'हिशोब व निव्वळ नफा',
      depotKicker: 'आमचा डेपो व साहित्य',
      depotTitle: 'जय माँ ट्रेडर्स — MR-12, इंदूर डेपो',
      resultsTitle: 'ठेकेदार व बिल्डर्सचे अनुभव',
      faqTitle: 'नेहमी विचारले जाणारे प्रश्न',
      lockHeading: 'हा विभाग फक्त शेठजींसाठी आहे',
      lockDesc: 'अंतर्गत ऑर्डर पाहण्यासाठी कृपया शेठजी पिन (1234) टाका.',
      hisabLockDesc: 'खरेदी किंमत आणि निव्वळ नफा फक्त शेठजी पाहू शकतात. पिन (1234) टाका.',
      btnUnlockSethji: '🔑 शेठजी पिनने उघडा',
      navReplyOwner: (sec) => `शेठजी, मी तुम्हाला ${sec} विभागात आणले आहे.`,
      navReplyCustomer: (sec) => `प्रिय ग्राहक, तुमच्यासाठी ${sec} विभाग उघडला आहे.`,
      ownerBlocked: 'हा विभाग फक्त शेठजींसाठी सुरक्षित आहे. कृपया पिन 1234 टाका.',
      welcomeGreeting: (roleLabel, shop) => `नमस्कार ${roleLabel}! ${shop} मध्ये तुमचे स्वागत आहे.`
    },
    'te-IN': {
      htmlLang: 'te',
      ownerTitle: 'సేఠ్ జీ',
      customerTitle: 'ప్రియమైన కస్టమర్',
      navHome: '🎙️ హోమ్ / మాట్లాడండి',
      navEnquiry: '📝 ఆర్డర్ / విచారణ',
      navReminders: '🔔 రిమైండర్లు',
      navKhata: '📒 ఖాతా',
      navBill: '🧾 బిల్ చేయండి',
      navOrders: 'ఆర్డర్లు',
      navHisab: 'హిసాబ్',
      navDepot: '🧱 డిపో & FAQ',
      btnGrantVoice: '🎤 మైక్ / 🔊 స్పీకర్ అనుమతి',
      btnListen: 'వినండి',
      lblSpeakOrType: 'మాట్లాడండి లేదా టైప్ చేయండి',
      btnGo: 'నడపండి',
      heroTitle: 'టైప్ చేయకుండా మీ వ్యాపారాన్ని గొంతుతో నడపండి',
      heroSubtitle: 'ఇటుకలు, ఇసుక, కంకర, సిమెంట్ ఆర్డర్లు, కస్టమర్ ఖాతా, బిల్లు మరియు సేఠ్ జీ లాభం — అన్నీ మీ మాటతోనే.',
      mainMicLabel: 'మాట్లాడండి (మైక్ నొక్కండి)',
      mainMicStatusIdle: 'నొక్కి తెలుగులో మాట్లాడండి — ఉదా: "బిల్ చేయండి", "ఖాతా చూపించు"',
      listeningNow: 'వింటున్నాము... మాట్లాడండి',
      trustTitle: 'ఇండోర్ విశ్వసనీయ భాగస్వాములు:',
      trustList: ['👷 కాంట్రాక్టర్లు', '🏗️ థేకేదార్లు', '🏢 బిల్డర్లు', '📐 సైట్ ఇంజనీర్లు', '🚛 RMC ప్లాంట్లు', '🏛️ ప్రభుత్వ పనులు'],
      featKicker: 'స్మార్ట్ వ్యాపార సదుపాయాలు',
      featTitle: 'ప్రతి పని సులభం',
      enqKicker: 'మాట్లాడి ఆర్డర్ చేయండి',
      enqTitle: 'వాయిస్ ఆర్డర్ మరియు విచారణ',
      remKicker: 'ముఖ్యమైన రిమైండర్లు',
      remTitle: 'రేపటి ఆర్డర్లు మరియు పెండింగ్ ఆర్డర్లు',
      khataKicker: 'కస్టమర్ ఖాతా (మల్టీ-సైట్)',
      khataTitle: 'కస్టమర్ ఖాతా (ప్రతి సైట్ వేరుగా)',
      billKicker: 'మాట్లాడి బిల్ తయారు చేయండి',
      billTitle: 'వాయిస్ బిల్ జనరేటర్',
      ordersKicker: 'సేఠ్ జీ లాకర్ • PIN 1234',
      ordersTitle: 'ఆర్డర్ల నిర్వహణ',
      hisabKicker: 'సేఠ్ జీ లాభం • PIN 1234',
      hisabTitle: 'హిసాబ్ మరియు నికర లాభం',
      depotKicker: 'మా డిపో',
      depotTitle: 'జై మా ట్రేడర్స్ — MR-12, ఇండోర్',
      resultsTitle: 'కాంట్రాక్టర్ల అనుభవాలు',
      faqTitle: 'తరచుగా అడిగే ప్రశ్నలు',
      lockHeading: 'ఈ విభాగం సేఠ్ జీ కోసం మాత్రమే',
      lockDesc: 'దయచేసి సేఠ్ జీ పిన్ (1234) నమోదు చేయండి.',
      hisabLockDesc: 'కొనుగోలు ధర మరియు లాభం సేఠ్ జీ మాత్రమే చూడగలరు. పిన్ (1234) నమోదు చేయండి.',
      btnUnlockSethji: '🔑 సేఠ్ జీ పిన్‌తో తెరవండి',
      navReplyOwner: (sec) => `సేఠ్ జీ, మిమ్మల్ని ${sec} విభాగానికి తీసుకువచ్చాను.`,
      navReplyCustomer: (sec) => `ప్రియమైన కస్టమర్, ${sec} విభాగం తెరవబడింది.`,
      ownerBlocked: 'ఈ విభాగం సేఠ్ జీ కోసం మాత్రమే. దయచేసి పిన్ 1234 నమోదు చేయండి.',
      welcomeGreeting: (roleLabel, shop) => `నమస్కారం ${roleLabel}! ${shop} కు స్వాగతం.`
    },
    'ta-IN': {
      htmlLang: 'ta',
      ownerTitle: 'சேட் ஜி',
      customerTitle: 'அன்பான வாடிக்கையாளர்',
      navHome: '🎙️ முகப்பு / பேசு',
      navEnquiry: '📝 ஆர்டர் / விசாரணை',
      navReminders: '🔔 நினைவூட்டல்',
      navKhata: '📒 வாடிக்கையாளர் கணக்கு',
      navBill: '🧾 பில் உருவாக்கு',
      navOrders: 'ஆர்டர்கள்',
      navHisab: 'கணக்கு (Hisab)',
      navDepot: '🧱 டிப்போ & FAQ',
      btnGrantVoice: '🎤 மைக் / 🔊 ஒலி அனுமதி',
      btnListen: 'கேள்',
      lblSpeakOrType: 'பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்',
      btnGo: 'இயக்கு',
      heroTitle: 'தட்டச்சு செய்யாமல் குரல் மூலம் வியாபாரம் நடத்துங்கள்',
      heroSubtitle: 'செங்கல், மணல், ஜல்லி, சிமெண்ட் ஆர்டர், கணக்கு, பில் மற்றும் சேட் ஜி லாபம் — அனைத்தும் உங்கள் குரலில்.',
      mainMicLabel: 'பேசுங்கள் (மைக் அழுத்தவும்)',
      mainMicStatusIdle: 'அழுத்தி தமிழில் பேசுங்கள் — எ.கா: "பில் போடு", "கணக்கு காட்டு"',
      listeningNow: 'கேட்கிறது... பேசுங்கள்',
      trustTitle: 'நம்பகமான கூட்டாளர்கள்:',
      trustList: ['👷 ஒப்பந்ததாரர்கள்', '🏗️ தேகேதார்கள்', '🏢 பில்டர்கள்', '📐 தள பொறியாளர்கள்', '🚛 RMC பிளாண்ட்கள்', '🏛️ அரசு பணிகள்'],
      enqTitle: 'குரல் ஆர்டர் & விசாரணை',
      remTitle: 'நாளைய ஆர்டர்கள் & நிலுவை ஆர்டர்கள்',
      khataTitle: 'வாடிக்கையாளர் கணக்கு (தளம் வாரியாக)',
      billTitle: 'குரல் பில் உருவாக்கி',
      ordersTitle: 'ஆர்டர் மேலாண்மை',
      hisabTitle: 'ஹிசாப் மற்றும் நிகர லாபம்',
      depotTitle: 'ஜெய் மா டிரேடர்ஸ் — MR-12, இந்தூர்',
      lockHeading: 'இந்த பகுதி சேட் ஜி-க்கு மட்டுமே',
      btnUnlockSethji: '🔑 சேட் ஜி PIN (1234) மூலம் திற',
      navReplyOwner: (sec) => `சேட் ஜி, ${sec} பகுதிக்கு அழைத்து வந்துவிட்டேன்.`,
      navReplyCustomer: (sec) => `அன்பான வாடிக்கையாளர், ${sec} பகுதி திறக்கப்பட்டது.`,
      ownerBlocked: 'இந்த பகுதி சேட் ஜி-க்கு மட்டுமே. தயவுசெய்து PIN 1234 உள்ளிடவும்.',
      welcomeGreeting: (roleLabel, shop) => `வணக்கம் ${roleLabel}! ${shop}-க்கு வரவேற்கிறோம்.`
    },
    'gu-IN': {
      htmlLang: 'gu',
      ownerTitle: 'સેઠ જી',
      customerTitle: 'પ્રિય ગ્રાહક',
      navHome: '🎙️ હોમ / બોલો',
      navEnquiry: '📝 ઓર્ડર/પૂછપરછ',
      navReminders: '🔔 રિમાઇન્ડર',
      navKhata: '📒 ગ્રાહક ખાતું',
      navBill: '🧾 બિલ બનાવો',
      navOrders: 'ઓર્ડર',
      navHisab: 'હિસાબ',
      navDepot: '🧱 ડેપો અને FAQ',
      btnGrantVoice: '🎤 માઇક / 🔊 અવાજ ચાલુ કરો',
      btnListen: 'સાંભળો',
      lblSpeakOrType: 'બોલો અથવા લખો (કોઈ ચોક્કસ ફોર્મેટ જરૂરી નથી)',
      btnGo: 'ચલાવો',
      heroTitle: 'ટાઇપ કર્યા વગર અવાજથી ચલાવો તમારો આખો વેપાર',
      heroSubtitle: 'ઈંટ, રેતી, કપચી, સિમેન્ટ અને સળિયાનો ઓર્ડર, ગ્રાહક ખાતું, પાકું બિલ અને સેઠ જીનો હિસાબ — બધું જ અવાજથી.',
      mainMicLabel: 'બોલો (માઇક દબાવો)',
      mainMicStatusIdle: 'દબાવો અને ગુજરાતીમાં બોલો — જેમ કે: "બિલ બનાવો", "ખાતું બતાવો"',
      listeningNow: 'સાંભળી રહ્યા છીએ... હવે બોલો',
      trustTitle: 'ઇન્દોરના વિશ્વાસુ સાથીદારો:',
      trustList: ['👷 કોન્ટ્રાક્ટર્સ', '🏗️ ઠેકેદાર', '🏢 બિલ્ડર્સ', '📐 સાઇટ એન્જિનિયર્સ', '🚛 RMC પ્લાન્ટ્સ', '🏛️ સરકારી કામ'],
      enqTitle: 'અવાજથી ઓર્ડર અને પૂછપરછ',
      remTitle: 'આવતીકાલના ઓર્ડર અને બાકી ઓર્ડર',
      khataTitle: 'ગ્રાહક ખાતું (દરેક સાઇટનો અલગ હિસાબ)',
      billTitle: 'વોઇસ બિલ જનરેટર (બિલ બનાવો)',
      ordersTitle: 'ઓર્ડર મેનેજમેન્ટ',
      hisabTitle: 'હિસાબ અને ચોખ્ખો નફો',
      depotTitle: 'જય મા ટ્રેડર્સ — MR-12, ઇન્દોર ડેપો',
      lockHeading: 'આ વિભાગ ફક્ત સેઠ જી માટે છે',
      btnUnlockSethji: '🔑 સેઠ જી PIN (1234) થી ખોલો',
      navReplyOwner: (sec) => `સેઠ જી, હું તમને ${sec} વિભાગ પર લઈ આવ્યો છું.`,
      navReplyCustomer: (sec) => `પ્રિય ગ્રાહક, તમારા માટે ${sec} વિભાગ ખોલ્યો છે.`,
      ownerBlocked: 'આ વિભાગ ફક્ત સેઠ જી માટે સુરક્ષિત છે. કૃપા કરીને પિન 1234 દાખલ કરો.',
      welcomeGreeting: (roleLabel, shop) => `નમસ્તે ${roleLabel}! ${shop} માં તમારું સ્વાગત છે.`
    },
    'en-IN': {
      htmlLang: 'en',
      ownerTitle: 'Seth ji',
      customerTitle: 'Dear Customer',
      navHome: '🎙️ Home / Speak',
      navEnquiry: '📝 Order & Enquiry',
      navReminders: '🔔 Reminders',
      navKhata: '📒 Customer Khata',
      navBill: '🧾 Generate Bill',
      navOrders: 'Orders',
      navHisab: 'Hisab',
      navDepot: '🧱 Depot & FAQ',
      btnGrantVoice: '🎤 Enable Mic & 🔊 Voice',
      btnListen: 'Listen',
      lblSpeakOrType: 'Speak or Type (No rigid sentence format needed)',
      btnGo: 'Run',
      heroTitle: 'Run Your Entire Building Material Trade by Voice',
      heroSubtitle: 'Bricks, Sand, Aggregate, Cement & Steel orders, multi-site customer khata, printed bills, and Seth ji profit tracking — hands-free.',
      mainMicLabel: 'Tap & Speak',
      mainMicStatusIdle: 'Tap and speak naturally — e.g. "Make a bill", "Open customer khata", "Tomorrow orders"',
      listeningNow: 'Listening... speak naturally',
      trustTitle: 'Trusted across Indore by:',
      trustList: ['👷 Contractors', '🏗️ Thekedars', '🏢 Builders', '📐 Site Engineers', '🚛 RMC Plants', '🏛️ Government Works'],
      featKicker: 'Built for Real Trade',
      featTitle: 'Simple for Every Site — From Customer to Seth ji',
      feat1Title: 'Bulk Supply',
      feat1Desc: 'Bricks, Narmada sand, gitti, cement & steel — place orders or check rates by voice.',
      feat2Title: 'Multi-Site Khata',
      feat2Desc: 'Every site of a contractor stays cleanly separated under one contractor header.',
      feat3Title: 'Printed Bills',
      feat3Desc: 'Speak details and generate a print-ready "|| श्री गणेशाय नमः ||" bill in seconds.',
      feat4Title: 'Cash / PhonePe / Baaki',
      feat4Desc: 'Clear tracking of transport bhada, cash, PhonePe, and pending balance.',
      feat5Title: 'Order Updates & Reminders',
      feat5Desc: 'Tomorrow’s scheduled deliveries and pending orders automatically carry forward.',
      enqKicker: 'Voice Order & Rate Enquiry',
      enqTitle: 'Voice-First Order & Enquiry',
      remKicker: 'Important Reminders',
      remTitle: 'Tomorrow’s Orders & Pending (Carry-Forward) Orders',
      khataKicker: 'Customer Multi-Site Ledger',
      khataTitle: 'Customer Khata (Separate Sub-Sections Per Site)',
      billKicker: 'Speak & Print Bill',
      billTitle: 'Voice Bill Generator',
      ordersKicker: 'Seth ji Locker • PIN 1234',
      ordersTitle: 'Internal Orders (Supplier & Shop Dispatch)',
      hisabKicker: 'Seth ji Profit Calculator • PIN 1234',
      hisabTitle: 'Hisab & Net Profit (Under 1 Second)',
      depotKicker: 'Our Depot & Materials',
      depotTitle: 'Jai Maa Traders — MR-12, Satellite Junction Depot',
      resultsTitle: 'Contractor & Builder Results',
      faqTitle: 'Frequently Asked Questions',
      lockHeading: 'Owner-Only Section (Seth ji)',
      lockDesc: 'Dear Customer has access to Khata, Enquiry, Reminders, and Bills. Enter Seth ji PIN (1234) to unlock internal orders.',
      hisabLockDesc: 'Purchase cost and net profit are restricted to Seth ji. Enter PIN (1234) to unlock.',
      btnUnlockSethji: '🔑 Unlock with Seth ji PIN',
      navReplyOwner: (sec) => `Seth ji, I have brought you to the ${sec} section.`,
      navReplyCustomer: (sec) => `Dear Customer, I have opened the ${sec} section for you.`,
      ownerBlocked: 'This section is restricted to Seth ji only. Please enter PIN 1234 to unlock.',
      welcomeGreeting: (roleLabel, shop) => `Namaste ${roleLabel}! Welcome to ${shop}. Tap the mic anytime to speak.`
    }
  };

  function getDefaultState() {
    return {
      language: 'hi-IN',
      role: 'customer',
      permissions: {
        mic: 'prompt',
        speaker: 'ready',
        autoSpeak: true,
        promptedOnce: false
      },
      shop: {
        name: 'जय माँ ट्रेडर्स',
        proprietor: 'Arjun Singh Yadav',
        address: 'C-30, Satellite Junction main road, पानी की टंकी के पास, MR-12, Indore',
        phone1: '7694816333',
        phone2: '9340225316',
        ownerPin: '1234'
      },
      customers: [
        {
          id: 'cust-ramesh',
          name: 'रमेश ठेकेदार',
          location: 'इंदौर',
          sites: [
            {
              id: 'site-vijaynagar',
              siteName: 'विजयनगर साइट',
              items: [
                { id: 'itm-1', desc: '2000 ईंट', amount: 14000 },
                { id: 'itm-2', desc: '1 ट्रॉली रेत 3 रिप', amount: 4500 }
              ],
              bhada: 600,
              cash: 5000,
              phonePe: 6000,
              replies: [
                { id: 'rep-1', author: 'प्रिय ग्राहक', text: 'सुबह 9 बजे एक और ट्रॉली गिट्टी भेज देना।', time: 'कल 06:30 PM' }
              ]
            },
            {
              id: 'site-rau',
              siteName: 'राऊ साइट',
              items: [
                { id: 'itm-3', desc: '60 बोरी UltraTech सीमेंट', amount: 22800 }
              ],
              bhada: 500,
              cash: 10000,
              phonePe: 5000,
              replies: [
                { id: 'rep-2', author: 'सेठ जी', text: 'बाकी राशि शुक्रवार को क्लियर होगी।', time: 'आज 11:00 AM' }
              ]
            }
          ]
        },
        {
          id: 'cust-amit',
          name: 'अमित बिल्डर्स',
          location: 'पीपल्याहाना, इंदौर',
          sites: [
            {
              id: 'site-scheme140',
              siteName: 'स्कीम 140 प्रोजेक्ट',
              items: [
                { id: 'itm-4', desc: '1 डंपर 20mm गिट्टी', amount: 16500 },
                { id: 'itm-5', desc: '100 बोरी JK Super सीमेंट', amount: 37500 }
              ],
              bhada: 900,
              cash: 15000,
              phonePe: 25000,
              replies: []
            }
          ]
        }
      ],
      reminders: [
        {
          id: 'rem-1',
          type: 'tomorrow',
          title: '2000 ईंट व 50 बोरी सीमेंट डिलीवरी',
          party: 'रमेश ठेकेदार - विजयनगर साइट',
          note: 'सुबह 8:30 बजे ट्रैक्टर से, भाड़ा 600',
          done: false
        },
        {
          id: 'rem-2',
          type: 'pending',
          title: '1 ट्रॉली मुरम (बाकी ऑर्डर)',
          party: 'विकास कंस्ट्रक्शन - MR-12',
          note: 'कल समय कम होने से बाकी रहा — आज/कल पहले भेजना है',
          done: false
        }
      ],
      enquiries: [
        {
          id: 'enq-1',
          name: 'सुरेश पाटीदार',
          phone: '9826044551',
          site: 'बायपास रोड, इंदौर',
          items: '3000 लाल ईंट, 1 ट्रॉली नर्मदा रेत',
          note: 'कल सुबह डिलीवरी, फ़ोनपे भुगतान',
          createdAt: 'आज 04:15 PM'
        }
      ],
      supplierOrders: [
        {
          id: 'sup-1',
          supplierName: 'नर्मदा मिनरल्स सप्लायर्स',
          maalType: 'नर्मदा रेत (3 रिप)',
          gaadiNoSize: 'MP09-HH-4421 (12 चक्का)',
          dateTime: 'आज 03:20 PM',
          gaadiCount: '1 गाड़ी',
          forWhom: 'दुकान स्टॉक व रमेश साइट',
          driverName: 'राजू यादव',
          driverPhone: '9826011223',
          paid: 18000,
          due: 4500,
          payMode: 'PhonePe',
          status: 'pending',
          extra: 'काँटा पर्ची जमा, कल 1 गाड़ी और आने वाली है'
        }
      ],
      dispatchOrders: [
        {
          id: 'disp-1',
          dateTime: 'आज 11:45 AM',
          byWhom: 'सोनू (दुकान ट्रैक्टर)',
          toWhom: 'रमेश ठेकेदार - विजयनगर साइट',
          maal: '2000 ईंट + 1 ट्रॉली रेत',
          bhada: 600,
          totalAmount: 18500,
          received: 11000,
          status: 'completed',
          extra: 'कैश 5000 + फ़ोनपे 6000 प्राप्त'
        },
        {
          id: 'disp-2',
          dateTime: 'आज 05:10 PM',
          byWhom: 'महेश (लोडर)',
          toWhom: 'अमित बिल्डर्स - स्कीम 140',
          maal: '40 बोरी UltraTech सीमेंट (बाकी अनलोडिंग)',
          bhada: 400,
          totalAmount: 15600,
          received: 10000,
          status: 'pending',
          extra: 'कल सुबह 20 बोरी और पहुँचाना बाकी है'
        }
      ],
      hisabRecords: [
        {
          id: 'his-1',
          customerName: 'रमेश ठेकेदार (विजयनगर)',
          soldAmount: 38000,
          costAmount: 33200,
          bhada: 900,
          netProfit: 3900,
          time: 'आज 06:00 PM'
        },
        {
          id: 'his-2',
          customerName: 'अमित बिल्डर्स (स्कीम 140)',
          soldAmount: 54000,
          costAmount: 48400,
          bhada: 900,
          netProfit: 4700,
          time: 'कल 07:15 PM'
        }
      ],
      billDraft: {
        billNo: 101,
        customerName: 'रमेश ठेकेदार',
        location: 'इंदौर',
        site: 'विजयनगर साइट',
        items: [
          { desc: 'लाल ईंट (अव्वल)', qty: 2000, rate: 7 },
          { desc: 'नर्मदा रेत (3 रिप ट्रॉली)', qty: 1, rate: 4500 }
        ],
        bhada: 600,
        discount: 200,
        cash: 5000,
        phonePe: 6000
      }
    };
  }

  let state = loadState();
  let activeRecognition = null;
  let pendingPinTargetSection = null;
  let pendingOwnerVoiceNav = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const def = getDefaultState();
      return {
        ...def,
        ...parsed,
        permissions: { ...def.permissions, ...(parsed.permissions || {}) },
        shop: { ...def.shop, ...(parsed.shop || {}) },
        billDraft: { ...def.billDraft, ...(parsed.billDraft || {}) }
      };
    } catch {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('localStorage save failed:', err);
    }
  }

  function t(key) {
    const pack = LANG_META[state.language] || LANG_META['hi-IN'];
    return pack[key] !== undefined ? pack[key] : (LANG_META['hi-IN'][key] || '');
  }

  function roleDisplayName() {
    return state.role === 'owner' ? t('ownerTitle') : t('customerTitle');
  }

  function formatINR(num) {
    const n = Number(num) || 0;
    return `₹ ${n.toLocaleString('en-IN')}`;
  }

  function nowLabel() {
    const d = new Date();
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function showToast(msg) {
    const el = document.getElementById('toastBanner');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 3600);
  }

  // ==================== SPEECH SYNTHESIS (LISTEN 🔊) ====================
  const ttsState = {
    voices: [],
    voicesLoaded: false,
    unlocked: false,
    activeUtterance: null,
    speakTimer: null,
    noVoiceNotified: false
  };

  function loadSpeechVoices() {
    if (!('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length > 0) {
      ttsState.voices = list;
      ttsState.voicesLoaded = true;
      if (state.permissions.speaker === 'no-voice' || state.permissions.speaker === 'prompt') {
        state.permissions.speaker = 'granted';
      }
    }
    return ttsState.voices;
  }

  function unlockSpeechSynthesis() {
    if (!('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    try {
      if (synth.paused) synth.resume();
      loadSpeechVoices();
      if (!ttsState.unlocked && !synth.speaking && !synth.pending) {
        const silent = new SpeechSynthesisUtterance(' ');
        silent.volume = 0;
        silent.rate = 10;
        synth.speak(silent);
        ttsState.unlocked = true;
      }
    } catch {
      // Ignore unlock errors on restricted environments
    }
  }

  function pickBestVoice(targetLang, preferLocalOnly = false) {
    const voices = loadSpeechVoices();
    const pool = preferLocalOnly ? voices.filter((v) => v.localService) : voices;
    const list = pool.length ? pool : voices;
    if (!list.length) {
      return { voice: null, usedLang: targetLang, fallbackType: 'none' };
    }

    const req = (targetLang || 'hi-IN').toLowerCase();
    const prefix = req.split('-')[0];

    const byQuality = (a, b) => {
      const score = (v) => (v.localService ? 2 : 0) + (/natural|google|microsoft|neural/i.test(v.name) ? 1 : 0);
      return score(b) - score(a);
    };

    const exact = list.filter((v) => v.lang.toLowerCase() === req).sort(byQuality)[0];
    if (exact) return { voice: exact, usedLang: exact.lang, fallbackType: 'exact' };

    const samePrefix = list.filter((v) => v.lang.toLowerCase().startsWith(prefix + '-') || v.lang.toLowerCase() === prefix).sort(byQuality)[0];
    if (samePrefix) return { voice: samePrefix, usedLang: samePrefix.lang, fallbackType: 'prefix' };

    if (prefix !== 'hi') {
      const hiVoice = list.filter((v) => v.lang.toLowerCase().startsWith('hi')).sort(byQuality)[0];
      if (hiVoice) return { voice: hiVoice, usedLang: hiVoice.lang, fallbackType: 'hi-fallback' };
    }

    const enInVoice = list.filter((v) => v.lang.toLowerCase() === 'en-in').sort(byQuality)[0];
    if (enInVoice) return { voice: enInVoice, usedLang: enInVoice.lang, fallbackType: 'en-in-fallback' };

    const enAny = list.filter((v) => v.lang.toLowerCase().startsWith('en')).sort(byQuality)[0];
    if (enAny) return { voice: enAny, usedLang: enAny.lang, fallbackType: 'en-fallback' };

    const defVoice = list.find((v) => v.default) || list[0];
    return { voice: defVoice, usedLang: defVoice.lang || targetLang, fallbackType: 'system-default' };
  }

  function prepareSpeechText(rawText, effectiveLang, fallbackType) {
    const rawWithoutEmoji = String(rawText || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/[•|]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!rawWithoutEmoji) return '';

    const hasOriginalLatinWords = /[A-Za-z]{2,}/.test(rawWithoutEmoji);

    let clean = rawWithoutEmoji
      .replace(/₹\s*/g, effectiveLang.startsWith('en') ? ' Rupees ' : ' रुपये ')
      .replace(/\s+/g, ' ')
      .trim();

    // English SAPI voices on Windows cannot pronounce pure non-Latin scripts silently;
    // preserve any numbers/Latin content and add clear spoken English guidance when needed.
    if (effectiveLang.startsWith('en') && (fallbackType === 'en-in-fallback' || fallbackType === 'en-fallback' || fallbackType === 'system-default')) {
      const numbers = clean.match(/\d+(?:\.\d+)?/g);
      if (!hasOriginalLatinWords) {
        const numNote = numbers && numbers.length ? ` Amount or number: ${numbers.join(', ')}.` : '';
        clean = `Selected Indian language voice pack is unavailable on this system; speaking in English fallback.${numNote}`;
      }
    }

    if (clean.length < 4 && /^\d+$/.test(clean)) {
      clean = effectiveLang.startsWith('en') ? `Number ${clean}.` : `संख्या ${clean}.`;
    } else if (!/[.!?।]$/.test(clean)) {
      clean += effectiveLang.startsWith('en') ? '.' : '।';
    }
    return clean;
  }

  function notifyNoVoicePack(reasonMsg) {
    state.permissions.speaker = 'no-voice';
    saveState();
    updatePermissionUI();
    if (!ttsState.noVoiceNotified) {
      ttsState.noVoiceNotified = true;
      showToast(reasonMsg);
    }
  }

  function speakText(text, force = false, retried = false) {
    const raw = String(text || '').trim();
    if (!raw) return;
    if (!force && !state.permissions.autoSpeak) return;

    if (!('speechSynthesis' in window)) {
      state.permissions.speaker = 'unsupported';
      saveState();
      updatePermissionUI();
      showToast(state.language === 'en-IN'
        ? 'Speaker (speechSynthesis) is not supported in this browser.'
        : 'इस ब्राउज़र में बोलकर सुनने की सुविधा (speechSynthesis) उपलब्ध नहीं है।');
      return;
    }

    const synth = window.speechSynthesis;
    try {
      if (synth.paused) synth.resume();

      const targetLang = retried ? 'en-IN' : (state.language || 'hi-IN');
      const picked = pickBestVoice(targetLang, retried);
      const effectiveLang = picked.usedLang || targetLang;
      const prepared = prepareSpeechText(raw, effectiveLang, picked.fallbackType);
      if (!prepared) return;

      const utter = new SpeechSynthesisUtterance(prepared);
      utter.rate = 0.96;
      utter.pitch = 1.0;
      utter.volume = 1.0;

      if (picked.voice) {
        utter.voice = picked.voice;
        utter.lang = picked.voice.lang || effectiveLang;
      } else {
        utter.lang = effectiveLang;
      }

      ttsState.activeUtterance = utter;

      utter.onstart = () => {
        ttsState.unlocked = true;
        state.permissions.speaker = 'granted';
        saveState();
        updatePermissionUI();
      };

      utter.onend = () => {
        if (ttsState.activeUtterance === utter) {
          ttsState.activeUtterance = null;
        }
      };

      utter.onerror = (ev) => {
        const errCode = ev && ev.error ? ev.error : 'unknown';
        if (errCode === 'interrupted' || errCode === 'canceled') return;
        if (ttsState.activeUtterance === utter) {
          ttsState.activeUtterance = null;
        }

        if (!retried) {
          speakText(raw, true, true);
          return;
        }

        if (errCode === 'not-allowed') {
          state.permissions.speaker = 'denied';
          saveState();
          updatePermissionUI();
          showToast(state.language === 'en-IN'
            ? 'Audio playback was blocked by browser autoplay policy. Click any Listen (🔊) button.'
            : 'ब्राउज़र ने ऑटो-आवाज़ रोकी है। सुनने के लिए किसी भी 🔊 Listen बटन को दबाएँ।');
        } else {
          const msg = state.language === 'en-IN'
            ? `No TTS voice pack available (${errCode}). Text mode remains active.`
            : `सिस्टम में इस भाषा का TTS वॉइस पैक उपलब्ध नहीं है (${errCode})। आप स्क्रीन पर पढ़कर काम जारी रख सकते हैं।`;
          notifyNoVoicePack(msg);
        }
      };

      clearTimeout(ttsState.speakTimer);

      const triggerSpeak = () => {
        if (synth.paused) synth.resume();
        synth.speak(utter);
      };

      if (synth.speaking || synth.pending) {
        synth.cancel();
        ttsState.speakTimer = setTimeout(triggerSpeak, 40);
      } else {
        triggerSpeak();
      }

      // If voices haven't populated yet on initial page load, notify gracefully if still empty
      if (loadSpeechVoices().length === 0) {
        const onVoicesReady = () => {
          loadSpeechVoices();
          updatePermissionUI();
        };
        if (typeof synth.addEventListener === 'function') {
          synth.addEventListener('voiceschanged', onVoicesReady, { once: true });
        }
        setTimeout(() => {
          if (loadSpeechVoices().length === 0 && !synth.speaking) {
            const noPackMsg = state.language === 'en-IN'
              ? 'No OS TTS voices detected yet. Enable a Windows/Chrome speech voice to hear audio.'
              : 'डिवाइस में कोई TTS वॉइस पैक नहीं मिला। आवाज़ सुनने के लिए सिस्टम/ब्राउज़र वॉइस पैक चालू करें।';
            notifyNoVoicePack(noPackMsg);
          }
        }, 1200);
      }
    } catch {
      state.permissions.speaker = 'denied';
      saveState();
      updatePermissionUI();
    }
  }

  // ==================== EXPLICIT PERMISSION PROMPT ====================
  async function requestMicAndSpeakerPermissions(openModalIfDenied = false) {
    let micState = 'unsupported';
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((tr) => tr.stop());
        micState = SpeechRec ? 'granted' : 'mic-only-no-sr';
      } catch {
        micState = 'denied';
      }
    } else if (SpeechRec) {
      micState = 'granted';
    }

    state.permissions.mic = micState;
    state.permissions.speaker = 'speechSynthesis' in window ? 'granted' : 'unsupported';
    state.permissions.promptedOnce = true;
    saveState();
    updatePermissionUI();

    if (micState === 'granted') {
      const msg = state.language === 'en-IN'
        ? `${roleDisplayName()}, microphone and speaker are ready!`
        : `${roleDisplayName()}, माइक और स्पीकर चालू हैं। अब आप बोलकर चला सकते हैं।`;
      showToast(msg);
      speakText(msg, true);
    } else if (micState === 'denied') {
      const msg = state.language === 'en-IN'
        ? 'Microphone permission was denied. You can continue smoothly with text inputs.'
        : 'माइक की अनुमति नहीं मिली। आप टाइप करके और बटन दबाकर पूरा ऐप आराम से चला सकते हैं।';
      showToast(msg);
      if (openModalIfDenied) openModal('permissionModal');
    } else {
      const msg = state.language === 'en-IN'
        ? 'Voice recognition works best in Chrome/Edge. Text and Listen controls remain active.'
        : 'वॉइस टाइपिंग Chrome या Edge में सबसे अच्छा चलती है। अभी आप लिखकर और सुनकर चला सकते हैं।';
      showToast(msg);
    }
    return micState;
  }

  function updatePermissionUI() {
    const mic = state.permissions.mic;
    const spk = state.permissions.speaker;
    const micLabelMap = {
      granted: 'अनुमति प्राप्त (Active)',
      denied: 'अनुमति अस्वीकृत (Text Fallback Ready)',
      unsupported: 'ब्राउज़र सपोर्ट नहीं (Text Ready)',
      'mic-only-no-sr': 'माइक ठीक, Speech API अनुपलब्ध',
      prompt: 'अनुमति बाकी'
    };
    const micText = state.language === 'en-IN'
      ? (mic === 'granted' ? 'Granted (Ready)' : mic === 'denied' ? 'Denied (Text Ready)' : mic === 'unsupported' ? 'Unsupported (Text Ready)' : 'Permission Needed')
      : (micLabelMap[mic] || 'जाँच बाकी');

    const spkLabelMap = {
      granted: 'तैयार (Active)',
      ready: 'तैयार',
      'no-voice': 'TTS वॉइस पैक उपलब्ध नहीं (Fallback/Text Mode)',
      denied: 'ऑटो-आवाज़ रुकी (🔊 बटन दबाएँ)',
      unsupported: 'ब्राउज़र सपोर्ट नहीं'
    };
    const spkText = state.language === 'en-IN'
      ? (spk === 'unsupported' ? 'Unsupported' : spk === 'no-voice' ? 'No TTS Voice Pack (Text Mode)' : spk === 'denied' ? 'Click Listen (🔊)' : 'Ready')
      : (spkLabelMap[spk] || 'तैयार');

    const ribbon = document.getElementById('permRibbonText');
    if (ribbon) {
      const voiceInfo = ttsState.voices.length ? ` (${ttsState.voices.length} voices)` : '';
      ribbon.textContent = `🎤 Mic: ${micText} • 🔊 Speaker: ${spkText}${voiceInfo}`;
    }

    const modalMicBadge = document.getElementById('modalMicStatusBadge');
    const modalSpkBadge = document.getElementById('modalSpeakerStatusBadge');
    const setMic = document.getElementById('settingsMicStatus');
    const setSpk = document.getElementById('settingsSpeakerStatus');

    if (modalMicBadge) {
      modalMicBadge.textContent = micText;
      modalMicBadge.className = `status-pill ${mic === 'granted' ? 'ok' : mic === 'denied' ? 'bad' : 'warn'}`;
    }
    if (modalSpkBadge) {
      modalSpkBadge.textContent = spkText;
      modalSpkBadge.className = `status-pill ${spk === 'unsupported' || spk === 'denied' ? 'bad' : spk === 'no-voice' ? 'warn' : 'ok'}`;
    }
    if (setMic) setMic.textContent = micText;
    if (setSpk) setSpk.textContent = spkText;
  }

  // ==================== VOICE RECOGNITION (EVERY INPUT + MAIN MIC) ====================
  function normalizeSpokenNumbers(text) {
    let out = String(text || '').trim();
    const hindiDigits = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };
    out = out.replace(/[०-९]/g, (ch) => hindiDigits[ch] || ch);
    const wordNums = {
      'एक': '1', 'दो': '2', 'तीन': '3', 'चार': '4', 'पांच': '5', 'पाँच': '5',
      'छह': '6', 'सात': '7', 'आठ': '8', 'नौ': '9', 'दस': '10', 'बीस': '20',
      'पचास': '50', 'सौ': '100', 'हजार': '1000', 'हज़ार': '1000',
      'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5',
      'six': '6', 'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10'
    };
    Object.entries(wordNums).forEach(([w, d]) => {
      out = out.replace(new RegExp(`\\b${w}\\b`, 'gi'), d);
    });
    return out;
  }

  async function startSpeechCapture({ onResult, onStatus, buttonEl }) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!state.permissions.promptedOnce) {
      await requestMicAndSpeakerPermissions(false);
    }

    if (!SpeechRec) {
      const msg = state.language === 'en-IN'
        ? 'SpeechRecognition unavailable here. Please type into the box — Listen (🔊) still works!'
        : 'इस ब्राउज़र में लाइव वॉइस टाइपिंग उपलब्ध नहीं है। कृपया बॉक्स में टाइप करें — सुनने (🔊) व बाकी सभी सुविधाएँ चालू हैं।';
      if (onStatus) onStatus(msg);
      showToast(msg);
      return;
    }

    if (activeRecognition) {
      try { activeRecognition.stop(); } catch {}
      activeRecognition = null;
    }

    const rec = new SpeechRec();
    rec.lang = state.language || 'hi-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    activeRecognition = rec;

    if (buttonEl) buttonEl.classList.add('listening');
    if (onStatus) onStatus(t('listeningNow'));

    rec.onresult = (event) => {
      const transcript = (event.results && event.results[0] && event.results[0][0] && event.results[0][0].transcript) || '';
      if (buttonEl) buttonEl.classList.remove('listening');
      activeRecognition = null;
      state.permissions.mic = 'granted';
      saveState();
      updatePermissionUI();
      if (onResult) onResult(transcript.trim());
    };

    rec.onerror = (event) => {
      if (buttonEl) buttonEl.classList.remove('listening');
      activeRecognition = null;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        state.permissions.mic = 'denied';
        saveState();
        updatePermissionUI();
        openModal('permissionModal');
      }
      const errMsg = state.language === 'en-IN'
        ? `Mic stopped (${event.error}). You can type directly.`
        : `माइक रुका (${event.error})। आप सीधे टाइप भी कर सकते हैं।`;
      if (onStatus) onStatus(errMsg);
    };

    rec.onend = () => {
      if (buttonEl) buttonEl.classList.remove('listening');
      activeRecognition = null;
    };

    try {
      rec.start();
    } catch {
      if (buttonEl) buttonEl.classList.remove('listening');
      activeRecognition = null;
    }
  }

  function dictateIntoInput(inputEl, buttonEl) {
    if (!inputEl) return;
    startSpeechCapture({
      buttonEl,
      onStatus: (s) => showToast(s),
      onResult: (transcript) => {
        const normalized = normalizeSpokenNumbers(transcript);
        if (inputEl.type === 'number') {
          const digitsMatch = normalized.replace(/,/g, '').match(/\d+(\.\d+)?/);
          inputEl.value = digitsMatch ? digitsMatch[0] : '';
        } else if (inputEl.id === 'pinInput') {
          const pinDigits = normalized.replace(/\D/g, '');
          inputEl.value = pinDigits || normalized;
        } else {
          inputEl.value = transcript;
        }
        inputEl.dispatchEvent(new Event('input', { bubbles: true }));
        inputEl.focus();
        showToast(`🎤 "${transcript}"`);
      }
    });
  }

  // ==================== SLIDING NAVIGATION & STRICT ROLE ACCESS ====================
  function slideToSection(sectionId, spokenOverride = null) {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const isOwnerOnly = target.classList.contains('owner-section');
    if (isOwnerOnly && state.role !== 'owner') {
      pendingPinTargetSection = sectionId;
      const blockedMsg = t('ownerBlocked');
      setHeroReply(blockedMsg);
      speakText(blockedMsg, true);
      openModal('pinModal');
      return;
    }

    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.slideTarget === sectionId);
    });

    target.classList.remove('section-flash');
    void target.offsetWidth;
    target.classList.add('section-flash');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    const sectionNames = {
      'sec-hero': state.language === 'en-IN' ? 'Home' : 'होम',
      'sec-enquiry': state.language === 'en-IN' ? 'Order & Enquiry' : 'ऑर्डर और पूछताछ',
      'sec-reminders': state.language === 'en-IN' ? 'Reminders' : 'रिमाइंडर',
      'sec-customers': state.language === 'en-IN' ? 'Customer Khata' : 'ग्राहक खाता',
      'sec-bill': state.language === 'en-IN' ? 'Bill Generator' : 'बिल जनरेटर',
      'sec-orders': state.language === 'en-IN' ? 'Orders' : 'ऑर्डर',
      'sec-hisab': state.language === 'en-IN' ? 'Hisab' : 'हिसाब',
      'sec-depot': state.language === 'en-IN' ? 'Depot & FAQ' : 'डिपो व FAQ'
    };

    const label = sectionNames[sectionId] || sectionId;
    const msg = spokenOverride || (state.role === 'owner' ? t('navReplyOwner')(label) : t('navReplyCustomer')(label));
    setHeroReply(msg);
    speakText(msg);
  }

  function setHeroReply(text) {
    const el = document.getElementById('heroReplyText');
    if (el) el.textContent = text;
  }

  // ==================== ZERO-FORMAT NATURAL VOICE PARSERS ====================
  function extractMoneyAfterKeywords(text, keywords) {
    const norm = normalizeSpokenNumbers(text).replace(/,/g, '');
    for (const kw of keywords) {
      const re1 = new RegExp(`(?:${kw})\\s*(?:rs|rupees|रुपये|₹|:|-)?\\s*(\\d+(?:\\.\\d+)?)`, 'i');
      const m1 = norm.match(re1);
      if (m1) return Number(m1[1]);
      const re2 = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(?:rs|rupees|रुपये|₹)?\\s*(?:${kw})`, 'i');
      const m2 = norm.match(re2);
      if (m2) return Number(m2[1]);
    }
    return null;
  }

  function extractCustomerAndSite(text) {
    const norm = normalizeSpokenNumbers(text);
    let name = '';
    let site = '';
    let location = '';

    const siteMatch = norm.match(/([A-Za-z0-9\u0900-\u097F\s-]{2,28})\s*(?:साइट|site|प्रोजेक्ट|project)/i)
      || norm.match(/(?:साइट|site)\s*[:\-]?\s*([A-Za-z0-9\u0900-\u097F\s-]{2,26})/i);
    if (siteMatch) site = siteMatch[1].trim();

    const locMatch = norm.match(/(?:स्थान|location|शहर|city)\s*[:\-]?\s*([A-Za-z0-9\u0900-\u097F\s-]{2,24})/i);
    if (locMatch) location = locMatch[1].trim();

    const nameMatch = norm.match(/(?:मैं|मेरा नाम|ग्राहक|पार्टी|ठेकेदार|for|customer)\s+([A-Za-z\u0900-\u097F\s]{2,28}?)(?=\s+(?:बोल|को|की|का|के|साइट|site|स्थान|पर|,|\d|$))/i);
    if (nameMatch) {
      name = nameMatch[1].trim();
    } else {
      const firstSegment = norm.split(/[,|\d]|साइट|site|को|की|के|स्थान/i)[0].trim();
      if (firstSegment && firstSegment.length >= 2 && firstSegment.length <= 32 && !/^\d+$/.test(firstSegment)) {
        name = firstSegment;
      }
    }

    return { name, site, location };
  }

  function extractMaterialPhrase(text) {
    const norm = normalizeSpokenNumbers(text);
    const matPatterns = norm.match(/\d+(?:\.\d+)?\s*(?:बोरी|बोरा|ट्रॉली|ट्रोली|डंपर|गाड़ी|टन|रिप|नग|bags?|trolley|dumper|ton|pieces?)?\s*(?:ईंट|ईंटें|रेत|रेती|गिट्टी|सीमेंट|सरिया|मुरम|bricks?|sand|ret|gitti|cement|saria|muram)(?:\s*\d+\s*रिप)?/gi);
    if (matPatterns && matPatterns.length) {
      return matPatterns.join(', ').trim();
    }
    return '';
  }

  // Main Voice Command & Navigation Handler
  function handleMainVoiceCommand(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;
    const lower = text.toLowerCase();

    const asksHisab = /(हिसाब|मुनाफा|मुनाफ़ा|hisab|profit|hisaab|margin|हिशोब|హిసాబ్|நிகர லாபம்|હિસાબ)/i.test(lower);
    const asksOrders = /(सप्लायर|डिस्पैच|दुकान से माल|internal order|orders section|ऑर्डर पेज|ऑर्डर वाले|ऑर्डर सेक्शन)/i.test(lower);
    const asksBill = /(बिल बना|bill|पर्चा|रसीद|invoice|बिल्ल|బిల్|பில்|બિલ)/i.test(lower);
    const asksKhata = /(खाता|उधार|ग्राहक|khata|ledger|udhaar|remaining|ખાતું|ఖాతా|கணக்கு)/i.test(lower);
    const asksReminders = /(रिमाइंडर|याद|कल के ऑर्डर|बाकी ऑर्डर|reminder|tomorrow|pending|आठवण|రిమైండర్|நினைவூட்டல்|રિમાઇન્ડર)/i.test(lower);
    const asksDepot = /(डिपो|दुकान का पता|address|फोन नंबर|faq|सवाल|depot)/i.test(lower);
    const asksSettings = /(सेटिंग|settings|भाषा बदल|language)/i.test(lower);
    const claimsSethji = /(सेठ\s*जी|seth\s*ji|शेठजी|சேட்\s*ஜி|સેઠ\s*જી|సేఠ్\s*జీ)/i.test(lower);

    // 1. Strict Owner Navigation Check
    if (asksHisab || asksOrders) {
      const targetSec = asksHisab ? 'sec-hisab' : 'sec-orders';
      if (state.role !== 'owner') {
        pendingPinTargetSection = targetSec;
        pendingOwnerVoiceNav = true;
        const msg = claimsSethji
          ? (state.language === 'en-IN'
            ? 'Seth ji, please enter PIN 1234 to verify and open this owner section.'
            : 'सेठ जी, सुरक्षा के लिए कृपया पिन 1234 दर्ज करें — फिर मैं तुरंत आपको ले चलता हूँ।')
          : t('ownerBlocked');
        setHeroReply(msg);
        speakText(msg, true);
        openModal('pinModal');
        return;
      }

      const secHindi = asksHisab ? 'हिसाब' : 'ऑर्डर';
      const reply = state.language === 'hi-IN'
        ? `सेठ जी, मैं आपको ${secHindi} वाले सेक्शन पर ले आया हूँ।`
        : t('navReplyOwner')(secHindi);
      slideToSection(targetSec, reply);
      return;
    }

    // 2. Settings Navigation
    if (asksSettings) {
      openModal('settingsModal');
      const msg = state.language === 'en-IN' ? 'Opened Settings.' : 'सेटिंग्स खोल दी गई हैं।';
      setHeroReply(msg);
      speakText(msg);
      return;
    }

    // 3. Bill Navigation (+ auto-parse if items included!)
    if (asksBill) {
      const hasItemsOrNums = /\d+/.test(normalizeSpokenNumbers(text));
      if (hasItemsOrNums && text.split(/\s+/).length > 3) {
        parseAndApplyBillVoice(text, false);
      }
      slideToSection('sec-bill');
      return;
    }

    // 4. Customer Khata Navigation (+ optional search)
    if (asksKhata && text.split(/\s+/).length <= 7 && !/\d{3,}/.test(normalizeSpokenNumbers(text))) {
      slideToSection('sec-customers');
      return;
    }

    // 5. Reminders Navigation & Spoken Readout
    if (asksReminders) {
      slideToSection('sec-reminders');
      speakRemindersSummary('all');
      return;
    }

    // 6. Depot / Address
    if (asksDepot) {
      slideToSection('sec-depot');
      const info = `${state.shop.name}, ${state.shop.address}. प्रोप्राइटर: ${state.shop.proprietor}, फ़ोन: ${state.shop.phone1}, ${state.shop.phone2}`;
      setHeroReply(info);
      speakText(info);
      return;
    }

    // 7. Zero-Format Natural Capture (if user spoke an order/khata entry directly!)
    const parsedEnq = parseEnquiryVoice(text);
    if (parsedEnq.items || /\d/.test(normalizeSpokenNumbers(text))) {
      saveEnquiryRecord(parsedEnq);
      slideToSection('sec-enquiry', parsedEnq.summary);
      return;
    }

    const fallback = state.language === 'en-IN'
      ? `Heard "${text}". Tap any section or speak an order, bill, or khata command.`
      : `आपकी बात सुनी: "${text}"। आप ऑर्डर बोल सकते हैं, बिल बना सकते हैं या ग्राहक खाता देख सकते हैं।`;
    setHeroReply(fallback);
    speakText(fallback);
  }

  // ==================== ENQUIRY / VOICE ORDER PARSER ====================
  function parseEnquiryVoice(raw) {
    const text = normalizeSpokenNumbers(raw);
    const { name, site } = extractCustomerAndSite(text);
    const phoneMatch = text.match(/\b[6-9]\d{9}\b/);
    const items = extractMaterialPhrase(text) || text;
    const scheduleParts = [];
    if (/कल|tomorrow/i.test(text)) scheduleParts.push('कल');
    if (/सुबह|morning/i.test(text)) scheduleParts.push('सुबह');
    if (/शाम|evening/i.test(text)) scheduleParts.push('शाम');
    if (/फ़ोनपे|phonepe/i.test(text)) scheduleParts.push('फ़ोनपे');
    else if (/कैश|नकद|cash/i.test(text)) scheduleParts.push('कैश');
    else if (/बाकी|उधार|baaki|udhaar/i.test(text)) scheduleParts.push('बाकी');

    const finalName = name || roleDisplayName();
    const finalSite = site || 'इंदौर (साइट अपडेट करें)';
    const finalNote = scheduleParts.join(' • ') || 'तुरंत संपर्क करें';

    return {
      name: finalName,
      phone: phoneMatch ? phoneMatch[0] : '',
      site: finalSite,
      items,
      note: finalNote,
      summary: `${finalName} (${finalSite}) के लिए "${items}" दर्ज कर लिया गया है (${finalNote})। आप चाहें तो नीचे विवरण बदल सकते हैं।`
    };
  }

  function saveEnquiryRecord(parsed) {
    const enq = {
      id: `enq-${Date.now()}`,
      name: parsed.name || roleDisplayName(),
      phone: parsed.phone || '',
      site: parsed.site || 'इंदौर',
      items: parsed.items || '',
      note: parsed.note || '',
      createdAt: nowLabel()
    };
    state.enquiries.unshift(enq);

    // Populate form so user can edit/refine anytime
    document.getElementById('enqName').value = enq.name;
    document.getElementById('enqPhone').value = enq.phone;
    document.getElementById('enqSite').value = enq.site;
    document.getElementById('enqItems').value = enq.items;
    document.getElementById('enqNote').value = enq.note;

    // If "कल" / tomorrow mentioned, also auto-add to Tomorrow's Reminders!
    if (/कल|tomorrow/i.test(`${enq.note} ${enq.items}`)) {
      state.reminders.unshift({
        id: `rem-${Date.now()}`,
        type: 'tomorrow',
        title: enq.items,
        party: `${enq.name} - ${enq.site}`,
        note: enq.note,
        done: false
      });
    }

    saveState();
    renderAll();

    const box = document.getElementById('enqResultBox');
    const summary = parsed.summary || `✅ ऑर्डर सेव: ${enq.name} • ${enq.site} • ${enq.items}`;
    if (box) box.textContent = summary;
    speakText(summary);
  }

  // ==================== CUSTOMER MULTI-SITE KHATA ====================
  function upsertCustomerSiteItem({ name, location, site, itemDesc, itemAmount, bhada, cash, phonePe }) {
    const cleanName = (name || '').trim() || 'नया ग्राहक';
    const cleanSite = (site || '').trim() || 'मुख्य साइट';
    const cleanLoc = (location || '').trim() || 'इंदौर';

    let cust = state.customers.find((c) => c.name.toLowerCase() === cleanName.toLowerCase());
    if (!cust) {
      cust = {
        id: `cust-${Date.now()}`,
        name: cleanName,
        location: cleanLoc,
        sites: []
      };
      state.customers.unshift(cust);
    } else if (cleanLoc) {
      cust.location = cleanLoc;
    }

    let siteObj = cust.sites.find((s) => s.siteName.toLowerCase() === cleanSite.toLowerCase());
    if (!siteObj) {
      siteObj = {
        id: `site-${Date.now()}`,
        siteName: cleanSite,
        items: [],
        bhada: 0,
        cash: 0,
        phonePe: 0,
        replies: []
      };
      cust.sites.push(siteObj);
    }

    if (itemDesc) {
      siteObj.items.push({
        id: `itm-${Date.now()}`,
        desc: itemDesc.trim(),
        amount: Number(itemAmount) || 0
      });
    }
    siteObj.bhada += Number(bhada) || 0;
    siteObj.cash += Number(cash) || 0;
    siteObj.phonePe += Number(phonePe) || 0;

    saveState();
    renderCustomers();
  }

  function calcSiteTotals(site) {
    const maalTotal = (site.items || []).reduce((acc, it) => acc + (Number(it.amount) || 0), 0);
    const bhada = Number(site.bhada) || 0;
    const grand = maalTotal + bhada;
    const cash = Number(site.cash) || 0;
    const phonePe = Number(site.phonePe) || 0;
    const baaki = grand - cash - phonePe;
    return { maalTotal, bhada, grand, cash, phonePe, baaki };
  }

  function parseAndSaveKhataVoice(raw) {
    const text = normalizeSpokenNumbers(raw);
    if (!text) return;
    const { name, site, location } = extractCustomerAndSite(text);
    const itemDesc = extractMaterialPhrase(text) || 'माल एंट्री';

    const bhada = extractMoneyAfterKeywords(text, ['भाड़ा', 'bhada', 'भाडा', 'किराया']) || 0;
    const cash = extractMoneyAfterKeywords(text, ['कैश', 'नकद', 'cash']) || 0;
    const phonePe = extractMoneyAfterKeywords(text, ['फ़ोनपे', 'फोनपे', 'phonepe', 'upi']) || 0;

    // Find main item amount (first large number not tied to bhada/cash/phonepe)
    const allNums = (text.replace(/,/g, '').match(/\b\d{3,7}\b/g) || []).map(Number);
    const exclude = new Set([bhada, cash, phonePe].filter((x) => x > 0));
    const itemAmount = allNums.find((n) => !exclude.has(n)) || 0;

    upsertCustomerSiteItem({
      name: name || 'रमेश ठेकेदार',
      location: location || 'इंदौर',
      site: site || 'मुख्य साइट',
      itemDesc,
      itemAmount,
      bhada,
      cash,
      phonePe
    });

    const msg = `${name || 'ग्राहक'} की ${site || 'मुख्य साइट'} में "${itemDesc}" (${formatINR(itemAmount)}) जोड़ दिया गया है।`;
    showToast(msg);
    speakText(msg);
  }

  function renderCustomers() {
    const container = document.getElementById('customersListContainer');
    const summaryStrip = document.getElementById('khataSummaryStrip');
    const query = (document.getElementById('customerSearchInput')?.value || '').trim().toLowerCase();
    if (!container) return;

    let totalBusiness = 0;
    let totalBaaki = 0;

    const filtered = state.customers.filter((cust) => {
      if (!query) return true;
      const inName = cust.name.toLowerCase().includes(query) || (cust.location || '').toLowerCase().includes(query);
      const inSites = cust.sites.some((s) =>
        s.siteName.toLowerCase().includes(query) ||
        s.items.some((i) => i.desc.toLowerCase().includes(query))
      );
      return inName || inSites;
    });

    state.customers.forEach((cust) => {
      cust.sites.forEach((s) => {
        const tVal = calcSiteTotals(s);
        totalBusiness += tVal.grand;
        totalBaaki += Math.max(0, tVal.baaki);
      });
    });

    if (summaryStrip) {
      summaryStrip.innerHTML = `
        <span class="status-pill">👥 कुल ग्राहक: ${state.customers.length}</span>
        <span class="status-pill ok">💰 कुल बिलिंग: ${formatINR(totalBusiness)}</span>
        <span class="status-pill warn">⏳ कुल बाकी: ${formatINR(totalBaaki)}</span>
      `;
    }

    if (!filtered.length) {
      container.innerHTML = `<div class="panel-card"><p>कोई ग्राहक या साइट नहीं मिली। आप बोलकर या फॉर्म से नया खाता जोड़ सकते हैं।</p></div>`;
      return;
    }

    container.innerHTML = filtered.map((cust) => {
      const custTotals = cust.sites.reduce((acc, s) => {
        const st = calcSiteTotals(s);
        acc.grand += st.grand;
        acc.baaki += st.baaki;
        return acc;
      }, { grand: 0, baaki: 0 });

      const sitesHtml = cust.sites.map((site) => {
        const st = calcSiteTotals(site);
        const itemsList = site.items.map((it, idx) =>
          `<li><strong>${idx + 1} - ${escapeHtml(it.desc)}</strong> : ${formatINR(it.amount)}</li>`
        ).join('');

        const repliesHtml = (site.replies || []).map((rep) => `
          <div class="reply-item">
            <span><strong>${escapeHtml(rep.author)}:</strong> ${escapeHtml(rep.text)} <small class="muted">(${escapeHtml(rep.time)})</small></span>
            <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(`${rep.author} ने लिखा: ${rep.text}`)}" aria-label="Listen reply">🔊</button>
          </div>
        `).join('');

        const replyInputId = `reply-input-${cust.id}-${site.id}`;
        const siteSpeechText = `${cust.name}, ${cust.location}, साइट ${site.siteName}. कुल माल व भाड़ा ${st.grand} रुपये, कैश ${st.cash} रुपये, फ़ोनपे ${st.phonePe} रुपये, और बाकी ${st.baaki} रुपये हैं।`;

        return `
          <div class="site-subcard">
            <div class="site-subcard-head">
              <div>
                <strong>📍 साइट: ${escapeHtml(site.siteName)}</strong>
              </div>
              <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(siteSpeechText)}">🔊 सुनें</button>
            </div>
            <ol class="maal-list">${itemsList || '<li>अभी कोई आइटम नहीं</li>'}</ol>
            <div class="money-strip">
              <div><span>कुल + भाड़ा (${formatINR(st.bhada)})</span><br><strong>${formatINR(st.grand)}</strong></div>
              <div><span>कैश: ${formatINR(st.cash)}</span><br><span>फ़ोनपे: ${formatINR(st.phonePe)}</span></div>
              <div><span>बाकी</span><br><strong style="color:${st.baaki > 0 ? 'var(--red)' : 'var(--green)'}">${formatINR(st.baaki)}</strong></div>
            </div>
            <div class="replies-box">
              <div style="font-size:0.8rem;font-weight:700;margin-bottom:4px;">💬 संदेश / जवाब (Replies)</div>
              ${repliesHtml || '<div style="font-size:0.8rem;color:var(--muted);">कोई जवाब नहीं — बोलकर या लिखकर जोड़ें</div>'}
              <div class="input-with-mic" style="margin-top:8px;">
                <input type="text" id="${replyInputId}" class="text-input" placeholder="बोलें या जवाब लिखें..." />
                <button type="button" class="mic-btn" data-mic-for="${replyInputId}" aria-label="Dictate reply">🎤</button>
                <button type="button" class="btn-secondary add-site-reply-btn" data-cust-id="${cust.id}" data-site-id="${site.id}" data-input-id="${replyInputId}">भेजें</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      return `
        <article class="contractor-card">
          <div class="contractor-header">
            <div>
              <h3 class="contractor-title">👤 ${escapeHtml(cust.name)} <span class="status-pill">${escapeHtml(cust.location || 'इंदौर')}</span></h3>
              <small>कुल साइट्स: ${cust.sites.length} • कुल बिल: ${formatINR(custTotals.grand)} • कुल बाकी: ${formatINR(custTotals.baaki)}</small>
            </div>
            <button type="button" class="btn-listen" data-speak-text="${escapeAttr(`${cust.name}, कुल ${cust.sites.length} साइट, कुल बाकी ${custTotals.baaki} रुपये`)}">🔊 पूरा खाता सुनें</button>
          </div>
          <div class="sites-grid">${sitesHtml}</div>
        </article>
      `;
    }).join('');
  }

  // ==================== REMINDERS (कल के ऑर्डर & बाकी ऑर्डर) ====================
  function getCombinedReminders() {
    const tomorrow = state.reminders.filter((r) => r.type === 'tomorrow');
    const pendingManual = state.reminders.filter((r) => r.type === 'pending');

    // Auto carry-forward any pending supplier or dispatch orders!
    const pendingSup = (state.supplierOrders || [])
      .filter((o) => o.status === 'pending')
      .map((o) => ({
        id: `auto-sup-${o.id}`,
        autoSource: 'supplier',
        title: `सप्लायर ऑर्डर: ${o.maalType} (${o.gaadiCount || '1 गाड़ी'})`,
        party: `${o.supplierName} → ${o.forWhom || 'दुकान'}`,
        note: `बाकी देना: ${formatINR(o.due)} • ड्राइवर: ${o.driverName || '-'} ${o.driverPhone || ''}`,
        done: false
      }));

    const pendingDisp = (state.dispatchOrders || [])
      .filter((o) => o.status === 'pending')
      .map((o) => ({
        id: `auto-disp-${o.id}`,
        autoSource: 'dispatch',
        title: `दुकान डिस्पैच (बाकी): ${o.maal}`,
        party: `${o.toWhom}`,
        note: `बाकी लेना: ${formatINR((Number(o.totalAmount) || 0) - (Number(o.received) || 0))} • ${o.extra || ''}`,
        done: false
      }));

    return {
      tomorrow,
      pending: [...pendingManual, ...pendingSup, ...pendingDisp]
    };
  }

  function renderReminders() {
    const { tomorrow, pending } = getCombinedReminders();
    const tEl = document.getElementById('tomorrowRemindersList');
    const pEl = document.getElementById('pendingRemindersList');

    const renderList = (list, isPending) => {
      if (!list.length) {
        return `<p class="panel-help">कोई ${isPending ? 'बाकी' : 'कल का'} ऑर्डर नहीं है।</p>`;
      }
      return list.map((r) => {
        const speech = `${r.title}, पार्टी ${r.party}. ${r.note || ''}`;
        return `
          <div class="item-card ${isPending ? 'pending-highlight' : ''} ${r.done ? 'completed-card' : ''}">
            <div class="item-card-head">
              <div>
                <strong>${escapeHtml(r.title)}</strong>
                <div style="font-size:0.86rem;color:var(--copper-dark);font-weight:700;">${escapeHtml(r.party)}</div>
                <div style="font-size:0.84rem;color:var(--muted);">${escapeHtml(r.note || '')}</div>
              </div>
              <div class="btn-row" style="margin-top:0;">
                <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(speech)}">🔊</button>
                ${!r.autoSource ? `<button type="button" class="btn-xs btn-secondary toggle-rem-btn" data-rem-id="${r.id}">${r.done ? '✓ पूरा' : 'पूरा करें'}</button>` : '<span class="status-pill warn">Auto Carry-Forward</span>'}
              </div>
            </div>
          </div>
        `;
      }).join('');
    };

    if (tEl) tEl.innerHTML = renderList(tomorrow, false);
    if (pEl) pEl.innerHTML = renderList(pending, true);
  }

  function speakRemindersSummary(scope = 'all') {
    const { tomorrow, pending } = getCombinedReminders();
    const parts = [];
    if (scope === 'all' || scope === 'tomorrow') {
      parts.push(`कल के ${tomorrow.length} ऑर्डर हैं: ` + (tomorrow.map((r) => `${r.party} के लिए ${r.title}`).join('; ') || 'कोई नहीं।'));
    }
    if (scope === 'all' || scope === 'pending') {
      parts.push(`बाकी ऑर्डर ${pending.length} हैं: ` + (pending.map((r) => `${r.party}, ${r.title}`).join('; ') || 'कोई नहीं।'));
    }
    speakText(parts.join(' '), true);
  }

  // ==================== VOICE BILL GENERATOR ====================
  function parseAndApplyBillVoice(raw, openAfter = true) {
    const text = normalizeSpokenNumbers(raw);
    if (!text) return;
    const { name, site, location } = extractCustomerAndSite(text);
    const d = state.billDraft;
    if (name) d.customerName = name;
    if (location) d.location = location;
    if (site) d.site = site;

    const bhada = extractMoneyAfterKeywords(text, ['भाड़ा', 'bhada', 'भाडा']);
    const discount = extractMoneyAfterKeywords(text, ['छूट', 'discount', 'कम']);
    const cash = extractMoneyAfterKeywords(text, ['कैश', 'नकद', 'cash']);
    const phonePe = extractMoneyAfterKeywords(text, ['फ़ोनपे', 'फोनपे', 'phonepe']);

    if (bhada !== null) d.bhada = bhada;
    if (discount !== null) d.discount = discount;
    if (cash !== null) d.cash = cash;
    if (phonePe !== null) d.phonePe = phonePe;

    // Extract items like "2000 ईंट दर 7" or "1 ट्रॉली रेत 4500"
    const parsedItems = [];
    const rateRe = /(\d+(?:\.\d+)?)\s*(?:बोरी|ट्रॉली|डंपर|टन|नग)?\s*([A-Za-z\u0900-\u097F]+)\s*(?:दर|rate|@)\s*(\d+(?:\.\d+)?)/gi;
    let m;
    while ((m = rateRe.exec(text)) !== null) {
      parsedItems.push({ desc: m[2], qty: Number(m[1]), rate: Number(m[3]) });
    }
    if (!parsedItems.length) {
      const mat = extractMaterialPhrase(text);
      const nums = (text.replace(/,/g, '').match(/\b\d{3,7}\b/g) || []).map(Number);
      const exclude = new Set([d.bhada, d.discount, d.cash, d.phonePe]);
      const amt = nums.find((n) => !exclude.has(n)) || 4500;
      if (mat) parsedItems.push({ desc: mat, qty: 1, rate: amt });
    }
    if (parsedItems.length) d.items = parsedItems;

    saveState();
    syncBillInputsFromState();
    renderBillDraft();
    if (openAfter) openBillPreviewModal();
  }

  function syncBillInputsFromState() {
    const d = state.billDraft;
    document.getElementById('billCustName').value = d.customerName || '';
    document.getElementById('billLocation').value = d.location || '';
    document.getElementById('billSite').value = d.site || '';
    document.getElementById('billBhada').value = d.bhada || 0;
    document.getElementById('billDiscount').value = d.discount || 0;
    document.getElementById('billCash').value = d.cash || 0;
    document.getElementById('billPhonePe').value = d.phonePe || 0;
  }

  function calcBillTotals() {
    const d = state.billDraft;
    const subtotal = (d.items || []).reduce((sum, it) => sum + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
    const bhada = Number(d.bhada) || 0;
    const discount = Number(d.discount) || 0;
    const grandTotal = Math.max(0, subtotal + bhada - discount);
    const paid = (Number(d.cash) || 0) + (Number(d.phonePe) || 0);
    const balance = grandTotal - paid;
    return { subtotal, bhada, discount, grandTotal, paid, balance };
  }

  function renderBillDraft() {
    const wrap = document.getElementById('billDraftTableWrap');
    if (!wrap) return;
    const d = state.billDraft;
    const totals = calcBillTotals();
    const rows = (d.items || []).map((it, idx) => {
      const amt = (Number(it.qty) || 0) * (Number(it.rate) || 0);
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${escapeHtml(it.desc)}</td>
          <td>${it.qty}</td>
          <td>${formatINR(it.rate)}</td>
          <td>${formatINR(amt)} <button type="button" class="btn-xs btn-danger remove-bill-item-btn" data-idx="${idx}" style="margin-left:6px;">✕</button></td>
        </tr>
      `;
    }).join('');

    wrap.innerHTML = `
      <table class="draft-table">
        <thead><tr><th>क्र.</th><th>विवरण</th><th>मात्रा</th><th>दर</th><th>राशि (₹)</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5">कोई आइटम नहीं — ऊपर से जोड़ें या बोलें</td></tr>'}</tbody>
      </table>
      <div style="margin-top:10px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-weight:700;">
        <span>कुल माल: ${formatINR(totals.subtotal)} | भाड़ा: ${formatINR(totals.bhada)} | छूट: ${formatINR(totals.discount)}</span>
        <span style="color:var(--copper-dark);">ग्रैंड टोटल: ${formatINR(totals.grandTotal)} | बाकी: ${formatINR(totals.balance)}</span>
      </div>
    `;
  }

  function openBillPreviewModal() {
    const d = state.billDraft;
    const tVal = calcBillTotals();

    document.getElementById('billShopTitle').textContent = state.shop.name;
    document.getElementById('billShopAddr').textContent = state.shop.address;
    document.getElementById('billShopMeta').textContent = `प्रोप्राइटर: ${state.shop.proprietor} | मो.: ${state.shop.phone1}, ${state.shop.phone2}`;
    document.getElementById('billOutNo').textContent = `JMT-${d.billNo || 101}`;
    document.getElementById('billOutDate').textContent = new Date().toLocaleDateString('en-IN');
    document.getElementById('billOutCust').textContent = d.customerName || 'ग्राहक';
    document.getElementById('billOutSite').textContent = `${d.location || 'इंदौर'} — ${d.site || '-'}`;

    document.getElementById('billOutTbody').innerHTML = (d.items || []).map((it, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(it.desc)}</td>
        <td>${it.qty}</td>
        <td>${formatINR(it.rate)}</td>
        <td>${formatINR((Number(it.qty) || 0) * (Number(it.rate) || 0))}</td>
      </tr>
    `).join('');

    document.getElementById('billOutTotals').innerHTML = `
      <div>माल योग (Subtotal): <strong>${formatINR(tVal.subtotal)}</strong></div>
      <div>भाड़ा: <strong>${formatINR(tVal.bhada)}</strong></div>
      <div>छूट (Discount): <strong>- ${formatINR(tVal.discount)}</strong></div>
      <div style="font-size:1.12rem;color:var(--copper-dark);">कुल देय (Grand Total): <strong>${formatINR(tVal.grandTotal)}</strong></div>
      <div>जमा (कैश ${formatINR(d.cash)} + फ़ोनपे ${formatINR(d.phonePe)}): <strong>${formatINR(tVal.paid)}</strong></div>
      <div>शेष बाकी: <strong>${formatINR(tVal.balance)}</strong></div>
    `;

    openModal('billModal');
    speakText(`श्री गणेशाय नमः। ${d.customerName || 'ग्राहक'} का कुल बिल ${tVal.grandTotal} रुपये का तैयार है। बाकी राशि ${tVal.balance} रुपये है।`);
  }

  // ==================== OWNER LOCKED: ORDERS & HISAB ====================
  function renderOwnerGateUI() {
    const isOwner = state.role === 'owner';
    document.getElementById('ordersLockGate')?.classList.toggle('hidden', isOwner);
    document.getElementById('ordersUnlockedContent')?.classList.toggle('hidden', !isOwner);
    document.getElementById('hisabLockGate')?.classList.toggle('hidden', isOwner);
    document.getElementById('hisabUnlockedContent')?.classList.toggle('hidden', !isOwner);

    document.querySelectorAll('.owner-unlocked-only').forEach((el) => {
      el.classList.toggle('hidden', !isOwner);
    });

    const oBadge = document.getElementById('ordersLockBadge');
    const hBadge = document.getElementById('hisabLockBadge');
    if (oBadge) oBadge.textContent = isOwner ? '🔓' : '🔒';
    if (hBadge) hBadge.textContent = isOwner ? '🔓' : '🔒';

    const roleBtn = document.getElementById('roleToggleBtn');
    const roleIcon = document.getElementById('roleIcon');
    const roleLabel = document.getElementById('roleLabel');
    if (roleBtn && roleIcon && roleLabel) {
      roleBtn.className = `role-badge ${isOwner ? 'owner' : 'customer'}`;
      roleIcon.textContent = isOwner ? '👑' : '🙏';
      roleLabel.textContent = roleDisplayName();
    }

    const heroChip = document.getElementById('heroWelcomeChip');
    if (heroChip) {
      heroChip.textContent = `${isOwner ? '👑' : '🙏'} ${roleDisplayName()} • ${state.shop.name}`;
    }
  }

  function renderOrders() {
    const supList = document.getElementById('supplierOrdersList');
    const dispList = document.getElementById('dispatchOrdersList');

    if (supList) {
      supList.innerHTML = state.supplierOrders.map((o) => {
        const speech = `सप्लायर ${o.supplierName}, माल ${o.maalType}, गाड़ी ${o.gaadiNoSize}, ड्राइवर ${o.driverName}, दिया ${o.paid} रुपये, देना बाकी ${o.due} रुपये।`;
        return `
          <div class="item-card ${o.status === 'pending' ? 'pending-highlight' : 'completed-card'}">
            <div class="item-card-head">
              <div>
                <strong>🚛 ${escapeHtml(o.supplierName)} — ${escapeHtml(o.maalType)}</strong>
                <div>गाड़ी: ${escapeHtml(o.gaadiNoSize || '-')} (${escapeHtml(o.gaadiCount || '1')}) | 📅 ${escapeHtml(o.dateTime || '-')}</div>
                <div>किसके लिए: <strong>${escapeHtml(o.forWhom || '-')}</strong> | ड्राइवर: ${escapeHtml(o.driverName || '-')} (${escapeHtml(o.driverPhone || '-')})</div>
                <div>दे दिया: <strong>${formatINR(o.paid)}</strong> (${escapeHtml(o.payMode)}) | देना बाकी: <strong style="color:var(--red);">${formatINR(o.due)}</strong></div>
                ${o.extra ? `<div style="font-size:0.84rem;color:var(--muted);">नोट: ${escapeHtml(o.extra)}</div>` : ''}
              </div>
              <div class="btn-row" style="margin-top:0;">
                <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(speech)}">🔊 सुनें</button>
                <button type="button" class="btn-xs btn-secondary toggle-sup-status" data-id="${o.id}">${o.status === 'pending' ? '⏳ बाकी (पूरा करें)' : '✓ पूरा हुआ'}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    if (dispList) {
      dispList.innerHTML = state.dispatchOrders.map((o) => {
        const baaki = (Number(o.totalAmount) || 0) - (Number(o.received) || 0);
        const speech = `${o.toWhom} के यहाँ ${o.byWhom} ने ${o.maal} डाला। कुल ${o.totalAmount} रुपये, आए ${o.received} रुपये, बाकी ${baaki} रुपये।`;
        return `
          <div class="item-card ${o.status === 'pending' ? 'pending-highlight' : 'completed-card'}">
            <div class="item-card-head">
              <div>
                <strong>🧱 ${escapeHtml(o.toWhom)} — ${escapeHtml(o.maal)}</strong>
                <div>किसने डाली: <strong>${escapeHtml(o.byWhom)}</strong> | 📅 ${escapeHtml(o.dateTime || '-')}</div>
                <div>कुल: <strong>${formatINR(o.totalAmount)}</strong> (भाड़ा ${formatINR(o.bhada)}) | आ गए: <strong>${formatINR(o.received)}</strong> | बाकी: <strong style="color:var(--red);">${formatINR(baaki)}</strong></div>
                ${o.extra ? `<div style="font-size:0.84rem;color:var(--muted);">नोट: ${escapeHtml(o.extra)}</div>` : ''}
              </div>
              <div class="btn-row" style="margin-top:0;">
                <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(speech)}">🔊 सुनें</button>
                <button type="button" class="btn-xs btn-secondary toggle-disp-status" data-id="${o.id}">${o.status === 'pending' ? '⏳ बाकी (पूरा करें)' : '✓ पूरा हुआ'}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function updateHisabLiveProfit() {
    const sold = Number(document.getElementById('hisabSold')?.value) || 0;
    const cost = Number(document.getElementById('hisabCost')?.value) || 0;
    const bhada = Number(document.getElementById('hisabBhada')?.value) || 0;
    const profit = sold - cost - bhada;

    const valEl = document.getElementById('hisabLiveProfitValue');
    const boxEl = document.getElementById('hisabLiveProfitBox');
    if (valEl) valEl.textContent = formatINR(profit);
    if (boxEl) boxEl.classList.toggle('loss', profit < 0);
    return profit;
  }

  function renderHisab() {
    const listEl = document.getElementById('hisabRecordsList');
    const totalBadge = document.getElementById('totalProfitBadge');
    if (!listEl) return;

    const totalNet = state.hisabRecords.reduce((acc, r) => acc + (Number(r.netProfit) || 0), 0);
    if (totalBadge) totalBadge.textContent = `कुल मुनाफ़ा: ${formatINR(totalNet)}`;

    listEl.innerHTML = state.hisabRecords.map((r) => {
      const speech = `सेठ जी, ${r.customerName} के सौदे में ग्राहक को ${r.soldAmount} रुपये में दिया, अपने को ${r.costAmount} में मिला, भाड़ा ${r.bhada} रुपये रहा। नेट मुनाफ़ा ${r.netProfit} रुपये हुआ।`;
      return `
        <div class="item-card ${r.netProfit >= 0 ? 'completed-card' : 'pending-highlight'}">
          <div class="item-card-head">
            <div>
              <strong>👤 ${escapeHtml(r.customerName)}</strong> <small>(${escapeHtml(r.time || '')})</small>
              <div>ग्राहक को दिया: ${formatINR(r.soldAmount)} | अपने को मिला: ${formatINR(r.costAmount)} | भाड़ा: ${formatINR(r.bhada)}</div>
              <div style="font-size:1rem;font-weight:800;color:${r.netProfit >= 0 ? 'var(--green)' : 'var(--red)'};">नेट मुनाफ़ा: ${formatINR(r.netProfit)}</div>
            </div>
            <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(speech)}">🔊 सुनें</button>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== DEPOT, RESULTS, FAQ, SHOP IDENTITY & I18N ====================
  function renderShopIdentity() {
    document.getElementById('topShopName').textContent = state.shop.name;
    document.getElementById('heroAddressChip').textContent = `📍 ${state.shop.address}`;
    document.getElementById('depotShopTitle').textContent = `${state.shop.name} (Building Material Suppliers)`;
    document.getElementById('footerShopName').textContent = `${state.shop.name} — VyaparVaani`;
    document.getElementById('footerAddress').textContent = state.shop.address;
    document.getElementById('footerProprietor').textContent = state.shop.proprietor;
    document.getElementById('footerPhone1').textContent = state.shop.phone1;
    document.getElementById('footerPhone1').href = `tel:${state.shop.phone1}`;
    document.getElementById('footerPhone2').textContent = state.shop.phone2;
    document.getElementById('footerPhone2').href = `tel:${state.shop.phone2}`;
  }

  function renderLanguageUI() {
    const pack = LANG_META[state.language] || LANG_META['hi-IN'];
    document.documentElement.lang = pack.htmlLang || 'hi';
    document.getElementById('langSelect').value = state.language;
    document.getElementById('setLangSelect').value = state.language;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (pack[k] && typeof pack[k] === 'string') {
        el.textContent = pack[k];
      }
    });

    const trustBadges = document.getElementById('trustBadges');
    if (trustBadges && pack.trustList) {
      trustBadges.innerHTML = pack.trustList.map((b) => `<span class="trust-pill">${escapeHtml(b)}</span>`).join('');
    }

    const chipsBox = document.getElementById('quickVoiceChips');
    if (chipsBox) {
      const chips = state.role === 'owner' ? (pack.quickChipsOwner || LANG_META['hi-IN'].quickChipsOwner) : (pack.quickChipsCustomer || LANG_META['hi-IN'].quickChipsCustomer);
      chipsBox.innerHTML = chips.map((c) => `<button type="button" class="voice-chip-btn" data-run-cmd="${escapeAttr(c.cmd)}">${escapeHtml(c.label)}</button>`).join('');
    }

    const resGrid = document.getElementById('contractorResultsGrid');
    const results = pack.results || LANG_META['hi-IN'].results;
    if (resGrid) {
      resGrid.innerHTML = results.map((r) => `
        <div class="panel-card">
          <div class="card-head-row">
            <strong>${escapeHtml(r.name)}</strong>
            <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(`${r.name}: ${r.quote}`)}">🔊</button>
          </div>
          <p style="margin:6px 0 0;color:var(--muted);font-size:0.9rem;">“${escapeHtml(r.quote)}”</p>
        </div>
      `).join('');
    }

    const faqEl = document.getElementById('faqAccordion');
    const faqs = pack.faqs || LANG_META['hi-IN'].faqs;
    if (faqEl) {
      faqEl.innerHTML = faqs.map((f, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-question" data-faq-idx="${idx}">
            <span>${escapeHtml(f.q)}</span>
            <span>▾</span>
          </button>
          <div class="faq-answer ${idx === 0 ? '' : 'hidden'}" id="faq-ans-${idx}">
            <span>${escapeHtml(f.a)}</span>
            <button type="button" class="btn-listen-sm" data-speak-text="${escapeAttr(f.a)}">🔊</button>
          </div>
        </div>
      `).join('');
    }

    renderOwnerGateUI();
    updatePermissionUI();
  }

  function renderAll() {
    renderShopIdentity();
    renderLanguageUI();
    renderReminders();
    renderCustomers();
    syncBillInputsFromState();
    renderBillDraft();
    renderOrders();
    renderHisab();
    updateHisabLiveProfit();
  }

  // ==================== MODALS & HELPERS ====================
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    if (id === 'settingsModal') {
      document.getElementById('setShopName').value = state.shop.name;
      document.getElementById('setProprietor').value = state.shop.proprietor;
      document.getElementById('setPhone1').value = state.shop.phone1;
      document.getElementById('setPhone2').value = state.shop.phone2;
      document.getElementById('setAddress').value = state.shop.address;
      document.getElementById('setOwnerPin').value = state.shop.ownerPin || '1234';
      document.getElementById('autoSpeakCheckbox').checked = !!state.permissions.autoSpeak;
    }
    if (id === 'pinModal') {
      document.getElementById('pinInput').value = '';
      document.getElementById('pinErrorMsg').classList.add('hidden');
      setTimeout(() => document.getElementById('pinInput').focus(), 60);
    }
    m.classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add('hidden');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  async function fetchServerKeyStatus() {
    try {
      const res = await fetch('/api/config');
      if (!res.ok) throw new Error('offline');
      const data = await res.json();
      const status = data.keyStatus || 'Key not set';
      document.getElementById('footerKeyStatus').textContent = status;
      document.getElementById('settingsKeyStatus').textContent = status;
    } catch {
      document.getElementById('footerKeyStatus').textContent = 'Key not set';
      document.getElementById('settingsKeyStatus').textContent = 'Key not set';
    }
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    document.addEventListener('submit', () => {
      unlockSpeechSynthesis();
    }, true);

    // Global delegation for mic buttons, listen buttons, dynamic cards, nav pills
    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) {
        unlockSpeechSynthesis();
      }

      const micBtn = e.target.closest('.mic-btn[data-mic-for]');
      if (micBtn) {
        const targetInput = document.getElementById(micBtn.dataset.micFor);
        dictateIntoInput(targetInput, micBtn);
        return;
      }

      const listenTargetBtn = e.target.closest('[data-listen-target]');
      if (listenTargetBtn) {
        const el = document.getElementById(listenTargetBtn.dataset.listenTarget);
        const txt = el ? (el.value !== undefined ? el.value || el.placeholder : el.textContent) : '';
        speakText(txt, true);
        return;
      }

      const speakAttrBtn = e.target.closest('[data-speak-text]');
      if (speakAttrBtn) {
        speakText(speakAttrBtn.dataset.speakText, true);
        return;
      }

      const listenKeyBtn = e.target.closest('[data-listen-text-key]');
      if (listenKeyBtn) {
        const key = listenKeyBtn.dataset.listenTextKey;
        const msg = key === 'featListenSummary'
          ? `${t('feat1Title')}, ${t('feat2Title')}, ${t('feat3Title')}, ${t('feat4Title')}, ${t('feat5Title')}`
          : `${state.shop.name}, ${state.shop.address}. फोन ${state.shop.phone1}, ${state.shop.phone2}`;
        speakText(msg, true);
        return;
      }

      const slideTrigger = e.target.closest('[data-slide-target]');
      if (slideTrigger) {
        e.preventDefault();
        slideToSection(slideTrigger.dataset.slideTarget);
        return;
      }

      const closeModalBtn = e.target.closest('[data-close-modal]');
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
        return;
      }

      const chipBtn = e.target.closest('[data-run-cmd]');
      if (chipBtn) {
        const cmd = chipBtn.dataset.runCmd;
        document.getElementById('heroCommandInput').value = cmd;
        handleMainVoiceCommand(cmd);
        return;
      }

      const openPinBtn = e.target.closest('.open-pin-trigger');
      if (openPinBtn) {
        pendingPinTargetSection = openPinBtn.dataset.targetSection || null;
        openModal('pinModal');
        return;
      }

      const addReplyBtn = e.target.closest('.add-site-reply-btn');
      if (addReplyBtn) {
        const { custId, siteId, inputId } = addReplyBtn.dataset;
        const inp = document.getElementById(inputId);
        const text = (inp?.value || '').trim();
        if (!text) return;
        const cust = state.customers.find((c) => c.id === custId);
        const site = cust?.sites.find((s) => s.id === siteId);
        if (site) {
          site.replies = site.replies || [];
          site.replies.push({ id: `rep-${Date.now()}`, author: roleDisplayName(), text, time: nowLabel() });
          saveState();
          renderCustomers();
          speakText(`${roleDisplayName()} का जवाब दर्ज हो गया: ${text}`);
        }
        return;
      }

      const toggleRem = e.target.closest('.toggle-rem-btn');
      if (toggleRem) {
        const r = state.reminders.find((item) => item.id === toggleRem.dataset.remId);
        if (r) {
          r.done = !r.done;
          saveState();
          renderReminders();
        }
        return;
      }

      const toggleSup = e.target.closest('.toggle-sup-status');
      if (toggleSup) {
        const o = state.supplierOrders.find((x) => x.id === toggleSup.dataset.id);
        if (o) {
          o.status = o.status === 'pending' ? 'completed' : 'pending';
          saveState();
          renderOrders();
          renderReminders();
        }
        return;
      }

      const toggleDisp = e.target.closest('.toggle-disp-status');
      if (toggleDisp) {
        const o = state.dispatchOrders.find((x) => x.id === toggleDisp.dataset.id);
        if (o) {
          o.status = o.status === 'pending' ? 'completed' : 'pending';
          saveState();
          renderOrders();
          renderReminders();
        }
        return;
      }

      const remBillBtn = e.target.closest('.remove-bill-item-btn');
      if (remBillBtn) {
        state.billDraft.items.splice(Number(remBillBtn.dataset.idx), 1);
        saveState();
        renderBillDraft();
        return;
      }

      const faqBtn = e.target.closest('.faq-question');
      if (faqBtn) {
        const ans = document.getElementById(`faq-ans-${faqBtn.dataset.faqIdx}`);
        ans?.classList.toggle('hidden');
      }
    });

    // Main Central Voice Navigator Mic
    document.getElementById('mainVoiceMicBtn')?.addEventListener('click', (e) => {
      unlockSpeechSynthesis();
      const btn = e.currentTarget;
      const statusEl = document.getElementById('mainMicStatus');
      startSpeechCapture({
        buttonEl: btn,
        onStatus: (s) => { if (statusEl) statusEl.textContent = s; },
        onResult: (transcript) => {
          document.getElementById('heroCommandInput').value = transcript;
          if (statusEl) statusEl.textContent = `आपने कहा: "${transcript}"`;
          handleMainVoiceCommand(transcript);
        }
      });
    });

    document.getElementById('runHeroCommandBtn')?.addEventListener('click', () => {
      unlockSpeechSynthesis();
      handleMainVoiceCommand(document.getElementById('heroCommandInput').value);
    });

    document.getElementById('heroCommandInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        unlockSpeechSynthesis();
        handleMainVoiceCommand(e.target.value);
      }
    });

    // Language Selector
    const onLangChange = (val) => {
      state.language = val;
      saveState();
      renderLanguageUI();
      const greet = t('welcomeGreeting')(roleDisplayName(), state.shop.name);
      setHeroReply(greet);
      speakText(greet, true);
    };
    document.getElementById('langSelect')?.addEventListener('change', (e) => onLangChange(e.target.value));
    document.getElementById('setLangSelect')?.addEventListener('change', (e) => onLangChange(e.target.value));

    // Role Switcher
    document.getElementById('roleToggleBtn')?.addEventListener('click', () => {
      if (state.role === 'owner') {
        state.role = 'customer';
        saveState();
        renderLanguageUI();
        const msg = `${t('customerTitle')} मोड चालू किया गया।`;
        setHeroReply(msg);
        speakText(msg, true);
        slideToSection('sec-hero', msg);
      } else {
        pendingPinTargetSection = null;
        openModal('pinModal');
      }
    });

    // PIN Unlock Form
    document.getElementById('pinUnlockForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = normalizeSpokenNumbers(document.getElementById('pinInput').value).replace(/\D/g, '');
      const validPin = String(state.shop.ownerPin || '1234');
      if (entered === validPin) {
        state.role = 'owner';
        saveState();
        closeModal('pinModal');
        renderLanguageUI();
        const target = pendingPinTargetSection;
        pendingPinTargetSection = null;
        if (target) {
          const secHindi = target === 'sec-hisab' ? 'हिसाब' : 'ऑर्डर';
          const msg = state.language === 'hi-IN'
            ? `सेठ जी, मैं आपको ${secHindi} वाले सेक्शन पर ले आया हूँ।`
            : t('navReplyOwner')(secHindi);
          slideToSection(target, msg);
        } else {
          const msg = state.language === 'en-IN' ? 'Welcome Seth ji! Owner sections unlocked.' : 'नमस्ते सेठ जी! ऑर्डर और हिसाब सेक्शन अनलॉक हो गए हैं।';
          setHeroReply(msg);
          speakText(msg, true);
        }
      } else {
        const err = document.getElementById('pinErrorMsg');
        err.textContent = state.language === 'en-IN' ? 'Incorrect PIN. Default is 1234.' : 'गलत पिन! कृपया सही पिन (1234) दर्ज करें।';
        err.classList.remove('hidden');
        speakText(err.textContent, true);
      }
    });

    // Permission Ribbon & Modals
    document.getElementById('ribbonRequestPermBtn')?.addEventListener('click', () => openModal('permissionModal'));
    document.getElementById('ribbonListenBtn')?.addEventListener('click', () => speakText(document.getElementById('permRibbonText').textContent, true));
    document.getElementById('modalAskMicBtn')?.addEventListener('click', () => requestMicAndSpeakerPermissions(true));
    document.getElementById('modalTestSpeakerBtn')?.addEventListener('click', () => {
      speakText(t('welcomeGreeting')(roleDisplayName(), state.shop.name), true);
    });
    document.getElementById('settingsRequestMicBtn')?.addEventListener('click', () => requestMicAndSpeakerPermissions(false));
    document.getElementById('settingsTestSpeakerBtn')?.addEventListener('click', () => {
      speakText(t('welcomeGreeting')(roleDisplayName(), state.shop.name), true);
    });

    // Enquiry Voice & Form
    document.getElementById('parseEnquiryBtn')?.addEventListener('click', () => {
      const raw = document.getElementById('enquiryVoiceBox').value.trim();
      if (!raw) return;
      saveEnquiryRecord(parseEnquiryVoice(raw));
    });

    document.getElementById('enquiryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      saveEnquiryRecord({
        name: document.getElementById('enqName').value.trim() || roleDisplayName(),
        phone: document.getElementById('enqPhone').value.trim(),
        site: document.getElementById('enqSite').value.trim() || 'इंदौर',
        items: document.getElementById('enqItems').value.trim() || 'मटेरियल पूछताछ',
        note: document.getElementById('enqNote').value.trim() || 'जल्द संपर्क'
      });
    });

    document.getElementById('enqToBillBtn')?.addEventListener('click', () => {
      state.billDraft.customerName = document.getElementById('enqName').value.trim() || state.billDraft.customerName;
      state.billDraft.site = document.getElementById('enqSite').value.trim() || state.billDraft.site;
      const itemsText = document.getElementById('enqItems').value.trim();
      if (itemsText) parseAndApplyBillVoice(`${state.billDraft.customerName} ${state.billDraft.site} ${itemsText}`, false);
      saveState();
      syncBillInputsFromState();
      renderBillDraft();
      slideToSection('sec-bill');
    });

    // Reminders
    document.getElementById('quickReminderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('remTitleInput').value.trim();
      const party = document.getElementById('remPartyInput').value.trim() || 'ग्राहक';
      const type = document.getElementById('remTypeSelect').value;
      const note = document.getElementById('remNoteInput').value.trim();
      if (!title) return;
      state.reminders.unshift({ id: `rem-${Date.now()}`, type, title, party, note, done: false });
      saveState();
      renderReminders();
      e.target.reset();
      speakText(`रिमाइंडर जोड़ा गया: ${party} के लिए ${title}`);
    });
    document.getElementById('listenAllRemindersBtn')?.addEventListener('click', () => speakRemindersSummary('all'));
    document.getElementById('listenTomorrowBtn')?.addEventListener('click', () => speakRemindersSummary('tomorrow'));
    document.getElementById('listenPendingBtn')?.addEventListener('click', () => speakRemindersSummary('pending'));

    // Customer Khata
    document.getElementById('customerSearchInput')?.addEventListener('input', renderCustomers);
    document.getElementById('clearCustSearchBtn')?.addEventListener('click', () => {
      document.getElementById('customerSearchInput').value = '';
      renderCustomers();
    });
    document.getElementById('parseKhataVoiceBtn')?.addEventListener('click', () => {
      const val = document.getElementById('khataVoiceBox').value.trim();
      if (val) {
        parseAndSaveKhataVoice(val);
        document.getElementById('khataVoiceBox').value = '';
      }
    });
    document.getElementById('customerEntryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      upsertCustomerSiteItem({
        name: document.getElementById('custNameInput').value,
        location: document.getElementById('custLocationInput').value,
        site: document.getElementById('custSiteInput').value,
        itemDesc: document.getElementById('custMaalDescInput').value,
        itemAmount: document.getElementById('custMaalAmountInput').value,
        bhada: document.getElementById('custBhadaInput').value,
        cash: document.getElementById('custCashInput').value,
        phonePe: document.getElementById('custPhonePeInput').value
      });
      speakText(`${document.getElementById('custNameInput').value} के ${document.getElementById('custSiteInput').value} खाते में एंट्री सेव हो गई।`);
      document.getElementById('custMaalDescInput').value = '';
      document.getElementById('custMaalAmountInput').value = '';
      document.getElementById('custBhadaInput').value = '';
      document.getElementById('custCashInput').value = '';
      document.getElementById('custPhonePeInput').value = '';
    });
    document.getElementById('listenKhataSummaryBtn')?.addEventListener('click', () => {
      const summary = state.customers.map((c) => {
        const baaki = c.sites.reduce((a, s) => a + calcSiteTotals(s).baaki, 0);
        return `${c.name}, ${c.sites.length} साइट, कुल बाकी ${baaki} रुपये`;
      }).join('। ');
      speakText(summary || 'खाता खाली है।', true);
    });

    // Bill Generator
    ['billCustName', 'billLocation', 'billSite', 'billBhada', 'billDiscount', 'billCash', 'billPhonePe'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        state.billDraft.customerName = document.getElementById('billCustName').value;
        state.billDraft.location = document.getElementById('billLocation').value;
        state.billDraft.site = document.getElementById('billSite').value;
        state.billDraft.bhada = Number(document.getElementById('billBhada').value) || 0;
        state.billDraft.discount = Number(document.getElementById('billDiscount').value) || 0;
        state.billDraft.cash = Number(document.getElementById('billCash').value) || 0;
        state.billDraft.phonePe = Number(document.getElementById('billPhonePe').value) || 0;
        saveState();
        renderBillDraft();
      });
    });

    document.getElementById('addBillItemBtn')?.addEventListener('click', () => {
      const desc = document.getElementById('billItemDesc').value.trim();
      const qty = Number(document.getElementById('billItemQty').value) || 1;
      const rate = Number(document.getElementById('billItemRate').value) || 0;
      if (!desc) return;
      state.billDraft.items.push({ desc, qty, rate });
      saveState();
      renderBillDraft();
      document.getElementById('billItemDesc').value = '';
      document.getElementById('billItemQty').value = '';
      document.getElementById('billItemRate').value = '';
    });

    document.getElementById('clearBillDraftBtn')?.addEventListener('click', () => {
      state.billDraft = {
        billNo: (state.billDraft.billNo || 101) + 1,
        customerName: '',
        location: 'इंदौर',
        site: '',
        items: [],
        bhada: 0,
        discount: 0,
        cash: 0,
        phonePe: 0
      };
      saveState();
      syncBillInputsFromState();
      renderBillDraft();
    });

    document.getElementById('parseBillVoiceBtn')?.addEventListener('click', () => {
      parseAndApplyBillVoice(document.getElementById('billVoiceInput').value, true);
    });
    document.getElementById('generateBillBtn')?.addEventListener('click', openBillPreviewModal);
    document.getElementById('openBillPreviewBtn')?.addEventListener('click', openBillPreviewModal);
    document.getElementById('listenBillDraftBtn')?.addEventListener('click', () => {
      const tVal = calcBillTotals();
      speakText(`${state.billDraft.customerName || 'ग्राहक'} का कुल बिल ${tVal.grandTotal} रुपये, बाकी ${tVal.balance} रुपये।`, true);
    });
    document.getElementById('listenPrintableBillBtn')?.addEventListener('click', () => {
      const tVal = calcBillTotals();
      speakText(`श्री गणेशाय नमः। ${state.shop.name} बिल ${state.billDraft.customerName} के लिए। कुल ${tVal.grandTotal} रुपये, बाकी ${tVal.balance} रुपये। धन्यवाद।`, true);
    });
    document.getElementById('printBillBtn')?.addEventListener('click', () => window.print());
    document.getElementById('downloadBillBtn')?.addEventListener('click', () => {
      const sheetHtml = document.getElementById('printableBillSheet').outerHTML;
      const doc = `<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><title>Bill-${state.billDraft.billNo}</title><style>body{font-family:sans-serif;padding:24px;}table{width:100%;border-collapse:collapse;}th,td{border:1px solid #333;padding:8px;text-align:left;}.bill-mantra,.bill-shop-head{text-align:center;}.bill-sign-row{display:flex;justify-content:space-between;margin-top:32px;}</style></head><body>${sheetHtml}</body></html>`;
      const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Jai-Maa-Traders-Bill-${state.billDraft.billNo}.html`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Orders Tabs & Forms (Owner Locked)
    document.querySelectorAll('.tab-btn[data-order-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn[data-order-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.orderTab;
        document.getElementById('orderTabSupplier')?.classList.toggle('hidden', tab !== 'supplier');
        document.getElementById('orderTabDispatch')?.classList.toggle('hidden', tab !== 'dispatch');
      });
    });

    document.getElementById('parseSupVoiceBtn')?.addEventListener('click', () => {
      const raw = normalizeSpokenNumbers(document.getElementById('supVoiceBox').value);
      if (!raw) return;
      const { name, site } = extractCustomerAndSite(raw);
      document.getElementById('supName').value = name || 'सप्लायर';
      document.getElementById('supMaal').value = extractMaterialPhrase(raw) || raw;
      const veh = raw.match(/[A-Z]{2}\s*\d{2}\s*[A-Z]{1,2}\s*\d{3,4}/i);
      if (veh) document.getElementById('supGaadi').value = veh[0].toUpperCase();
      const phone = raw.match(/\b[6-9]\d{9}\b/);
      if (phone) document.getElementById('supDriverPhone').value = phone[0];
      if (site) document.getElementById('supForWhom').value = site;
      const paid = extractMoneyAfterKeywords(raw, ['दिया', 'दिए', 'paid', 'फ़ोनपे', 'कैश']);
      const due = extractMoneyAfterKeywords(raw, ['बाकी', 'देना', 'due']);
      if (paid !== null) document.getElementById('supPaid').value = paid;
      if (due !== null) document.getElementById('supDue').value = due;
      document.getElementById('supDateTime').value = nowLabel();
      showToast('सप्लायर फॉर्म भर दिया गया — जाँचकर सेव करें!');
    });

    document.getElementById('supplierOrderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.supplierOrders.unshift({
        id: `sup-${Date.now()}`,
        supplierName: document.getElementById('supName').value.trim(),
        maalType: document.getElementById('supMaal').value.trim(),
        gaadiNoSize: document.getElementById('supGaadi').value.trim(),
        dateTime: document.getElementById('supDateTime').value.trim() || nowLabel(),
        gaadiCount: document.getElementById('supGaadiCount').value.trim() || '1 गाड़ी',
        forWhom: document.getElementById('supForWhom').value.trim(),
        driverName: document.getElementById('supDriverName').value.trim(),
        driverPhone: document.getElementById('supDriverPhone').value.trim(),
        paid: Number(document.getElementById('supPaid').value) || 0,
        due: Number(document.getElementById('supDue').value) || 0,
        payMode: document.getElementById('supPayMode').value,
        status: document.getElementById('supStatus').value,
        extra: document.getElementById('supExtra').value.trim()
      });
      saveState();
      renderOrders();
      renderReminders();
      e.target.reset();
      speakText('सेठ जी, सप्लायर ऑर्डर सेव हो गया है।');
    });

    document.getElementById('parseDispVoiceBtn')?.addEventListener('click', () => {
      const raw = normalizeSpokenNumbers(document.getElementById('dispVoiceBox').value);
      if (!raw) return;
      const { name, site } = extractCustomerAndSite(raw);
      document.getElementById('dispDateTime').value = nowLabel();
      document.getElementById('dispBy').value = 'दुकान स्टाफ / ट्रैक्टर';
      document.getElementById('dispTo').value = `${name || 'पार्टी'} ${site ? `- ${site}` : ''}`.trim();
      document.getElementById('dispMaal').value = extractMaterialPhrase(raw) || raw;
      const bhada = extractMoneyAfterKeywords(raw, ['भाड़ा', 'bhada']);
      const total = extractMoneyAfterKeywords(raw, ['कुल', 'total', 'अमाउंट']);
      const rec = extractMoneyAfterKeywords(raw, ['आ गए', 'जमा', 'received', 'दिए']);
      if (bhada !== null) document.getElementById('dispBhada').value = bhada;
      if (total !== null) document.getElementById('dispTotal').value = total;
      if (rec !== null) document.getElementById('dispReceived').value = rec;
      showToast('दुकान डिस्पैच फॉर्म भर दिया गया — जाँचकर सेव करें!');
    });

    document.getElementById('dispatchOrderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.dispatchOrders.unshift({
        id: `disp-${Date.now()}`,
        dateTime: document.getElementById('dispDateTime').value.trim() || nowLabel(),
        byWhom: document.getElementById('dispBy').value.trim(),
        toWhom: document.getElementById('dispTo').value.trim(),
        maal: document.getElementById('dispMaal').value.trim(),
        bhada: Number(document.getElementById('dispBhada').value) || 0,
        totalAmount: Number(document.getElementById('dispTotal').value) || 0,
        received: Number(document.getElementById('dispReceived').value) || 0,
        status: document.getElementById('dispStatus').value,
        extra: document.getElementById('dispExtra').value.trim()
      });
      saveState();
      renderOrders();
      renderReminders();
      e.target.reset();
      speakText('सेठ जी, दुकान से माल डालने की एंट्री सेव हो गई है।');
    });

    document.getElementById('listenOrdersBtn')?.addEventListener('click', () => {
      const msg = `सेठ जी, सप्लायर के ${state.supplierOrders.length} ऑर्डर और दुकान से डाले गए ${state.dispatchOrders.length} ऑर्डर दर्ज हैं।`;
      speakText(msg, true);
    });

    // Hisab (Owner Locked)
    ['hisabSold', 'hisabCost', 'hisabBhada'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateHisabLiveProfit);
    });

    document.getElementById('parseHisabVoiceBtn')?.addEventListener('click', () => {
      const raw = normalizeSpokenNumbers(document.getElementById('hisabVoiceBox').value);
      if (!raw) return;
      const { name } = extractCustomerAndSite(raw);
      const sold = extractMoneyAfterKeywords(raw, ['ग्राहक को दिया', 'दिया', 'बेचा', 'sold']);
      const cost = extractMoneyAfterKeywords(raw, ['अपने को मिला', 'मिला', 'खरीद', 'cost']);
      const bhada = extractMoneyAfterKeywords(raw, ['भाड़ा', 'bhada']) || 0;
      if (name) document.getElementById('hisabCustomer').value = name;
      if (sold !== null) document.getElementById('hisabSold').value = sold;
      if (cost !== null) document.getElementById('hisabCost').value = cost;
      document.getElementById('hisabBhada').value = bhada;
      const net = updateHisabLiveProfit();
      speakText(`सेठ जी, ${name || 'इस सौदे'} में नेट मुनाफ़ा ${net} रुपये बनता है।`, true);
    });

    document.getElementById('listenLiveProfitBtn')?.addEventListener('click', () => {
      const net = updateHisabLiveProfit();
      const cust = document.getElementById('hisabCustomer').value.trim() || 'इस सौदे';
      speakText(`सेठ जी, ${cust} में नेट मुनाफ़ा ${net} रुपये है।`, true);
    });

    document.getElementById('hisabForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const customerName = document.getElementById('hisabCustomer').value.trim() || 'ग्राहक';
      const soldAmount = Number(document.getElementById('hisabSold').value) || 0;
      const costAmount = Number(document.getElementById('hisabCost').value) || 0;
      const bhada = Number(document.getElementById('hisabBhada').value) || 0;
      const netProfit = soldAmount - costAmount - bhada;

      state.hisabRecords.unshift({
        id: `his-${Date.now()}`,
        customerName,
        soldAmount,
        costAmount,
        bhada,
        netProfit,
        time: nowLabel()
      });
      saveState();
      renderHisab();
      speakText(`सेठ जी, ${customerName} का हिसाब सेव हो गया। नेट मुनाफ़ा ${netProfit} रुपये है।`, true);
    });

    document.getElementById('listenAllHisabBtn')?.addEventListener('click', () => {
      const total = state.hisabRecords.reduce((a, r) => a + (Number(r.netProfit) || 0), 0);
      speakText(`सेठ जी, कुल ${state.hisabRecords.length} सौदों में आपका कुल नेट मुनाफ़ा ${total} रुपये है।`, true);
    });

    // Settings Modal
    document.getElementById('openSettingsBtn')?.addEventListener('click', () => openModal('settingsModal'));
    document.getElementById('autoSpeakCheckbox')?.addEventListener('change', (e) => {
      state.permissions.autoSpeak = !!e.target.checked;
      saveState();
    });
    document.getElementById('settingsShopForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.shop.name = document.getElementById('setShopName').value.trim() || 'जय माँ ट्रेडर्स';
      state.shop.proprietor = document.getElementById('setProprietor').value.trim() || 'Arjun Singh Yadav';
      state.shop.phone1 = document.getElementById('setPhone1').value.trim() || '7694816333';
      state.shop.phone2 = document.getElementById('setPhone2').value.trim() || '9340225316';
      state.shop.address = document.getElementById('setAddress').value.trim();
      state.shop.ownerPin = document.getElementById('setOwnerPin').value.trim() || '1234';
      saveState();
      renderAll();
      closeModal('settingsModal');
      showToast('सेटिंग्स सेव हो गईं!');
      speakText('दुकान की सेटिंग्स सेव कर ली गई हैं।');
    });

    document.getElementById('resetDemoDataBtn')?.addEventListener('click', () => {
      state = getDefaultState();
      saveState();
      renderAll();
      closeModal('settingsModal');
      showToast('डेमो डेटा सफलतापूर्वक रीसेट किया गया।');
      speakText('डेमो डेटा रीसेट कर दिया गया है।', true);
    });
  }

  // ==================== INIT ====================
  function init() {
    if ('speechSynthesis' in window) {
      const syncVoices = () => {
        loadSpeechVoices();
        updatePermissionUI();
      };
      syncVoices();
      window.speechSynthesis.onvoiceschanged = syncVoices;
    }
    renderAll();
    bindEvents();
    fetchServerKeyStatus();
    if (!state.permissions.promptedOnce) {
      setTimeout(() => openModal('permissionModal'), 500);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
