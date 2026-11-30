/* ScamSaathi prototype. Detection = SIMULATED keyword/pattern rules, not a real security scan. */
const SPEECH={te:'te-IN',hi:'hi-IN',en:'en-IN'},NAMES={te:'తెలుగు',hi:'हिन्दी',en:'English'};
const T={
tag:{en:'Protect. Explain. Empower.',te:'రక్షణ. అవగాహన. ధైర్యం.',hi:'बचाव. समझ. भरोसा.'},
welcome:{en:'Hello! I am ScamSaathi, your friend against online scams.',te:'నమస్తే! నేను స్కామ్‌సాథీ, ఆన్‌లైన్ మోసాల నుండి మీకు తోడుగా ఉంటాను.',hi:'नमस्ते! मैं स्कैमसाथी हूँ, ऑनलाइन ठगी से आपका साथी।'},
pick:{en:'Choose your language',te:'మీ భాషను ఎంచుకోండి',hi:'अपनी भाषा चुनें'},
cont:{en:'Continue',te:'కొనసాగించండి',hi:'आगे बढ़ें'},
home1:{en:'How can I help you today?',te:'ఈ రోజు నేను మీకు ఎలా సహాయం చేయాలి?',hi:'आज मैं आपकी कैसे मदद करूँ?'},
checkBtn:{en:'Check a message or link',te:'సందేశం లేదా లింక్ చెక్ చేయండి',hi:'संदेश या लिंक जांचें'},
tapMic:{en:'Tap the red microphone to ask anything.',te:'ఏదైనా అడగడానికి ఎర్ర మైక్ నొక్కండి.',hi:'कुछ भी पूछने के लिए लाल माइक दबाएं।'},
n1:{en:'Home',te:'హోమ్',hi:'होम'},n2:{en:'Check',te:'చెక్',hi:'जांच'},n3:{en:'Family',te:'కుటుంబం',hi:'परिवार'},
paste:{en:'Paste the message here',te:'సందేశాన్ని ఇక్కడ పెట్టండి',hi:'संदेश यहाँ चिपकाएं'},
samples:{en:'Try a sample',te:'నమూనా ప్రయత్నించండి',hi:'नमूना आज़माएं'},
go:{en:'Check now',te:'ఇప్పుడు చెక్ చేయండి',hi:'अभी जांचें'},
sim:{en:'Prototype: demo of detection using simple pattern rules. It is NOT a real security scan and can never prove a link is safe.',te:'ప్రోటోటైప్: సాధారణ నియమాలతో చేసిన డెమో. ఇది నిజమైన సెక్యూరిటీ స్కాన్ కాదు, లింక్ సురక్షితమని ఎప్పటికీ హామీ ఇవ్వదు.',hi:'प्रोटोटाइप: सरल नियमों से बना डेमो। यह असली सुरक्षा जांच नहीं है और किसी लिंक के सुरक्षित होने की गारंटी नहीं देता।'},
why:{en:'Why it looks suspicious',te:'ఇది ఎందుకు అనుమానాస్పదం',hi:'यह संदिग्ध क्यों है'},
todo:{en:'What to do',te:'ఏమి చేయాలి',hi:'क्या करें'},
replay:{en:'🔊 Listen again',te:'🔊 మళ్లీ వినండి',hi:'🔊 फिर से सुनें'},
und:{en:'Did you understand?',te:'మీకు అర్థమైందా?',hi:'क्या आप समझ गए?'},
yes:{en:'Yes, understood',te:'అవును, అర్థమైంది',hi:'हाँ, समझ गया'},
no:{en:'No, explain simply',te:'లేదు, సులభంగా చెప్పండి',hi:'नहीं, आसान में बताएं'},
great:{en:'Great! Stay careful and ask me anytime.',te:'బాగుంది! జాగ్రత్తగా ఉండండి, ఎప్పుడైనా అడగండి.',hi:'बहुत अच्छे! सावधान रहें और कभी भी पूछें।'},
tell:{en:'Tell my family',te:'కుటుంబానికి చెప్పండి',hi:'परिवार को बताएं'},
noFam:{en:'Add a family member first (Family tab).',te:'ముందు కుటుంబ సభ్యుడిని చేర్చండి (కుటుంబం ట్యాబ్).',hi:'पहले परिवार का सदस्य जोड़ें (परिवार टैब)।'},
confirm:{en:'This opens WhatsApp with the message below. Nothing is sent until you press Send there.',te:'ఇది క్రింది సందేశంతో వాట్సాప్ తెరుస్తుంది. అక్కడ Send నొక్కే వరకు ఏదీ పంపబడదు.',hi:'यह नीचे के संदेश के साथ व्हाट्सऐप खोलेगा। वहाँ Send दबाने तक कुछ नहीं भेजा जाएगा।'},
send:{en:'Open WhatsApp',te:'వాట్సాప్ తెరవండి',hi:'व्हाट्सऐप खोलें'},cancel:{en:'Cancel',te:'రద్దు',hi:'रद्द करें'},
famT:{en:'Family Safety Circle',te:'కుటుంబ భద్రతా వలయం',hi:'परिवार सुरक्षा घेरा'},
famI:{en:'You decide who is told and what they can see. Only for high-risk results.',te:'ఎవరికి చెప్పాలో, ఏమి చూపాలో మీరే నిర్ణయిస్తారు. అధిక ప్రమాదానికి మాత్రమే.',hi:'किसे बताना है और क्या दिखाना है, आप तय करते हैं। केवल ज्यादा खतरे के लिए।'},
nm:{en:'Name',te:'పేరు',hi:'नाम'},ph:{en:'WhatsApp number',te:'వాట్సాప్ నంబర్',hi:'व्हाट्सऐप नंबर'},add:{en:'Add',te:'చేర్చండి',hi:'जोड़ें'},
s1:{en:'Tell them the type of scam',te:'మోసం రకం చెప్పండి',hi:'स्कैम का प्रकार बताएं'},
s2:{en:'Include the message text',te:'సందేశం పాఠం చేర్చండి',hi:'संदेश का टेक्स्ट शामिल करें'},
s3:{en:'Include the link',te:'లింక్ చేర్చండి',hi:'लिंक शामिल करें'},
auto:{en:'Offer to alert family on high-risk results',te:'అధిక ప్రమాదంలో కుటుంబానికి చెప్పమని సూచించు',hi:'ज्यादा खतरे पर परिवार को बताने का सुझाव दें'},
mis:{en:"I didn't understand that. Could you please repeat?",te:'నాకు అర్థం కాలేదు. దయచేసి మళ్లీ చెప్పగలరా?',hi:'मुझे समझ नहीं आया। कृपया फिर से बोलें?'},
listen:{en:'Listening… please speak slowly.',te:'వింటున్నాను… నెమ్మదిగా చెప్పండి.',hi:'सुन रहा हूँ… धीरे बोलें।'},
heard:{en:'I heard:',te:'నేను విన్నది:',hi:'मैंने सुना:'},
type:{en:'Or type your question',te:'లేదా మీ ప్రశ్న టైప్ చేయండి',hi:'या अपना सवाल लिखें'},
ask:{en:'Ask',te:'అడగండి',hi:'पूछें'},close:{en:'Close',te:'మూసివేయండి',hi:'बंद करें'},
noMic:{en:'Voice input is not supported in this browser. Please type.',te:'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు. దయచేసి టైప్ చేయండి.',hi:'इस ब्राउज़र में वॉइस इनपुट नहीं है। कृपया लिखें।'},
noVoice:{en:'Spoken audio is not available for this language on this device. Please read the text.',te:'ఈ పరికరంలో ఈ భాషకు ఆడియో లేదు. దయచేసి టెక్స్ట్ చదవండి.',hi:'इस डिवाइस पर इस भाषा का ऑडियो नहीं है। कृपया टेक्स्ट पढ़ें।'},
num:{en:'I heard some numbers. I will not repeat or guess numbers. Never tell anyone your OTP, PIN or account number.',te:'కొన్ని అంకెలు వినిపించాయి. నేను అంకెలను పునరావృతం చేయను, ఊహించను. OTP, PIN, ఖాతా నంబర్ ఎవరికీ చెప్పకండి.',hi:'कुछ अंक सुनाई दिए। मैं अंक दोहराऊँगा या अंदाज़ा नहीं लगाऊँगा। OTP, PIN, खाता नंबर किसी को न बताएं।'},
lv:{high:{en:'High risk',te:'ఎక్కువ ప్రమాదం',hi:'ज्यादा खतरा'},med:{en:'Be careful',te:'జాగ్రత్త',hi:'सावधान'},low:{en:'No obvious red flags',te:'స్పష్టమైన హెచ్చరికలు లేవు',hi:'कोई साफ चेतावनी नहीं'}},
warn:{high:{en:"Careful! This message looks suspicious. Please don't open the link or share any OTP.",te:'జాగ్రత్త! ఈ సందేశం అనుమానాస్పదంగా ఉంది. దయచేసి లింక్ తెరవకండి, OTP చెప్పకండి.',hi:'सावधान! यह संदेश संदिग्ध लग रहा है। कृपया लिंक न खोलें और OTP किसी को न बताएं।'},
med:{en:'Be careful. This has some warning signs. Please check in your bank’s official app first.',te:'కొంచెం జాగ్రత్త. ఇందులో కొన్ని అనుమానాస్పద సంకేతాలు ఉన్నాయి. ముందు బ్యాంక్ అధికారిక యాప్‌లో చూడండి.',hi:'थोड़ा सावधान रहें। इसमें कुछ चेतावनी के संकेत हैं। पहले बैंक के आधिकारिक ऐप में जांचें।'},
low:{en:'I found no obvious warning signs, but this does not prove it is safe. If unsure, ask a family member.',te:'స్పష్టమైన హెచ్చరికలు కనిపించలేదు, కానీ ఇది సురక్షితమని హామీ కాదు. సందేహం ఉంటే కుటుంబ సభ్యుడిని అడగండి.',hi:'कोई साफ चेतावनी नहीं मिली, पर यह सुरक्षित होने की गारंटी नहीं है। शक हो तो घर के किसी सदस्य से पूछें।'}},
R:{short:{en:'The link is shortened, so the real website is hidden.',te:'లింక్ చిన్నదిగా మార్చబడింది, అసలు వెబ్‌సైట్ కనిపించడం లేదు.',hi:'लिंक छोटा करके छिपाया गया है, असली वेबसाइट दिख नहीं रही।'},
http:{en:'The link is not secure (no https).',te:'ఈ లింక్ సురక్షిత (https) కాదు.',hi:'यह लिंक सुरक्षित (https) नहीं है।'},
tld:{en:'The website name looks odd, not like a real bank site.',te:'వెబ్‌సైట్ పేరు విచిత్రంగా ఉంది, బ్యాంక్ అసలు సైట్ కాదు.',hi:'वेबसाइट का नाम अजीब है, यह बैंक की असली साइट नहीं लगती।'},
brand:{en:"It uses a bank's name but is not the bank's official website.",te:'బ్యాంక్ పేరు ఉంది కానీ ఇది బ్యాంక్ అధికారిక వెబ్‌సైట్ కాదు.',hi:'इसमें बैंक का नाम है, पर यह बैंक की आधिकारिक वेबसाइट नहीं है।'},
urgent:{en:'It scares you into acting immediately.',te:'భయపెట్టి వెంటనే చేయమని ఒత్తిడి చేస్తోంది.',hi:'डराकर तुरंत कुछ करने का दबाव बना रहा है।'},
otp:{en:'It asks for an OTP / PIN / password. Banks never ask for these.',te:'OTP / PIN / పాస్‌వర్డ్ అడుగుతోంది. బ్యాంక్ ఎప్పుడూ అడగదు.',hi:'OTP / PIN / पासवर्ड माँग रहा है। बैंक कभी नहीं माँगता।'},
bait:{en:'It uses a prize, KYC, bill or refund as bait or fear.',te:'బహుమతి, KYC, బిల్లు లేదా రీఫండ్ అని ఆశ లేదా భయం చూపిస్తోంది.',hi:'इनाम, KYC, बिल या रिफंड का लालच या डर दिखा रहा है।'},
apk:{en:'It asks you to install an app file (.apk), which is dangerous.',te:'యాప్ ఫైల్ (.apk) ఇన్‌స్టాల్ చేయమంటోంది, ఇది ప్రమాదకరం.',hi:'ऐप फ़ाइल (.apk) इंस्टॉल करने को कह रहा है, यह खतरनाक है।'}},
acts:{en:["Do not open the link.","Open your bank's official app to check.","Never share your OTP with anyone.","If money is lost, call 1930 at once."],te:['లింక్ తెరవకండి.','బ్యాంక్ అధికారిక యాప్ తెరిచి చూడండి.','OTP ఎవరికీ చెప్పకండి.','డబ్బు పోతే వెంటనే 1930 కి కాల్ చేయండి.'],hi:['लिंक न खोलें।','अपना आधिकारिक बैंक ऐप खोलकर जांचें।','OTP किसी को न बताएं।','पैसे कट जाएं तो तुरंत 1930 पर कॉल करें।']},
simple:{en:"In simple words: someone fake wants your money. You would not hand your house key to a stranger, so don't give your OTP. Do nothing, and show this to someone you trust.",te:'సులభంగా చెబుతాను: ఇది మీ డబ్బు కోసం ఎవరో పంపిన నకిలీ సందేశం. ఇంటి తాళం చెవి అపరిచితుడికి ఇవ్వనట్టే OTP ఇవ్వకండి. ఏమీ చేయకండి, నమ్మకమైన వారికి చూపించండి.',hi:'आसान शब्दों में: यह किसी ठग का नकली संदेश है जो आपके पैसे चाहता है। अजनबी को घर की चाबी नहीं देते, वैसे OTP न दें। कुछ न करें, किसी अपने को दिखाएं।'},
A:{kyc:{en:'KYC means "Know Your Customer". The bank checks your ID card to confirm the account is really yours. Real KYC is done at the branch or in the official app, never through a link in an SMS.',te:"KYC అంటే 'మీ గురించి తెలుసుకోవడం'. బ్యాంక్ మీ గుర్తింపు కార్డు చూసి ఖాతా మీదేనని నిర్ధారిస్తుంది. నిజమైన KYC బ్యాంక్ శాఖలో లేదా అధికారిక యాప్‌లో చేస్తారు, SMS లింక్ ద్వారా కాదు.",hi:"KYC का मतलब 'अपने ग्राहक को जानो'। बैंक आपका पहचान पत्र देखकर पक्का करता है कि खाता आपका ही है। असली KYC बैंक शाखा या आधिकारिक ऐप में होता है, SMS के लिंक से नहीं।"},
otp:{en:"An OTP is like your house key. Anyone who has it can open your account. Even bank staff never ask for it. If someone asks, never tell them.",te:'OTP అంటే మీ ఇంటి తాళం చెవి లాంటిది. అది ఉంటే ఎవరైనా మీ ఖాతా తెరవగలరు. బ్యాంక్ వాళ్లు కూడా OTP అడగరు. ఎవరు అడిగినా చెప్పకండి.',hi:'OTP आपके घर की चाबी जैसा है। यह किसी को मिल जाए तो वह आपका खाता खोल सकता है। बैंक वाले भी OTP नहीं माँगते। कोई माँगे तो कभी न बताएं।'},
link:{en:"Don't open unknown links. If it is about your bank, open the official bank app yourself, or ask a family member.",te:'తెలియని లింక్ తెరవకండి. బ్యాంక్ గురించి అయితే అధికారిక బ్యాంక్ యాప్ మీరే తెరిచి చూడండి, లేదా కుటుంబ సభ్యుడిని అడగండి.',hi:'अनजान लिंक न खोलें। बैंक का संदेश हो तो आधिकारिक बैंक ऐप खुद खोलकर देखें, या घर के किसी सदस्य से पूछें।'},
paid:{en:"Don't panic. Call 1930 now, the cyber crime helpline. Also tell your bank so they can block your card or account.",te:'భయపడకండి. వెంటనే 1930 కి కాల్ చేయండి, ఇది సైబర్ క్రైమ్ హెల్ప్‌లైన్. మీ బ్యాంక్‌కి కూడా చెప్పి కార్డు లేదా ఖాతా బ్లాక్ చేయించండి.',hi:'घबराएं नहीं। तुरंत 1930 पर कॉल करें, यह साइबर क्राइम हेल्पलाइन है। अपने बैंक को भी बताकर कार्ड या खाता ब्लॉक करवाएं।'},
upi:{en:'You never need a PIN to receive money. If someone says "accept the request and money will come", it is a scam. Entering your PIN sends money out.',te:"డబ్బు తీసుకోవడానికి PIN అవసరం లేదు. ఎవరైనా 'రిక్వెస్ట్ అంగీకరించండి, డబ్బు వస్తుంది' అంటే అది మోసం. PIN వేస్తే మీ డబ్బు పోతుంది.",hi:"पैसे लेने के लिए PIN नहीं डालना पड़ता। कोई कहे 'रिक्वेस्ट मंजूर करें, पैसे आएंगे' तो यह ठगी है। PIN डालते ही आपके पैसे कट जाएंगे।"},
none:{en:'I can help with: KYC, OTP, unknown links, UPI requests, or what to do if money is lost. Please ask about one of these.',te:'నేను వీటిలో సహాయం చేయగలను: KYC, OTP, తెలియని లింక్‌లు, UPI రిక్వెస్ట్, లేదా డబ్బు పోతే ఏమి చేయాలి. వీటిలో ఒకటి అడగండి.',hi:'मैं इनमें मदद कर सकता हूँ: KYC, OTP, अनजान लिंक, UPI रिक्वेस्ट, या पैसे कट जाने पर क्या करें। इनमें से कुछ पूछें।'}}};
/* keywords include Telugu/Hindi script + English so code-switched speech still matches */
const KW=[['paid',/paid|lost|money gone|cheated|1930|పోయింది|డబ్బు పోయ|మోసపోయ|कट गए|पैसे कट|गंवा|ठगा/],['upi',/upi|collect|request|pin\b|రిక్వెస్ట్|పిన్|रिक्वेस्ट|पिन/],['kyc',/kyc|కెవైసి|కేవైసీ|केवाईसी/],['otp',/otp|ఓటీపీ|ఓ టి పి|ओटीपी/],['link',/link|లింక్|लिंक|click|క్లిక్/]];
const SAMPLES=[
['SBI KYC','Dear customer, your SBI YONO account will be blocked today. Update KYC immediately: http://sbi-kyc-update.xyz/login'],
['Electricity bill','Your electricity will be disconnected tonight 9:30pm. Pay pending bill now: bit.ly/apspdcl-bill'],
['Telugu + English','మీ SBI ఖాతా బ్లాక్ అవుతుంది. వెంటనే KYC అప్‌డేట్ చేయండి: http://sbi-kyc.top/a'],
['Bank call (OTP)','Sir I am calling from bank. Share the OTP received now to stop your card block.'],
['Normal order SMS','Your Amazon order was delivered. View details: https://www.amazon.in/orders']];
const OFFICIAL=['onlinesbi.sbi','sbi.co.in','hdfcbank.com','icicibank.com','axisbank.com','pnbindia.in','paytm.com','amazon.in','flipkart.com','google.com','incometax.gov.in'];
const SHORT=['bit.ly','tinyurl.com','rb.gy','cutt.ly','t.co','is.gd'];
function detect(text){
 const s=text.toLowerCase(),why=[];let score=0;const add=(k,w)=>{if(!why.includes(k)){why.push(k);score+=w}};
 const urls=s.match(/https?:\/\/\S+|\b(?:bit\.ly|tinyurl\.com|rb\.gy|cutt\.ly)\/\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|in|xyz|top|click|icu|live|site|cc|net|org|sbi)\b\S*/g)||[];
 urls.forEach(u=>{const host=u.replace(/^https?:\/\//,'').split(/[/?#]/)[0];
  const official=OFFICIAL.some(o=>host===o||host.endsWith('.'+o))||/\.gov\.in$/.test(host);
  if(SHORT.includes(host))add('short',2);
  if(/^http:\/\//.test(u))add('http',1);
  if(/\.(xyz|top|click|icu|live|site|cc|cfd|buzz)$/.test(host))add('tld',2);
  if(!official&&/sbi|hdfc|icici|axis|pnb|paytm|kyc|yono|bank/.test(host))add('brand',3);});
 if(/block|suspend|expire|disconnect|immediately|urgent|today|tonight|24 ?hours|तुरंत|बंद|ब्लॉक|వెంటనే|బ్లాక్|ఈరోజు/.test(s))add('urgent',1);
 if(/\botp\b|\bpin\b|cvv|password|ఓటీపీ|ओटीपी|पासवर्ड|పిన్|पिन/.test(s))add('otp',3);
 if(/kyc|lottery|prize|lucky|reward|refund|cashback|bill|electricity|केवाईसी|इनाम|बिजली|లాటరీ|బహుమతి|కరెంట్/.test(s))add('bait',1);
 if(/\.apk\b/.test(s))add('apk',3);
 return{why,level:score>=4?'high':score>=2?'med':'low',url:urls[0]||''};}
/* ---- state ---- */
let S={lang:null,fam:[],share:{type:true,text:false,link:false},auto:true,screen:'welcome',res:null,input:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('ss')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('ss',JSON.stringify({lang:S.lang,fam:S.fam,share:S.share,auto:S.auto}))}catch(e){}};
const $=s=>document.querySelector(s),t=k=>T[k][S.lang||'en'],esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let voiceNote='';
function speak(txt){if(!('speechSynthesis'in window)){voiceNote=t('noVoice');return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=SPEECH[S.lang];u.rate=.85;
 const vs=speechSynthesis.getVoices();const v=vs.find(v=>v.lang.replace('_','-').startsWith(SPEECH[S.lang]));if(v)u.voice=v;
 else if(vs.length&&!vs.some(v=>v.lang.startsWith(S.lang))){const n=$('#vn');if(n)n.hidden=false}
 speechSynthesis.speak(u);}
const VN=()=>`<p class="sim" id="vn" hidden>${t('noVoice')}</p>`;
/* ---- screens ---- */
function render(){const a=$('#app'),sc=S.screen,on=sc!=='welcome';
 $('#nav').hidden=$('#mic').hidden=!on;$('#langBtn').hidden=!on;if(S.lang)$('#langBtn').textContent='🌐 '+NAMES[S.lang];
 document.documentElement.lang=S.lang||'en';
 ['n1','n2','n3'].forEach((id,i)=>{const b=$('#'+id);b.textContent=t(id);b.classList.toggle('on',['home','check','family'][i]===(sc==='result'?'check':sc))});
 if(sc==='welcome'){a.innerHTML=`<h1>ScamSaathi</h1><p>${T.welcome[S.lang||'en']}</p><p><b>${T.tag[S.lang||'en']}</b></p><h2>Choose your language · భాష · भाषा</h2><div class="lang">${Object.keys(NAMES).map(l=>`<button data-l="${l}" class="${S.lang===l?'on':''}">${NAMES[l]}</button>`).join('')}</div><button id="cont" ${S.lang?'':'disabled'}>${S.lang?t('cont'):'→'}</button>`;
  a.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.l;save();render();speak(t('welcome'))});
  $('#cont').onclick=()=>{if(S.lang){S.screen='home';render()}};}
 else if(sc==='home'){a.innerHTML=`<h1>${t('home1')}</h1><button id="chk">🔍 ${t('checkBtn')}</button><div class="card">🎤 ${t('tapMic')}</div><p class="sim">${t('sim')}</p>${VN()}`;$('#chk').onclick=()=>go('check');}
 else if(sc==='check'){a.innerHTML=`<h1>${t('checkBtn')}</h1><textarea id="msg" aria-label="${t('paste')}" placeholder="${t('paste')}">${esc(S.input)}</textarea><button id="run">${t('go')}</button><h2>${t('samples')}</h2><div class="chips">${SAMPLES.map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join('')}</div><p class="sim">${t('sim')}</p>`;
  a.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{$('#msg').value=SAMPLES[b.dataset.i][1]});
  $('#run').onclick=()=>{S.input=$('#msg').value.trim();if(!S.input)return;S.res=detect(S.input);S.screen='result';S.fb='';render();speak(T.warn[S.res.level][S.lang])};}
 else if(sc==='result'){const r=S.res,L=S.lang;
  a.innerHTML=`<div class="banner ${r.level}">${T.lv[r.level][L]}<br><span style="font-weight:500;font-size:20px">${T.warn[r.level][L]}</span></div>${VN()}<button class="alt" id="rp">${t('replay')}</button>
  ${r.why.length?`<h2>${t('why')}</h2><ul>${r.why.map(k=>`<li>${T.R[k][L]}</li>`).join('')}</ul>`:''}
  ${r.level!=='low'?`<h2>${t('todo')}</h2><ul>${T.acts[L].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
  <div class="card"><b>${t('und')}</b><div class="row"><button id="y">${t('yes')}</button><button class="alt" id="n">${t('no')}</button></div><div id="fb"></div></div>
  ${r.level==='high'&&S.auto?`<button class="danger" id="tf">👨‍👩‍👧 ${t('tell')}</button>`:''}<p class="sim">${t('sim')}</p>`;
  $('#rp').onclick=()=>speak(T.warn[r.level][L]);
  $('#y').onclick=()=>{$('#fb').innerHTML=`<div class="bubble">${t('great')}</div>`;speak(t('great'))};
  $('#n').onclick=()=>{$('#fb').innerHTML=`<div class="bubble">${t('simple')}</div>`;speak(t('simple'))};
  const tf=$('#tf');if(tf)tf.onclick=notify;}
 else if(sc==='family'){a.innerHTML=`<h1>${t('famT')}</h1><p>${t('famI')}</p><div class="card">${S.fam.map((f,i)=>`<div class="row" style="align-items:center"><span style="flex:3">${esc(f.n)} · ${esc(f.p)}</span><button class="alt" data-d="${i}" style="flex:1" aria-label="remove">✕</button></div>`).join('')}
  <input type="text" id="fn" placeholder="${t('nm')}" aria-label="${t('nm')}"><input type="tel" id="fp" placeholder="${t('ph')}" aria-label="${t('ph')}"><button id="fa">${t('add')}</button></div>
  <div class="card">${[['type','s1'],['text','s2'],['link','s3']].map(([k,l])=>`<label class="t"><input type="checkbox" data-s="${k}" ${S.share[k]?'checked':''}>${t(l)}</label>`).join('')}<label class="t"><input type="checkbox" id="au" ${S.auto?'checked':''}>${t('auto')}</label></div>`;
  a.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.fam.splice(b.dataset.d,1);save();render()});
  $('#fa').onclick=()=>{const n=$('#fn').value.trim(),p=$('#fp').value.replace(/[^\d+]/g,'');if(n&&p.length>=10){S.fam.push({n,p});save();render()}};
  a.querySelectorAll('[data-s]').forEach(c=>c.onchange=()=>{S.share[c.dataset.s]=c.checked;save()});$('#au').onchange=e=>{S.auto=e.target.checked;save()};}}
const go=s=>{speechSynthesis&&speechSynthesis.cancel();S.screen=s;render()};
/* ---- family notify: user sees exact text, then WhatsApp opens (nothing auto-sent) ---- */
function notify(){if(!S.fam.length){alert(t('noFam'));go('family');return}
 const f=S.fam[0],r=S.res;let m=`ScamSaathi alert: ${f.n}, I got a risky message (${r.level==='high'?'high risk':'be careful'}).`;
 if(S.share.type)m+=` Looks like: ${r.why.map(k=>T.R[k].en).join(' ')}`;
 if(S.share.text)m+=`\nMessage: ${S.input}`;else if(S.share.link&&r.url)m+=`\nLink (do not open): ${r.url.replace(/\./g,'[.]')}`;
 if(S.share.text&&!S.share.link)m=m.replace(/http\S+/g,x=>x.replace(/\./g,'[.]'));
 let p=f.p.replace(/\D/g,'');if(p.length===10)p='91'+p;
 sheet(`<p>${t('confirm')}</p><div class="bubble">${esc(m)}</div><p><b>→ ${esc(f.n)}</b></p><a href="https://wa.me/${p}?text=${encodeURIComponent(m)}" target="_blank" rel="noopener"><button>${t('send')}</button></a><button class="alt" id="cx">${t('cancel')}</button>`);$('#cx').onclick=closeSheet;}
/* ---- voice assistant ---- */
function sheet(h){const s=$('#sheet');s.innerHTML=h;s.hidden=false}
function closeSheet(){$('#sheet').hidden=true;$('#mic').classList.remove('live');try{rec&&rec.abort()}catch(e){}}
let rec;
function openMic(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 sheet(`<h2 id="st">${SR?t('listen'):t('noMic')}</h2><div id="out"></div><label for="q"><b>${t('type')}</b></label><input type="text" id="q"><button id="qa">${t('ask')}</button><button class="alt" id="cl">${t('close')}</button>`);
 $('#cl').onclick=closeSheet;$('#qa').onclick=()=>reply($('#q').value,true);$('#q').onkeydown=e=>{if(e.key==='Enter')reply($('#q').value,true)};
 if(!SR)return;speechSynthesis&&speechSynthesis.cancel();rec=new SR();rec.lang=SPEECH[S.lang];rec.interimResults=false;rec.maxAlternatives=1;
 $('#mic').classList.add('live');
 rec.onresult=e=>{$('#mic').classList.remove('live');const r=e.results[0][0];if(!r.transcript.trim()||(r.confidence&&r.confidence<.5))return misheard();reply(r.transcript,false)};
 rec.onerror=rec.onnomatch=()=>{$('#mic').classList.remove('live');misheard()};
 try{rec.start()}catch(e){misheard()}}
function misheard(){const o=$('#out');if(!o)return;$('#st').textContent='';o.innerHTML=`<div class="bubble">${t('mis')}</div><button class="alt" id="rt">🎤 ${t('ask')}</button>`;speak(t('mis'));$('#rt').onclick=openMic;}
function reply(q,typed){q=(q||'').trim();if(!q)return;const o=$('#out');if(!o)return;
 const digits=/\d[\d\s-]{3,}\d/.test(q);const shown=esc(q.replace(/\d/g,'•')); // never display or repeat digit strings
 const hit=KW.find(([k,re])=>re.test(q.toLowerCase())),ans=digits?t('num'):T.A[hit?hit[0]:'none'][S.lang];
 $('#st').textContent='';o.innerHTML=`<p>${t('heard')} <i>${shown}</i></p><div class="bubble">${ans}</div>${VN()}<button class="alt" id="rr">${t('replay')}</button>`;
 $('#rr').onclick=()=>speak(ans);speak(ans);}
$('#mic').onclick=openMic;
$('#langBtn').onclick=()=>{S.screen='welcome';render()};
document.querySelectorAll('#nav [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
if(S.lang&&S.screen==='welcome')S.screen='home';
render();
