import { WELFARE_SOURCES, translated } from '../data/welfareSources.js';
import { SCHEMES_DB } from '../data/schemes.js';
import { matchesCatalogRegion, CATALOG_LANGUAGES } from './catalog.js';

const LANGS = CATALOG_LANGUAGES;
const keywords = {
  'pm-awas': ['house', 'housing', 'home', 'awas', 'pmay', 'आवास', 'घर', 'मकान', 'வீடு', 'வீட்டுவசதி', 'ఇల్లు', 'గృహ', 'বাড়ি', 'আবাসন'],
  'pm-kisan': ['farmer', 'farm', 'kisan', 'agriculture', 'crop', 'किसान', 'खेती', 'விவசாய', 'రైతు', 'వ్యవసాయ', 'কৃষক', 'কৃষি'],
  'pm-mudra': ['business', 'mudra', 'shop', 'enterprise', 'dairy', 'व्यवसाय', 'दुकान', 'व्यापार', 'தொழில்', 'வணிக', 'వ్యాపార', 'దుకాణ', 'ব্যবসা', 'দোকান'],
  'ayushman-bharat': ['health', 'hospital', 'medical', 'ayushman', 'insurance', 'स्वास्थ्य', 'अस्पताल', 'आयुष्मान', 'சுகாதார', 'மருத்துவ', 'ఆరోగ్య', 'ఆసుపత్రి', 'স্বাস্থ্য', 'হাসপাতাল'],
  scholarship: ['scholarship', 'student', 'study', 'education', 'engineering', 'college', 'छात्र', 'शिक्षा', 'पढ़', 'छात्रवृत्ति', 'கல்வி', 'மாணவ', 'విద్య', 'స్కాలర్', 'শিক্ষা', 'বৃত্তি'],
  'ladli-behna': ['ladli', 'women', 'लाडली', 'महिला', 'பெண்', 'మహిళ', 'মহিলা'],
  'mukhya-awas': ['house', 'housing', 'home', 'awas', 'आवास', 'घर', 'मकान', 'வீடு', 'ఇల్లు', 'বাড়ি'],
};

const text = {
  en: { heading: 'Catalog-based welfare roadmap (demo)', intro: 'These are possible leads in this bundled catalog, not an eligibility decision or a current government record.', none: 'No matching scheme was found in the bundled catalog. Browse the catalog or check the relevant official government portal; this demo cannot determine eligibility.', verify: '1. Open the listed official portal.\n2. Confirm the current eligibility, documents, deadlines and application process there.\n3. Apply only through an official channel. Do not share Aadhaar, bank details, OTPs or passwords here.', portal: 'Catalog portal (verify independently)' },
  hi: { heading: 'कैटलॉग आधारित कल्याण रोडमैप (डेमो)', intro: 'ये स्थानीय कैटलॉग के संभावित विकल्प हैं, पात्रता का निर्णय या वर्तमान सरकारी रिकॉर्ड नहीं।', none: 'स्थानीय कैटलॉग में कोई मेल नहीं मिला। कैटलॉग या संबंधित आधिकारिक सरकारी पोर्टल देखें। यह डेमो पात्रता निर्धारित नहीं करता।', verify: '1. सूचीबद्ध आधिकारिक पोर्टल खोलें।\n2. वर्तमान पात्रता, दस्तावेज़, समयसीमा और आवेदन प्रक्रिया की पुष्टि करें।\n3. केवल आधिकारिक माध्यम से आवेदन करें। यहाँ आधार, बैंक विवरण, ओटीपी या पासवर्ड साझा न करें।', portal: 'कैटलॉग पोर्टल (स्वतंत्र पुष्टि करें)' },
  ta: { heading: 'பட்டியல் அடிப்படையிலான நலத்திட்ட வழிகாட்டி (மாதிரி)', intro: 'இவை உள்ளூர் பட்டியலில் உள்ள சாத்தியமான வழிகள்; தகுதி முடிவு அல்லது தற்போதைய அரசு பதிவு அல்ல.', none: 'உள்ளூர் பட்டியலில் பொருந்தும் திட்டம் இல்லை. அதிகாரப்பூர்வ அரசு தளத்தில் சரிபார்க்கவும். இந்த மாதிரி தகுதியைத் தீர்மானிக்காது.', verify: '1. பட்டியலில் உள்ள அரசு தளத்தைத் திறக்கவும்.\n2. தற்போதைய தகுதி, ஆவணங்கள், காலக்கெடு மற்றும் விண்ணப்ப முறையை உறுதிப்படுத்தவும்.\n3. ஆதார், வங்கித் தகவல், OTP அல்லது கடவுச்சொல் இங்கே பகிர வேண்டாம்.', portal: 'பட்டியல் தளம் (தனியாகச் சரிபார்க்கவும்)' },
  te: { heading: 'కేటలాగ్ ఆధారిత సంక్షేమ మార్గదర్శకం (డెమో)', intro: 'ఇవి స్థానిక కేటలాగ్‌లోని సూచనలు మాత్రమే; అర్హత నిర్ణయం లేదా తాజా ప్రభుత్వ రికార్డు కాదు.', none: 'స్థానిక కేటలాగ్‌లో సరిపోలే పథకం లేదు. అధికారిక ప్రభుత్వ పోర్టల్‌ను పరిశీలించండి. ఈ డెమో అర్హతను నిర్ణయించదు.', verify: '1. జాబితాలోని ప్రభుత్వ పోర్టల్‌ను తెరవండి.\n2. తాజా అర్హత, పత్రాలు, గడువు మరియు దరఖాస్తు విధానాన్ని నిర్ధారించండి.\n3. ఆధార్, బ్యాంక్ వివరాలు, OTPలు లేదా పాస్‌వర్డ్‌లు ఇక్కడ పంచుకోవద్దు.', portal: 'కేటలాగ్ పోర్టల్ (స్వతంత్రంగా నిర్ధారించండి)' },
  bn: { heading: 'ক্যাটালগ-ভিত্তিক কল্যাণ পরিকল্পনা (ডেমো)', intro: 'এগুলি স্থানীয় ক্যাটালগে থাকা সম্ভাব্য পথ, যোগ্যতার সিদ্ধান্ত বা বর্তমান সরকারি রেকর্ড নয়।', none: 'স্থানীয় ক্যাটালগে মিল পাওয়া যায়নি। সংশ্লিষ্ট সরকারি পোর্টাল দেখুন। এই ডেমো যোগ্যতা নির্ধারণ করে না।', verify: '1. তালিকাভুক্ত সরকারি পোর্টাল খুলুন।\n2. বর্তমান যোগ্যতা, নথি, সময়সীমা এবং আবেদনের প্রক্রিয়া নিশ্চিত করুন।\n3. এখানে আধার, ব্যাংক তথ্য, OTP বা পাসওয়ার্ড শেয়ার করবেন না।', portal: 'ক্যাটালগ পোর্টাল (স্বতন্ত্রভাবে যাচাই করুন)' },
};

function contains(query, term) {
  // ASCII words must be whole words, not substrings such as "home" in "homeless".
  if (/^[a-z]+$/i.test(term)) return new RegExp('(?:^|[^a-z])' + term + '(?:$|[^a-z])', 'i').test(query);
  return query.includes(term);
}

export function buildDemoRoadmap(prompt, lang = 'en', state = 'All States') {
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 2000) {
    throw new RangeError('Enter a general goal of 1–2000 characters.');
  }
  lang = LANGS.includes(lang) ? lang : 'en';
  const copy = text[lang];
  const query = prompt.normalize('NFKC').toLowerCase();
  const eligibleRegion = s => matchesCatalogRegion(s, state);
  const hits = SCHEMES_DB
    .filter(eligibleRegion)
    .map(s => ({ s, score: (keywords[s.id] || []).filter(k => contains(query, k)).length }))
    .filter(row => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(row => row.s);
  const lines = hits.map(s => `### ${s.name[lang] || s.name.en}\n${translated(WELFARE_SOURCES[s.id].scope, lang)}\n[${copy.portal}](${WELFARE_SOURCES[s.id].links[0]})`);
  const result = hits.length ? [copy.intro, ...lines, copy.verify] : [copy.none, copy.verify];
  return { text: `## ${copy.heading}\n\n${result.join('\n\n')}`, detectedLang: lang, source: 'bundled-demo-catalog', candidateSchemeIds: hits.map(s => s.id), roadmap: null };
}

export function inspectDemoMessage(message) {
  if (typeof message !== 'string' || !message.trim() || message.length > 5000) {
    throw new RangeError('Enter a redacted sample message of 1–5000 characters.');
  }
  const indicators = [];
  if (/\b(?:otp|password|pin|cvv|verification code)\b|ओटीपी|पासवर्ड/i.test(message)) indicators.push('request or mention of sensitive credentials');
  if (/\b(?:upi|deposit|processing fee|security fee|advance fee|pay now)\b|जमा|भुगतान/i.test(message)) indicators.push('payment language');
  if (/\b(?:urgent|immediately|last chance|expires?|blocked|suspended)\b|तुरंत/i.test(message)) indicators.push('urgency or pressure language');
  if (/https?:\/\/|\bwww\./i.test(message)) indicators.push('a link whose destination has not been verified');
  return {
    category: indicators.length ? 'review-indicators' : 'unverified',
    indicators,
    reason: indicators.length ? 'Found text patterns: ' + indicators.join('; ') + '. These are warning signs, not proof of fraud.' : 'No listed text pattern was found. This does not establish safety.',
    recommendation: 'Do not click unknown links, share credentials or send money. Confirm the message independently through the relevant official government portal or trusted official contact.',
  };
}
