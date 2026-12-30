// Manually reviewed reference portals on 2026-12-30; not a live eligibility feed.
// No current application window, benefit amount, qualification or approval is inferred.
export const SOURCE_REVIEW_DATE = '2026-12-30';
export const MY_SCHEME_URL = 'https://www.myscheme.gov.in/faqs';
const languages = ['en', 'hi', 'ta', 'te', 'bn'];
const local = (...texts) => Object.fromEntries(languages.map((lang, i) => [lang, texts[i]]));
export const WELFARE_SOURCES = {
  'pm-awas': {
    links: ['https://pmaymis.gov.in/PMAYMIS2_2024/faq.html', 'https://pmay-urban.gov.in/index.php/guideline'],
    scope: local('PMAY Urban 2.0 housing reference; rural housing is a different route.', 'PMAY शहरी 2.0 आवास संदर्भ; ग्रामीण आवास की प्रक्रिया अलग है।', 'PMAY நகர்ப்புற 2.0 வீட்டு வசதி; கிராமப்புற வழி வேறு.', 'PMAY పట్టణ 2.0 గృహ సూచన; గ్రామీణ మార్గం వేరు.', 'PMAY শহর 2.0 আবাসনের তথ্য; গ্রামীণ আবাসনের পথ আলাদা।'),
    question: local('Check which urban housing route applies with the relevant authority.', 'संबंधित प्राधिकरण से शहरी आवास का सही विकल्प पूछें।', 'சரியான நகர்ப்புற வீட்டுவசதி வழியை அதிகாரியிடம் உறுதிசெய்யவும்.', 'సంబంధిత అధికారితో పట్టణ గృహ మార్గాన్ని నిర్ధారించండి.', 'সংশ্লিষ্ট কর্তৃপক্ষের কাছে শহুরে আবাসনের উপযুক্ত পথ যাচাই করুন।')
  },
  'pm-kisan': {
    links: ['https://pmkisan.gov.in/'],
    scope: local('Farmer support reference; States and UTs identify eligible families.', 'किसान सहायता संदर्भ; राज्य और केंद्र शासित प्रदेश पात्र परिवार पहचानते हैं।', 'விவசாயி உதவி; தகுதியுள்ள குடும்பங்களை மாநிலங்கள், ஒன்றியப் பகுதிகள் அடையாளம் காண்கின்றன.', 'రైతు సహాయం; అర్హ కుటుంబాలను రాష్ట్రాలు, కేంద్రపాలిత ప్రాంతాలు గుర్తిస్తాయి.', 'কৃষক সহায়তার তথ্য; রাজ্য ও কেন্দ্রশাসিত অঞ্চল যোগ্য পরিবার চিহ্নিত করে।'),
    question: local('Confirm the current State or UT process with its official agriculture office.', 'अपने राज्य की वर्तमान प्रक्रिया कृषि कार्यालय से पूछें।', 'மாநிலம் அல்லது ஒன்றியப் பகுதியின் நடைமுறையை வேளாண்மை அலுவலகத்தில் உறுதிசெய்யவும்.', 'రాష్ట్రం లేదా కేంద్రపాలిత ప్రాంతపు విధానాన్ని వ్యవసాయ కార్యాలయంతో నిర్ధారించండి.', 'রাজ্যের বর্তমান প্রক্রিয়া সরকারি কৃষি দপ্তরের কাছে যাচাই করুন।')
  },
  'pm-mudra': {
    links: ['https://www.financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy'],
    scope: local('Business credit reference, not a grant or guaranteed sanction.', 'व्यवसाय ऋण का संदर्भ, अनुदान या गारंटीकृत मंजूरी नहीं।', 'வணிகக் கடன் தகவல்; மானியம் அல்லது உறுதியான ஒப்புதல் அல்ல.', 'వ్యాపార రుణ సూచన; గ్రాంట్ లేదా హామీతో ఆమోదం కాదు.', 'ব্যবসায় ঋণের তথ্য, অনুদান বা নিশ্চিত মঞ্জুরি নয়।'),
    question: local('Ask an authorized lender about loan terms, costs and repayment.', 'अधिकृत ऋणदाता से शर्तें, लागत और पुनर्भुगतान पूछें।', 'அங்கீகரிக்கப்பட்ட கடன் வழங்குநரிடம் விதிமுறைகள், செலவு, திருப்பிச் செலுத்துதல் பற்றி கேளுங்கள்.', 'అధీకృత రుణదాత వద్ద షరతులు, ఖర్చులు, తిరిగి చెల్లింపు తెలుసుకోండి.', 'অনুমোদিত ঋণদাতার কাছে শর্ত, খরচ ও পরিশোধ যাচাই করুন।')
  },
  'ayushman-bharat': {
    links: ['https://beneficiary.nha.gov.in/nha/NHA-data-privacy-policy.html'],
    scope: local('National Health Authority portal reference; not a coverage or treatment decision.', 'राष्ट्रीय स्वास्थ्य प्राधिकरण पोर्टल का संदर्भ; कवरेज या उपचार का निर्णय नहीं।', 'தேசிய சுகாதார ஆணையத் தளத் தகவல்; காப்பீடு அல்லது சிகிச்சை முடிவு அல்ல.', 'జాతీయ ఆరోగ్య ప్రాధికార పోర్టల్ సూచన; కవరేజీ లేదా చికిత్స నిర్ణయం కాదు.', 'জাতীয় স্বাস্থ্য কর্তৃপক্ষের পোর্টালের তথ্য; কভারেজ বা চিকিৎসার সিদ্ধান্ত নয়।'),
    question: local('Confirm current coverage and the correct official route with the health authority.', 'स्वास्थ्य प्राधिकरण से वर्तमान कवरेज और सही प्रक्रिया पूछें।', 'சுகாதார ஆணையத்திடம் தற்போதைய பாதுகாப்பு மற்றும் சரியான வழியை உறுதிசெய்யவும்.', 'ఆరోగ్య అధికారితో ప్రస్తుత కవరేజీ, అధికారిక మార్గం నిర్ధారించండి.', 'স্বাস্থ্য কর্তৃপক্ষের কাছে বর্তমান কভারেজ ও সঠিক সরকারি পথ যাচাই করুন।')
  },
  scholarship: {
    links: ['https://scholarships.gov.in/All-Scholarships', 'https://scholarships.gov.in/aboutUs'],
    scope: local('National Scholarship Portal lists separate schemes; no universal amount or deadline.', 'राष्ट्रीय छात्रवृत्ति पोर्टल पर अलग-अलग योजनाएँ हैं; एक समान राशि या समयसीमा नहीं।', 'தேசிய உதவித்தொகைத் தளத்தில் பல தனித் திட்டங்கள் உள்ளன; ஒரே தொகை, காலக்கெடு இல்லை.', 'జాతీయ స్కాలర్‌షిప్ పోర్టల్‌లో వేర్వేరు పథకాలు; ఒకే మొత్తం లేదా గడువు లేదు.', 'জাতীয় বৃত্তি পোর্টালে আলাদা স্কিম রয়েছে; একক পরিমাণ বা সময়সীমা নেই।'),
    question: local('Identify the specific scholarship and check its institution and academic-year rules.', 'विशिष्ट छात्रवृत्ति चुनकर संस्था और शैक्षणिक वर्ष के नियम पूछें।', 'குறிப்பிட்ட உதவித்தொகையைத் தேர்ந்து, நிறுவனம் மற்றும் கல்வியாண்டு விதிகளைப் பார்க்கவும்.', 'నిర్దిష్ట స్కాలర్‌షిప్‌ను గుర్తించి సంస్థ, విద్యా సంవత్సర నియమాలు చూడండి.', 'নির্দিষ্ট বৃত্তি শনাক্ত করে প্রতিষ্ঠান ও শিক্ষাবর্ষের নিয়ম যাচাই করুন।')
  },
  'ladli-behna': {
    links: ['https://cmladlibahna.mp.gov.in/'],
    scope: local('Madhya Pradesh programme reference; check current rules and intake.', 'मध्य प्रदेश कार्यक्रम का संदर्भ; वर्तमान नियम और आवेदन अवधि जाँचें।', 'மத்தியப் பிரதேசத் திட்டம்; தற்போதைய விதிகள் மற்றும் விண்ணப்ப காலத்தைச் சரிபார்க்கவும்.', 'మధ్యప్రదేశ్ పథకం; ప్రస్తుత నియమాలు, దరఖాస్తు కాలాన్ని చూడండి.', 'মধ্যপ্রদেশের কর্মসূচির তথ্য; বর্তমান নিয়ম ও আবেদনকাল যাচাই করুন।'),
    question: local('Ask the Madhya Pradesh authority whether a current intake is open.', 'मध्य प्रदेश प्राधिकरण से पूछें कि वर्तमान आवेदन खुले हैं या नहीं।', 'மத்தியப் பிரதேச அதிகாரியிடம் தற்போது விண்ணப்பங்கள் திறந்துள்ளதா கேளுங்கள்.', 'మధ్యప్రదేశ్ అధికారిని ప్రస్తుతం దరఖాస్తులు తెరిచారా అని అడగండి.', 'মধ্যপ্রদেশ কর্তৃপক্ষের কাছে বর্তমান আবেদন খোলা কি না যাচাই করুন।')
  },
  'mukhya-awas': {
    historical: true,
    links: ['https://rhb.rajasthan.gov.in/content/raj/rhb/en/home.html', 'https://rhb.rajasthan.gov.in/content/raj/rhb/en/e-services/_-_-_--_--2021---------------------------------.html'],
    scope: local('Historical 2021 Jan Awas reference; current availability unconfirmed.', '2021 जन आवास का ऐतिहासिक संदर्भ; वर्तमान उपलब्धता अपुष्ट।', '2021 ஜன் ஆவாஸ் பழைய தகவல்; தற்போதைய கிடைப்புத் தன்மை உறுதியாகவில்லை.', '2021 జన ఆవాస్ చారిత్రక సూచన; ప్రస్తుతం అందుబాటు నిర్ధారణ కాలేదు.', '২০২১ জন আবাসের পুরনো তথ্য; বর্তমান প্রাপ্যতা নিশ্চিত নয়।'),
    question: local('Check with the Rajasthan Housing Board whether a current scheme exists before taking any further step.', 'आगे बढ़ने से पहले राजस्थान आवासन मंडल से वर्तमान योजना की पुष्टि करें।', 'மேலும் செயல்படுவதற்கு முன் தற்போதைய திட்டம் உள்ளதா ராஜஸ்தான் வீட்டுவசதி வாரியத்திடம் உறுதிசெய்யவும்.', 'తదుపరి చర్యకు ముందు ప్రస్తుత పథకం ఉందో రాజస్థాన్ హౌసింగ్ బోర్డుతో నిర్ధారించండి.', 'পরবর্তী পদক্ষেপের আগে রাজস্থান হাউজিং বোর্ডের কাছে বর্তমান স্কিম আছে কি না যাচাই করুন।')
  }
};
export const translated = (value, lang) => value[lang] || value.en;
