(() => {
'use strict';

/* ---------------- storage ---------------- */
const KEY = 'koolikhata.v1';
const store = {
  load(){ try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch(e){ return null; } },
  save(s){ try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
};
let S = store.load() || { lang:'hi-IN', me:{name:'',phone:'',min:'',place:''}, entries:[] };
S.me = S.me || {name:'',phone:'',min:'',place:''};
S.entries = S.entries || [];
const save = () => store.save(S);

/* ---------------- i18n ---------------- */
const L = {
  'hi-IN': {
    title:'कूली खाता', sub:'बोलो। हिसाब हमेशा साथ।', mic:'बोलो', listening:'सुन रहा हूँ…',
    hint:'काम के बाद एक बात बोलो: किसके यहाँ काम किया, कितना बोला, कितना दिया।',
    try:'नमूना आज़माएँ (माइक के बिना):', totaldue:'आपका कुल बाकी', for:'किसका स्टेटमेंट',
    nav:['बोलो','हिसाब','स्टेटमेंट','मैं'],
    samples:['राजेश के घर काम किया, 600 बोला था, 200 दिया','रमेश मिस्त्री के साइट पे दो दिन काम किया, 700 रोज़ का, कुछ नहीं दिया','Sharma ji ke yahan kaam kiya, rate 650, poora de diya','राजेश कितना बाकी है?'],
    readback:(e)=>`${e.employer} के यहाँ, ${dateWords(e,'hi')}, ${e.days>1? e.days+' दिन, ':''}${e.rate} रुपये रोज़ का। ${e.paid} रुपये मिले। ${owed(e)} रुपये बाकी। सही है?`,
    balance:(n,d)=>`${n} से ${d} रुपये बाकी हैं।`,
    total:(d,c)=>`कुल ${d} रुपये बाकी हैं, ${c} मालिकों से।`,
    saved:(n,d)=>`लिख लिया। ${n} से कुल ${d} रुपये बाकी।`,
    yes:'हाँ, सही है', no:'नहीं, फिर से', confirmQ:'क्या यह सही है?',
    below:(r,m)=>`₹${r} रोज़, न्यूनतम मज़दूरी ₹${m} से कम है।`,
    didyou:(a)=>`क्या यह "${a}" है?`, sameAs:'हाँ, वही', newEmp:'नहीं, नया है',
    noAmount:'रकम समझ नहीं आई। फिर से बोलिए, जैसे: "राजेश के घर, 600 बोला, 200 दिया"।',
    noEmp:'किसके यहाँ काम किया? नाम के साथ फिर से बोलिए।'
  },
  'te-IN': {
    title:'కూలీ ఖాతా', sub:'చెప్పండి. లెక్క ఎప్పుడూ మీ దగ్గరే.', mic:'చెప్పండి', listening:'వింటున్నాను…',
    hint:'పని తర్వాత ఒక మాట చెప్పండి: ఎవరి దగ్గర పని చేశారు, ఎంత అన్నారు, ఎంత ఇచ్చారు.',
    try:'ఉదాహరణ ప్రయత్నించండి:', totaldue:'మీకు రావాల్సిన మొత్తం', for:'ఎవరి స్టేట్‌మెంట్',
    nav:['చెప్పు','లెక్క','స్టేట్‌మెంట్','నేను'],
    samples:['రాజేష్ గారి ఇంట్లో పని చేశాను, 600 అన్నారు, 200 ఇచ్చారు','రమేష్ మేస్త్రి సైట్ లో రెండు రోజులు పని, రోజుకి 700, ఏమీ ఇవ్వలేదు','రాజేష్ ఎంత బాకీ?'],
    readback:(e)=>`${e.employer} దగ్గర, ${dateWords(e,'te')}, ${e.days>1? e.days+' రోజులు, ':''}రోజుకి ${e.rate} రూపాయలు. ${e.paid} రూపాయలు ఇచ్చారు. ${owed(e)} రూపాయలు బాకీ. సరేనా?`,
    balance:(n,d)=>`${n} నుండి ${d} రూపాయలు రావాలి.`,
    total:(d,c)=>`మొత్తం ${d} రూపాయలు రావాలి, ${c} మంది దగ్గర.`,
    saved:(n,d)=>`రాసుకున్నాను. ${n} నుండి మొత్తం ${d} రూపాయలు రావాలి.`,
    yes:'అవును, సరే', no:'కాదు, మళ్ళీ', confirmQ:'ఇది సరేనా?',
    below:(r,m)=>`రోజుకి ₹${r}, కనీస వేతనం ₹${m} కంటే తక్కువ.`,
    didyou:(a)=>`ఇది "${a}" ఆ?`, sameAs:'అవును, వారే', newEmp:'కాదు, కొత్తవారు',
    noAmount:'మొత్తం అర్థం కాలేదు. మళ్ళీ చెప్పండి: "రాజేష్ ఇంట్లో, 600 అన్నారు, 200 ఇచ్చారు".',
    noEmp:'ఎవరి దగ్గర పని చేశారు? పేరుతో మళ్ళీ చెప్పండి.'
  },
  'kn-IN': {
    title:'ಕೂಲಿ ಖಾತೆ', sub:'ಹೇಳಿ. ಲೆಕ್ಕ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಬಳಿ.', mic:'ಹೇಳಿ', listening:'ಕೇಳುತ್ತಿದ್ದೇನೆ…',
    hint:'ಕೆಲಸದ ನಂತರ ಒಂದು ಮಾತು ಹೇಳಿ: ಯಾರ ಬಳಿ ಕೆಲಸ, ಎಷ್ಟು ಹೇಳಿದರು, ಎಷ್ಟು ಕೊಟ್ಟರು.',
    try:'ಉದಾಹರಣೆ ಪ್ರಯತ್ನಿಸಿ:', totaldue:'ನಿಮಗೆ ಬರಬೇಕಾದ ಒಟ್ಟು', for:'ಯಾರ ಸ್ಟೇಟ್‌ಮೆಂಟ್',
    nav:['ಹೇಳಿ','ಲೆಕ್ಕ','ಸ್ಟೇಟ್‌ಮೆಂಟ್','ನಾನು'],
    samples:['ರಾಜೇಶ್ ಅವರ ಮನೆಯಲ್ಲಿ ಕೆಲಸ ಮಾಡಿದೆ, 600 ಹೇಳಿದರು, 200 ಕೊಟ್ಟರು','ರಮೇಶ್ ಮೇಸ್ತ್ರಿ ಸೈಟ್ ಅಲ್ಲಿ ಎರಡು ದಿನ, ದಿನಕ್ಕೆ 700, ಏನೂ ಕೊಟ್ಟಿಲ್ಲ','ರಾಜೇಶ್ ಎಷ್ಟು ಬಾಕಿ?'],
    readback:(e)=>`${e.employer} ಬಳಿ, ${dateWords(e,'kn')}, ${e.days>1? e.days+' ದಿನ, ':''}ದಿನಕ್ಕೆ ${e.rate} ರೂಪಾಯಿ. ${e.paid} ರೂಪಾಯಿ ಕೊಟ್ಟರು. ${owed(e)} ರೂಪಾಯಿ ಬಾಕಿ. ಸರಿನಾ?`,
    balance:(n,d)=>`${n} ಅವರಿಂದ ${d} ರೂಪಾಯಿ ಬರಬೇಕು.`,
    total:(d,c)=>`ಒಟ್ಟು ${d} ರೂಪಾಯಿ ಬರಬೇಕು, ${c} ಜನರಿಂದ.`,
    saved:(n,d)=>`ಬರೆದುಕೊಂಡೆ. ${n} ಅವರಿಂದ ಒಟ್ಟು ${d} ರೂಪಾಯಿ ಬರಬೇಕು.`,
    yes:'ಹೌದು, ಸರಿ', no:'ಇಲ್ಲ, ಮತ್ತೆ', confirmQ:'ಇದು ಸರಿನಾ?',
    below:(r,m)=>`ದಿನಕ್ಕೆ ₹${r}, ಕನಿಷ್ಠ ವೇತನ ₹${m} ಗಿಂತ ಕಡಿಮೆ.`,
    didyou:(a)=>`ಇದು "${a}" ನಾ?`, sameAs:'ಹೌದು, ಅವರೇ', newEmp:'ಇಲ್ಲ, ಹೊಸಬರು',
    noAmount:'ಮೊತ್ತ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಹೇಳಿ: "ರಾಜೇಶ್ ಮನೆ, 600 ಹೇಳಿದರು, 200 ಕೊಟ್ಟರು".',
    noEmp:'ಯಾರ ಬಳಿ ಕೆಲಸ ಮಾಡಿದಿರಿ? ಹೆಸರಿನೊಂದಿಗೆ ಮತ್ತೆ ಹೇಳಿ.'
  },
  'ta-IN': {
    title:'கூலி கணக்கு', sub:'சொல்லுங்கள். கணக்கு எப்போதும் உங்களிடம்.', mic:'சொல்லுங்க', listening:'கேட்கிறேன்…',
    hint:'வேலைக்குப் பிறகு ஒரு வரி சொல்லுங்கள்: யாரிடம் வேலை, எவ்வளவு சொன்னார், எவ்வளவு கொடுத்தார்.',
    try:'மாதிரி முயற்சி செய்யுங்கள்:', totaldue:'உங்களுக்கு வர வேண்டிய மொத்தம்', for:'யாருடைய அறிக்கை',
    nav:['சொல்','கணக்கு','அறிக்கை','நான்'],
    samples:['ராஜேஷ் வீட்டில் வேலை செய்தேன், 600 சொன்னார், 200 கொடுத்தார்','ரமேஷ் மேஸ்திரி சைட்ல ரெண்டு நாள் வேலை, நாளுக்கு 700, எதுவும் கொடுக்கல','ராஜேஷ் எவ்வளவு பாக்கி?'],
    readback:(e)=>`${e.employer} இடம், ${dateWords(e,'ta')}, ${e.days>1? e.days+' நாள், ':''}நாளுக்கு ${e.rate} ரூபாய். ${e.paid} ரூபாய் கொடுத்தார். ${owed(e)} ரூபாய் பாக்கி. சரியா?`,
    balance:(n,d)=>`${n} இடமிருந்து ${d} ரூபாய் வர வேண்டும்.`,
    total:(d,c)=>`மொத்தம் ${d} ரூபாய் வர வேண்டும், ${c} பேரிடமிருந்து.`,
    saved:(n,d)=>`எழுதிக்கொண்டேன். ${n} இடமிருந்து மொத்தம் ${d} ரூபாய் வர வேண்டும்.`,
    yes:'ஆமாம், சரி', no:'இல்லை, மீண்டும்', confirmQ:'இது சரியா?',
    below:(r,m)=>`நாளுக்கு ₹${r}, குறைந்தபட்ச ஊதியம் ₹${m} க்கு கீழே.`,
    didyou:(a)=>`இது "${a}" ஆ?`, sameAs:'ஆமாம், அவரே', newEmp:'இல்லை, புதியவர்',
    noAmount:'தொகை புரியவில்லை. மீண்டும் சொல்லுங்கள்: "ராஜேஷ் வீட்டில், 600 சொன்னார், 200 கொடுத்தார்".',
    noEmp:'யாரிடம் வேலை செய்தீர்கள்? பெயருடன் மீண்டும் சொல்லுங்கள்.'
  },
  'en-IN': {
    title:'Kooli Khata', sub:'Speak. Your wages, on record.', mic:'Speak', listening:'Listening…',
    hint:'After work, say one sentence: where you worked, what was promised, what was paid. Mixing languages is fine.',
    try:'Try a sample (no mic needed):', totaldue:'Total still owed to you', for:'Statement for',
    nav:['Speak','Balances','Statement','Me'],
    samples:["Worked at Rajesh's house today, he said 600, gave 200","Two days at Ramesh mestri site, 700 per day, nothing paid yet","Sharma ji ke yahan kaam kiya, rate 650, poora de diya","How much does Rajesh owe me?"],
    readback:(e)=>`At ${e.employer}, ${dateWords(e,'en')}, ${e.days>1? e.days+' days, ':''}${e.rate} rupees a day. Paid ${e.paid}. ${owed(e)} rupees still due. Is that right?`,
    balance:(n,d)=>`${n} owes you ${d} rupees.`,
    total:(d,c)=>`You are owed ${d} rupees in total, from ${c} employers.`,
    saved:(n,d)=>`Saved. ${n} now owes you ${d} rupees in total.`,
    yes:'Yes, correct', no:'No, say again', confirmQ:'Is this right?',
    below:(r,m)=>`₹${r}/day is below the minimum wage of ₹${m}.`,
    didyou:(a)=>`Is this "${a}"?`, sameAs:'Yes, same person', newEmp:'No, new employer',
    noAmount:"I didn't catch an amount. Try: \"Rajesh's house, said 600, gave 200\".",
    noEmp:'Who did you work for? Say it again with their name.'
  }
};
const T = () => L[S.lang] || L['en-IN'];
const short = () => S.lang.slice(0,2);

/* ---------------- helpers ---------------- */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr = (n) => '₹' + Math.round(n||0).toLocaleString('en-IN');
const owed = (e) => Math.max(0, (e.rate||0)*(e.days||1) - (e.paid||0));
const todayISO = (d=new Date()) => { const z = new Date(d.getTime() - d.getTimezoneOffset()*60000); return z.toISOString().slice(0,10); };
const fmtDate = (iso) => { try { return new Date(iso+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}); } catch(e){ return iso; } };
const shortDate = (iso) => { try { return new Date(iso+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}); } catch(e){ return iso; } };
function dateWords(e, lg){
  const t = todayISO(), y = todayISO(new Date(Date.now()-864e5));
  const W = {hi:['आज','कल'],te:['ఈ రోజు','నిన్న'],kn:['ಇಂದು','ನಿನ್ನೆ'],ta:['இன்று','நேற்று'],en:['today','yesterday']}[lg] || ['today','yesterday'];
  if (e.date === t) return W[0];
  if (e.date === y) return W[1];
  return fmtDate(e.date);
}
let toastT;
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(()=>el.classList.remove('on'), 2600); }

/* ---------------- text-to-speech ---------------- */
let voices = [];
function loadVoices(){ try { voices = speechSynthesis.getVoices() || []; } catch(e){ voices = []; } }
if ('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text, onend){
  if (!('speechSynthesis' in window)) { onend && onend(); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const want = S.lang.toLowerCase(), base = want.slice(0,2);
    const v = voices.find(v=>v.lang.toLowerCase().replace('_','-')===want) || voices.find(v=>v.lang.toLowerCase().startsWith(base));
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = S.lang; }
    u.rate = 0.95;
    let done = false; const fin = () => { if (!done){ done = true; onend && onend(); } };
    u.onend = fin; u.onerror = fin;
    speechSynthesis.speak(u);
    setTimeout(fin, Math.min(15000, 1500 + text.length * 90));
  } catch(e){ onend && onend(); }
}

/* ---------------- number parsing (multilingual, code-mixed) ---------------- */
const DIGITS = {'०':0,'१':1,'२':2,'३':3,'४':4,'५':5,'६':6,'७':7,'८':8,'९':9,'౦':0,'౧':1,'౨':2,'౩':3,'౪':4,'౫':5,'౬':6,'౭':7,'౮':8,'౯':9,'೦':0,'೧':1,'೨':2,'೩':3,'೪':4,'೫':5,'೬':6,'೭':7,'೮':8,'೯':9,'௦':0,'௧':1,'௨':2,'௩':3,'௪':4,'௫':5,'௬':6,'௭':7,'௮':8,'௯':9};
const normDigits = (s) => s.replace(/[०-९౦-౯೦-೯௦-௯]/g, c => DIGITS[c]);
// word -> value; multipliers 100/1000 handled specially
const NUMW = {};
const addW = (v, ...ws) => ws.forEach(w => NUMW[w] = v);
// English
addW(1,'one','a','an'); addW(2,'two'); addW(3,'three'); addW(4,'four'); addW(5,'five'); addW(6,'six'); addW(7,'seven'); addW(8,'eight'); addW(9,'nine'); addW(10,'ten');
addW(11,'eleven'); addW(12,'twelve'); addW(15,'fifteen'); addW(20,'twenty'); addW(30,'thirty'); addW(40,'forty'); addW(50,'fifty'); addW(60,'sixty'); addW(70,'seventy'); addW(80,'eighty'); addW(90,'ninety');
addW(100,'hundred'); addW(1000,'thousand');
// Hindi (Devanagari + roman)
addW(1,'एक','ek'); addW(2,'दो','do'); addW(3,'तीन','teen'); addW(4,'चार','char','chaar'); addW(5,'पांच','पाँच','paanch','panch'); addW(6,'छह','छः','छे','छै','chhe','che','chah');
addW(7,'सात','saat'); addW(8,'आठ','aath'); addW(9,'नौ','nau'); addW(10,'दस','das'); addW(20,'बीस','bees'); addW(25,'पच्चीस','pachchis'); addW(30,'तीस','tees'); addW(40,'चालीस','chalis'); addW(50,'पचास','pachas'); addW(60,'साठ','saath'); addW(70,'सत्तर','sattar'); addW(80,'अस्सी','assi'); addW(90,'नब्बे','nabbe');
addW(1.5,'डेढ़','डेढ','dedh'); addW(2.5,'ढाई','dhai');
addW(100,'सौ','sau','so'); addW(1000,'हज़ार','हजार','hazaar','hazar','hajar');
// Telugu
addW(1,'ఒకటి','ఒక','okati'); addW(2,'రెండు','rendu'); addW(3,'మూడు','moodu'); addW(4,'నాలుగు','naalugu'); addW(5,'ఐదు','అయిదు','aidu'); addW(6,'ఆరు','aaru'); addW(7,'ఏడు','edu'); addW(8,'ఎనిమిది','enimidi'); addW(9,'తొమ్మిది','tommidi'); addW(10,'పది','padi');
addW(50,'యాభై','yabhai'); addW(100,'వంద','వందలు','వందల','నూరు','vanda','vandalu','vandala'); addW(1000,'వెయ్యి','వేలు','వేల','veyyi');
// Kannada
addW(1,'ಒಂದು','ondu'); addW(2,'ಎರಡು','eradu'); addW(3,'ಮೂರು','mooru'); addW(4,'ನಾಲ್ಕು','naalku'); addW(5,'ಐದು','aidu'); addW(6,'ಆರು','aaru'); addW(7,'ಏಳು','elu'); addW(8,'ಎಂಟು','entu'); addW(9,'ಒಂಬತ್ತು','ombattu'); addW(10,'ಹತ್ತು','hattu');
addW(50,'ಐವತ್ತು','aivattu'); addW(100,'ನೂರು','nooru'); addW(1000,'ಸಾವಿರ','saavira');
addW(200,'ಇನ್ನೂರು'); addW(300,'ಮುನ್ನೂರು'); addW(400,'ನಾನೂರು'); addW(500,'ಐನೂರು'); addW(600,'ಆರುನೂರು','ಆರನೂರು'); addW(700,'ಏಳುನೂರು'); addW(800,'ಎಂಟುನೂರು'); addW(900,'ಒಂಬೈನೂರು');
// Tamil
addW(1,'ஒன்று','ஒரு','onnu'); addW(2,'இரண்டு','ரெண்டு','rendu'); addW(3,'மூன்று','மூணு','moonu'); addW(4,'நான்கு','நாலு','naalu'); addW(5,'ஐந்து','அஞ்சு','anju'); addW(6,'ஆறு','aaru'); addW(7,'ஏழு','ezhu'); addW(8,'எட்டு','ettu'); addW(9,'ஒன்பது','ombathu'); addW(10,'பத்து','pathu');
addW(50,'ஐம்பது','அம்பது'); addW(100,'நூறு','நூத்தி','nooru'); addW(1000,'ஆயிரம்','aayiram');
addW(200,'இருநூறு','இருநூத்தி'); addW(300,'முந்நூறு','முன்னூறு'); addW(400,'நானூறு'); addW(500,'ஐநூறு','ஐந்நூறு'); addW(600,'அறுநூறு'); addW(700,'எழுநூறு'); addW(800,'எண்ணூறு'); addW(900,'தொள்ளாயிரம்');

const DAYW = ['din','दिन','days','day','dino','दिनों','రోజులు','రోజు','ರೋಜು','ದಿನ','ದಿನಗಳು','நாள்','நாட்கள்','நாளு'];
const PER = ['roz','rozana','रोज़','रोज','रोजाना','per','daily','a','day','ka','रोज़ाना','రోజుకి','రోజుకు','ದಿನಕ್ಕೆ','நாளுக்கு'];
const PAIDW = ['diya','diye','di','दिया','दिए','दी','दिये','gave','given','paid','pay','mila','mile','मिला','मिले','advance','एडवांस','haath','ichadu','ichharu','ఇచ్చాడు','ఇచ్చారు','ఇచ్చింది','ఇచ్చిండు','ಕೊಟ್ಟರು','ಕೊಟ್ಟ','ಕೊಟ್ಟಿದ್ದಾರೆ','ಕೊಟ್ಟರೆ','kottaru','கொடுத்தார்','கொடுத்தாரு','குடுத்தாரு','குடுத்தார்','koduthar','kuduthaaru','ఇచ్చాను','received','got','de'];
const RATEW = ['bola','bole','boli','बोला','बोले','बोली','kaha','कहा','said','says','promised','promise','rate','रेट','dihadi','दिहाड़ी','mazdoori','मजदूरी','मज़दूरी','tay','तय','fix','fixed','cheppadu','cheppaaru','చెప్పాడు','చెప్పారు','అన్నాడు','అన్నారు','కూలి','ಹೇಳಿದರು','ಹೇಳಿದ್ದರು','ಹೇಳಿದ','ಕೂಲಿ','சொன்னார்','சொன்னாரு','சொன்னார்கள்','கூலி','wage','wages','kooli','coolie'];
const PREFIX = ['said','says','promised','promise','rate','gave','given','paid','pay','got','received','wage','wages','advance','of','for'].filter(w=>w!=='of'&&w!=='for');
const NOTHING = [/kuch\s*nahi/i,/कुछ\s*नहीं/,/nahi\s*diya/i,/नहीं\s*दिया/,/nothing/i,/not\s*paid/i,/didn'?t\s*pay/i,/no\s*payment/i,/ఏమీ\s*ఇవ్వలేదు/,/ఇవ్వలేదు/,/emi\s*ivvaledu/i,/ಏನೂ\s*ಕೊಟ್ಟಿಲ್ಲ/,/ಕೊಟ್ಟಿಲ್ಲ/,/எதுவும்\s*கொடுக்க/,/கொடுக்கல/,/கொடுக்கவில்லை/,/zero/i,/शून्य/];
const FULL = [/poora|pura|पूरा|पूरे|full|fully|all\s*paid|పూర్తిగా|మొత్తం\s*ఇచ్చ|ಪೂರ್ತಿ|முழுசா|முழுவதும்/i];
const ASK = /kitna|कितना|कितने|baaki|baki|बाकी|बकाया|balance|owe|owes|how much|entha|ఎంత|బాకీ|ಎಷ್ಟು|ಬಾಕಿ|எவ்வளவு|பாக்கி/i;

function tokenize(s){
  s = normDigits(s).replace(/₹\s*/g,' ').replace(/(\d),(\d)/g,'$1$2');
  s = s.replace(/(\d+)\s*(?:rs|rupees|rupaye|rupay|रुपये|रुपए|రూపాయలు|ರೂಪಾಯಿ|ரூபாய்)/gi,'$1 ');
  s = s.replace(/(\d)([^\d\s.])/g,'$1 $2').replace(/([^\d\s.])(\d)/g,'$1 $2');
  return s.toLowerCase().split(/[\s,.!?;:।"“”()'’-]+/).filter(Boolean);
}
function extractNumbers(tokens){
  const out = []; let cur = 0, total = 0, start = -1, have = false, lastWasDigit = false;
  const flush = (i) => { if (have){ out.push({v: total + cur, i: start, end: i-1}); } cur = 0; total = 0; have = false; start = -1; lastWasDigit = false; };
  tokens.forEach((t, i) => {
    if (/^\d+(\.\d+)?$/.test(t)){
      if (have && lastWasDigit) flush(i);
      if (!have) start = i;
      cur += parseFloat(t); have = true; lastWasDigit = true; return;
    }
    const v = NUMW[t];
    if (v !== undefined && !(['a','an','do','so','de'].includes(t) && !have && !(NUMW[tokens[i+1]]>=100))){
      if (!have) start = i;
      if (v === 100){ cur = (cur || 1) * 100; }
      else if (v === 1000){ total += (cur || 1) * 1000; cur = 0; }
      else if (v >= 200 && v < 1000 && v % 100 === 0){ cur = (cur || 0) + v; }
      else { cur += v; }
      have = true; lastWasDigit = false; return;
    }
    flush(i);
  });
  flush(tokens.length);
  return out;
}
const has = (list, t) => list.includes(t);
function nearestTag(tokens, n){
  // look a few tokens after, then before, for a paid / rate / days keyword
  for (let d = 1; d <= 3; d++){
    const a = tokens[n.end + d], b = tokens[n.i - d];
    // English puts the verb first ("said 600, gave 200"); Indian languages put it after ("600 bola, 200 diya")
    const order = (b && PREFIX.includes(b)) ? [b, a] : [a, b];
    for (const t of order){
      if (t === undefined) continue;
      if (has(DAYW, t) && !(tokens[n.end+d-1] && has(PER, tokens[n.end+d]))) {
        if (t === a && d === 1) return 'days';
      }
      if (has(PAIDW, t)) return 'paid';
      if (has(RATEW, t) || ((t==='per'||t==='रोज़'||t==='रोज'||t==='roz'||t==='రోజుకి'||t==='రోజుకు'||t==='ದಿನಕ್ಕೆ'||t==='நாளுக்கு'))) return 'rate';
    }
  }
  return null;
}

/* ---------------- employer extraction ---------------- */
const STOP = new Set(['main','maine','mai','mein','aaj','kal','today','yesterday','i','at','the','me','mera','ne','ko','se','he','she','they','worked','work','kaam','kiya','ke','ki','ka','house','site','मैंने','मैं','आज','कल','ने','को','काम','किया','नेను','నేను','ఈ','రోజు','నిన్న','నేడు','ನಾನು','ಇಂದು','ನಿನ್ನೆ','நான்','இன்று','நேற்று','sir','ji','for','in','on','a','an','with']);
const EMP_RX = [
  /([A-Za-zऀ-ॿ]+(?:\s+(?:ji|जी|sir|saab|sahab|साहब|साब|seth|सेठ|mistri|mestri|maistry|मिस्त्री|thekedar|ठेकेदार|anna|uncle|bhai|भाई))?)\s+(?:ke|ki|के|की)\s+(?:ghar|yahan|yaha|yahaan|site|घर|यहां|यहाँ|यहा|साइट|पास|paas|makaan|मकान)/i,
  /(?:at|for|with)\s+([A-Za-z]+(?:\s+(?:ji|sir|saab|sahab|seth|mestri|mistri|maistry|anna|uncle|bhai|garu))?)(?:'s|s|’s)?\s*(?:house|home|site|place|building|shop|farm)?/i,
  /([A-Za-z]+)(?:'s|’s)\s+(?:house|home|site|place|building|shop|farm)/i,
  /([ఀ-౿]+(?:\s+(?:గారి|గారు|మేస్త్రి|అన్న))?)\s*(?:ఇంట్లో|ఇంటి|దగ్గర|సైట్|ఇంటిలో|పొలంలో)/,
  /([ಀ-೿]+(?:\s+(?:ಅವರ|ಮೇಸ್ತ್ರಿ|ಸಾರ್|ಅಣ್ಣ))?)\s*(?:ಮನೆಯಲ್ಲಿ|ಮನೆಲಿ|ಮನೆ|ಹತ್ರ|ಬಳಿ|ಸೈಟ್)/,
  /([஀-௿]+(?:\s+(?:மேஸ்திரி|சார்|அண்ணா))?)\s*(?:வீட்டில்|வீட்டுல|வீட்டு|கிட்ட|சைட்ல|சைட்|இடம்)/,
  /([A-Za-zऀ-ॿఀ-౿ಀ-೿஀-௿]+\s+(?:mestri|mistri|maistry|मिस्त्री|మేస్త్రి|ಮೇಸ್ತ್ರಿ|மேஸ்திரி|seth|सेठ|thekedar|ठेकेदार|contractor|saab|sahab|साहब|garu|గారు))/i
];
function cleanName(n){
  n = n.trim().replace(/\s+(?:గారి|ಅವರ)$/,'').replace(/(?:'s|’s)$/,'');
  const parts = n.split(/\s+/).filter(p => !STOP.has(p.toLowerCase()));
  if (!parts.length) return '';
  return parts.map(p => /^[a-z]/.test(p) ? p[0].toUpperCase()+p.slice(1) : p).join(' ');
}
function extractEmployer(text){
  for (const rx of EMP_RX){
    const m = text.match(rx);
    if (m && m[1]){ const n = cleanName(m[1]); if (n && !NUMW[n.toLowerCase()] && !/^\d/.test(n)) return n; }
  }
  // fall back: any known employer name mentioned (below), else the first word that looks like a name
  const known = employers();
  const toks = text.toLowerCase().split(/[\s,.!?]+/);
  for (const k of known){ const first = k.toLowerCase().split(/\s+/)[0]; if (toks.some(t => t === first || sim(t, first) >= 0.8)) return k; }
  const skip = new Set([...STOP, ...PAIDW, ...RATEW, ...DAYW, ...PER]);
  const cand = text.split(/[\s,.!?।]+/).find(w => w.length >= 3 && !skip.has(w.toLowerCase()) && NUMW[w.toLowerCase()] === undefined && !/\d/.test(w) && !ASK.test(w) && !/^(how|much|does|owe|what|today|again|nothing|yet|kaam|kiya|पैसे|paise)$/i.test(w));
  return cand ? cleanName(cand) : '';
}

/* fuzzy match so "Rajes" / "Rajesh ji" collapse to one employer */
function lev(a,b){ const m=a.length,n=b.length; if(!m) return n; if(!n) return m; const d=Array.from({length:m+1},(_,i)=>[i]); for(let j=1;j<=n;j++) d[0][j]=j; for(let i=1;i<=m;i++) for(let j=1;j<=n;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[m][n]; }
const HON = /\s+(ji|जी|sir|saab|sahab|साहब|साब|garu|గారు|గారి|ಅವರ|anna|uncle|bhai|भाई)$/i;
const key = (n) => n.toLowerCase().replace(HON,'').replace(/[^\p{L}\p{M}\s]/gu,'').trim();
function sim(a,b){ a = key(a); b = key(b); if (!a || !b) return 0; if (a === b) return 1; return 1 - lev(a,b)/Math.max(a.length,b.length); }
function employers(){ const seen = new Map(); S.entries.forEach(e => { if (!seen.has(e.employer)) seen.set(e.employer, 1); }); return [...seen.keys()]; }
function bestMatch(name){
  let best = null, score = 0;
  for (const k of employers()){ const s = sim(name, k); if (s > score){ score = s; best = k; } }
  return { name: best, score };
}

/* ---------------- date ---------------- */
function extractDate(text){
  const t = text.toLowerCase();
  if (/yesterday|kal\b|कल|నిన్న|ನಿನ್ನೆ|நேற்று/.test(t) && !/kal\s+(?:aana|aaunga|dega|denge)|कल\s+(?:देगा|देंगे|दूंगा)/.test(t)) return todayISO(new Date(Date.now()-864e5));
  if (/parso|परसों|day before yesterday|మొన్న|ಮೊನ್ನೆ|முந்தாநாள்/.test(t)) return todayISO(new Date(Date.now()-2*864e5));
  return todayISO();
}

/* ---------------- main parse ---------------- */
function parse(text){
  const tokens = tokenize(text);
  const nums = extractNumbers(tokens);
  const r = { raw:text, employer: extractEmployer(text), date: extractDate(text), days:1, rate:null, paid:null, query:false, notes:[] };
  const money = [];
  nums.forEach(n => {
    const tag = nearestTag(tokens, n);
    if (tag === 'days' && n.v <= 31) r.days = n.v;
    else money.push({...n, tag});
  });
  if (ASK.test(text) && !money.some(m=>m.tag==='paid')){ r.query = true; return r; }
  money.forEach(m => { if (m.tag === 'rate' && r.rate == null) r.rate = m.v; else if (m.tag === 'paid' && r.paid == null) r.paid = m.v; });
  const untagged = money.filter(m => !m.tag).map(m => m.v);
  if (r.rate == null && r.paid == null && untagged.length >= 2){ const s = [...untagged].sort((a,b)=>b-a); r.rate = s[0]; r.paid = s[1]; }
  else {
    if (r.rate == null && untagged.length) r.rate = untagged.shift();
    if (r.paid == null && untagged.length) r.paid = untagged.shift();
  }
  if (r.paid == null){
    if (FULL.some(rx => rx.test(text)) && r.rate != null) r.paid = r.rate * r.days;
    else if (NOTHING.some(rx => rx.test(text))) r.paid = 0;
  }
  if (r.rate == null && r.paid != null && money.length === 1){ r.rate = 0; r.notes.push('advance'); }
  if (r.paid == null) r.paid = 0;
  return r;
}

/* ---------------- tamper-evident chain ---------------- */
async function sha(s){
  try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }
  catch(e){ let h = 0; for (const c of s) h = (h*31 + c.charCodeAt(0))|0; return ('00000000'+(h>>>0).toString(16)).slice(-8).repeat(8); }
}
const body = (e) => JSON.stringify([e.id,e.at,e.date,e.employer,e.days,e.rate,e.paid,e.raw,e.lang]);
async function addEntry(e){
  const prev = S.entries.length ? S.entries[S.entries.length-1].hash : 'genesis';
  e.id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())+Math.random());
  e.at = new Date().toISOString();
  e.prev = prev;
  e.hash = await sha(prev + body(e));
  S.entries.push(e); save();
}
async function verify(){
  let prev = 'genesis';
  for (const e of S.entries){ if (e.prev !== prev) return false; const h = await sha(prev + body(e)); if (h !== e.hash) return false; prev = e.hash; }
  return true;
}

/* ---------------- balances ---------------- */
function balances(){
  const m = new Map();
  for (const e of S.entries){
    const b = m.get(e.employer) || { name:e.employer, earned:0, paid:0, days:0, last:e.date, n:0 };
    b.earned += (e.rate||0)*(e.days||1); b.paid += e.paid||0; b.days += e.days||1; b.n++; if (e.date > b.last) b.last = e.date;
    m.set(e.employer, b);
  }
  return [...m.values()].map(b => ({...b, due: Math.max(0, b.earned - b.paid)})).sort((a,b)=>b.due-a.due);
}
const dueFor = (name) => (balances().find(b=>b.name===name)||{due:0}).due;

/* ---------------- speech recognition ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, live = false;
/* live mic level, so the worker (and we) can see sound is arriving */
let meter = null;
async function startMeter(){
  stopMeter();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const an = ctx.createAnalyser(); an.fftSize = 512; ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize), bars = [...document.querySelectorAll('#wave i')];
    meter = { stream, ctx, raf: 0 };
    const tick = () => {
      an.getByteTimeDomainData(buf); let peak = 0; for (const v of buf) peak = Math.max(peak, Math.abs(v - 128));
      const lvl = Math.min(1, peak / 60);
      bars.forEach((b,i) => { b.style.animation = 'none'; b.style.height = (4 + lvl * 20 * (0.6 + 0.4*Math.sin(i + Date.now()/120))) + 'px'; });
      meter.raf = requestAnimationFrame(tick);
    };
    tick();
  } catch(e){ if (e && e.name === 'NotAllowedError') showMsg('⚠ Microphone is blocked. Click the lock icon in the address bar, allow Microphone, and reload. Or type below (Wispr Flow dictation works in the box too).'); }
}
function stopMeter(){
  if (!meter) return;
  cancelAnimationFrame(meter.raf); try { meter.stream.getTracks().forEach(t=>t.stop()); meter.ctx.close(); } catch(e){}
  document.querySelectorAll('#wave i').forEach(b => { b.style.animation = ''; b.style.height = ''; });
  meter = null;
}
function listen(onFinal, attempt = 0){
  if (!SR){ toast('Voice input needs Chrome or Edge. You can type below.'); $('#typed').focus(); return; }
  if (live && attempt === 0){ try { rec.stop(); } catch(e){} return; }
  try { speechSynthesis && speechSynthesis.cancel(); } catch(e){}
  rec = new SR(); rec.lang = S.lang; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = true; let pauseStop = null;
  let silenceStop = setTimeout(()=>{ try{ rec.stop(); }catch(e){} }, 15000);
  let finalText = '', lastInterim = '', retry = false;
  rec.onstart = () => { live = true; $('#mic').classList.add('live'); $('#mic-label').textContent = T().listening; $('#wave').hidden = false; $('#heard').textContent = ''; };
  rec.onresult = (ev) => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++){ const r = ev.results[i]; if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript; }
    clearTimeout(pauseStop); pauseStop = setTimeout(()=>{ try{ rec.stop(); }catch(e){} }, 1800);
    lastInterim = interim; $('#heard').textContent = '“' + (finalText + interim).trim() + '”';
  };
  rec.onerror = (ev) => {
    // the speech service drops out now and then: quietly try once more before showing an error
    if (attempt === 0 && (ev.error === 'network' || ev.error === 'no-speech') && !finalText && !lastInterim){ retry = true; return; }
    const ua = navigator.userAgent, isEdge = /Edg\//.test(ua);
    const M = {
      'not-allowed': 'Microphone is blocked. Click the lock icon in the address bar, allow Microphone, and reload. Or type below (Wispr Flow dictation works in the box too).',
      'service-not-allowed': 'This browser blocked its speech service. If you opened the link from WhatsApp or another app, open it in Chrome itself (⋮ → Open in Chrome). Or type below (Wispr Flow dictation works in the box too).',
      'no-speech': 'No speech heard. Tap the mic and start talking straight away. If it keeps happening, check the right mic is selected and no other app (e.g. Wispr Flow) is using it.',
      'audio-capture': 'No microphone found. Plug one in or pick it in Windows Sound settings → Input.',
      'network': 'The speech service could not be reached. ' + (isEdge ? 'Edge often fails here: open the page in Google Chrome.' : 'Check your internet, or open the page in Google Chrome.'),
      'language-not-supported': 'This browser cannot recognise this language. Open the page in Google Chrome, or switch to English.'
    };
    if (isEdge && !/^(hi|en)/.test(S.lang) && (ev.error === 'no-speech' || ev.error === 'network')) M[ev.error] = 'Edge cannot recognise this language by voice. Open this page in Google Chrome for Kannada, Telugu and Tamil, or type below.';
    const msg = M[ev.error] || ('Speech error: ' + ev.error + '. Open the page in Google Chrome, or type below.');
    showMsg('⚠ ' + msg); toast(msg.split('.')[0]);
  };
  rec.onend = () => { live = false; $('#mic').classList.remove('live'); $('#mic-label').textContent = T().mic; $('#wave').hidden = true; clearTimeout(silenceStop); clearTimeout(pauseStop); if (retry){ setTimeout(()=>listen(onFinal, 1), 250); return; } const said = (finalText.trim() || lastInterim.trim()); if (said) onFinal(said); };
  try { rec.start(); } catch(e){ toast('Could not start the mic.'); }
}

/* ---------------- flow ---------------- */
let pending = null;
function handle(text){
  $('#heard').textContent = '“' + text + '”';
  const r = parse(text);
  if (r.query){ return answerQuery(r); }
  if (!r.rate && !r.paid){ speak(T().noAmount); return showMsg(T().noAmount); }
  if (!r.employer){ speak(T().noEmp); return showMsg(T().noEmp, r); }
  // employer fuzzy match
  const bm = bestMatch(r.employer);
  r.suggest = (bm.name && bm.name !== r.employer && bm.score >= 0.6) ? bm.name : null;
  if (bm.name && bm.score >= 0.92) r.employer = bm.name;
  r.lang = S.lang;
  pending = r;
  renderConfirm();
  if (r.suggest) speak(T().didyou(r.suggest));
  else speak(T().readback(r));
}
function answerQuery(r){
  const bs = balances();
  let msg;
  if (r.employer){
    const bm = bestMatch(r.employer);
    const name = bm.score >= 0.6 ? bm.name : r.employer;
    msg = T().balance(name, dueFor(name));
  } else {
    const d = bs.reduce((a,b)=>a+b.due,0); msg = T().total(d, bs.filter(b=>b.due>0).length);
  }
  showMsg(msg); speak(msg);
}
function showMsg(msg){
  const c = $('#confirm'); c.hidden = false;
  c.innerHTML = `<div style="font-size:18px">${esc(msg)}</div>`;
}
function minWage(){ const m = parseFloat(S.me.min); return isFinite(m) && m > 0 ? m : null; }
function renderConfirm(){
  const r = pending, t = T(), c = $('#confirm'); c.hidden = false;
  const mw = minWage();
  const empOpts = employers();
  c.innerHTML = `
    ${r.suggest ? `<div class="flag warn">${esc(t.didyou(r.suggest))}
      <div class="row" style="margin-top:8px"><button class="btn" id="use-sugg">${esc(t.sameAs)}</button><button class="btn" id="keep-new">${esc(t.newEmp)}</button></div></div>` : ''}
    <div class="small muted" style="margin:6px 0 4px">${esc(t.confirmQ)}</div>
    <div class="row">
      <div><label>Employer</label><input id="c-emp" list="emp-dl" value="${esc(r.employer)}"><datalist id="emp-dl">${empOpts.map(e=>`<option value="${esc(e)}">`).join('')}</datalist></div>
      <div style="flex:0 0 140px"><label>Date</label><input id="c-date" type="date" value="${esc(r.date)}"></div>
    </div>
    <div class="row">
      <div><label>Rate / day ₹</label><input id="c-rate" inputmode="numeric" value="${r.rate ?? ''}"></div>
      <div><label>Days</label><input id="c-days" inputmode="numeric" value="${r.days}"></div>
      <div><label>Paid ₹</label><input id="c-paid" inputmode="numeric" value="${r.paid ?? 0}"></div>
    </div>
    <div class="flag good" id="c-sum"></div>
    ${mw && r.rate && r.rate < mw ? `<div class="flag bad">⚠ ${esc(t.below(r.rate, mw))}</div>` : ''}
    <div class="words" style="margin-top:8px">“${esc(r.raw)}”</div>
    <div class="row" style="margin-top:12px">
      <button class="btn ok" id="c-yes">✓ ${esc(t.yes)}</button>
      <button class="btn" id="c-no">✗ ${esc(t.no)}</button>
    </div>
    <button class="btn" id="c-say" style="width:100%;margin-top:8px">🔊 Read it again</button>`;
  const upd = () => {
    r.employer = $('#c-emp').value.trim(); r.date = $('#c-date').value || todayISO();
    r.rate = parseFloat($('#c-rate').value)||0; r.days = Math.max(1, parseFloat($('#c-days').value)||1); r.paid = parseFloat($('#c-paid').value)||0;
    $('#c-sum').textContent = `Earned ${inr(r.rate*r.days)} · Paid ${inr(r.paid)} · Due ${inr(owed(r))}`;
  };
  ['#c-emp','#c-date','#c-rate','#c-days','#c-paid'].forEach(s => $(s).addEventListener('input', upd));
  upd();
  $('#c-yes').onclick = commit;
  $('#c-no').onclick = () => { pending = null; $('#confirm').hidden = true; listen(handle); };
  $('#c-say').onclick = () => speak(t.readback(r));
  if (r.suggest){
    $('#use-sugg').onclick = () => { r.employer = r.suggest; r.suggest = null; renderConfirm(); speak(t.readback(r)); };
    $('#keep-new').onclick = () => { r.suggest = null; renderConfirm(); speak(t.readback(r)); };
  }
}
async function commit(){
  const r = pending; if (!r || !r.employer) { toast(T().noEmp); return; }
  await addEntry({ date:r.date, employer:r.employer, days:r.days, rate:r.rate, paid:r.paid, raw:r.raw, lang:r.lang||S.lang });
  pending = null;
  const msg = T().saved(r.employer, dueFor(r.employer));
  showMsg('✓ ' + msg); speak(msg);
  renderAll();
}

/* ---------------- render ---------------- */
function renderBalances(){
  const bs = balances(), total = bs.reduce((a,b)=>a+b.due,0);
  $('#total-due').textContent = inr(total);
  $('#total-sub').textContent = S.entries.length ? `${S.entries.length} entries · ${bs.length} employers` : '';
  const el = $('#emp-list');
  if (!bs.length){ el.innerHTML = `<div class="empty">No entries yet. Tap the mic on the first tab and say one sentence about today's work.</div>`; return; }
  const mw = minWage();
  el.innerHTML = bs.map((b,i) => {
    const under = mw ? S.entries.filter(e=>e.employer===b.name && e.rate && e.rate < mw).length : 0;
    return `<div class="emp">
      <button class="spk" data-say="${i}" aria-label="Read aloud">🔊</button>
      <div><div class="name">${esc(b.name)}</div><div class="small muted">${b.days} day${b.days===1?'':'s'} · earned ${inr(b.earned)} · paid ${inr(b.paid)}${under?` · <span style="color:var(--danger)">${under} below min. wage</span>`:''}</div></div>
      <div class="due"><div class="small muted">due</div><b style="color:${b.due?'var(--danger)':'var(--ok)'}">${inr(b.due)}</b></div>
    </div>`;
  }).join('');
  el.querySelectorAll('[data-say]').forEach(btn => btn.onclick = () => { const b = bs[+btn.dataset.say]; speak(T().balance(b.name, b.due)); });
}
async function renderStmt(){
  const sel = $('#stmt-emp'), bs = balances(), cur = sel.value;
  sel.innerHTML = `<option value="">All employers</option>` + bs.map(b=>`<option${b.name===cur?' selected':''}>${esc(b.name)}</option>`).join('');
  const who = sel.value;
  const rows = S.entries.filter(e => !who || e.employer === who).sort((a,b)=> a.date.localeCompare(b.date) || a.at.localeCompare(b.at));
  const ok = await verify();
  const mw = minWage();
  const earned = rows.reduce((a,e)=>a+(e.rate||0)*(e.days||1),0), paid = rows.reduce((a,e)=>a+(e.paid||0),0);
  const shortfall = mw ? rows.reduce((a,e)=> a + (e.rate && e.rate<mw ? (mw-e.rate)*(e.days||1) : 0), 0) : 0;
  $('#stmt').innerHTML = !S.entries.length ? `<div class="empty">Your statement appears here once you've logged some work.</div>` : `
    <div class="stmt-head">
      <div>
        <div style="font-size:20px;font-weight:800">Wage statement</div>
        <div class="small muted">Worker: <b style="color:var(--ink)">${esc(S.me.name||'—')}</b>${S.me.phone?' · '+esc(S.me.phone):''}${S.me.place?' · '+esc(S.me.place):''}</div>
        <div class="small muted">Employer: <b style="color:var(--ink)">${esc(who||'All')}</b> · Generated ${fmtDate(todayISO())}</div>
      </div>
      <div><span class="pill ${ok?'ok':'bad'}">${ok?'✓ Record intact':'⚠ Record altered'}</span></div>
    </div>
    <div class="tbl"><table>
      <thead><tr><th>Date</th>${who?'':'<th>Employer</th>'}<th class="n">Days</th><th class="n">Rate</th><th class="n">Paid</th><th class="n">Due</th></tr></thead>
      <tbody>${rows.map(e=>`<tr>
        <td style="white-space:nowrap">${shortDate(e.date)}<div class="hash">#${e.hash.slice(0,10)}</div></td>${who?'':`<td>${esc(e.employer)}</td>`}
        <td class="n">${e.days}</td><td class="n">${inr(e.rate)}${mw && e.rate && e.rate<mw?' <span style="color:var(--danger)">⚠</span>':''}</td><td class="n">${inr(e.paid)}</td><td class="n">${inr(owed(e))}</td></tr>
        <tr><td colspan="${who?5:6}" class="words" style="border-bottom:1px solid var(--line);padding-top:0">Worker's words, recorded ${new Date(e.at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}: “${esc(e.raw)}”</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="kv" style="margin-top:14px">
      <span class="muted">Total earned</span><b>${inr(earned)}</b>
      <span class="muted">Total paid</span><b>${inr(paid)}</b>
      <span class="muted">Still owed</span><b style="color:var(--danger);font-size:20px">${inr(Math.max(0,earned-paid))}</b>
      ${mw?`<span class="muted">Below min. wage (₹${mw}/day)</span><b>${shortfall?inr(shortfall)+' short':'None'}</b>`:''}
    </div>
    <div class="small muted" style="margin-top:12px">Each entry was spoken by the worker on the day and is chained to the previous entry with SHA-256 (${S.entries.length} entries, chain head #${(S.entries[S.entries.length-1]||{hash:''}).hash.slice(0,16)}). Any edit or deletion breaks the chain and shows "Record altered".</div>`;
}
function applyLang(){
  const t = T();
  document.documentElement.lang = S.lang.slice(0,2);
  $('#lang').value = S.lang;
  $('#t-title').textContent = t.title; $('#t-sub').textContent = t.sub; $('#mic-label').textContent = t.mic; $('#t-hint').textContent = t.hint;
  $('#t-try').textContent = t.try; $('#t-totaldue').textContent = t.totaldue; $('#t-for').textContent = t.for;
  ['speak','hisaab','stmt','me'].forEach((k,i)=> $('#n-'+k).textContent = t.nav[i]);
  const LN = {'hi-IN':'हिंदी','te-IN':'తెలుగు','kn-IN':'ಕನ್ನಡ','ta-IN':'தமிழ்','en-IN':'English'};
  $('#langs').innerHTML = Object.entries(LN).map(([k,v])=>`<button class="chip${k===S.lang?' on':''}" data-l="${k}" aria-pressed="${k===S.lang}">${v}</button>`).join('');
  $('#langs').querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); applyLang(); if (pending) renderConfirm(); });
  const edgeWarn = /Edg\//.test(navigator.userAgent) && !/^(hi|en)/.test(S.lang);
  $('#t-hint').insertAdjacentHTML('afterend', '');
  let ew = document.getElementById('edge-warn'); if (!ew){ ew = document.createElement('div'); ew.id = 'edge-warn'; ew.className = 'flag warn'; $('#t-hint').after(ew); }
  ew.hidden = !edgeWarn; ew.textContent = 'Voice in this language needs Google Chrome. In Edge, type the sentence or tap a sample below.';
  $('#samples').innerHTML = t.samples.map((s,i)=>`<button class="chip" data-s="${i}">“${esc(s)}”</button>`).join('');
  $('#samples').querySelectorAll('[data-s]').forEach(b => b.onclick = () => handle(t.samples[+b.dataset.s]));
}
function renderAll(){ renderBalances(); renderStmt(); }

/* ---------------- demo data ---------------- */
async function loadDemo(){
  S.entries = [];
  const d = (n) => todayISO(new Date(Date.now() - n*864e5));
  const demo = [
    [9,"Rajesh",1,600,600,"Rajesh ke ghar kaam kiya, 600 bola, poora diya"],
    [8,"Rajesh",1,600,200,"राजेश के घर काम किया, 600 बोला था, 200 दिया"],
    [7,"Ramesh Mestri",2,700,0,"రమేష్ మేస్త్రి సైట్ లో రెండు రోజులు పని, రోజుకి 700, ఏమీ ఇవ్వలేదు"],
    [5,"Ramesh Mestri",1,700,500,"Ramesh mestri site, 700 rate, 500 diya"],
    [4,"Sharma Ji",1,450,450,"Sharma ji ke yahan, 450 bola, pura de diya"],
    [2,"Rajesh",1,600,0,"Rajesh's house again, 600, nothing paid, said next week"],
    [1,"Ramesh Mestri",1,700,300,"ರಮೇಶ್ ಮೇಸ್ತ್ರಿ ಸೈಟ್, ದಿನಕ್ಕೆ 700, 300 ಕೊಟ್ಟರು"]
  ];
  for (const [ago,emp,days,rate,paid,raw] of demo){ await addEntry({date:d(ago),employer:emp,days,rate,paid,raw,lang:S.lang}); }
  if (!S.me.name) S.me.name = 'Ravi Kumar';
  if (!S.me.min) S.me.min = '500';
  save(); fillMe(); renderAll(); toast('Demo diary loaded');
}

/* ---------------- wiring ---------------- */
function fillMe(){ $('#me-name').value = S.me.name||''; $('#me-phone').value = S.me.phone||''; $('#me-min').value = S.me.min||''; $('#me-place').value = S.me.place||''; }
['name','phone','min','place'].forEach(k => $('#me-'+k).addEventListener('input', e => { S.me[k] = e.target.value; save(); renderAll(); }));
$('#lang').onchange = (e) => { S.lang = e.target.value; save(); applyLang(); if (pending) renderConfirm(); };
$('#mic').onclick = () => listen(handle);
$('#typed-go').onclick = () => { const v = $('#typed').value.trim(); if (v){ $('#typed').value=''; handle(v); } };
$('#typed').addEventListener('keydown', e => { if (e.key === 'Enter') $('#typed-go').click(); });
$('#say-total').onclick = () => { const bs = balances(); speak(T().total(bs.reduce((a,b)=>a+b.due,0), bs.filter(b=>b.due>0).length)); };
$('#stmt-emp').onchange = renderStmt;
$('#print').onclick = () => window.print();
$('#share').onclick = async () => {
  const who = $('#stmt-emp').value; const bs = balances().filter(b=>!who||b.name===who);
  const text = `Kooli Khata wage statement${S.me.name?' for '+S.me.name:''}\n` + bs.map(b=>`${b.name}: ${b.days} days, earned ${inr(b.earned)}, paid ${inr(b.paid)}, owed ${inr(b.due)}`).join('\n');
  try { if (navigator.share) await navigator.share({title:'Kooli Khata statement', text}); else { await navigator.clipboard.writeText(text); toast('Statement copied'); } } catch(e){}
};
$('#load-demo').onclick = loadDemo;
$('#wipe').onclick = () => { if (confirm('Erase every entry on this phone?')){ S.entries = []; save(); renderAll(); toast('Erased'); } };
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on', x===b));
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on', x.id==='tab-'+b.dataset.tab));
  if (b.dataset.tab !== 'speak') renderAll();
  window.scrollTo(0,0);
});

// expose parser for testing
window.__kk = { parse, tokenize, extractNumbers };

fillMe(); applyLang(); renderAll();
})();
