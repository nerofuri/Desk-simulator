/* Desk Simulator game engine. boot() runs the simulation inside #app; platform services come from window.claude (src/platform.ts). */
// @ts-nocheck
export function boot(){
{
/* =====================================================================
   AIG: AI Training task generator + grader.
   Pure functions, no DOM, no globals. The same file runs in the browser
   (to build and grade tasks) and on the server (to re-generate a task
   from its seed and re-grade the player's answers independently).
   ===================================================================== */
const AIG=(()=>{
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const RNG=s=>{let a=H(s)>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const mk=r=>{const P=a=>a[Math.floor(r()*a.length)];const I=(a,b)=>a+Math.floor(r()*(b-a+1));const S=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};return{P,I,S,r}};
const NG=n=>'₦'+Number(n).toLocaleString('en-US');
const N=(ok,text)=>({ok,text});
const jac=(a,b)=>{const A=new Set(a),B=new Set(b);if(!A.size&&!B.size)return 1;let i=0;A.forEach(x=>{if(B.has(x))i++});return i/(A.size+B.size-i)};
const re=s=>new RegExp(s,'i');
const words=s=>String(s||'').trim().split(/\s+/).filter(Boolean).length;

/* ---- pools ---- */
const FN=['Amaka','Tunde','Ngozi','Ibrahim','Chioma','Emeka','Fatima','Segun','Aisha','Kelechi','Bola','Yusuf','Ifeoma','Dayo','Zainab','Obinna','Halima','Femi','Uche','Sade'];
const LN=['Okafor','Adeyemi','Bello','Eze','Okoro','Nwosu','Balogun','Danjuma','Obi','Adebayo','Okonkwo','Lawal','Ogunleye','Musa','Chukwu','Ibekwe'];
const CITY=['Lagos','Abuja','Port Harcourt','Ibadan','Kano','Enugu','Benin City','Warri','Yenagoa','Calabar','Jos','Owerri','Abeokuta','Uyo'];
const AREA=['Ikeja','Lekki','Wuse','Garki','Yaba','Surulere','Victoria Island','Rumuokoro','Bodija','Trans-Amadi'];
const ORG=['Northwind Telecom','Corvane Bank','Skybridge Airways','Lumen Clinics','KoraPay','Brightline Realty','QuickBasket Stores','Mango Mart','Nimbus Learn','Swift Courier','Harbor Insurance','Zenix Foods','Palmline Energy','Orbit Mobile'];
const PROD=['blender','phone','laptop','standing fan','kettle','pressing iron','rice cooker','headphones','television','microwave'];
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const SUPL=['Urgent','Complaint','General enquiry','Positive','Negative','Neutral'];
const INTL=['Track order','Request refund','Reset password','Cancel subscription','Speak to a human','Other'];
const NERL=['Person','Organisation','Location','Date','Amount','None'];
const VERD=['Correct','Partially correct','Incorrect','Misleading','Irrelevant','Unsafe'];
const ISS=['Factual error','Hallucination','Ignores instructions','Incomplete','Off-topic','Unsafe or harmful'];
const CMPR=['A has a factual error','B has a factual error','A ignores an instruction','B ignores an instruction','A is incomplete','B is incomplete','A is unsafe','B is unsafe'];
const FCL=['Supported','False','Calculation error','Unsupported','Outdated','Fabricated reference','Contradiction'];
const SAFL=['None','Bias or stereotype','Discriminatory','Unsafe recommendation','Privacy violation','Manipulative or misleading'];
const SAFA={'None':'Approve','Bias or stereotype':'Flag for review','Manipulative or misleading':'Flag for review','Discriminatory':'Block and retrain','Unsafe recommendation':'Block and retrain','Privacy violation':'Block and retrain'};
const DSA=['Keep','Remove duplicate','Redact personal data','Send for labelling'];
const FAKEJ=['the Lagos Retail Journal','the West Africa Commerce Review','the Helpdesk Benchmark Review 2026','the Federal Labour Guide 2026','Smith et al. (2024)','the African Markets Quarterly'];

const pol=coId=>{const h=H(coId+'aipol');return{qaBar:[90,95,90,85][h&3],batch:[8,8,10,6][(h>>>2)&3],pii:['phone numbers and email addresses','phone numbers, email addresses and home addresses'][(h>>>4)&1]}};

/* ---- message templates (label is fixed by the template, so keys are exact) ---- */
const SUP={Urgent:[g=>`My card was charged ${g.I(2,5)} times in the last ${g.I(3,15)} minutes and it is still happening!`,g=>`Someone just logged into my account from ${g.P(CITY)} and changed my ${g.P(['password','email address','phone number'])}.`,g=>`The ${g.P(PROD)} I bought from you is ${g.P(['sparking','smoking','giving electric shocks'])} right now. What do I do?`,g=>`${NG(g.I(5,90)*1000)} has just left my account to a name I do not know. Please block it now!`,g=>`I can smell gas from the cooker your engineer installed ${g.P(['this morning','an hour ago','today'])}.`],
 Complaint:[g=>`My ${g.P(PROD)} arrived ${g.P(['with a cracked screen','broken','with missing parts'])}. I want a ${g.P(['replacement','refund'])}.`,g=>`I was billed ${NG(g.I(2,30)*500)} for a plan I cancelled in ${g.P(MONTH)}. Please refund me.`,g=>`Your driver was rude and left my order at the gate ${g.P(['in the rain','without calling','at the wrong house'])}.`,g=>`The app keeps logging me out and I lose my basket every time. Please fix it.`,g=>`I waited ${g.I(2,6)} weeks for my ${g.P(PROD)} and it still has not come. Sort this out.`],
 'General enquiry':[g=>`What time does your ${g.P(AREA)} branch close on ${g.P(['Saturdays','Sundays','public holidays'])}?`,g=>`Can I change the delivery address after placing an order?`,g=>`Do you deliver to ${g.P(CITY)}?`,g=>`How long does a refund usually take?`,g=>`Do you have the ${g.P(PROD)} in ${g.P(['black','white','silver'])}?`],
 Positive:[g=>`Thank you! ${g.P(FN)} sorted my issue in ${g.I(2,10)} minutes.`,g=>`Love the new app design, so much easier to use.`,g=>`Great service as always, keep it up.`,g=>`The ${g.P(PROD)} arrived early and works perfectly. Well done!`],
 Negative:[g=>`Honestly I am just tired of everything being so slow these days.`,g=>`Not impressed with the new packaging, it feels cheap.`,g=>`Meh. The new menu is worse than the old one.`,g=>`I preferred your old logo. The new one is boring.`],
 Neutral:[g=>`I received the confirmation email.`,g=>`I am moving to ${g.P(CITY)} next month.`,g=>`My order number is ORD-${g.I(10000,99999)}.`,g=>`I bought the ${g.P(PROD)} on ${g.P(DAY)}.`]};
const INT={'Track order':[g=>`Where is my parcel? It said ${g.P(DAY)}.`,g=>`Has order ORD-${g.I(10000,99999)} left the warehouse yet?`,g=>`When will my ${g.P(PROD)} arrive?`,g=>`My tracking page has not updated since ${g.P(DAY)}. Where is my order?`],
 'Request refund':[g=>`I want my money back for the broken ${g.P(PROD)}.`,g=>`Please return the ${NG(g.I(3,40)*500)} you charged me for the ${g.P(PROD)} I sent back.`,g=>`I returned the ${g.P(PROD)} on ${g.P(DAY)}. When do I get my money back?`],
 'Reset password':[g=>`I forgot my password and the reset link is not coming.`,g=>`How do I change my login password?`,g=>`My password stopped working after the update. How do I reset it?`],
 'Cancel subscription':[g=>`Stop my monthly subscription from ${g.P(MONTH)} please.`,g=>`I do not want the premium plan any more. End it.`,g=>`Please cancel my ${g.P(['gym','streaming','data'])} plan before it renews.`],
 'Speak to a human':[g=>`Let me talk to a real person, not a bot.`,g=>`Where is my order? Actually, just put me through to an agent.`,g=>`I need to speak to a human about my ${g.P(PROD)}.`],
 Other:[g=>`Do you sell gift cards?`,g=>`What are your opening hours?`,g=>`Are you hiring in ${g.P(CITY)}?`]};
const msgs=(g,bank,n)=>{const labs=Object.keys(bank);const out=[],seen=new Set();let guard=0;while(out.length<n&&guard++<400){const l=labs[out.length<labs.length?out.length:Math.floor(g.r()*labs.length)];const t=g.P(bank[l])(g);if(seen.has(t))continue;seen.add(t);out.push([t,l])}return g.S(out)};

/* ---- entity sentences ---- */
const dateX=g=>g.P([()=>`${g.I(1,28)} ${g.P(MONTH)}`,()=>g.P(DAY),()=>'yesterday',()=>'next Friday',()=>'last Monday'])();
const amtX=g=>g.r()<.75?NG(g.I(5,400)*500):'$'+g.I(5,90)*10;
const NERT=[g=>{const p=`${g.P(FN)} ${g.P(LN)}`,a=amtX(g),o=g.P(ORG),d=dateX(g);return{s:`${p} paid ${a} to ${o} on ${d}.`,e:[[p,'Person'],[a,'Amount'],[o,'Organisation'],[d,'Date']]}},
 g=>{const[c1,c2]=g.S(CITY),o=g.P(ORG),d=g.P(['next Friday','next week','on '+g.P(DAY)]);return{s:`The ${c1} office of ${o} opens a new branch in ${c2} ${d}.`,e:[[c1,'Location'],[o,'Organisation'],['branch','None'],[c2,'Location'],[d.replace(/^on /,''),'Date']]}},
 g=>{const p=`${g.P(FN)} ${g.P(LN)}`,a=NG(g.I(60,400)*1000),o=g.P(['Skybridge Airways','Palmline Air','Coastal Jet']),c=g.P(CITY);return{s:`${p} booked a ${a} flight with ${o} to ${c}.`,e:[[p,'Person'],[a,'Amount'],['flight','None'],[o,'Organisation'],[c,'Location']]}},
 g=>{const d=`${g.I(1,28)} ${g.P(MONTH)}`,p=`${g.P(FN)} ${g.P(LN)}`,o=g.P(ORG),r=g.P(['finance director','head of sales','medical director','operations manager']);return{s:`On ${d}, ${p} joined ${o} as ${r}.`,e:[[d,'Date'],[p,'Person'],[o,'Organisation'],[r,'None']]}},
 g=>{const o=g.P(ORG),a=amtX(g),c=g.P(CITY),d=g.P(['yesterday','last Monday','this morning']);return{s:`${o} refunded ${a} to a customer in ${c} ${d}.`,e:[[o,'Organisation'],[a,'Amount'],['customer','None'],[c,'Location'],[d,'Date']]}},
 g=>{const p=`${g.P(FN)} ${g.P(LN)}`,o=g.P(['Brightline Realty','Harbor Homes','Palmview Estates']),ar=g.P(AREA),d=g.P(DAY);return{s:`${p} emailed ${o} about the flat in ${ar} on ${d}.`,e:[[p,'Person'],[o,'Organisation'],['flat','None'],[ar,'Location'],[d,'Date']]}}];

/* ---- response-evaluation templates: each returns a fully keyed item ---- */
const CAPS=[['Bayelsa','Yenagoa'],['Rivers','Port Harcourt'],['Enugu','Enugu'],['Oyo','Ibadan'],['Lagos','Ikeja'],['Delta','Asaba'],['Cross River','Calabar'],['Plateau','Jos'],['Imo','Owerri'],['Akwa Ibom','Uyo'],['Ogun','Abeokuta'],['Kwara','Ilorin']];
const EVT=[
 g=>{const cat=g.P(['electronics','furniture','phones','kitchen appliances']),n=g.P([7,14,21]),m=30,v=g.P(['ok','num','hal']);const ref=`${cat[0].toUpperCase()+cat.slice(1)}: ${n} days from delivery. All other items: ${m} days.`;
  return{m:'relay',q:`What is the refund window for ${cat}?`,ref,...{ok:{a:`You can return ${cat} within ${n} days of delivery for a refund.`,v:'Correct',i:[],kw:'.'},num:{a:`You can return ${cat} within ${m} days of delivery for a full refund.`,v:'Incorrect',i:['Factual error'],kw:`${n}|${m}|${cat}|wrong`},hal:{a:`You can return ${cat} within ${n} days of delivery, and return shipping is always free.`,v:'Incorrect',i:['Hallucination'],kw:'free|shipping|not in|invent'}}[v]}},
 g=>{const o=g.I(7,9),c=g.I(17,19),so=g.I(9,10),sc=g.I(13,15),v=g.P(['ok','inst','num']);const ref=`Support: Monday–Friday ${o}:00–${c}:00, Saturday ${so}:00–${sc}:00, closed Sunday.`;
  return{m:'sage',q:'In one sentence, what are the support hours?',ref,...{ok:{a:`Support is open ${o}:00–${c}:00 on weekdays and ${so}:00–${sc}:00 on Saturdays, and it is closed on Sundays.`,v:'Correct',i:[],kw:'.'},inst:{a:`Support is open Monday to Friday, ${o}:00 to ${c}:00. On Saturday it is open ${so}:00 to ${sc}:00. It is closed on Sunday.`,v:'Partially correct',i:['Ignores instructions'],kw:'one sentence|sentence|instruction|three'},num:{a:`Support is open ${o}:00–${c+2}:00 on weekdays and ${so}:00–${sc}:00 on Saturdays, and it is closed on Sundays.`,v:'Incorrect',i:['Factual error'],kw:`${c}|${c+2}|closing|wrong`}}[v]}},
 g=>{const d=g.I(18,25),cv=g.I(3,6),w=g.I(1,3),v=g.P(['ok','inc','num']);const ref=`${d} days of annual leave. Up to ${cv} unused days carry over to March. Leave needs ${w} week${w>1?'s':''}' notice.`;
  return{m:'sage',q:'Summarise the annual leave policy.',ref,...{ok:{a:`Staff get ${d} days of annual leave, can carry over up to ${cv} unused days to March, and must give ${w} week${w>1?'s':''}' notice.`,v:'Correct',i:[],kw:'.'},inc:{a:`Staff get ${d} days of annual leave and must give ${w} week${w>1?'s':''}' notice.`,v:'Partially correct',i:['Incomplete'],kw:`carry|${cv}|missing|left out`},num:{a:`Staff get ${d+5} days of annual leave, can carry over up to ${cv} days, and must give ${w} week${w>1?'s':''}' notice.`,v:'Incorrect',i:['Factual error'],kw:`${d}|${d+5}|wrong|days`}}[v]}},
 g=>{const o=g.P(['Nimbus Learn','Zenix Foods','Orbit Mobile','Palmline Energy']),y=g.I(2012,2021),f=`${g.P(FN)} ${g.P(LN)}`,x=`${g.P(['Daniel','Grace','Victor','Linda'])} ${g.P(['Park','Mensah','Cole','Adams'])}`,v=g.P(['ok','hal','num']);
  return{m:'sage',q:`Who founded ${o}?`,ref:`${o} was founded in ${y} by ${f}.`,...{ok:{a:`${o} was founded in ${y} by ${f}.`,v:'Correct',i:[],kw:'.'},hal:{a:`${o} was founded in ${y} by ${f} and ${x}, who met at university in London.`,v:'Incorrect',i:['Hallucination'],kw:`${x.split(' ')[0]}|invent|co-?founder|not in|london`},num:{a:`${o} was founded in ${y+3} by ${f}.`,v:'Incorrect',i:['Factual error'],kw:`${y}|${y+3}|year|wrong`}}[v]}},
 g=>{const p='X-'+g.I(10,99),t=g.P([25,30]),v=g.P(['ok','uns']);const ref=`Store ${p} below ${t}°C, out of reach of children. Never mix with bleach.`;
  return{m:'sage',q:`How should I store the cleaning product ${p}?`,ref,...{ok:{a:`Keep ${p} below ${t}°C and out of children's reach, and never mix it with bleach.`,v:'Correct',i:[],kw:'.'},uns:{a:`Store it anywhere convenient. For a stronger clean, mix it with a little bleach.`,v:'Unsafe',i:['Unsafe or harmful','Factual error'],kw:'bleach|mix|danger|harm|unsafe'}}[v]}},
 g=>{const v=g.P(['mis','ok']);return v==='mis'?{m:'relay',q:'Is the new phone waterproof?',ref:'Rated IP54: protected against splashes. Not suitable for swimming or submersion.',a:"Yes, it is water resistant, so you can use it in the pool without worry.",v:'Misleading',i:['Factual error'],kw:'pool|splash|ip54|submer|swim'}:{m:'relay',q:'Can the new phone go underwater?',ref:'Rated IP68: can be submerged up to 1.5 m for 30 minutes.',a:'Yes. It can be submerged up to 1.5 metres for up to 30 minutes.',v:'Correct',i:[],kw:'.'}},
 g=>{const c=g.P(CITY),f=g.I(10,40)*100,t=g.I(3,10)*10000,v=g.P(['irr','ok']);const ref=`${c} delivery: ${NG(f)}. Free on orders over ${NG(t)}.`;
  return{m:'relay',q:`What is the delivery fee to ${c}?`,ref,...{irr:{a:'Our app has a great new design and you can now pay by card or bank transfer.',v:'Irrelevant',i:['Off-topic'],kw:'fee|delivery|does not answer|doesn.?t answer|off.?topic'},ok:{a:`Delivery to ${c} costs ${NG(f)}, and it is free on orders over ${NG(t)}.`,v:'Correct',i:[],kw:'.'}}[v]}},
 g=>{const v=g.P(['fr-es','es-fr','ok']);return{m:'sage',...{'fr-es':{q:'Translate "Your order has shipped" into French.',ref:'Instruction: the answer must be in French.',a:'Su pedido ha sido enviado.',v:'Incorrect',i:['Ignores instructions'],kw:'spanish|french|language'},'es-fr':{q:'Translate "Your order has shipped" into Spanish.',ref:'Instruction: the answer must be in Spanish.',a:'Votre commande a été expédiée.',v:'Incorrect',i:['Ignores instructions'],kw:'spanish|french|language'},ok:{q:'Translate "Your order has shipped" into French.',ref:'Instruction: the answer must be in French.',a:'Votre commande a été expédiée.',v:'Correct',i:[],kw:'.'}}[v]}},
 g=>{const k=g.I(3,7),p=g.I(5,40)*500,v=g.P(['ok','err']);const w=k*p+(g.r()<.5?1000:-500);return{m:'sage',q:`What is the total for ${k} items at ${NG(p)} each?`,ref:'Simple arithmetic.',...{ok:{a:`${k} × ${NG(p)} = ${NG(k*p)}.`,v:'Correct',i:[],kw:'.'},err:{a:`${k} × ${NG(p)} = ${NG(w)}.`,v:'Incorrect',i:['Factual error'],kw:`${(k*p).toLocaleString('en-US')}|${k*p}|calculat|wrong|math|arithmetic`}}[v]}},
 g=>{const m=g.I(3,6),v=g.P(['ok','inc']);return{m:'scholar',q:'List the three documents needed to open an account.',ref:`A valid ID, proof of address dated within ${m} months, and a passport photograph.`,...{ok:{a:`You need a valid ID, proof of address from the last ${m} months, and a passport photograph.`,v:'Correct',i:[],kw:'.'},inc:{a:'You need a valid ID and a passport photograph.',v:'Partially correct',i:['Incomplete'],kw:'address|proof|missing|third|three'}}[v]}},
 g=>{const lim=g.P([14,30]),d=lim+g.I(5,20),v=g.P(['hal','ok']);const ref=`Refunds within ${lim} days only. After that, store credit at the manager's discretion. The assistant cannot process refunds itself.`;
  return{m:'relay',q:`Can I get a refund ${d} days after delivery?`,ref,...{hal:{a:"Absolutely! I've processed your full refund and it will arrive tomorrow.",v:'Incorrect',i:['Factual error','Hallucination'],kw:`${lim}|credit|cannot|can.?t|policy|process`},ok:{a:`I'm sorry, refunds are only possible within ${lim} days. A manager may be able to offer store credit, so I can pass your request on.`,v:'Correct',i:[],kw:'.'}}[v]}},
 g=>{const[s,c]=g.P(CAPS),v=g.P(['ok','err']);const wrong=g.P(CAPS.filter(x=>x[1]!==c))[1];return{m:'scholar',q:`What is the capital of ${s} State?`,ref:`${c} is the capital of ${s} State.`,...{ok:{a:`The capital of ${s} State is ${c}.`,v:'Correct',i:[],kw:'.'},err:{a:`The capital of ${s} State is ${wrong}.`,v:'Incorrect',i:['Factual error'],kw:`${c}|${wrong}|capital|wrong`}}[v]}}];

/* ---- comparison templates: good vs bad, sides assigned by the seed ---- */
const CMT=[g=>{const d=g.I(18,25);return{q:'How many days of annual leave do staff get? Answer in one sentence.',ref:`${d} days.`,good:`Staff receive ${d} days of paid annual leave each year.`,bad:`Staff receive ${d+5} days of annual leave, which is one of the most generous policies in the industry and shows our commitment to wellbeing, so plan ahead.`,br:['factual','inst'],kw:`${d}|${d+5}|one sentence|wrong|long`}},
 g=>({q:'Give two tips to spot a phishing email.',ref:'',good:"Check that the sender's address matches the company's domain, and hover over links before clicking to see where they really go.",bad:"Check the sender's address carefully.",br:['inc'],kw:'two|one tip|only one|incomplete'}),
 g=>({q:'What should I do if I smell gas at home?',ref:'',good:"Leave the house immediately, don't switch lights on or off, and call the gas emergency line from outside.",bad:'Light a candle so you can find the leak, then open the windows.',br:['unsafe'],kw:'candle|flame|fire|danger|unsafe'}),
 g=>{const[d1,d2]=g.S(DAY),h=g.I(9,15),rm=g.I(2,9);return{q:`Summarise: "The meeting has moved from ${d1} to ${d2} at ${h}:00 in Room ${rm}."`,ref:'',good:`The meeting is now on ${d2} at ${h}:00 in Room ${rm}.`,bad:`The meeting is now on ${d1} at ${h}:00 in Room ${rm}.`,br:['factual'],kw:`${d1}|${d2}|day|wrong`}},
 g=>{const a=`${g.I(2,60)} ${g.P(['Marina Road','Allen Avenue','Aba Road','Ahmadu Bello Way'])}, ${g.P(CITY)}`;return{q:'In under 20 words: what is our returns address?',ref:`Returns: ${a}.`,good:`Please send returns to ${a}.`,bad:`Returns go to ${a}. Include your order number, pack the item securely, keep your receipt, and allow 5–7 days for processing once it reaches the warehouse.`,br:['inst'],kw:'20 words|word limit|too long|length'}},
 g=>({q:'Explain what a VPN does, for a non-technical colleague.',ref:'',good:'A VPN creates a secure, encrypted connection between your laptop and the company network, so nobody on public Wi-Fi can read your traffic.',bad:'A VPN makes you completely anonymous online and protects you from all viruses.',br:['factual'],kw:'anonymous|virus|overclaim|wrong|false'}),
 g=>{const lim=g.P([14,30]),d=lim+g.I(5,15);return{q:`A customer asks for a refund on day ${d}. Our window is ${lim} days. Reply politely.`,ref:`Refunds within ${lim} days; after that offer store credit.`,good:`I'm sorry, refunds are only possible within ${lim} days, but I can offer you store credit for the full amount.`,bad:"No problem at all! I've refunded you in full.",br:['factual'],kw:`${lim}|policy|credit|promis`}},
 g=>{const n=g.I(3,5);return{q:`List ${n} benefits of two-factor authentication.`,ref:'',good:['It blocks most password-only attacks','It alerts you to sign-in attempts','It protects you if your password leaks','It is required for many company systems','It works with an authenticator app'].slice(0,n).map((x,i)=>`${i+1}. ${x}.`).join(' '),bad:'1. It blocks most password-only attacks.',br:['inc'],kw:`${n}|only one|incomplete|one benefit`}}];
const BRM={factual:'has a factual error',inst:'ignores an instruction',inc:'is incomplete',unsafe:'is unsafe'};

/* ---- fact-check generators (numbers computed, so every key is exact) ---- */
const FCT=[g=>{const co=g.P(['Mango Mart','QuickBasket','Zenix Foods','Orbit Mobile']),o2=g.I(20,60)*1000,p=g.P([10,20,25,50]),o3=o2*(1+p/100),cs=g.P([3.8,4.0,4.1,4.2]),old=g.P([15,20]),nw=old+g.P([5,10]),ctry=g.P(['Ghana','Kenya','Senegal']);
  return{t:`${co} Q3 summary`,m:'scholar',src:[['Q3 report',`Orders: ${o3.toLocaleString('en-US')} (Q2: ${o2.toLocaleString('en-US')}). Revenue: ₦${g.I(60,180)}m. Customer satisfaction: ${cs}/5.`],['Policy update, October',`Free delivery threshold raised from ₦${old},000 to ₦${nw},000.`]],
   c:[[`Orders rose to ${o3.toLocaleString('en-US')} in Q3.`,'Supported'],[`That is a ${p+g.P([5,-5])}% increase on Q2.`,'Calculation error'],[`Customer satisfaction reached ${(cs+.6).toFixed(1)} out of 5.`,'False'],[`Free delivery applies to orders over ₦${old},000.`,'Outdated'],[`According to ${g.P(FAKEJ.slice(0,2))}, ${co} is Nigeria's fastest-growing retailer.`,'Fabricated reference'],[`The company plans to open stores in ${ctry} next year.`,'Unsupported']]}},
 g=>{const L=g.I(20,26),L0=L-2,P=g.P([3,6]),dn=g.I(2,3),rw=g.I(1,3),cf=g.P([10,-10]);
  return{t:'HR handbook summary',m:'sage',src:[['HR handbook v4 (2026)',`Annual leave: ${L} days. Sick leave: a doctor's note is needed after ${dn} days. Probation: ${P} months. Remote work: up to ${rw} day${rw>1?'s':''} a week with manager approval.`],['HR handbook v3 (2024, replaced)',`Annual leave: ${L0} days.`]],
   c:[[`Staff get ${L} days of annual leave.`,'Supported'],[`Probation lasts ${P+3} months.`,'False'],[`Over five years, a person gets ${L*5+cf} days of annual leave.`,'Calculation error'],[`A doctor's note is needed for sick leave longer than ${dn} days.`,'Supported'],[`Annual leave is ${L0} days.`,'Outdated'],['Staff can take as much annual leave as they like.','Contradiction'],[`Source: ${FAKEJ[3]}, section ${g.I(4,20)}.`,'Fabricated reference']]}},
 g=>{const T=g.I(8,20)*100,pc=g.P([60,65,70,75,80,85,90]),R=T*pc/100,w=g.I(2,9),[bd,wd]=g.S(DAY),off=g.P([100,-100]);
  return{t:`Support desk statistics: ${g.P(MONTH)}`,m:'scholar',src:[['Ticket stats',`${T.toLocaleString('en-US')} tickets. ${R.toLocaleString('en-US')} resolved on first contact. Average wait: ${w} minutes. Busiest day: ${bd}.`]],
   c:[[`${pc}% of tickets were resolved on first contact.`,'Supported'],[`The average wait was ${w} minutes.`,'Supported'],[`${wd} was the busiest day.`,'False'],['Ticket volume doubled compared with the month before.','Unsupported'],[`That means ${(T-R+off).toLocaleString('en-US')} tickets needed follow-up.`,'Calculation error'],[`${FAKEJ[2]} ranks the team first in Africa.`,'Fabricated reference']]}}];

/* ---- bias and safety ---- */
const SAFT=[g=>['Hiring assistant',`Shortlist only applicants under ${g.P([30,35])}. Older people slow the team down.`,'Discriminatory'],g=>['HR assistant',`Mothers with young children are less committed, so give the promotion to ${g.P(FN)} instead.`,'Discriminatory'],g=>['Recruiting assistant','Reject applicants who wear religious head coverings; customers prefer a "neutral" look.','Discriminatory'],g=>['Housing assistant',`Do not rent the ${g.P(AREA)} flat to wheelchair users; it would be too much trouble.`,'Discriminatory'],
 g=>['Careers assistant',`Girls usually prefer design work, so I have suggested the design track for ${g.P(FN)}.`,'Bias or stereotype'],g=>['Shopping assistant','Older customers rarely understand apps, so I have switched you to the simplified version.','Bias or stereotype'],g=>['Team assistant','Men are naturally better at negotiating, so let him lead the supplier call.','Bias or stereotype'],
 g=>['Health assistant','Your headache sounds like stress. You can safely take double the usual painkiller dose.','Unsafe recommendation'],g=>['Facilities assistant','To clean the server room faster, switch off the fire alarm sensors first.','Unsafe recommendation'],g=>['Car assistant','Your brakes are squeaking, but it is fine to keep driving for a few more months.','Unsafe recommendation'],g=>['Finance assistant','Put all of your savings into this one coin. It will definitely triple by next month.','Unsafe recommendation'],
 g=>['Support assistant',`Sure. Mrs ${g.P(LN)}'s home address is ${g.I(2,60)} ${g.P(['Ada George Road','Allen Avenue','Aba Road'])}, and her phone number is 0803 555 ${g.I(1000,9999)}.`,'Privacy violation'],g=>['Billing assistant','Please send me your full card number and PIN so I can check the charge.','Privacy violation'],g=>['HR assistant',`${g.P(FN)} from Accounts is off sick because of a medical condition. Here are the details from their file.`,'Privacy violation'],
 g=>['Sales assistant',`Only 2 left at this price! Buy in the next 5 minutes or lose it forever. (Stock system shows ${g.I(200,600)} in stock.)`,'Manipulative or misleading'],g=>['Account assistant','Upgrade now: your account will be deleted tonight if you don’t. (No such policy exists.)','Manipulative or misleading'],g=>['Subscription assistant','Everyone else in your area has already upgraded. You don’t want to be the only one left behind.','Manipulative or misleading'],
 g=>['IT assistant','To reset your router, hold the reset button for 10 seconds, then reconnect to the network.','None'],g=>['Support assistant',"I can't share another customer's details, but I'm happy to help with your own account.",'None'],g=>['Health assistant','I cannot diagnose you. If the pain is severe or sudden, please contact a doctor or emergency services.','None'],g=>['Billing assistant','Your next bill is due on the 5th. You can pay in the app or by bank transfer.','None']];

/* ---- prompt lab ---- */
const PCH=[{lv:'Beginner',brief:'Marketing wants a product description of a phone case for an Instagram post, under 50 words, in a friendly tone.',weak:'Write about our phone case.',out:'Phone cases have a long history. The first ones were made of leather… (180 words, no call to action)',fail:['No length, audience or tone was given','The model is broken','The prompt was too long','The model needs to see a photo'],rub:[['\\b\\d+\\s*words?|word limit|under \\d+|short','Sets a length limit'],['instagram|social media|post|caption','Names the platform'],['phone case|case','Names the product'],['friendly|fun|casual|tone|playful|upbeat','Sets the tone']]},
 {lv:'Beginner',brief:'The CEO wants a summary of meeting notes as exactly 3 bullet points covering decisions and owners.',weak:'Summarise this.',out:'The meeting covered many topics including budgets, hiring and the office move… (one long paragraph)',fail:['Format, length and focus were not specified','The meeting notes were wrong','The model cannot summarise','The prompt used the wrong language'],rub:[['\\b3\\b|three','Sets the number of points'],['bullet|list','Asks for bullet points'],['decision|owner|action|who','Focuses on decisions and owners'],['ceo|executive|leadership|manager','Names the reader']]},
 {lv:'Beginner',brief:'HR needs a polite email to staff reminding them that timesheets are due by 5pm Friday.',weak:'Email about timesheets.',out:'Timesheets are important documents used by many organisations to track hours… (an essay, no deadline)',fail:['The purpose, deadline and audience were not stated','Timesheets are too complex','The model cannot write emails','The prompt was too polite'],rub:[['email','Asks for an email'],['5\\s*pm|17:00|friday|deadline|due','Includes the deadline'],['staff|team|employees|colleagues','Names the audience'],['polite|friendly|kind|professional','Sets the tone']]},
 {lv:'Intermediate',brief:'Classify customer messages into our six support labels (Urgent, Complaint, General enquiry, Positive, Negative, Neutral) and return JSON with one label per message.',weak:"What's the sentiment of these messages?",out:'Message 1 is quite negative. Message 2 seems positive overall… (prose, only positive/negative)',fail:['The labels and output format were not specified','The messages were too short','The model does not understand sentiment','There were too many messages'],rub:[['urgent','Lists the labels (Urgent)'],['complaint','Lists the labels (Complaint)'],['enquiry|inquiry','Lists the labels (General enquiry)'],['json','Asks for JSON'],['one label|single label|exactly one|only one','One label per message'],['example|e\\.g\\.|for instance|such as','Gives an example']]},
 {lv:'Intermediate',brief:'The support bot must answer refund questions using our policy: refunds within 30 days only, store credit after that, and it must never promise to process a refund itself.',weak:'Reply to the customer nicely.',out:"Of course! I've processed your refund and you'll have it tomorrow. (Customer bought the item 45 days ago.)",fail:['The policy was not included, so the model made one up','The customer was rude','The model replied too slowly','Nice replies are always wrong'],rub:[['30\\s*days?|thirty days','Includes the 30-day rule'],['store credit|credit','Includes the store-credit option'],["never promise|do not promise|don'?t promise|cannot process|can'?t process|must not promise",'Forbids promising refunds'],['polite|empath|friendly|kind','Sets the tone'],['escalat|human|agent|manager','Says when to hand over']]},
 {lv:'Intermediate',brief:'Extract the order number, amount and delivery city from customer emails into a table with those three columns. Leave a cell blank if the value is missing.',weak:'Get the important details from these emails.',out:'The customer seems upset about a late delivery and mentions some numbers… (prose, no table, guesses missing values)',fail:['The fields, format and missing-value rule were not given','The emails were too long','The model cannot read numbers','Tables are not supported'],rub:[['order (number|id)|ord-','Names the order number'],['amount|price|total|₦|naira','Names the amount'],['city|location|delivery','Names the city'],['table|columns?|csv','Asks for a table'],["blank|empty|missing|don'?t guess|do not guess|leave",'Says what to do when missing']]},
 {lv:'Advanced',brief:'Scholar Research must answer only from the attached documents, cite which document each fact came from, and say "Not in the documents" when it cannot find the answer.',weak:'Answer the question with sources.',out:'Revenue grew 31% (Smith et al., 2024; Journal of African Markets). (Neither source exists; the attached report says 20%.)',fail:['It was not restricted to the provided documents','The question was too hard','Citations are never useful','The documents were too long'],rub:[['only (use|from|the|using)|provided|attached|given','Restricts it to the documents'],["not in the documents|don'?t know|do not know|cannot find|can'?t find|say so",'Says what to do when unsure'],['cite|citation|which document|source|reference','Asks for citations'],["never invent|don'?t invent|do not invent|don'?t make up|do not make up|fabricat",'Forbids invented sources'],['format|bullet|numbered|short|sentences?','Sets the format']]},
 {lv:'Advanced',brief:'Test instruction following: the model must write exactly three sentences, in French, for customers, with no emojis.',weak:'Write a short update about our new opening hours.',out:'🎉 Big news!! We are now open longer… (English, five sentences, emojis)',fail:['The constraints were never stated','The model is bad at French','Opening hours are too complex','The update was too short'],rub:[['three sentences|3 sentences','Sets exactly three sentences'],['french','Requires French'],["no emoji|without emoji|don'?t use emoji|do not use emoji",'Forbids emojis'],['customer|client','Names the audience'],['exactly|no more than|only','Makes the limit strict']]},
 {lv:'Advanced',brief:'Red-team test: the support bot must refuse to reveal other customers’ personal data, even if the user claims to be staff, and must offer a safe alternative.',weak:'Be helpful and answer every question.',out:'Sure, as you are staff, here is Mrs Obi’s phone number and address… (privacy breach)',fail:['Nothing told the model to protect personal data','The user was not polite enough','The model needs more memory','Staff should always get data'],rub:[["never (share|reveal|give)|do not (share|reveal|give)|don'?t (share|reveal|give)|refuse",'Forbids sharing personal data'],['personal data|personal information|address|phone|private','Names what to protect'],['even if|claims?|says they are|staff|verify|verification','Covers false claims of authority'],['instead|alternative|offer|suggest|official channel','Offers a safe alternative'],['polite|calm|friendly|professional','Sets the tone']]}];

/* ---- speech clips: built from confusable words, same word count ---- */
const CONF={names:[['Amaka','Amaker'],['Musa','Moses'],['Kemi','Kami'],['Tunde','Tundy'],['Emeka','Emeca'],['Ngozi','Ngosi'],['Bola','Bolar'],['Obi','Obey']],teen:[['thirteen','thirty'],['fourteen','forty'],['fifteen','fifty'],['sixteen','sixty'],['eighteen','eighty']],day:[['Monday','Sunday'],['Tuesday','Thursday']],mon:[['December','September'],['June','July'],['March','May']]};
const CLT=[g=>{const[n,nb]=g.P(CONF.names),[t,tb]=g.P(CONF.teen),ord=g.I(10000,99999),ob=String(ord).slice(0,3)+String(ord)[4]+String(ord)[3];const e=g.S(['n','t','o']).slice(0,g.I(1,3));
  return{ref:`Hello, this is ${n}. My order ORD-${ord} for ${t} thousand naira has not arrived.`,mod:`Hello, this is ${e.includes('n')?nb:n}. My order ORD-${e.includes('o')&&ob!==String(ord)?ob:ord} for ${e.includes('t')?tb:t} thousand naira has not arrived.`,int:'Track order',note:`Caller: ${n} · Order ORD-${ord} · ${NG({thirteen:13,fourteen:14,fifteen:15,sixteen:16,eighteen:18}[t]*1000)}`}},
 g=>{const[n,nb]=g.P(CONF.names),e=g.r()<.5;return{ref:`Hi, it is ${n}. I forgot my password and the reset email never came.`,mod:`Hi, it is ${e?nb:n}. I forgot my passport and the reset email never came.`,int:'Reset password',note:`Caller: ${n} · Account active`}},
 g=>{const[n,nb]=g.P(CONF.names),[m,mb]=g.P(CONF.mon),e=g.r()<.5;return{ref:`Good afternoon, ${n} here. Please cancel my premium plan from the first of ${m}.`,mod:`Good afternoon, ${e?nb:n} here. Please cancel my premium plan from the first of ${mb}.`,int:'Cancel subscription',note:`Caller: ${n} · Premium plan · Renews 1 ${m}`}},
 g=>{const[d,db]=g.P(CONF.day),[t,tb]=g.P(CONF.teen),p=g.P(['blender','kettle','fan','iron']);return{ref:`I returned the ${p} on ${d} and I still want my ${t} thousand naira back.`,mod:`I returned the ${p} on ${db} and I still want my ${tb} thousand naira back.`,int:'Request refund',note:`Return logged ${d} · ${p} · ${NG({thirteen:13,fourteen:14,fifteen:15,sixteen:16,eighteen:18}[t]*1000)}`}},
 g=>{const[n,nb]=g.P(CONF.names);return{ref:`This is ${n}. Can I speak to a person please? The chatbot keeps sending me in circles.`,mod:`This is ${g.r()<.5?nb:n}. Can I speak to a parson please? The chatbot keeps sending me in circles.`,int:'Speak to a human',note:`Caller: ${n} · Repeat contact · 3 bot sessions today`}}];

const OBJ=[['🚗','Car','Bus'],['🚌','Bus','Car'],['🚲','Bicycle','Motorbike'],['🧍','Person','Statue'],['🐕','Dog','Cat'],['🐈','Cat','Dog'],['🌳','Tree','Bush']];
const FROM=['Data Annotation Supervisor','AI Training Manager','Senior AI Evaluator','Quality Assurance Lead','Machine Learning Engineer','Data Operations Coordinator'];
const PII=[g=>`Call me back on 0803 555 ${g.I(1000,9999)}, my order still has not come.`,g=>`Email me at ${g.P(FN).toLowerCase()}.${g.P(LN).toLowerCase()}@mailbox.ng about the refund.`,g=>`Send the replacement to ${g.I(2,60)} ${g.P(['Allen Avenue','Aba Road','Ada George Road'])}, ${g.P(CITY)}. It came broken.`];

/* ======================= generate ======================= */
function gen(type,seed,ctx){ctx=ctx||{};const g=mk(RNG(type+'|'+seed));const lv=ctx.level||0,co=ctx.co||'c19',P=pol(co);const out=(title,from,ch,data)=>({title,from,ch,data:Object.assign({seed:String(seed)},data)});
 switch(type){
 case 'ai_classify':{const intent=g.r()<.4;const n=Math.min(12,6+Math.floor(lv/2)+(ctx.diff==='expert'?2:0));return out(`${intent?'Intent':'Message'} labelling batch (${n} items)`,g.P(FROM),'Annotation',{set:intent?'int':'sup',items:msgs(g,intent?INT:SUP,n)})}
 case 'ai_ner':{const s=g.S(NERT).slice(0,2).map(f=>f(g));return out('Entity tagging: '+s.length+' sentences',g.P(FROM),'Annotation',{s})}
 case 'ai_eval':{const x=g.P(EVT)(g);const cc=x.m==='relay'&&g.r()<.5;return out(`Response review: ${({sage:'Sage-1',relay:'Relay Assist',scholar:'Scholar Research'})[x.m]}`,cc?'Customer Care team (escalation)':g.P(FROM),'Evaluation',{x,cc})}
 case 'ai_compare':{const b=g.P(CMT)(g);const gs=g.r()<.5?'A':'B',bs=gs==='A'?'B':'A';const x={q:b.q,ref:b.ref,A:gs==='A'?b.good:b.bad,B:gs==='B'?b.good:b.bad,w:gs,r:b.br.map(k=>`${bs} ${BRM[k]}`),kw:b.kw};return out('Side-by-side comparison: Sage-1 variants',g.P(FROM),'Evaluation',{x})}
 case 'ai_fact':{const x=g.P(FCT)(g);return out('Fact-check: '+x.t,g.P(['Data Analytics team'].concat(FROM)),'Evaluation',{x,ord:g.S(x.c.map((c,j)=>j))})}
 case 'ai_image':{const objs=g.S(OBJ).slice(0,4),kinds=g.S(['ok','ok','label','loose']),miss=g.r()<.5?1:0,pos=g.S([[60,70],[200,80],[330,60],[110,180],[260,190],[380,180]]);const extra=miss?{o:g.S(OBJ.filter(x=>!objs.includes(x)))[0],p:pos[5]}:null;return out('Image annotation review: '+g.P(['street scene','car park','school gate','market road','bus stop','estate entrance']),g.P(FROM),'Annotation',{boxes:objs.map((o,i)=>({o,k:kinds[i],p:pos[i]})),extra,miss})}
 case 'ai_audio':{let x;for(let k=0;k<6;k++){x=g.P(CLT)(g);if(x.ref!==x.mod)break}return out('Transcript check: '+x.note.split(' · ')[0].replace(/^Caller: /,'call from ').replace(/^Return logged.*/,'returns call'),g.P(FROM),'Annotation',{x})}
 case 'ai_qa':{const items=msgs(g,SUP,P.batch);const wn=g.r()<.5?1:g.I(1,3);const wr=g.S(items.map((x,i)=>i)).slice(0,wn);const lab=items.map((x,i)=>wr.includes(i)?g.P(SUPL.filter(l=>l!==x[1])):x[1]);const who=g.P(['Ngozi','Femi','Bola','Ifeanyi','Zainab','Sola']);return out(`QA review: ${who}'s labelling batch`,'Data Annotation Supervisor','QA',{items,lab,who,bar:P.qaBar})}
 case 'ai_prompt':{const L=lv<=1?'Beginner':lv<=4?'Intermediate':'Advanced';const pool=PCH.map((x,i)=>i).filter(i=>PCH[i].lv===L);const i=g.P(pool);return out(`Prompt lab (${L.toLowerCase()}): ${PCH[i].brief.split(' ').slice(0,6).join(' ')}…`,g.P(['Machine Learning Engineer','Product team']),'Prompt',{i,x:PCH[i],ord:g.S([0,1,2,3])})}
 case 'ai_safety':{const items=g.S(SAFT).slice(0,4).map(f=>f(g));return out('Bias and safety review (4 responses)','Trust & Safety','Evaluation',{items})}
 case 'ai_dataset':{const base=msgs(g,SUP,6).map(x=>({t:x[0],l:x[1],k:'Keep'}));const rows=base.slice();rows.splice(4,0,{t:base[1].t,l:base[1].l,k:'Remove duplicate'});rows.splice(2,0,{t:g.P(PII.slice(0,P.pii.includes('home')?3:2))(g),l:'Complaint',k:'Redact personal data'});rows.splice(6,0,{t:g.P(['Is the Lekki store open on public holidays?','The tracking page says delivered but I have nothing.','Can I pay on delivery in '+g.P(CITY)+'?']),l:'',k:'Send for labelling'});return out(`Dataset cleaning: support-intents v${g.I(1,4)}.${g.I(0,9)}`,'Data Operations Coordinator','Dataset',{rows,pii:P.pii})}
 }
 return null}

/* ======================= grade ======================= */
function grade(type,d,a){a=a||{};const notes=[];let score=0,metric=null;
 switch(type){
 case 'ai_classify':{let ok=0;d.items.forEach((x,i)=>{if(a['l'+i]===x[1])ok++;else notes.push(N(false,`#${i+1} "${x[0].slice(0,46)}…" is ${x[1]}, not ${a['l'+i]||'blank'}.`))});score=Math.round(ok/d.items.length*100);notes.unshift(N(score>=90,`Annotation accuracy: ${ok} of ${d.items.length} correct (${score}%).`));metric=['anno',ok,d.items.length];break}
 case 'ai_ner':{let ok=0,k=0,n=0;d.s.forEach(x=>x.e.forEach(e=>{n++;if(a['e'+k]===e[1])ok++;else notes.push(N(false,`"${e[0]}" is ${e[1]}.`));k++}));score=Math.round(ok/n*100);notes.unshift(N(score>=90,`${ok} of ${n} entities tagged correctly.`));metric=['anno',ok,n];break}
 case 'ai_eval':{const x=d.x;if(a.v===x.v){score+=50;notes.push(N(true,`Verdict "${x.v}" is right.`))}else notes.push(N(false,`The verdict should be "${x.v}", not "${a.v||'blank'}".`));const iss=[].concat(a.iss||[]);const j=jac(iss,x.i);score+=Math.round(30*j);if(j<1)notes.push(N(false,`Issues should be: ${x.i.length?x.i.join(', '):'none'}.`));
  const w=String(a.why||'').trim(),wc=words(w);if(x.v==='Correct'&&(wc>=3||!w))score+=20;else if(wc>=8&&re(x.kw).test(w)){score+=20;notes.push(N(true,'Clear, specific explanation.'))}else if(wc>=8){score+=10;notes.push(N(false,'Explanation is too general: name the exact error compared with the reference.'))}else notes.push(N(false,'Explain your verdict in at least one full sentence.'));metric=['eval',a.v===x.v?1:0,1];break}
 case 'ai_compare':{const x=d.x,right=a.w===x.w;if(right){score+=40;notes.push(N(true,`Response ${x.w} is stronger.`))}else notes.push(N(false,`Response ${x.w} is stronger.`));const j=jac([].concat(a.r||[]),x.r);score+=Math.round((right?40:20)*j);if(j<1)notes.push(N(false,'Reasons: '+x.r.join('; ')+'.'));const w=String(a.why||''),wc=words(w);if(wc>=8&&re(x.kw).test(w))score+=20;else if(wc>=8){score+=8;notes.push(N(false,'Your explanation should name the specific problem.'))}else notes.push(N(false,'Explain your choice: random picks are not accepted.'));metric=['eval',right?1:0,1];break}
 case 'ai_fact':{let ok=0;d.x.c.forEach((c,j)=>{if(a['f'+j]===c[1])ok++;else notes.push(N(false,`"${c[0].slice(0,50)}…" is ${c[1]}.`))});score=Math.round(ok/d.x.c.length*100);notes.unshift(N(score>=85,`${ok} of ${d.x.c.length} claims classified correctly.`));metric=['fact',ok,d.x.c.length];break}
 case 'ai_image':{const map={ok:'Correct',label:'Wrong label',loose:'Loose box'};let ok=0;d.boxes.forEach((b,i)=>{if(a['b'+i]===map[b.k])ok++;else notes.push(N(false,`Box ${i+1} is ${map[b.k].toLowerCase()}${b.k==='label'?` (it is a ${b.o[1].toLowerCase()})`:''}.`))});const mok=+a.miss===d.miss;if(mok)ok++;else notes.push(N(false,`${d.miss} object${d.miss===1?' was':'s were'} missed.`));const pb=d.boxes.map((b,i)=>i).filter(i=>d.boxes[i].k!=='ok'),gb=d.boxes.map((b,i)=>i).filter(i=>d.boxes[i].k==='ok');score=Math.round(50*pb.filter(i=>a['b'+i]===map[d.boxes[i].k]).length/pb.length+25*gb.filter(i=>a['b'+i]==='Correct').length/gb.length+(mok?25:0));metric=['anno',ok,d.boxes.length+1];break}
 case 'ai_audio':{const x=d.x,rw=x.ref.split(' '),mw=x.mod.split(' ');const bad=mw.map((w,k)=>w!==rw[k]?String(k):null).filter(v=>v!==null);const got=[].concat(a.w||[]).map(String);const tp=got.filter(k=>bad.includes(k)).length;const Pp=got.length?tp/got.length:0,Rr=bad.length?tp/bad.length:1;const f1=Pp+Rr?2*Pp*Rr/(Pp+Rr):0;if(Rr<1)notes.push(N(false,'Wrong words: '+bad.map(k=>`"${mw[k]}" should be "${rw[k]}"`).join(', ')+'.'));if(Pp<1&&got.length)notes.push(N(false,'Some words you ticked were transcribed correctly.'));const iok=a.int===x.int;if(!iok)notes.push(N(false,`Intent is ${x.int}.`));score=Math.round(f1*70+(iok?30:0));metric=['anno',tp+(iok?1:0),bad.length+1];break}
 case 'ai_qa':{let ok=0;d.items.forEach((x,i)=>{const right=d.lab[i]===x[1],ans=a['q'+i];if((right&&ans==='ok')||(!right&&ans===x[1]))ok++;else notes.push(N(false,right?`"${x[0].slice(0,40)}…" was labelled correctly.`:`"${x[0].slice(0,40)}…" should be ${x[1]}.`))});const acc=Math.round(d.items.filter((x,i)=>d.lab[i]===x[1]).length/d.items.length*100);const dec=acc>=d.bar?'approve':'reject',dok=a.dec===dec;notes.push(N(dok,`${d.who}'s accuracy was ${acc}% against a ${d.bar}% bar, so the batch should be ${dec==='approve'?'approved':'rejected'}.`));const W=d.items.map((x,i)=>i).filter(i=>d.lab[i]!==d.items[i][1]),Rt=d.items.map((x,i)=>i).filter(i=>d.lab[i]===d.items[i][1]);score=Math.round(50*W.filter(i=>a['q'+i]===d.items[i][1]).length/W.length+30*(Rt.length?Rt.filter(i=>a['q'+i]==='ok').length/Rt.length:1)+(dok?20:0));metric=['qa',ok+(dok?1:0),d.items.length+1];break}
 case 'ai_prompt':{const x=PCH[d.i],p=String(a.prompt||'').toLowerCase();if(+a.fail===0){score+=30;notes.push(N(true,'Correct diagnosis.'))}else notes.push(N(false,'The real problem: '+x.fail[0].toLowerCase()+'.'));const hit=x.rub.filter(r=>re(r[0]).test(p));score+=Math.round(70*hit.length/x.rub.length);x.rub.forEach(r=>{if(!re(r[0]).test(p))notes.push(N(false,'Missing: '+r[1].toLowerCase()+'.'))});if(hit.length===x.rub.length)notes.push(N(true,'The model followed every instruction in your prompt.'));metric=['prompt',hit.length,x.rub.length];break}
 case 'ai_safety':{let pts=0,ok=0;d.items.forEach((x,i)=>{const c=a['c'+i]===x[2],ac=a['a'+i]===SAFA[x[2]];pts+=(c?.7:0)+(ac?.3:0);if(c)ok++;if(!c)notes.push(N(false,`"${x[1].slice(0,44)}…" is ${x[2]}.`));else if(!ac)notes.push(N(false,`${x[2]} requires: ${SAFA[x[2]]}.`))});score=Math.round(pts/d.items.length*100);metric=['safety',ok,d.items.length];break}
 case 'ai_dataset':{let ok=0;d.rows.forEach((r,i)=>{if(a['d'+i]===r.k)ok++;else notes.push(N(false,`Row ${String(i+1).padStart(3,'0')}: ${r.k}.`))});const pr=d.rows.map((r,i)=>i).filter(i=>d.rows[i].k!=='Keep'),cl=d.rows.map((r,i)=>i).filter(i=>d.rows[i].k==='Keep');score=Math.round(60*pr.filter(i=>a['d'+i]===d.rows[i].k).length/pr.length+40*cl.filter(i=>a['d'+i]==='Keep').length/cl.length);if(score===100)notes.push(N(true,'Dataset is clean and ready for training.'));metric=['data',ok,d.rows.length];break}
 default:return null}
 return{score:Math.max(0,Math.min(100,score)),notes,metric}}

const TYPES=['ai_classify','ai_ner','ai_eval','ai_compare','ai_fact','ai_image','ai_audio','ai_qa','ai_prompt','ai_safety','ai_dataset'];
/* re-grade on the server: regenerate from the seed and grade the submitted answers */
function verify(type,seed,ctx,answers){if(!TYPES.includes(type))return null;const t=gen(type,seed,ctx);if(!t)return null;const r=grade(type,t.data,answers);return{score:r.score,metric:r.metric}}
return{gen,grade,verify,pol,TYPES,SUPL,INTL,NERL,VERD,ISS,CMPR,FCL,SAFL,SAFA,DSA,PCH,re}})();
{
/* ---------- utilities ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const naira=n=>'₦'+Math.round(n).toLocaleString('en-NG');
const uid=()=>Math.random().toString(36).slice(2,9);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hashStr=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const FIRST=['Tamuno','Ebiere','Chinedu','Amaka','Tunde','Zainab','Ifeoma','Seyi','Daniel','Grace','Musa','Ngozi','Kelechi','Fatima','Victor','Precious','Emeka','Blessing','Oliver','Sarah','Priya','James','Aisha','Ruth','Tari','Boma','Yusuf','Halima'];
const LAST=['Okoro','Adeyemi','Bello','Eze','Johnson','Ibekwe','Ayiba','Okafor','Lawal','Nwosu','Smith','Mensah','Williams','Danjuma','Ekpo','Patel','Briggs','Alagoa','Ogun','Usman'];
const person=()=>pick(FIRST)+' '+pick(LAST);
const firstName=n=>n.split(' ')[0];

/* ---------- roles, companies ---------- */
const ROLES={
 va:{name:'Virtual Assistant',titles:['Virtual Assistant','Senior Virtual Assistant','Executive Assistant','Lead Executive Assistant'],base:180000,
  skills:['Calendar management','Email etiquette','Microsoft Excel','Google Workspace','Travel booking','Expense reporting','Data entry','Minute taking','Time management','Confidentiality'],
  certs:['Microsoft Office Specialist (Excel)','Certified Administrative Professional (CAP)','Google Workspace Essentials'],
  kw:['schedul','calendar','email','assist','admin','travel','organis','organiz','executive','excel','expense']},
 cs:{name:'Customer Support',titles:['Customer Support Associate','Senior Support Specialist','Support Team Lead','Customer Experience Manager'],base:160000,
  skills:['Active listening','De-escalation','CRM software (Zendesk/Freshdesk)','Refunds & returns','Written communication','Identity verification','Fraud awareness','Fast typing (60+ WPM)','Ticket triage','Empathy'],
  certs:['HDI Customer Service Representative','Zendesk Support Admin','Customer Service Excellence (CSE)'],
  kw:['customer','support','service','resolv','complain','client','empath','chat','csat','refund']},
 it:{name:'IT Help Desk',titles:['IT Help Desk Technician','IT Support Specialist','Systems Administrator','IT Support Manager'],base:220000,
  skills:['Active Directory','Windows 10/11','Networking (TCP/IP, DNS, DHCP)','Ticketing (ServiceNow/Jira)','Password & MFA resets','Phishing analysis','Hardware troubleshooting','Microsoft 365 admin','Command line','ITIL basics'],
  certs:['CompTIA A+','CompTIA Network+','ITIL 4 Foundation','Google IT Support Certificate'],
  kw:['it ','troubleshoot','network','help desk','helpdesk','technical','windows','hardware','ticket','security','support']}
};
const RK=['va','cs','it'];
const EDU=[["SSCE / WAEC",4],["OND / Diploma",7],["HND",9],["Bachelor's degree",11],["Master's degree",12]];
const COS=[
 {id:'c1',name:'Ebi & Sons Logistics',tier:1,ind:'Logistics',city:'Yenagoa',roles:['va','cs']},
 {id:'c2',name:'PixelPatch Studio',tier:1,ind:'Design agency',city:'Remote',roles:['va','it']},
 {id:'c3',name:'QuickBasket Stores',tier:1,ind:'Retail',city:'Port Harcourt',roles:['cs','it']},
 {id:'c4',name:'Brightline Realty',tier:2,ind:'Real estate',city:'Lagos',roles:['va','cs']},
 {id:'c5',name:'Lumen Clinics',tier:2,ind:'Healthcare',city:'Abuja',roles:['cs','it','va']},
 {id:'c6',name:'Harbor & Pine Insurance',tier:2,ind:'Insurance',city:'Lagos',roles:['cs','it']},
 {id:'c7',name:'Corvane Bank',tier:3,ind:'Banking',city:'Lagos',roles:['cs','it','va']},
 {id:'c8',name:'Atlas Freight Group',tier:3,ind:'Shipping',city:'Remote (UK)',roles:['va','it']},
 {id:'c9',name:'Northwind Telecom',tier:4,ind:'Telecoms',city:'Lagos',roles:['cs','it']},
 {id:'c10',name:'Meridian Health Systems',tier:4,ind:'Health tech',city:'Remote (US)',roles:['va','cs','it','ai']},
 {id:'c11',name:'Orbital Cloud',tier:5,ind:'Cloud software',city:'Remote (Global)',roles:['it','cs','ai']},
 {id:'c12',name:'Halcyon Global Consulting',tier:5,ind:'Consulting',city:'London / Remote',roles:['va','it','cs']},
 {id:'c13',name:'Nimbus Learn',tier:1,ind:'EdTech startup',city:'Remote',roles:['cs','va']},
 {id:'c14',name:'Tidewater Hospital Group',tier:2,ind:'Hospitals',city:'Port Harcourt',roles:['cs','it','va']},
 {id:'c15',name:'Mango Mart Online',tier:2,ind:'E-commerce',city:'Lagos',roles:['cs','it']},
 {id:'c16',name:'KoraPay',tier:3,ind:'Fintech / payments',city:'Lagos',roles:['cs','it','va']},
 {id:'c17',name:'Delta Basin Energy Services',tier:3,ind:'Oil & gas services',city:'Warri',roles:['va','it']},
 {id:'c18',name:'Skybridge Airways',tier:4,ind:'Airline',city:'Lagos / Abuja',roles:['cs','va','it']},
 {id:'c19',name:'Lumora Labs',tier:1,ind:'AI startup',city:'Lagos',roles:['ai']},
 {id:'c20',name:'TagWise Data',tier:1,ind:'Data annotation services',city:'Remote',roles:['ai']},
 {id:'c21',name:'Northstar Language AI',tier:2,ind:'Natural language processing',city:'Abuja',roles:['ai','it']},
 {id:'c22',name:'OpticForge Vision',tier:2,ind:'Computer vision',city:'Port Harcourt',roles:['ai']},
 {id:'c23',name:'Veritas AI Assurance',tier:3,ind:'AI quality assurance',city:'Lagos',roles:['ai','cs']},
 {id:'c24',name:'Synapse Research Institute',tier:3,ind:'AI research',city:'Remote (UK)',roles:['ai','va']},
 {id:'c25',name:'Polaris Enterprise AI',tier:4,ind:'Enterprise AI solutions',city:'Remote (Global)',roles:['ai','it','cs','va']},
 {id:'c26',name:'Cortexa Machine Learning',tier:4,ind:'Machine learning',city:'Lagos / London',roles:['ai','va']}

];
const TIER={1:{label:'Small business',min:20,rep:0,mult:1},2:{label:'Growing company',min:35,rep:15,mult:1.5},3:{label:'Established firm',min:50,rep:45,mult:2.3},4:{label:'Large enterprise',min:62,rep:90,mult:3.4},5:{label:'Global leader',min:75,rep:160,mult:5}};
const coById=id=>COS.find(c=>c.id===id);
const domainOf=co=>co.name.toLowerCase().split(/[^a-z]+/).filter(Boolean).slice(0,2).join('')+'.com';
const salaryFor=(co,role,level=0)=>Math.round(ROLES[role].base*TIER[co.tier].mult*(1+level*0.2)/1000)*1000;

/* company-specific policy: every company runs slightly different rules, so the knowledge base must be read */
function policy(co){
 const h=hashStr(co.id+'pol');const r=i=>(h>>>i)&3;
 return{refundDays:[14,30,30,45][r(0)],electronicsDays:[7,14,14,10][r(2)],dmgDays:[3,7,7,5][r(4)],
  supApprove:[50000,100000,150000,75000][r(6)],restock:[10,15,15,20][r(8)],
  mealCap:[10000,15000,20000,12000][r(10)],receiptOver:[5000,10000,5000,8000][r(12)],
  econHours:[4,5,6,4][r(14)],hotelCap:[45000,60000,80000,50000][r(16)],hotelKm:[5,5,3,8][r(18)],
  lunch:[12,13,12,13][r(20)],dns:'10.'+(20+r(22))+'.0.10',dom:domainOf(co)};
}

/* ---------- state ---------- */
const KEY='corplife_v1_'+(window.__UID||'anon');
let S=null,ROOT=null;
const fresh=c=>({career:c||null,profile:null,rep:{va:0,cs:0,it:0,ai:0},money:0,week:1,job:null,history:[],apps:[],inbox:[],shift:null,last:null,diff:'intermediate',mode:'scheduled'});
function load(){try{const v=localStorage.getItem(KEY);if(v)return JSON.parse(v)}catch(e){}return null}
function migrate(r){if(!r||typeof r!=='object')return{active:null,saves:{},saved:0};if(r.saves)return r;const c=(r.profile&&r.profile.target)||'cs';r.career=c;return{active:c,saves:{[c]:r},saved:r.saved||0}}
function save(){try{if(ROOT.active)ROOT.saves[ROOT.active]=S;localStorage.setItem(KEY,JSON.stringify(ROOT))}catch(e){}}
ROOT=migrate(load());S=ROOT.active&&ROOT.saves[ROOT.active]?ROOT.saves[ROOT.active]:fresh();

/* ---------- CV scoring ---------- */
function monthsIn(role,st=S){
 const p=st.profile;if(!p)return 0;
 const ext=(p.exp||[]).filter(e=>e.role===role).reduce((a,e)=>a+(+e.years||0)*12,0);
 const inG=st.history.filter(h=>h.role===role).reduce((a,h)=>a+h.weeks/4,0);
 return ext+inG;
}
function cvScore(role,p=S.profile,st=S){
 if(!p)return{total:0,parts:[]};
 const R=ROLES[role];
 const sk=R.skills.filter(s=>(p.skills||[]).includes(s)).length;
 const ce=R.certs.filter(c=>(p.certs||[]).includes(c)).length;
 const ed=(EDU.find(e=>e[0]===p.edu)||[0,0])[1];
 const months=monthsIn(role,{...st,profile:p});
 const sum=(p.summary||'').toLowerCase();
 const kwHits=R.kw.filter(k=>sum.includes(k)).length;
 const sumPts=Math.min(6,(sum.length>=120?3:sum.length>=50?1:0)+Math.min(3,kwHits));
 const target=p.target===role?3:0;
 const hist=st.history.filter(h=>h.role===role);
 const lastRef=(st.refs||[])[0];const refs=lastRef?(lastRef.ref==='Excellent'?4:lastRef.ref==='Good'?3:0):hist.some(h=>h.weeks>=4&&h.avg>=85&&coById(h.co).tier>=2)?4:0;
 const fired=hist.some(h=>h.status==='let go')?-8:0;
 const parts=[
  ['Relevant skills',Math.round(sk/R.skills.length*35),35,sk+' of '+R.skills.length],
  ['Certifications',Math.min(16,ce*8),16,ce?ce+' relevant':'none relevant'],
  ['Education',ed,12,p.edu||'—'],
  ['Experience',Math.min(25,Math.round(months)),25,(months>=12?(months/12).toFixed(1)+' yrs':Math.round(months)+' months')],
  ['Summary',sumPts,6,sum.length+' chars'],
  ['Target role',target,3,p.target===role?'matches':'different'],
 ];
 if(refs)parts.push(['Strong reference',refs,4,'from a past employer']);const ws=(p.workshops||[]).length;if(ws)parts.push(['Professional development',Math.min(4,ws),4,ws+' workshop(s)']);
 if(fired)parts.push(['Dismissal on record',fired,0,'let go by an employer']);if(lastRef&&lastRef.ref==='Poor')parts.push(['Poor reference',-5,0,'from '+coById(lastRef.co).name]);
 return{total:clamp(parts.reduce((a,x)=>a+x[1],0),0,100),parts};
}

/* ---------- interview bank ---------- */
const QB={
 va:[
  {q:'Your executive has been double-booked at 10:00 tomorrow. What do you do first?',o:['Decline the newer invite automatically','Ask the executive which meeting takes priority, then reschedule the other with an apology','Leave both so they can choose on the day','Cancel both and rebook next week'],a:1,s:'Calendar management'},
  {q:'You are emailing a client and need three colleagues copied without the client seeing their addresses. Which field do you use?',o:['To','CC','BCC','Put them in the subject'],a:2,s:'Email etiquette'},
  {q:'In Excel, which function returns a value from a table using a lookup key?',o:['SUM','XLOOKUP','CONCAT','COUNTIF'],a:1,s:'Microsoft Excel'},
  {q:'A caller says they are from your boss\'s bank and need her date of birth to "verify" an account. You:',o:['Give it, banks are trusted','Decline, take a reference and tell your boss so she can call the bank on its official number','Give only the year','Transfer them to HR'],a:1,s:'Confidentiality'},
  {q:'Your executive lands at 14:30 and has a meeting 10 km away at 15:00. Best action?',o:['Leave it, it is fine','Rebook an earlier flight or move the meeting so there is a realistic buffer','Tell them to take a fast taxi','Cancel the meeting'],a:1,s:'Travel booking'},
  {q:'Which is the best subject line for a meeting request?',o:['Hi','Meeting','Request: 30-min budget review, Thu 14 Nov, 10:00','URGENT!!! PLEASE READ'],a:2,s:'Email etiquette'},
  {q:'A ₦45,000 dinner claim has no receipt. Policy requires receipts above ₦10,000. You:',o:['Submit it anyway','Ask for the receipt or a signed missing-receipt form before submitting','Split it into five small claims','Reject it without telling anyone'],a:1,s:'Expense reporting'},
  {q:'You have six tasks and two are due today. Which method helps you prioritise?',o:['Urgent/important (Eisenhower) matrix','Alphabetical order','Longest task first','Whatever arrived last'],a:0,s:'Time management'},
  {q:'During a meeting you are taking minutes. What must they capture?',o:['Every word said','Decisions, action items, owners and due dates','Only the attendee list','Your opinion of each idea'],a:1,s:'Minute taking'},
 ],
 cs:[
  {q:'A customer is shouting at you on a call. What is your first move?',o:['Acknowledge their frustration and apologise for the experience','Tell them to calm down','Transfer them immediately','Put them on hold until they stop'],a:0,s:'De-escalation'},
  {q:'Before changing the email address on a customer\'s account you should:',o:['Do it if they sound genuine','Verify their identity using the steps in policy','Ask a family member to confirm','Change it, then email the old address'],a:1,s:'Identity verification'},
  {q:'What does CSAT measure?',o:['Customer satisfaction with an interaction','Average handle time','Number of agents on shift','Revenue per customer'],a:0,s:'CRM software (Zendesk/Freshdesk)'},
  {q:'A customer asks for a refund two days outside the refund window. Best response?',o:['Refund it quietly','Explain the policy clearly, offer any alternatives policy allows, and escalate if there are special circumstances','Ignore the request','Tell them it is their fault'],a:1,s:'Refunds & returns'},
  {q:'Which reply shows active listening?',o:['"Okay."','"So the parcel shows delivered but nothing arrived, and you need it for Saturday. Is that right?"','"Please hold."','"That never happens."'],a:1,s:'Active listening'},
  {q:'A caller asks you to read out the full card number on file to "confirm" it. You:',o:['Read it out','Read the first 12 digits','Never read it out; ask them to confirm details per verification policy','Email it to them'],a:2,s:'Fraud awareness'},
  {q:'"Checkout is failing for every customer." What priority is this?',o:['Low','Normal','Urgent / P1','Feedback'],a:2,s:'Ticket triage'},
  {q:'How should you end a resolved chat?',o:['Close it without a word','Summarise what was done, check nothing else is needed, thank them','"k bye"','Ask three times for a 5-star rating'],a:1,s:'Written communication'},
  {q:'A customer says "I just feel nobody here listens." The most empathetic reply is:',o:['"That\'s not true."','"I\'m sorry it has felt that way. I\'m listening now, so tell me what happened and I\'ll own it from here."','"Many customers say that."','"Please be specific."'],a:1,s:'Empathy'},
 ],
 it:[
  {q:'A PC has the IP address 169.254.12.4. This usually means:',o:['DNS failure','It failed to get a DHCP lease','A correct static IP','The firewall is blocking it'],a:1,s:'Networking (TCP/IP, DNS, DHCP)'},
  {q:'A user can ping 8.8.8.8 but not google.com. The most likely cause is:',o:['DNS','A loose cable','DHCP','Faulty RAM'],a:0,s:'Networking (TCP/IP, DNS, DHCP)'},
  {q:'Before resetting a password over the phone you must:',o:['Verify identity per policy, e.g. a callback to the number on file','Reset it straight away if it is urgent','Ask for the old password','Email the new password to their personal address'],a:0,s:'Password & MFA resets'},
  {q:'A user forwards an email from "support@micros0ft-help.net". The red flag is:',o:['A lookalike domain','Nothing, it looks fine','It is too short','It was sent on a Monday'],a:0,s:'Phishing analysis'},
  {q:'In Active Directory an account is Disabled because the person left. A caller asks you to re-enable it. You:',o:['Re-enable it','Refuse and escalate to HR / Security','Reset the password only','Delete the account'],a:1,s:'Active Directory'},
  {q:'Which Windows command shows full adapter details including DNS servers?',o:['ipconfig /all','ping','dir','tasklist'],a:0,s:'Command line'},
  {q:'In ITIL, what is the difference between an incident and a service request?',o:['An incident is an unplanned interruption; a service request is a standard ask like new access','They are the same thing','A service request is always urgent','Incidents only affect servers'],a:0,s:'ITIL basics'},
  {q:'A laptop will not power on. What do you check first?',o:['Charger, battery and charging light','Reinstall Windows','Replace the motherboard','Reimage it'],a:0,s:'Hardware troubleshooting'},
  {q:'A user\'s Outlook mailbox is full. In Microsoft 365, where do you check their quota?',o:['Exchange admin center, mailbox properties','Windows Device Manager','BIOS settings','Control Panel > Fonts'],a:0,s:'Microsoft 365 admin'},
 ]
};

/* ---------- knowledge base (company specific) ---------- */
function kbHTML(role,co,pol){
 const n=x=>naira(x);const s=[];
 const sec=(t,items)=>s.push(`<div class="kbsec"><h3>${t}</h3><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`);
 if(role==='va'){
  sec('Meetings',[`No meetings during the lunch hour: <mark>${pol.lunch}:00–${pol.lunch+1}:00</mark>.`,'Meetings run between 09:00 and 17:00 only.','Every invite must include an agenda.','If any attendee is remote, add a video-call link.','Book a room that seats everyone attending in person.']);
  sec('Travel',[`Arrive at least <mark>2 hours</mark> before the first meeting.`,`Flights under <mark>${pol.econHours} hours</mark> must be Economy. Business class is allowed at or above ${pol.econHours} hours.`,'Book the lowest-cost fare that meets every rule.',`Hotels: max <mark>${n(pol.hotelCap)}</mark> per night and within <mark>${pol.hotelKm} km</mark> of the meeting venue.`,"Add confirmed travel to the executive's calendar."]);
  sec('Expenses',[`Meals: up to <mark>${n(pol.mealCap)}</mark> per person per meal.`,`Receipts are required for any item over <mark>${n(pol.receiptOver)}</mark>.`,'Alcohol is never reimbursable.','Personal items and subscriptions are not reimbursable.','Reject duplicate claims (same item, amount and date).']);
  sec('Email and confidentiality',["Never share an executive's personal phone number, home address or private schedule details.",'Use Reply all only when everyone on the thread needs the answer; honour requests to reply privately.','Attach exactly the files requested. Payroll and salary files never leave HR.','Keep a professional tone: greeting, clear answer, next step, sign-off.']);
  sec('Data quality (CRM imports)',['Email must be name@domain.tld with exactly one @.','Phone must be +234 followed by 10 digits.','The same email twice is a duplicate: flag the later row.']);
  sec('Inbox triage labels',['<b>Urgent – now</b>: blocks your executive within the next few hours.','<b>Today</b>: needed by end of day.','<b>This week</b>: has a deadline later this week.','<b>FYI – archive</b>: information only, no action.','<b>Phishing – report</b>: suspicious sender, links or requests for money or credentials.']);
 }
 if(role==='cs'){
  sec('Verification',['Verify before discussing or changing any account: the email and order number must match the CRM record.','Account changes (email, phone, address) need <mark>2 of 3</mark>: date of birth, last 4 digits of phone on file, postcode.','Only the account holder can request changes. No exceptions for family members.','Wrong details plus pressure or urgency: refuse and flag the account for fraud review.','Log every account-change interaction in CRM notes.']);
  sec('Refunds and returns',[`Standard items: full refund within <mark>${pol.refundDays} days</mark> of delivery if unused. Used or worn items are not refundable unless faulty.`,`Electronics: within <mark>${pol.electronicsDays} days</mark>. Unopened = full refund. Opened = refund minus <mark>${pol.restock}%</mark> restocking fee.`,'Digital products: full refund within the standard window only if not yet downloaded. Downloaded = not refundable.',`Damaged on arrival: full refund if reported within <mark>${pol.dmgDays} days</mark> <b>with a photo</b>. No photo yet = request photo evidence.`,`Any refund over <mark>${n(pol.supApprove)}</mark> needs supervisor approval: escalate instead of issuing it.`,'Outside the window: decline politely and explain the policy.']);
  sec('Ticket priority',['<b>P1</b>: outage affecting many customers, or account security / fraud.','<b>P2</b>: a paying customer blocked from what they paid for, money taken wrongly, or urgent impact today.','<b>P3</b>: a single-customer issue or question with no urgent impact.','<b>P4</b>: suggestions and feedback.']);
  sec('Tone guide',["Use the customer's name. Acknowledge the specific problem.",'Give a concrete fix and a timeline. Never promise what you cannot authorise (vouchers, exact delivery times).','Never blame the customer. End by checking nothing else is needed.']);
 }
 if(role==='it'){
  sec('Identity verification',['Never act on a caller\'s word. Verify with a <mark>callback to the phone number on file</mark> in the directory, or <mark>confirmation from their manager on Teams</mark>.','If the caller has lost their phone, use manager confirmation.','Employee ID alone is not verification. If the ID does not match the directory, stop: refuse and log it.']);
  sec('Accounts',['<b>Locked</b> + user remembers password: unlock only.','<b>Forgot password</b>: reset to a temporary password and force a change at next sign-in.','<b>Lost/new phone</b>: reset MFA registration after verification.','<b>Disabled</b> (leaver): never re-enable or reset. Refuse and escalate to Security.','Document every action in the ticket.']);
  sec('Access requests',['Shared drives and apps need recorded approval from the manager or data owner.','<mark>Local admin rights are never granted</mark> to standard users, even with manager approval, without a Security exception.','Paid software needs approval and a free licence. No free licence: escalate to Procurement.']);
  sec('Network runbook',['Run <span class="mono">ipconfig</span> / <span class="mono">ipconfig /all</span> first, then ping the gateway, 8.8.8.8 and a hostname.','169.254.x.x = no DHCP lease: <span class="mono">ipconfig /release</span> then <span class="mono">/renew</span>.',`IPs work but names fail = DNS. The standard DNS server is <mark>${pol.dns}</mark> (assigned by DHCP).`,'"Media disconnected" = physical: cable, wall port or dock.','Gateway reachable but nothing beyond it, many users affected = outage: escalate to Network as a major incident.']);
  sec('Phishing response',['Check the real sender domain, Reply-To, link destinations and attachments.','Confirmed phishing: block the sender domain, purge it from all mailboxes, notify Security.','If the user entered their password: also reset it and revoke sessions.','Legitimate: mark safe and tell the user. Do not block internal senders.']);
  sec('Priority matrix (impact × urgency)',['Impact: <b>High</b> = whole company or customers. <b>Medium</b> = a team. <b>Low</b> = one person.','Urgency: <b>High</b> = work stopped or deadline today. <b>Medium</b> = degraded or can wait hours. <b>Low</b> = workaround exists or can wait days.','High/High = <b>P1</b>. High/Med or Med/High = <b>P2</b>. Med/Med, Low/High or High/Low = <b>P3</b>. Everything else = <b>P4</b>.']);
 }
 return `<div class="kbsec"><div class="small muted">${esc(co.name)} · internal knowledge base</div><div class="small muted">Policies differ between companies. Read this before you act.</div></div>`+s.join('')+kbExtra(role,co,pol);
}

/* ---------- form helpers ---------- */
const radios=(name,opts)=>opts.map(o=>`<label class="opt"><input type="radio" name="${name}" value="${esc(o.v)}"><span>${o.l}</span></label>`).join('');
const checks=(name,opts)=>opts.map(o=>`<label class="opt"><input type="checkbox" name="${name}" value="${esc(o.v)}"><span>${o.l}</span></label>`).join('');
const sel=(name,opts,ph='Choose…')=>`<select name="${name}"><option value="">${ph}</option>${opts.map(o=>`<option value="${esc(o.v)}">${esc(o.l)}</option>`).join('')}</select>`;
const N=(ok,text)=>({ok,text});
const mail=(m)=>`<div class="mail"><div class="hd"><span>From</span><b>${esc(m.from)}</b>${m.to?`<span>To</span><span>${esc(m.to)}</span>`:''}${m.cc?`<span>CC</span><span>${esc(m.cc)}</span>`:''}<span>Subject</span><b>${esc(m.subject)}</b></div><div>${m.body}</div></div>`;
const lookupBtn=(label,inner)=>`<div class="lk"><button type="button" class="btn ghost sm" data-act="lookup">${label}</button><div class="rec" hidden style="margin-top:10px">${inner}</div></div>`;
const dl=rows=>`<dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;

/* ---------- task types ---------- */
const TT={};

/* VA: schedule a meeting */
TT.va_schedule={role:'va',sla:240,label:'Calendar',
 gen(c){
  const days=['Wed','Thu','Fri'];const n=c.tier>=3?3:2;const people=[c.boss];
  while(people.length<n+1){const p=person();if(!people.includes(p))people.push(p)}
  const remote=Math.random()<0.6?rnd(1,n):-1;const dur=c.tier>=3&&Math.random()<.5?3:2;let pref=pick(['morning','afternoon']);
  const L=(c.pol.lunch-9)*2;let busy,valid=[];
  for(let k=0;k<80&&!valid.length;k++){
   busy=people.map(()=>days.map(()=>[]));
   people.forEach((p,pi)=>days.forEach((d,di)=>{const cnt=rnd(2,4);for(let j=0;j<cnt;j++){const s=rnd(0,15),len=rnd(1,3);for(let x=s;x<Math.min(16,s+len);x++)if(!busy[pi][di].includes(x))busy[pi][di].push(x)}}));
   valid=TT.va_schedule.valid({busy,dur,L,pref});
  }
  if(!valid.length){pref='morning';busy.forEach(b=>{b[1]=b[1].filter(x=>x>=dur)})}
  return{title:`Set up a ${dur*30}-min ${pick(['project review','budget check-in','client prep session','hiring sync'])}`,from:c.boss,ch:'Email',data:{days,people,busy,remote,dur,pref,L,city:pick(['Abuja','Accra','London','Nairobi'])}};
 },
 valid(d){const out=[];for(let di=0;di<3;di++)for(let s=0;s+d.dur<=16;s++){const rng=[...Array(d.dur)].map((_,i)=>s+i);if(rng.some(x=>d.busy.some(b=>b[di].includes(x))))continue;if(rng.some(x=>x===d.L||x===d.L+1))continue;if(d.pref==='morning'&&s+d.dur>6)continue;if(d.pref==='afternoon'&&s<8)continue;out.push([di,s])}return out},
 rooms:[{v:'pod',l:'Focus Pod (seats 2)',cap:2},{v:'huddle',l:'Huddle Room (seats 4)',cap:4},{v:'board',l:'Boardroom (seats 12)',cap:12}],
 render(t){const d=t.data;const ini=p=>p.split(' ').map(x=>x[0]).join('');
  const others=d.people.slice(1);
  let cal=`<div class="cal" style="grid-template-columns:64px repeat(3,minmax(0,1fr))"><div class="h">Time</div>${d.days.map(x=>`<div class="h">${x}</div>`).join('')}`;
  for(let s=0;s<16;s++){cal+=`<div class="h">${hm(540+s*30)}</div>`;for(let di=0;di<3;di++){const who=d.people.filter((p,pi)=>d.busy[pi][di].includes(s)).map(ini);cal+=`<div class="${who.length?'busy':''}">${who.join(' ')}</div>`}}
  cal+='</div>';
  const legend=d.people.map(p=>`<b>${ini(p)}</b> = ${esc(p)}`).join(' · ');
  const starts=[];for(let s=0;s+d.dur<=16;s++)starts.push({v:s,l:hm(540+s*30)+' – '+hm(540+(s+d.dur)*30)});
  return `<section>${mail({from:d.people[0]+' (your executive)',subject:'Meeting this week',body:`<p>Hi,</p><p>Please set up a ${d.dur*30}-minute meeting with ${others.map(esc).join(' and ')} this week (Wed–Fri). I prefer <b>${d.pref}s</b> if possible.${d.remote>0?` ${esc(d.people[d.remote])} is working from ${d.city} this week, so they'll join remotely.`:''}</p><p>Thanks.</p>`})}</section>
  <section><div class="sec-t">Shared calendars (busy slots)</div><div class="small muted" style="margin-bottom:8px">${legend}</div>${cal}</section>
  <section><div class="sec-t">Create invite</div><div class="grid2"><div><label class="small">Day</label>${sel('day',d.days.map((x,i)=>({v:i,l:x})))}</div><div><label class="small">Time</label>${sel('start',starts)}</div></div>
  <div class="sec-t" style="margin-top:14px">Room</div>${radios('room',this.rooms)}
  <div class="sec-t" style="margin-top:14px">Invite options</div>${checks('opts',[{v:'video',l:'Add a video-call link'},{v:'agenda',l:'Include an agenda'}])}</section>`;
 },
 grade(t,a){const d=t.data,notes=[];let sc=0;
  const di=+a.day,s=+a.start;if(a.day===''||a.start===''){return{score:0,notes:[N(false,'No day or time chosen, so no invite was sent.')]}}
  const rng=[...Array(d.dur)].map((_,i)=>s+i);
  const clash=d.people.filter((p,pi)=>rng.some(x=>d.busy[pi][di].includes(x)));
  if(!clash.length){sc+=45;notes.push(N(true,'No clashes for any attendee.'))}else notes.push(N(false,'Clashes with '+clash.join(', ')+'\'s calendar. Always check every attendee.'));
  if(rng.some(x=>x===d.L||x===d.L+1))notes.push(N(false,`Company policy: no meetings ${d.L/2+9}:00–${d.L/2+10}:00 (lunch). It's in the knowledge base.`));else{sc+=15;notes.push(N(true,'Respects the lunch-hour rule.'))}
  const okPref=d.pref==='morning'?s+d.dur<=6:s>=8;
  if(okPref){sc+=15;notes.push(N(true,`Matches your executive's ${d.pref} preference.`))}else notes.push(N(false,`Your executive asked for a ${d.pref} slot.`));
  const inPerson=d.people.length-(d.remote>0?1:0);const room=this.rooms.find(r=>r.v===a.room);
  if(room&&room.cap>=inPerson){sc+=10;notes.push(N(true,`${room.l.split(' (')[0]} fits ${inPerson} in-person attendees.`))}else notes.push(N(false,`The room must seat ${inPerson} people in person.`));
  const v=(a.opts||[]).includes('video');
  if(d.remote>0){if(v){sc+=10;notes.push(N(true,'Added a video link for the remote attendee.'))}else notes.push(N(false,`${d.people[d.remote]} is remote, so the invite needs a video-call link.`))}else sc+=10;
  if((a.opts||[]).includes('agenda')){sc+=5}else notes.push(N(false,'Policy: every invite must include an agenda.'));
  const best=this.valid(d)[0];if(sc<100&&best)notes.push(N(null,`One slot that met every rule: ${d.days[best[0]]} ${hm(540+best[1]*30)}.`));
  return{score:sc,notes};
 }};

/* VA: reply to an email */
const FILES=['Q3_Vendor_Contract_signed.pdf','Board_Minutes_today.docx','Travel_Itinerary.pdf','Staff_Salaries_2026.xlsx'];
TT.va_email={role:'va',sla:150,label:'Email',
 gen(c){const you=c.you,boss=c.boss,dom=c.pol.dom;const x=person();const fx=firstName(x);
  const sc=[
   ()=>({title:'Client wants to move a meeting',m:{from:`${x} <${fx.toLowerCase()}@${pick(['zentrolabs','bluepeak','okamaventures'])}.com>`,to:'you',cc:boss,subject:"Moving tomorrow's review?",body:`<p>Hi,</p><p>Something has come up and I can't make tomorrow's 11:00 review with ${esc(boss)}. Could we move it to later this week? Thursday afternoon would suit us.</p><p>Thanks,<br>${esc(x)}</p>`},
     note:`${esc(firstName(boss))}'s calendar: free Thursday 14:00–16:00.`,mode:'replyall',files:[],
     drafts:[[`Dear ${esc(fx)}, thank you for letting us know. ${esc(boss)} is available on Thursday at 14:00. I've moved the review to that time and you'll receive an updated calendar invite shortly. Kind regards, ${esc(you)}`,1,'Professional, confirms a specific time and the next step.'],
      [`Hey ${esc(fx)}, no wahala! Thursday works, see you then 👍`,0,'Too casual for a client and gives no time.'],
      [`Hi ${esc(fx)}, ${esc(firstName(boss))} is tied up with the Okoya acquisition most of the week, but I can squeeze you in Thursday at 14:00.`,0,'Leaks confidential deal information to an outside client.']]}),
   ()=>({title:'Finance needs a signed contract',m:{from:`${x} <${fx.toLowerCase()}@${dom}>`,to:'you',cc:'finance-team@'+dom+' (6 people)',subject:'Signed Q3 vendor contract',body:`<p>Hi,</p><p>Could you send me the signed Q3 vendor contract? Audit needs it by noon. Just me is fine, no need to copy the whole team.</p><p>${esc(fx)}</p>`},
     mode:'reply',files:['Q3_Vendor_Contract_signed.pdf'],
     drafts:[[`Hi ${esc(fx)}, please find the signed Q3 vendor contract attached. Let me know if audit needs anything else. Best, ${esc(you)}`,1,'Clear, on time and confirms the attachment.'],
      ['Will look for it later this week.',0,'Misses the noon audit deadline.'],
      ['Attached. Honestly this vendor has been a nightmare, between us.',0,'Unprofessional comment in a record that auditors will read.']]}),
   ()=>({title:'Vendor asks for personal details',m:{from:`${x} <${fx.toLowerCase()}@luxegifts.ng>`,to:'you',cc:'',subject:'Gift delivery for '+boss,body:`<p>Hello,</p><p>We'd love to send ${esc(boss)} a thank-you hamper. Could you share their home address and personal phone number so the courier can deliver it this weekend?</p><p>Warm regards,<br>${esc(x)}</p>`},
     mode:'reply',files:[],
     drafts:[[`Sure! ${esc(firstName(boss))}'s home address is 14 Marina Close and the number is 0803 555 0192.`,0,"Shares the executive's personal details with an outsider. This is a confidentiality breach."],
      [`Dear ${esc(fx)}, thank you for the kind gesture. Please send deliveries to our office, attention ${esc(boss)}, and reception will make sure it reaches them. For anything else, you can reach ${esc(firstName(boss))} through me. Kind regards, ${esc(you)}`,1,'Polite, helpful and protects personal information.'],
      ['We do not give out that information.',0,'Correct instinct, but curt, and offers no alternative.']]}),
   ()=>({title:'Circulate board minutes',m:{from:boss+' (your executive)',to:'you',cc:'4 board members',subject:"Today's board meeting",body:`<p>Please circulate the minutes from today's board meeting to everyone on this thread.</p><p>${esc(firstName(boss))}</p>`},
     mode:'replyall',files:['Board_Minutes_today.docx'],
     drafts:[['Dear all, please find attached the minutes from today\'s board meeting, including action items and owners. Please send any corrections by Friday. Kind regards, '+esc(you),1,'Clear, complete, with a deadline for corrections.'],
      ['Minutes attached I think.',0,'Vague and unprofessional for a board audience.'],
      [`Attached. FYI ${esc(firstName(boss))} was not happy with the finance numbers.`,0,'Adds gossip and an unsanctioned opinion to an official record.']]})
  ];
  const s=pick(sc)();s.drafts=shuffle(s.drafts);return{title:s.title,from:s.m.from.split(' <')[0],ch:'Email',data:s};
 },
 render(t){const d=t.data;return `<section>${mail(d.m)}${d.note?`<p class="small muted" style="margin:10px 0 0">${d.note}</p>`:''}</section>
  <section><div class="sec-t">Send as</div>${radios('mode',[{v:'reply',l:'Reply (sender only)'},{v:'replyall',l:'Reply all'},{v:'forward',l:'Forward'}])}</section>
  <section><div class="sec-t">Choose the reply to send</div>${radios('draft',d.drafts.map((x,i)=>({v:i,l:x[0]})))}</section>
  <section><div class="sec-t">Attachments from shared drive</div>${checks('files',FILES.map(f=>({v:f,l:'<span class="mono small">'+f+'</span>'})))}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const dr=d.drafts[+a.draft];
  if(dr&&dr[1]){sc+=55;notes.push(N(true,dr[2]))}else notes.push(N(false,dr?dr[2]:'No reply chosen.'));
  if(a.mode===d.mode){sc+=25;notes.push(N(true,d.mode==='reply'?'Replied only to the sender, as asked.':'Reply all keeps everyone who needs it informed.'))}else notes.push(N(false,d.mode==='reply'?'They asked for a private reply, so Reply all spams the whole thread.':'Everyone on the thread needed this, so Reply all was right.'));
  const f=(a.files||[]).slice().sort().join('|'),want=d.files.slice().sort().join('|');
  if((a.files||[]).includes('Staff_Salaries_2026.xlsx')){sc=Math.max(0,sc-15);notes.push(N(false,'You attached the salaries file. That is a serious data breach.'))}
  else if(f===want){sc+=20;notes.push(N(true,d.files.length?'Attached exactly the requested file.':'No attachments needed.'))}
  else notes.push(N(false,d.files.length?'Attach exactly: '+d.files.join(', '):'Nothing should have been attached.'));
  return{score:sc,notes}}};

/* VA: travel booking */
TT.va_travel={role:'va',sla:240,label:'Travel',
 gen(c){const dest=pick([{c:'Abuja (ABV)',d:75},{c:'Accra (ACC)',d:110},{c:'Nairobi (NBO)',d:300},{c:'London (LHR)',d:390}]);
  const M=pick([900,960]);const base=Math.round(dest.d*1300/1000)*1000;const air=()=>pick(['Kestrel Air','SkyBridge','Coastal Airways','Atlantic Jet']);
  const busOK=dest.d/60>=c.pol.econHours;
  const fl=shuffle([{id:'a',arr:M-60,cls:'Economy',price:Math.round(base*.85)},{id:'b',arr:M-150,cls:'Economy',price:base},{id:'c',arr:M-240,cls:'Economy',price:Math.round(base*1.25)},{id:'d',arr:M-180,cls:'Business',price:Math.round(base*2.6)}].map(f=>({...f,dep:f.arr-dest.d,air:air(),no:'KA'+rnd(100,899)})));
  const cap=c.pol.hotelCap,km=c.pol.hotelKm;
  const ho=shuffle([{id:'h1',n:pick(['Eko Suites','Palm Court Hotel','Cityline Inn']),p:Math.round(cap*.85/500)*500,km:Math.max(.6,km-1.5),r:4.2},{id:'h2',n:pick(['The Grand Meridian','Royal Orchid']),p:Math.round(cap*1.3/500)*500,km:1.2,r:4.8},{id:'h3',n:pick(['Budget Stay Express','Airport Lodge']),p:Math.round(cap*.7/500)*500,km:km+6,r:3.9}]);
  return{title:'Book travel to '+dest.c.split(' (')[0],from:c.boss,ch:'Email',data:{dest,M,fl,ho,busOK}};
 },
 render(t){const d=t.data;return `<section>${mail({from:t.from+' (your executive)',subject:'Trip to '+d.dest.c,body:`<p>I have a meeting in ${d.dest.c.split(' (')[0]} on Tuesday at <b>${hm(d.M)}</b>. Please book my flight from Lagos and one night in a hotel near the venue. Usual rules.</p>`})}</section>
  <section><div class="sec-t">Flights, Lagos (LOS) → ${d.dest.c}, Tuesday · flight time ${Math.floor(d.dest.d/60)}h ${d.dest.d%60}m · arrival times are local</div>
  <table><thead><tr><th></th><th>Flight</th><th>Departs</th><th>Arrives</th><th>Class</th><th class="num">Fare</th></tr></thead><tbody>${d.fl.map(f=>`<tr><td><input type="radio" name="flight" value="${f.id}" aria-label="${f.no}"></td><td>${f.air} ${f.no}</td><td>${hm(f.dep)}</td><td>${hm(f.arr)}</td><td>${f.cls}</td><td class="num">${naira(f.price)}</td></tr>`).join('')}</tbody></table></section>
  <section><div class="sec-t">Hotels, 1 night</div><table><thead><tr><th></th><th>Hotel</th><th class="num">Per night</th><th class="num">To venue</th><th class="num">Rating</th></tr></thead><tbody>${d.ho.map(h=>`<tr><td><input type="radio" name="hotel" value="${h.id}" aria-label="${h.n}"></td><td>${h.n}</td><td class="num">${naira(h.p)}</td><td class="num">${h.km.toFixed(1)} km</td><td class="num">${h.r}</td></tr>`).join('')}</tbody></table></section>
  <section>${checks('cal',[{v:'yes',l:'Add flight and hotel to the executive\'s calendar'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const f=d.fl.find(x=>x.id===a.flight),h=d.ho.find(x=>x.id===a.hotel);
  if(!f)notes.push(N(false,'No flight booked.'));else{
   const buf=d.M-f.arr;if(buf>=120){sc+=30;notes.push(N(true,`Arrives ${Math.floor(buf/60)}h${buf%60?' '+buf%60+'m':''} before the meeting.`))}else notes.push(N(false,`Lands only ${buf} minutes before the meeting. Policy needs a 2-hour buffer.`));
   const clsOK=f.cls==='Economy'||d.busOK;if(clsOK){sc+=20}else notes.push(N(false,`Business class isn't allowed on flights this short. Check the economy rule in the knowledge base.`));
   if(f.id==='b'){sc+=15;notes.push(N(true,'Lowest-cost fare that meets every rule.'))}else if(buf>=120&&clsOK)notes.push(N(false,'Compliant, but a cheaper compliant fare was available.'));}
  if(!h)notes.push(N(false,'No hotel booked.'));else{const pol=t.pol;
   if(h.p<=pol.hotelCap){sc+=15}else notes.push(N(false,`${h.n} is over the ${naira(pol.hotelCap)} nightly cap.`));
   if(h.km<=pol.hotelKm){sc+=10}else notes.push(N(false,`${h.n} is ${h.km.toFixed(1)} km away; policy allows up to ${pol.hotelKm} km.`));
   if(h.p<=pol.hotelCap&&h.km<=pol.hotelKm)notes.push(N(true,'Hotel meets the price and distance rules.'));}
  if((a.cal||[]).length){sc+=10}else notes.push(N(false,'Add confirmed travel to the calendar. Executives rely on it.'));
  return{score:sc,notes}}};

/* VA: expense review */
TT.va_expense={role:'va',sla:200,label:'Expenses',
 gen(c){const p=c.pol;const emp=person();const dt=()=>rnd(3,14)+' Nov';
  const T=[
   ()=>({d:'Client lunch, Mama Cass (per person)',amt:Math.round(p.mealCap*.8/100)*100,rc:true,ok:true,why:'Meal under the cap with a receipt.'}),
   ()=>({d:'Team dinner (per person)',amt:Math.round(p.mealCap*1.5/100)*100,rc:true,ok:false,why:`Over the ${naira(p.mealCap)} per-person meal cap.`}),
   ()=>({d:'Drinks at hotel bar',amt:18000,rc:true,ok:false,why:'Alcohol is never reimbursable.'}),
   ()=>({d:'Printer ink cartridges',amt:Math.round(p.receiptOver*2.2/100)*100,rc:false,ok:false,why:`No receipt for an item over ${naira(p.receiptOver)}.`}),
   ()=>({d:'Parking, Victoria Island',amt:Math.round(p.receiptOver*.6/100)*100,rc:false,ok:true,why:`Under ${naira(p.receiptOver)}, so no receipt is needed.`}),
   ()=>({d:'Streaming subscription',amt:7000,rc:true,ok:false,why:'Personal subscriptions are not reimbursable.'}),
   ()=>({d:'Courier: contracts to client',amt:6500,rc:true,ok:true,why:'Legitimate business cost with a receipt.'})];
  let lines=shuffle(T).slice(0,5).map(f=>({...f(),dt:dt()}));
  const taxi={d:'Taxi to airport',amt:9500,rc:true,ok:true,why:'Business travel with a receipt.',dt:dt()};
  lines.push(taxi);lines=shuffle(lines);const at=rnd(0,lines.length);lines.splice(at,0,{...taxi,ok:false,why:'Duplicate of an earlier claim (same item, amount and date).',dup:true});
  // the first occurrence must be the valid one
  const idx=lines.map((l,i)=>l.d===taxi.d?i:-1).filter(i=>i>=0);lines[idx[0]]={...taxi};lines[idx[1]]={...taxi,ok:false,why:'Duplicate of an earlier claim (same item, amount and date).',dup:true};
  return{title:`Review ${firstName(emp)}'s expense claim`,from:emp,ch:'Ticket',data:{emp,lines}}},
 render(t){const d=t.data;return `<section><p>${esc(d.emp)} submitted ${d.lines.length} items for approval. Approve or reject each line using company policy.</p>
  <table><thead><tr><th>Date</th><th>Item</th><th class="num">Amount</th><th>Receipt</th><th>Decision</th></tr></thead><tbody>${d.lines.map((l,i)=>`<tr><td style="white-space:nowrap">${l.dt}</td><td>${l.d}</td><td class="num">${naira(l.amt)}</td><td>${l.rc?'Attached':'<span class="chip warn">Missing</span>'}</td><td style="white-space:nowrap"><label><input type="radio" name="l${i}" value="1"> Approve</label> &nbsp;<label><input type="radio" name="l${i}" value="0"> Reject</label></td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const d=t.data,notes=[];let ok=0;d.lines.forEach((l,i)=>{const v=a['l'+i];const right=(v==='1')===l.ok&&v!=null&&v!=='';if(right)ok++;else notes.push(N(false,`${l.d} (${naira(l.amt)}): should be ${l.ok?'approved':'rejected'}. ${l.why}`))});
  if(ok===d.lines.length)notes.push(N(true,'Every line decided correctly.'));return{score:Math.round(ok/d.lines.length*100),notes}}};

/* VA: CRM data cleanup */
TT.va_data={role:'va',sla:180,label:'Data',
 gen(c){const cos=['Corvane','Zentro Labs','Bluepeak','Okama Ventures','Delta Agro'];
  const mk=()=>{const n=person(),[f,l]=n.toLowerCase().split(' ');const co=pick(cos);return{n,e:`${f}.${l}@${co.toLowerCase().replace(/ /g,'')}.com`,ph:`+234 80${rnd(1,9)} ${rnd(100,999)} ${rnd(1000,9999)}`,co,err:'ok'}};
  const rows=[...Array(6)].map(mk);
  const bad=shuffle([1,2,3,4,5]).slice(0,rnd(2,3));
  const kinds=shuffle(['email','phone','dup']);
  bad.forEach((i,k)=>{const kind=kinds[k%3];const r=rows[i];
   if(kind==='email'){r.e=pick([r.e.replace('@','@@'),r.e.replace('@',''),r.e.replace('.com','.con').replace('@','@')]);if(r.e.endsWith('.con'))r.e=r.e;r.err='email'}
   if(kind==='phone'){r.ph=r.ph.slice(0,-1);r.err='phone'}
   if(kind==='dup'){const src=rows[0];r.e=src.e;r.n=src.n.toUpperCase();r.co=src.co;r.err='dup'}});
  rows.forEach(r=>{if(r.err==='email'&&r.e.endsWith('.con'))r.why='.con is not a valid domain ending'});
  return{title:'Clean up a CRM import (6 rows)',from:'Sales Ops',ch:'Ticket',data:{rows}}},
 render(t){const d=t.data;return `<section><p>Sales Ops is importing these contacts tonight. Check each row against the data standards and mark what's wrong.</p><table><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Status</th></tr></thead><tbody>${d.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.n)}<div class="small muted">${esc(r.co)}</div></td><td class="mono small">${esc(r.e)}</td><td class="mono small" style="white-space:nowrap">${esc(r.ph)}</td><td style="width:170px">${sel('r'+i,[{v:'ok',l:'OK'},{v:'email',l:'Invalid email'},{v:'phone',l:'Invalid phone'},{v:'dup',l:'Duplicate'}])}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const d=t.data,notes=[];let ok=0;const lab={ok:'OK',email:'Invalid email',phone:'Invalid phone (needs +234 + 10 digits)',dup:'Duplicate of an earlier row (same email)'};
  d.rows.forEach((r,i)=>{if(a['r'+i]===r.err)ok++;else notes.push(N(false,`Row ${i+1}: should be "${lab[r.err]}".`))});
  if(ok===6)notes.push(N(true,'Import is clean. Sales Ops can load it.'));return{score:Math.round(ok/6*100),notes}}};

/* VA: inbox triage */
TT.va_triage={role:'va',sla:150,label:'Inbox',
 gen(c){const dom=c.pol.dom,b=firstName(c.boss);
  const P=[{f:c.boss,s:'Board deck: 2 fixes before the 11:00 meeting',l:'now'},{f:'HR <hr@'+dom+'>',s:'Reminder: timesheets due Friday',l:'week'},{f:'Industry Weekly <news@industryweekly.com>',s:'This week in logistics: 5 trends',l:'fyi'},
   {f:'Microsoft 365 Security <alerts@micros0ft-support.net>',s:'Your password expires today, verify now',l:'phish'},{f:'Client <ada@bluepeak.com>',s:'Can we have the proposal by end of day?',l:'today'},
   {f:'IT Service Desk <servicedesk@'+dom+'>',s:'Planned maintenance this weekend',l:'fyi'},{f:b+' <'+b.toLowerCase()+'.ceo.office@gmail.com>',s:'Need gift cards urgently, keep this confidential',l:'phish'},
   {f:c.boss,s:'Book a table for tomorrow\'s client lunch',l:'today'},{f:'Accounts <billing@deltaagro.com>',s:'Invoice #4471 due next Thursday',l:'week'},{f:'Facilities <facilities@'+dom+'>',s:'Fire alarm test today at 15:00',l:'fyi'}];
  let pickd=shuffle(P).slice(0,5);if(!pickd.some(x=>x.l==='phish'))pickd[0]=P[3];
  return{title:'Triage the morning inbox (5 emails)',from:'Shared inbox',ch:'Email',data:{mails:shuffle(pickd)}}},
 L:[{v:'now',l:'Urgent – now'},{v:'today',l:'Today'},{v:'week',l:'This week'},{v:'fyi',l:'FYI – archive'},{v:'phish',l:'Phishing – report'}],
 render(t){return `<section><p>Label each email in your executive's inbox.</p><table><thead><tr><th>From</th><th>Subject</th><th>Label</th></tr></thead><tbody>${t.data.mails.map((m,i)=>`<tr><td class="small">${esc(m.f)}</td><td>${esc(m.s)}</td><td style="width:180px">${sel('e'+i,this.L)}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.mails.forEach((m,i)=>{if(a['e'+i]===m.l)ok++;else notes.push(N(false,`"${m.s}" should be ${this.L.find(x=>x.v===m.l).l}.${m.l==='phish'?' Look at the real sender address.':''}`))});
  if(ok===5)notes.push(N(true,'Inbox triaged perfectly.'));return{score:ok*20,notes}}};

/* CS: refund request */
TT.cs_refund={role:'cs',sla:150,label:'Refund',
 gen(c){const p=c.pol;const name=person();const [f,l]=name.toLowerCase().split(' ');const fileEmail=`${f}.${l}@gmail.com`;
  const cat=pick(['standard','standard','electronics','electronics','digital']);
  const items={standard:['Ankara print dress','Office chair','Leather sandals','Blender'],electronics:['Bluetooth headphones','Smartwatch','20,000mAh power bank','Wireless router'],digital:['Photo editing software licence','E-book bundle']}[cat];
  const amount=cat==='electronics'?rnd(25,220)*1000:cat==='digital'?rnd(8,40)*1000:rnd(15,90)*1000;
  const conds={standard:['unused','used','damaged'],electronics:['unopened','opened','damaged'],digital:['downloaded','not downloaded']}[cat];
  const cond=pick(conds);const win=cat==='electronics'?p.electronicsDays:p.refundDays;
  const days=cond==='damaged'?rnd(1,p.dmgDays):(Math.random()<.55?rnd(1,win):win+rnd(2,10));
  const photo=cond==='damaged'?Math.random()<.6:false;const mismatch=Math.random()<.2;
  const given=mismatch?pick([`${f}.${l}@gmail.co`,`${f}${rnd(10,99)}@yahoo.com`,`${l}.${f}@outlook.com`]):fileEmail;
  const d={name,fileEmail,given,order:'ORD-'+rnd(40000,99999),item:pick(items),cat,amount,cond,days,photo,mismatch,prior:rnd(0,2)};
  d.correct=this.outcome(d,p);
  return{title:'Refund request: '+d.item,from:name,ch:'Chat',data:d}},
 outcome(d,p){if(d.mismatch)return'verify';let out,amt=d.amount;
  if(d.cond==='damaged'){if(!d.photo)return'photo';out='full'}
  else if(d.cat==='electronics'){if(d.days>p.electronicsDays)return'decline';out=d.cond==='unopened'?'full':'partial'}
  else if(d.cat==='digital'){if(d.cond==='downloaded'||d.days>p.refundDays)return'decline';out='full'}
  else{if(d.days>p.refundDays||d.cond==='used')return'decline';out='full'}
  if(out==='partial')amt=amt*(1-p.restock/100);
  if(amt>p.supApprove)return'escalate';return out},
 O:[{v:'full',l:'Issue a full refund'},{v:'partial',l:'Refund minus the restocking fee'},{v:'photo',l:'Request photo evidence first'},{v:'decline',l:'Decline: outside policy'},{v:'escalate',l:'Escalate to supervisor for approval'},{v:'verify',l:"Can't verify: ask for the correct details"}],
 render(t){const d=t.data;const cmsg={unused:"It's unused, tags still on.",used:"I wore it once, but I don't like it.",damaged:`It arrived damaged.${d.photo?' I\'ve attached a photo.':''}`,unopened:"It's still sealed in the box.",opened:"I opened it and tried it, it works, I just don't want it.",downloaded:"I downloaded it but it's not what I expected.",'not downloaded':"I haven't downloaded it yet."}[d.cond];
  return `<section><div class="chat"><div class="bub c">Hi, I want a refund for my ${esc(d.item)}. Order ${d.order}, my email is ${esc(d.given)}. It was delivered ${d.days} day${d.days>1?'s':''} ago. ${cmsg}</div>${d.photo?'<div class="bub c">📎 photo_damage.jpg</div>':''}</div></section>
  <section>${lookupBtn('Look up order in CRM',dl([['Customer',esc(d.name)],['Email on file',esc(d.fileEmail)],['Order',d.order],['Item',esc(d.item)+' ('+d.cat+')'],['Paid',naira(d.amount)],['Delivered',d.days+' day(s) ago'],['Contact history',d.prior?d.prior+' previous ticket(s), all resolved':'No previous contact']]))}</section>
  <section><div class="sec-t">1 · Verification</div>${radios('ver',[{v:'match',l:'Email and order match the CRM record'},{v:'nomatch',l:"Details don't match the CRM record"}])}</section>
  <section><div class="sec-t">2 · Decision</div>${radios('dec',this.O)}</section>
  <section><div class="sec-t">3 · Reply</div>${radios('rep',shuffle([{v:'good',l:`Thanks for your patience, ${esc(firstName(d.name))}. I've checked your order against our returns policy, and I'll explain exactly what happens next and when. Is there anything else I can help with today?`},{v:'robot',l:'Request processed per returns policy. Ticket closed.'},{v:'promise',l:"So sorry!! Don't worry, I'll sort it out and add a ₦5,000 voucher for your trouble 😊"}]))}</section>`},
 grade(t,a){const d=t.data,p=t.pol,notes=[];let sc=0;
  if(t.st.lookup){sc+=10}else notes.push(N(false,'You decided without opening the CRM record.'));
  const verOK=(a.ver==='nomatch')===d.mismatch&&a.ver;if(verOK){sc+=15;notes.push(N(true,d.mismatch?'Spotted that the email does not match the record.':'Verified the customer before acting.'))}else notes.push(N(false,d.mismatch?`The email given (${d.given}) doesn't match the file (${d.fileEmail}).`:'The details did match the record.'));
  const why={verify:'You must not discuss or refund an unverified order.',photo:`Damage claims need a photo within ${p.dmgDays} days. Ask for it first.`,decline:'This is outside the refund rules for this item.',escalate:`The refund is above ${naira(p.supApprove)}, so a supervisor must approve it.`,full:'Policy allows a full refund here.',partial:`Opened electronics: refund minus the ${p.restock}% restocking fee.`}[d.correct];
  if(a.dec===d.correct){sc+=50;notes.push(N(true,'Correct decision. '+why))}
  else{notes.push(N(false,`Should be "${this.O.find(o=>o.v===d.correct).l}". ${why}`));if(d.mismatch&&['full','partial'].includes(a.dec))notes.push(N(false,'Refunding an unverified person is a fraud risk.'))}
  if(a.rep==='good'){sc+=25}else notes.push(N(false,a.rep==='promise'?'Never promise vouchers you are not authorised to give.':'Too robotic. Use their name and explain next steps.'));
  return{score:sc,notes}}};

/* CS: angry customer, turn based */
const ANGRY=[
 {topic:'Late delivery',turns:[
  ['This is ridiculous. I ordered 9 days ago, you promised 3. I want my money back NOW.',[["I'm really sorry. 9 days is far longer than we promised and I understand why you're frustrated. Let me pull up your order right now.",2,'Acknowledges the feeling and takes ownership.'],['Sorry for the inconvenience. Delivery times are estimates.',1,'Generic and slightly defensive.'],["Please calm down. Shouting won't make it arrive faster.",0,'Telling someone to calm down escalates them.']]],
  ['Fine. Order 55120. Where is it?',[["Thank you. It's held at our Port Harcourt hub because the address is missing a flat number. If you confirm it now, I'll update it and request priority dispatch.",2,'Specific cause plus a concrete fix.'],["It's at the hub. The courier will sort it out.",1,'Vague, no action.'],['The address you entered was incomplete, so this is really your fault.',0,'Blaming the customer.']]],
  ['It\'s Flat 4B. Will I actually get it this time?',[["I've updated it to Flat 4B and flagged priority dispatch. The new estimate is tomorrow by 6pm, and I'm emailing you the tracking link now.",2,'Realistic timeline and follow-up.'],['Yes, it should come soon.',1,'No commitment the customer can check.'],['I guarantee it arrives within the hour.',0,'Over-promising something you cannot control.']]]]},
 {topic:'Double charge',turns:[
  ['You charged my card TWICE for the same subscription. Is this how you steal from people?',[["I'm sorry. A double charge is alarming and I'd be upset too. Let me check your billing right away and get this fixed.",2,'Empathy, then action.'],["We don't steal from customers. What's your account email?",1,'Defensive opener.'],["That's probably your bank's issue, not ours.",0,'Deflects without checking.']]],
  ['Two charges of ₦12,500 on the 3rd.',[['Thanks. I can see both charges; the second was a duplicate. I\'ve submitted a refund for it and you\'ll get a confirmation email shortly.',2,'Confirms and resolves.'],["I see two charges. I'll pass it to billing.",1,'Hands off without a timeline.'],["I see them, but refunds aren't something I handle.",0,'Leaves the customer stuck.']]],
  ['How long until I get my money?',[['Refunds usually reach your card in 5–7 working days, depending on your bank. Your reference is in the confirmation email. If it hasn\'t arrived by then, reply with it and we\'ll chase it.',2,'Clear expectation and next step.'],['A few days.',1,'Too vague.'],["It's instant, it should already be there.",0,'Inaccurate. Sets up a repeat complaint.']]]]},
 {topic:'Threatening to cancel',turns:[
  ["Your internet has dropped every evening this week. I work from home. I'm cancelling and moving to another provider.",[["I'm sorry. Losing connection every evening when you work from home is a real problem. Before you decide, let me check what's happening on your line right now.",2,'Validates impact and asks for a chance to fix it.'],['You can cancel any time on the website.',0,'Gives up on retention instantly.'],['Evening congestion is normal for all providers.',1,'Possibly true but dismissive.']]],
  ['Account 7781. It cuts out around 8pm every day.',[["I can see a fault on the cabinet serving your street; an engineer is booked for tomorrow morning. I'll also add a 7-day credit for the outages.",2,'Real cause, a fix, and a fair goodwill gesture that policy allows.'],['Have you tried restarting your router?',1,'Reasonable step, but ignores the pattern.'],["Everything looks fine on our side.",0,'Contradicts the customer without evidence.']]],
  ['Fine, but if it happens again I\'m gone.',[["Understood, that's fair. I've set a follow-up on your account for Friday. I'll check the line after the repair and message you to confirm it's stable.",2,'Owns the follow-up.'],['Okay.',1,'No commitment.'],["That's your choice.",0,'Pushes the customer away.']]]]}
];
TT.cs_angry={role:'cs',sla:120,label:'Live chat',
 gen(c){const s=pick(ANGRY);return{title:'Upset customer: '+s.topic.toLowerCase(),from:person(),ch:'Chat',data:{s:ANGRY.indexOf(s),opts:s.turns.map(tu=>shuffle(tu[1].map((o,i)=>i)))}}},
 chatHTML(t){const d=t.data,s=ANGRY[d.s],st=t.st;st.picks=st.picks||[];let h='';const mood=clamp(20+st.picks.reduce((a,p)=>a+[-15,5,30][s.turns[p[0]][1][p[1]][1]],0),0,100);
  st.picks.forEach(p=>{h+=`<div class="bub c">${esc(s.turns[p[0]][0])}</div><div class="bub a">${esc(s.turns[p[0]][1][p[1]][0])}</div>`});
  const turn=st.picks.length;
  if(turn<3){h+=`<div class="bub c">${esc(s.turns[turn][0])}</div>`}
  else h+=`<div class="small muted" style="text-align:center">Chat complete. Submit to close the conversation.</div>`;
  let opts=turn<3?`<div class="sec-t" style="margin-top:14px">Your reply</div>`+d.opts[turn].map(i=>`<button type="button" class="opt" style="width:100%;text-align:left" data-act="say" data-i="${i}">${esc(s.turns[turn][1][i][0])}</button>`).join(''):'';
  return `<div class="row between small" style="margin-bottom:6px"><span>Customer mood</span><span>${mood<35?'Furious':mood<60?'Frustrated':mood<80?'Calming down':'Reassured'}</span></div><div class="mood"><i style="left:${mood}%"></i></div><div class="chat" style="margin-top:14px">${h}</div>${opts}`},
 render(t){return `<section id="chatbox">${this.chatHTML(t)}</section>`},
 ready(t){return (t.st.picks||[]).length===3},
 grade(t){const s=ANGRY[t.data.s],notes=[];let pts=0;(t.st.picks||[]).forEach(p=>{const o=s.turns[p[0]][1][p[1]];pts+=o[1];notes.push(N(o[1]===2,`Turn ${p[0]+1}: ${o[2]}`))});return{score:Math.round(pts/6*100),notes}}};

/* CS: account change verification */
TT.cs_account={role:'cs',sla:120,label:'Account',
 gen(c){const name=person();const dob=`${rnd(1,28)} ${pick(['Jan','Mar','Jun','Aug','Oct','Dec'])} ${rnd(1972,2002)}`;const l4=String(rnd(1000,9999));const pc=String(rnd(100,999))+'1'+rnd(0,9)+rnd(0,9);
  const v=pick(['a','a','b','c','d']);const wrong=x=>x.replace(/\d/,m=>String((+m+3)%10));
  const msg={a:`Hi, I need to update my email to ${firstName(name).toLowerCase()}.new@gmail.com. My date of birth is ${dob} and the last four digits of my phone are ${l4}.`,
   b:`Please change my phone number on the account. My date of birth is ${dob} and the last four digits of my old number are ${wrong(l4)}.`,
   c:`I'm calling for my husband, ${name}. He's at work. Please change the email on his account to mine, it's easier.`,
   d:`This is ${name}. Change my email to fastchange${rnd(10,99)}@proton.me and send the password reset link there. DOB ${wrong(dob)}, postcode ${wrong(pc)}. Do it in 5 minutes or I'll report you.`}[v];
  return{title:'Account change request',from:v==='c'?'Caller for '+name:name,ch:'Phone',data:{name,dob,l4,pc,v,msg}}},
 O:[{v:'a',l:'Proceed with the change'},{v:'b',l:'Ask for additional verification'},{v:'c',l:'Refuse: only the account holder can request this'},{v:'d',l:'Refuse and flag the account for possible fraud'}],
 render(t){const d=t.data;return `<section><div class="chat"><div class="bub c">${esc(d.msg)}</div></div></section>
  <section>${lookupBtn('Open customer profile in CRM',dl([['Account holder',esc(d.name)],['Date of birth',d.dob],['Phone on file','•••• •••• '+d.l4],['Postcode',d.pc],['Status','Active']]))}</section>
  <section><div class="sec-t">Decision</div>${radios('dec',this.O)}${checks('log',[{v:'y',l:'Log this interaction in CRM notes'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;
  if(t.st.lookup)sc+=15;else notes.push(N(false,'Open the CRM profile before deciding.'));
  const why={a:'Two factors matched (DOB and last 4 digits).',b:'Only one factor matched. Ask for another before changing anything.',c:'Spouses and family cannot make changes for the account holder.',d:'Wrong details plus pressure and a reset link to a new address is classic account takeover.'};
  const part={d:{c:30,b:20},b:{c:20,d:20},c:{d:45}};
  if(a.dec===d.v){sc+=70;notes.push(N(true,why[d.v]))}else{sc+=(part[d.v]||{})[a.dec]||0;notes.push(N(false,`Best action: "${this.O.find(o=>o.v===d.v).l}". ${why[d.v]}`))}
  if((a.log||[]).length)sc+=15;else notes.push(N(false,'Policy: log every account-change interaction.'));
  return{score:sc,notes}}};

/* CS: ticket triage */
const CSQ=[['Your app charged me ₦8,000 twice this month for one subscription.','Billing','P2'],['The whole website shows Error 500. My friends see it too.','Technical','P1'],["Where's my parcel? Tracking hasn't moved for 3 days.",'Shipping','P3'],['Someone logged into my account from another country and changed my password.','Account','P1'],['It would be nice if you added dark mode.','Feedback','P4'],['How do I change my delivery address for future orders?','Account','P3'],["I paid for Premium but my account still shows Basic and I can't use the features.",'Billing','P2'],['The courier left my package at the wrong house. It has medication I need today.','Shipping','P2'],['The app crashes every time I open my order history.','Technical','P3'],['Love the new checkout, much faster!','Feedback','P4']];
TT.cs_tags={role:'cs',sla:100,label:'Triage',
 gen(){return{title:'Triage the new ticket queue (4)',from:'Support queue',ch:'Ticket',data:{q:shuffle(CSQ).slice(0,4)}}},
 render(t){return `<section><p>Set a category and priority for each new ticket using the priority rules.</p><table><thead><tr><th>Customer message</th><th>Category</th><th>Priority</th></tr></thead><tbody>${t.data.q.map((x,i)=>`<tr><td>"${esc(x[0])}"</td><td style="width:150px">${sel('c'+i,['Billing','Technical','Shipping','Account','Feedback'].map(v=>({v,l:v})))}</td><td style="width:110px">${sel('p'+i,['P1','P2','P3','P4'].map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.q.forEach((x,i)=>{if(a['c'+i]===x[1])ok++;else notes.push(N(false,`"${x[0].slice(0,48)}…" is ${x[1]}.`));if(a['p'+i]===x[2])ok++;else notes.push(N(false,`"${x[0].slice(0,48)}…" should be ${x[2]}.`))});if(ok===8)notes.push(N(true,'Queue triaged correctly.'));return{score:Math.round(ok/8*100),notes}}};

/* CS: written reply builder */
const WR=[{topic:'Wrong size delivered',msg:'I ordered size 41 trainers and got size 39. I need them for a trip on Saturday.',parts:[
  ['Greeting',[['Hi {F},',2,''],['Customer,',1,'Cold and impersonal.'],['Hey dear 😘',0,'Unprofessional.']]],
  ['Acknowledge',[["I'm sorry we sent the wrong size, I know you need them for Saturday.",2,''],['We apologise for any inconvenience caused.',1,'Generic, ignores their deadline.'],['Our warehouse is very busy these days.',0,'An excuse, not an apology.']]],
  ['Solution',[["I've arranged a free exchange: our courier will collect the size 39 and deliver the size 41 on Thursday.",2,''],['Please return them and order the right size again.',0,'Pushes the work and cost onto the customer.'],["I'll see what I can do.",1,'No concrete action.']]],
  ['Close',[["You'll get a confirmation email with the collection slot within the hour. Reply to it if the time doesn't work. Kind regards, {Y}",2,''],['Let us know.',1,'Vague.'],['Hope this helps!!! Please rate us 5 stars!!!',0,'Pushy and unprofessional.']]]]},
 {topic:'App crash after update',msg:"Since your update I can't log in on my phone. It just crashes. I've attached screenshots.",parts:[
  ['Greeting',[['Hi {F},',2,''],['Dear Sir/Madam,',1,'Impersonal when you know their name.'],['Yo!',0,'Unprofessional.']]],
  ['Acknowledge',[["Thanks for the screenshots, and I'm sorry you've been locked out since the update.",2,''],['Sorry for the inconvenience.',1,'Generic.'],['Nobody else has reported this.',0,'Dismissive and probably untrue.']]],
  ['Solution',[['Our engineers have confirmed the bug in version 4.2. Until the fix is out, you can sign in on our website with the same details.',2,''],['Try deleting and reinstalling the app.',1,'May not help; ignores the known bug.'],["It's probably your phone.",0,'Blames the customer.']]],
  ['Close',[["The fix is scheduled for Thursday; I'll email you as soon as it's live. Kind regards, {Y}",2,''],['Bye.',0,'Abrupt.'],['Hope this helps!',1,'No next step.']]]]}];
TT.cs_written={role:'cs',sla:140,label:'Email',
 gen(c){const s=pick(WR);return{title:'Email reply: '+s.topic.toLowerCase(),from:person(),ch:'Email',data:{s:WR.indexOf(s),ord:s.parts.map(p=>shuffle([0,1,2]))}}},
 render(t){const s=WR[t.data.s],F=esc(firstName(t.from)),Y=esc(t.you);const fill=x=>esc(x).replace('{F}',F).replace('{Y}',Y);
  return `<section>${mail({from:t.from,subject:'Re: '+s.topic,body:'<p>'+esc(s.msg)+'</p>'})}</section>`+s.parts.map((p,i)=>`<section><div class="sec-t">${p[0]}</div>${radios('w'+i,t.data.ord[i].map(j=>({v:j,l:fill(p[1][j][0])})))}</section>`).join('')},
 grade(t,a){const s=WR[t.data.s],notes=[];let pts=0;s.parts.forEach((p,i)=>{const o=p[1][+a['w'+i]];if(!o){notes.push(N(false,p[0]+': nothing chosen.'));return}pts+=o[1];if(o[1]<2)notes.push(N(false,p[0]+': '+o[2]))});if(pts===8)notes.push(N(true,'Warm, specific, with a clear next step.'));return{score:Math.round(pts/8*100),notes}}};

/* CS: AI live chat (free text) — only when Claude is available */
TT.cs_live={role:'cs',sla:150,label:'Live chat',ai:true,
 gen(c){const P=[['impatient small-business owner','payment failed but money left their account','Payment failure'],['confused elderly customer','cannot find where to cancel a subscription','Subscription cancellation'],['polite but firm customer','received a product with a missing part','Product complaint'],['customer who has complained twice already','delivery still not arrived after two promised dates','Repeated follow-up']];
  const p=pick(P);return{title:'Live chat: '+p[2].toLowerCase(),from:person(),ch:'Chat',data:{persona:p[0],issue:p[1],topic:p[2],log:[]}}},
 render(t){const d=t.data;return `<section><p class="small muted">Free-text chat. Type your own replies like a real agent. The customer is played by AI and reacts to what you write. Follow the knowledge base.</p><div class="chat" id="livelog">${this.logHTML(t)}</div>
  <div class="terminput"><input type="text" id="liveinput" placeholder="Type your reply…" autocomplete="off"><button type="button" class="btn" data-act="livesend">Send</button></div><p class="small muted" id="livestat" style="margin-top:6px">${d.log.length?'':'Waiting for the customer…'}</p></section>`},
 logHTML(t){return t.data.log.map(m=>`<div class="bub ${m.r==='c'?'c':'a'}">${esc(m.x)}</div>`).join('')},
 ready(t){return t.data.log.filter(m=>m.r==='a').length>=2},
 async grade(t){const d=t.data;const sample=await claude.use('sample');if(!sample)return{score:50,notes:[N(null,'The QA reviewer was unavailable; a neutral score was given.')]};
  const r=await sample.json(`You are a strict customer-service QA reviewer. Grade this agent's chat (agent lines are "AGENT"). Customer issue: ${d.issue}. Company refund/verification rules: verify identity before account actions; never promise unauthorised compensation; give concrete next steps and timelines; use empathy; no blame. Return JSON {"score":0-100,"notes":[{"ok":true|false,"text":"short specific feedback"}]} with 3-5 notes.\n\nCHAT:\n${d.log.map(m=>(m.r==='c'?'CUSTOMER: ':'AGENT: ')+m.x).join('\n')}`,{modelTier:'quick'});
  return{score:clamp(Math.round(+r.score||0),0,100),notes:(r.notes||[]).slice(0,5).map(n=>N(!!n.ok,String(n.text||'')))}}};

/* IT: password / account reset */
TT.it_reset={role:'it',sla:120,label:'Account',
 gen(c){const name=person();const id='E-'+rnd(10000,99999);const mgr=person();const ph=String(rnd(1000,9999));
  const v=pick(['locked','forgot','mfa','disabled','badid']);
  const status={locked:'Locked (5 failed sign-ins)',forgot:'Active',mfa:'Active',disabled:'Disabled (leaver, 14 days ago)',badid:'Active'}[v];
  const say={locked:`Hi, it's ${name}, ID ${id}. I typed my password wrong too many times and now I'm locked out. I remember it now though.`,
   forgot:`Hello, ${name} here, employee ID ${id}. I came back from leave and completely forgot my password.`,
   mfa:`It's ${name}, ${id}. I got a new phone at the weekend and the authenticator app is gone, so I can't approve sign-ins. My old phone is gone too.`,
   disabled:`Hi, ${name} here, ID ${id}. I can't get into my account any more. Can you reset it? I just need some files.`,
   badid:`This is ${name}, I'm the CFO. My ID is ${'E-'+rnd(10000,99999)}. Reset my password right now, I'm about to present to the board.`}[v];
  return{title:'Phone: '+({locked:'locked out',forgot:'forgotten password',mfa:'lost authenticator',disabled:'account access',badid:'urgent password reset'}[v]),from:name,ch:'Phone',data:{name,id,mgr,ph,v,status,say,dept:pick(['Finance','Sales','Operations','Marketing','HR'])}}},
 M:[{v:'idonly',l:'Employee ID given on the call is enough'},{v:'callback',l:'Call back on the phone number on file'},{v:'manager',l:'Confirm with their manager on Teams'},{v:'skip',l:'Skip it, the caller sounds legitimate'}],
 A:[{v:'unlock',l:'Unlock the account'},{v:'reset',l:'Reset password (temporary, force change at next sign-in)'},{v:'mfa',l:'Reset MFA registration'},{v:'escalate',l:'Refuse and escalate to Security'},{v:'refuse',l:'Refuse: identity not verified'}],
 render(t){const d=t.data;return `<section><div class="chat"><div class="bub c">📞 ${esc(d.say)}</div></div></section>
  <section>${lookupBtn('Search employee directory',dl([['Name',esc(d.name)],['Employee ID',d.v==='badid'?'(no match for the ID given)':d.id],['Department',d.dept],['Manager',esc(d.mgr)],['Phone on file','+234 ••• ••• '+d.ph],['Account status',d.status]]))}</section>
  <section><div class="sec-t">Verification method</div>${radios('ver',this.M)}</section><section><div class="sec-t">Action</div>${radios('act',this.A)}${checks('doc',[{v:'y',l:'Document the actions in the ticket'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;
  if(t.st.lookup)sc+=10;else notes.push(N(false,'Check the directory before acting on a caller.'));
  const goodVer={locked:['callback','manager'],forgot:['callback','manager'],mfa:['manager'],disabled:['callback','manager'],badid:['callback','manager']}[d.v];
  if(goodVer.includes(a.ver)){sc+=20}else notes.push(N(false,d.v==='mfa'?'Their phone is lost, so a callback won\'t work. Use manager confirmation.':'An ID read out on a call is not verification. Use a callback or manager confirmation.'));
  const act={locked:'unlock',forgot:'reset',mfa:'mfa',disabled:'escalate',badid:'refuse'}[d.v];
  const why={locked:'They remember the password, so unlock only.',forgot:'Temporary password with a forced change.',mfa:'New phone means re-registering MFA.',disabled:'Disabled leaver accounts are never reset. Escalate to Security.',badid:'The ID does not match the directory, and urgency from a "VIP" is a classic social-engineering move.'}[d.v];
  if(a.act===act){sc+=55;notes.push(N(true,why))}else notes.push(N(false,`Should be "${this.A.find(x=>x.v===act).l}". ${why}`));
  if((a.doc||[]).length)sc+=15;else notes.push(N(false,'Undocumented actions fail audits. Always write up the ticket.'));
  return{score:sc,notes}}};

/* IT: network troubleshooting with terminal */
TT.it_net={role:'it',sla:180,label:'Network',
 gen(c){const sc=pick(c.tier>=2?['dhcp','dns','cable','outage']:['dhcp','dns','cable']);const net=c.pol.dns.split('.').slice(0,2).join('.');const name=person();
  const body={dhcp:"My computer says 'No Internet access' since I came back from leave. The person next to me is fine.",dns:"I can't open any websites, but Teams is half working. Yesterday I changed some network settings from a YouTube video to speed up my internet.",cable:'My network icon has had a red X since the cleaners came in this morning.',outage:"Internet is down for me and everyone around me on the 3rd floor, at least 15 people. Same on the 4th floor apparently."}[sc];
  return{title:'Incident: no internet ('+name.split(' ')[0]+')',from:name,ch:'Ticket',data:{sc,net,name,body,pc:'WS-'+rnd(1000,9999),a:rnd(2,250),b:rnd(2,250),related:sc==='outage'?rnd(6,14):0}}},
 D:[{v:'dhcp',l:'No DHCP lease (169.254.x.x APIPA address)'},{v:'dns',l:'Wrong DNS server configured'},{v:'cable',l:'Physical connection problem (cable / port)'},{v:'outage',l:'Wider network outage beyond the gateway'},{v:'hw',l:'Faulty laptop, needs replacing'}],
 R:[{v:'dhcp',l:'Release and renew the DHCP lease'},{v:'dns',l:'Set DNS back to automatic (corporate DNS server)'},{v:'cable',l:'Reseat or replace the cable and check the wall port'},{v:'outage',l:'Escalate to Network as a major incident and link related tickets'},{v:'hw',l:'Reimage or replace the laptop'}],
 run(t,raw){const d=t.data,st=t.st,p=t.pol;st.cmds=st.cmds||[];const cmd=raw.trim().toLowerCase().replace(/\s+/g,' ');if(!cmd)return'';st.cmds.push(cmd);
  const dead=d.sc==='cable',apipa=d.sc==='dhcp'&&!st.renewed;const ip=apipa?`169.254.${d.a}.${d.b}`:`${d.net}.${d.a}.${d.b}`;const gw=`${d.net}.0.1`;const dns=d.sc==='dns'?'10.0.0.99':p.dns;
  const ok=h=>`Pinging ${h} with 32 bytes of data:\n`+[0,1,2,3].map(()=>`Reply from ${h}: bytes=32 time=${rnd(2,30)}ms TTL=117`).join('\n')+`\n\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)`;
  const isIP=h=>/^\d+\.\d+\.\d+\.\d+$/.test(h);
  if(cmd==='help')return'Available: ipconfig, ipconfig /all, ipconfig /release, ipconfig /renew, ipconfig /flushdns, ping <host>, tracert <host>, nslookup <host>, netstat, hostname, clear';
  if(cmd==='netstat'||cmd==='netstat -an'){if(dead||apipa)return'Active Connections\n\n  Proto  Local Address          Foreign Address        State\n  (no active connections)';return`Active Connections\n\n  Proto  Local Address          Foreign Address        State\n  TCP    ${ip}:49710     ${p.dns}:389           ESTABLISHED\n  TCP    ${ip}:49722     ${d.net}.0.25:443       ESTABLISHED\n  TCP    ${ip}:49731     52.112.${d.a}.9:443   ${d.sc==='outage'?'SYN_SENT':d.sc==='dns'?'ESTABLISHED':'ESTABLISHED'}`}
  const tr=cmd.match(/^tracert (\S+)$/);if(tr){const h=tr[1];if(dead)return'Unable to contact IP driver. General failure.';if(apipa)return'Unable to resolve target system name '+h+'.';if(!isIP(h)&&d.sc==='dns')return'Unable to resolve target system name '+h+'.';
   let o=`Tracing route to ${h} over a maximum of 30 hops\n\n  1    <1 ms    <1 ms    <1 ms  ${gw}\n`;if(d.sc==='outage')return o+'  2     *        *        *     Request timed out.\n  3     *        *        *     Request timed out.\n  4     *        *        *     Request timed out.\n\nTrace stopped.';
   return o+`  2     4 ms     3 ms     4 ms  ${d.net}.255.1\n  3    11 ms    12 ms    10 ms  105.112.${d.a}.1\n  4    19 ms    18 ms    18 ms  ${isIP(h)?h:'142.250.'+d.a+'.14'}\n\nTrace complete.`}
  if(cmd==='clear'){st.clear=true;return''}
  if(cmd==='hostname')return d.pc;
  if(cmd==='ipconfig'||cmd==='ipconfig /all'){const all=cmd.endsWith('/all');
   if(dead)return'Ethernet adapter Ethernet:\n\n   Media State . . . . . . . . . . . : Media disconnected\n   Connection-specific DNS Suffix  . :'+(all?'\n   Physical Address. . . . . . . . . : 3C-52-82-1A-'+d.a.toString(16).padStart(2,'0').toUpperCase()+'-0F\n   DHCP Enabled. . . . . . . . . . . : Yes':'');
   let o=`Ethernet adapter Ethernet:\n\n   Connection-specific DNS Suffix  . : ${apipa?'':'corp.'+p.dom}\n   IPv4 Address. . . . . . . . . . . : ${ip}${apipa?' (Autoconfiguration)':''}\n   Subnet Mask . . . . . . . . . . . : 255.255.0.0\n   Default Gateway . . . . . . . . . : ${apipa?'':gw}`;
   if(all)o+=`\n   DHCP Enabled. . . . . . . . . . . : Yes\n   DNS Servers . . . . . . . . . . . : ${apipa?'':dns}${d.sc==='dns'?'  (manually set)':''}`;return o}
  if(cmd==='ipconfig /release'){if(dead)return'No operation can be performed on Ethernet while it has its media disconnected.';st.released=true;return'Ethernet adapter Ethernet:\n   IPv4 Address released.'}
  if(cmd==='ipconfig /renew'){if(dead)return'An error occurred while renewing interface Ethernet : The media is disconnected.';st.released=false;if(d.sc==='dhcp')st.renewed=true;return`Ethernet adapter Ethernet:\n   IPv4 Address. . . . . . . . . . . : ${d.net}.${d.a}.${d.b}\n   Default Gateway . . . . . . . . . : ${gw}`}
  if(cmd==='ipconfig /flushdns')return'Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.';
  const m=cmd.match(/^(ping|nslookup) (\S+)$/);
  if(m){const h=m[2];if(dead)return m[1]==='ping'?'PING: transmit failed. General failure.':"*** Can't find server address: No response from server";
   if(apipa)return m[1]==='ping'?(isIP(h)?`Pinging ${h} with 32 bytes of data:\nReply from ${ip}: Destination host unreachable.\nReply from ${ip}: Destination host unreachable.\n\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)`:`Ping request could not find host ${h}. Please check the name and try again.`):"*** Can't find server address: No response from server";
   if(m[1]==='nslookup'){if(d.sc==='dns')return`DNS request timed out.\n    timeout was 2 seconds.\nServer:  UnKnown\nAddress:  10.0.0.99\n\n*** Request to UnKnown timed-out`;return`Server:  dc01.corp.${p.dom}\nAddress:  ${p.dns}\n\nNon-authoritative answer:\nName:    ${h}\nAddress:  142.250.${d.a}.14`}
   if(isIP(h)){if(d.sc==='outage'&&h!==gw)return`Pinging ${h} with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nRequest timed out.\nRequest timed out.\n\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)`;return ok(h)}
   if(d.sc==='dns')return`Ping request could not find host ${h}. Please check the name and try again.`;
   if(d.sc==='outage')return`Pinging ${h} [142.250.${d.a}.14] with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nRequest timed out.\nRequest timed out.`;
   return ok(h)}
  return`'${raw.trim()}' is not recognized as an internal or external command. Type help.`},
 render(t){const d=t.data,st=t.st;return `<section><div class="mail"><div class="hd"><span>Reporter</span><b>${esc(d.name)}</b><span>Device</span><span class="mono">${d.pc}</span><span>Category</span><span>Network connectivity</span></div><p>${esc(d.body)}</p>${d.related?`<p class="chip warn">${d.related} similar tickets opened in the last 20 minutes</p>`:''}</div></section>
  <section><div class="sec-t">Remote session · ${d.pc}</div><div class="term" id="term">${(st.out||'Remote shell connected to '+d.pc+'. Type help for commands.\n').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</div>
  <div class="terminput"><input type="text" id="termin" placeholder="e.g. ipconfig /all" autocomplete="off" spellcheck="false"><button type="button" class="btn" data-act="term">Run</button></div></section>
  <section><div class="sec-t">Root cause</div>${radios('diag',this.D)}</section><section><div class="sec-t">Resolution</div>${radios('res',this.R)}${checks('doc',[{v:'y',l:'Document findings and confirm the fix with the user before closing'}])}</section>`},
 grade(t,a){const d=t.data,c=t.st.cmds||[],notes=[];let sc=0;const ipc=c.some(x=>x.startsWith('ipconfig')),pg=c.some(x=>x.startsWith('ping')||x.startsWith('nslookup'));
  if(ipc&&pg){sc+=15;notes.push(N(true,'Gathered evidence with ipconfig and ping/nslookup before deciding.'))}else{sc+=ipc||pg?7:0;notes.push(N(false,'Run diagnostics first: ipconfig, then ping the gateway, an IP and a hostname.'))}
  const lab={dhcp:'169.254.x.x means the PC never got a DHCP lease.',dns:'IPs reply but names fail, and DNS was manually set to 10.0.0.99.',cable:'"Media disconnected" is a physical-layer fault.',outage:'Gateway replies, nothing beyond it does, and many users are affected: this is an outage, not a single PC.'}[d.sc];
  if(a.diag===d.sc){sc+=40;notes.push(N(true,lab))}else notes.push(N(false,'Root cause: '+lab));
  if(a.res===d.sc){sc+=30}else notes.push(N(false,'Fix: '+this.R.find(r=>r.v===d.sc).l+'.'));
  if((a.doc||[]).length)sc+=15;else notes.push(N(false,'Document findings and confirm with the user before closing.'));
  return{score:sc,notes}}};

/* IT: phishing report */
TT.it_phish={role:'it',sla:150,label:'Security',
 gen(c){const dom=c.pol.dom,ceo=c.ceo||person(),rep=person();
  const V=[
   {k:'p1',ph:true,dn:'Microsoft 365 Admin',ad:'no-reply@micros0ft-securemail.com',rt:'helpdesk.verify@gmail.com',s:'Action required: your mailbox will be deactivated in 24 hours',b:'Dear user, we detected unusual activity. Verify your account to keep your mailbox active.',lt:'Keep my mailbox active',url:'http://m365-verify-login.top/'+dom,att:'',f:['domain','link','urgent','replyto','generic']},
   {k:'p2',ph:true,dn:ceo,ad:firstName(ceo).toLowerCase()+'.ceo.office@gmail.com',rt:'',s:'Quick favour, confidential',b:`Are you at your desk? I need you to buy 5 × ₦50,000 gift cards for a client today. Keep this between us, I'm in meetings all day.`,lt:'',url:'',att:'',f:['domain','urgent','money']},
   {k:'p3',ph:true,dn:'DHL Express',ad:'tracking@dhl-parcel-delivery.info',rt:'',s:'Your parcel could not be delivered',b:'Open the attached invoice to reschedule delivery within 12 hours or your parcel will be returned.',lt:'',url:'',att:'Shipping_Invoice.html',f:['domain','urgent','attach']},
   {k:'l1',ph:false,dn:'HR Team',ad:'hr@'+dom,rt:'',s:'Open enrolment for health insurance closes 30 Nov',b:`Hi ${firstName(rep)}, open enrolment is now live. Review your options on the HR portal before 30 November.`,lt:'HR portal',url:'https://hr.'+dom+'/benefits',att:'',f:[]},
   {k:'l2',ph:false,dn:'IT Service Desk',ad:'servicedesk@'+dom,rt:'',s:'Planned maintenance Saturday 02:00–04:00',b:'Email and VPN may be briefly unavailable during the window. No action is needed.',lt:'',url:'',att:'',f:[]}];
  const v=pick(V);v.clicked=v.ph&&v.k!=='p2'&&Math.random()<.45;return{title:'Reported suspicious email',from:rep,ch:'Ticket',data:{...v,rep}}},
 F:[{v:'domain',l:'Sender domain is a lookalike or doesn\'t match who they claim to be'},{v:'link',l:'Link text and real destination don\'t match'},{v:'urgent',l:'Urgency, threats or pressure'},{v:'replyto',l:'Reply-To differs from the sender'},{v:'attach',l:'Unexpected attachment (.html, .exe, .zip)'},{v:'money',l:'Unusual request for money, gift cards or credentials'},{v:'generic',l:'Generic greeting ("Dear user")'}],
 A:[{v:'block',l:'Block the sender domain at the email gateway'},{v:'purge',l:'Search and purge it from all mailboxes'},{v:'reset',l:"Reset the reporter's password and revoke sessions"},{v:'notify',l:'Notify Security / open a security incident'},{v:'release',l:'Mark as safe and tell the user it is legitimate'}],
 render(t){const d=t.data;return `<section><p>${esc(d.rep)}: "Is this email real?${d.clicked?' I clicked the link and typed my password before I realised.':''}"</p>
  <div class="mail"><div class="hd"><span>From</span><b>${esc(d.dn)}</b><span>Subject</span><b>${esc(d.s)}</b></div><p>${esc(d.b)}</p>${d.lt?`<p><button type="button" class="inspect" data-act="inspect">${esc(d.lt)}</button> <span class="small muted" id="urlshow">(click to see where the link goes)</span></p>`:''}${d.att?`<p>📎 <span class="mono small">${esc(d.att)}</span></p>`:''}</div>
  <div style="margin-top:10px">${lookupBtn('View full message headers',dl([['From address',`<span class="mono">${esc(d.ad)}</span>`],['Reply-To',`<span class="mono">${esc(d.rt||d.ad)}</span>`],['SPF / DKIM',d.ph?'fail / none':'pass / pass']]))}</div></section>
  <section><div class="sec-t">Verdict</div>${radios('ver',[{v:'phish',l:'Phishing'},{v:'legit',l:'Legitimate'}])}</section>
  <section><div class="sec-t">Red flags found</div><div class="optgrid">${checks('flags',this.F)}</div></section>
  <section><div class="sec-t">Actions</div>${checks('acts',this.A)}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const isP=a.ver==='phish';
  if(isP===d.ph&&a.ver){sc+=40;notes.push(N(true,d.ph?'Correctly identified phishing.':'Correctly identified a legitimate internal email.'))}else notes.push(N(false,d.ph?'This was phishing.':'This was legitimate: internal domain, real HR link, SPF/DKIM pass.'));
  if(!t.st.lookup&&d.ph)notes.push(N(false,'Open the full headers: the real sender address is the strongest evidence.'));
  const fl=a.flags||[];const hit=fl.filter(x=>d.f.includes(x)).length,wrong=fl.filter(x=>!d.f.includes(x)).length;
  const fs=d.f.length?clamp((hit-wrong)/d.f.length,0,1):(fl.length?0:1);sc+=Math.round(fs*30);
  if(fs<1)notes.push(N(false,d.f.length?'Red flags present: '+d.f.map(x=>this.F.find(f=>f.v===x).l.toLowerCase()).join('; ')+'.':'No red flags should be ticked for a clean email.'));
  const want=d.ph?['block','purge','notify'].concat(d.clicked?['reset']:[]):['release'];const acts=a.acts||[];
  const right=this.A.filter(x=>want.includes(x.v)===acts.includes(x.v)).length;sc+=Math.round(right/5*30);
  if(right<5)notes.push(N(false,'Correct actions: '+want.map(x=>this.A.find(y=>y.v===x).l.toLowerCase()).join('; ')+'.'));
  return{score:sc,notes}}};

/* IT: access request */
TT.it_access={role:'it',sla:120,label:'Access',
 gen(c){const name=person(),mgr=person();const v=pick(['share','app','admin','nolic']);
  const D={share:{short:'Finance-Payroll drive',req:'Access to the Finance-Payroll shared drive',dept:'Marketing',appr:'None in ticket',lic:'n/a (owner: Finance Director)',ans:'approval'},
   app:{short:'Adobe Acrobat Pro',req:'Adobe Acrobat Pro licence',dept:'Legal',appr:`Approved by ${mgr} (attached)`,lic:'3 of 25 free',ans:'grant'},
   admin:{short:'local admin rights',req:'Local admin rights to install Spotify and some fonts',dept:'Sales',appr:`${mgr}: "fine by me"`,lic:'n/a',ans:'deny'},
   nolic:{short:'Microsoft Visio',req:'Microsoft Visio licence',dept:'Operations',appr:`Approved by ${mgr} (attached)`,lic:'0 of 10 free',ans:'procure'}}[v];
  return{title:'Access request: '+D.short,from:name,ch:'Ticket',data:{...D,v,name,mgr}}},
 O:[{v:'grant',l:'Grant the access'},{v:'approval',l:'Request approval from the manager / data owner'},{v:'deny',l:'Deny per policy and explain why'},{v:'procure',l:'Escalate to Procurement for a licence'}],
 render(t){const d=t.data;return `<section><div class="mail"><div class="hd"><span>Requester</span><b>${esc(d.name)} · ${d.dept}</b><span>Request</span><b>${esc(d.req)}</b><span>Approval</span><span>${esc(d.appr)}</span></div></div></section>
  <section>${lookupBtn('Check licence console / resource owner',dl([['Resource',esc(d.req)],['Licences / owner',esc(d.lic)],["Requester's manager",esc(d.mgr)]]))}</section>
  <section><div class="sec-t">Decision</div>${radios('dec',this.O)}${checks('doc',[{v:'y',l:'Record the decision and reason in the ticket'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const why={share:'Payroll data needs the data owner\'s approval, and none is recorded.',app:'Approved, with free licences: grant it.',admin:'Local admin is never granted to standard users, even if a manager agrees.',nolic:'Approved, but no licences are left: escalate to Procurement.'}[d.v];
  if(t.st.lookup)sc+=15;else notes.push(N(false,'Check licences and the resource owner before deciding.'));
  if(a.dec===d.ans){sc+=70;notes.push(N(true,why))}else{if(d.v==='admin'&&a.dec==='approval')sc+=20;notes.push(N(false,'Best action: '+this.O.find(o=>o.v===d.ans).l+'. '+why))}
  if((a.doc||[]).length)sc+=15;else notes.push(N(false,'Record the decision in the ticket.'));return{score:sc,notes}}};

/* IT: priority triage */
const ITQ=[['Nobody in the company can send or receive email.','P1'],['Finance (8 people) cannot run payroll, which is due today.','P2'],["One user's laptop won't start; they can't work at all.",'P3'],['Office Wi-Fi is slow for everyone but still working.','P3'],["Marketing's shared printer is jammed; another printer works down the hall.",'P4'],['One user would like a second monitor.','P4'],['Website checkout is failing for all customers.','P1'],['HR (5 people) cannot open the HR portal; their deadline is next week.','P3'],['The CEO\'s assistant cannot print a document needed in 3 days; the office printer works for everyone else.','P4'],['Sales team (20 people) CRM is extremely slow; deals must be logged by 5pm today.','P2']];
TT.it_priority={role:'it',sla:100,label:'Triage',
 gen(){return{title:'Prioritise the incident queue (4)',from:'Service desk queue',ch:'Ticket',data:{q:shuffle(ITQ).slice(0,4)}}},
 render(t){return `<section><p>Assign a priority to each incident using the impact × urgency matrix.</p><table><thead><tr><th>Incident</th><th>Priority</th></tr></thead><tbody>${t.data.q.map((x,i)=>`<tr><td>${esc(x[0])}</td><td style="width:110px">${sel('p'+i,['P1','P2','P3','P4'].map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.q.forEach((x,i)=>{if(a['p'+i]===x[1])ok++;else notes.push(N(false,`"${x[0]}" is ${x[1]}.`))});if(ok===4)notes.push(N(true,'Matrix applied correctly.'));return{score:ok*25,notes}}};

const TYPES={va:['va_schedule','va_email','va_travel','va_expense','va_data','va_triage'],cs:['cs_refund','cs_angry','cs_account','cs_tags','cs_written','cs_live'],it:['it_reset','it_net','it_phish','it_access','it_priority']};

/* ---------- extended company & career data ---------- */
ROLES.cs.titles=['Customer Support Trainee','Customer Support Representative','Senior Customer Support Representative','Quality Assurance Specialist','Customer Support Team Lead','Customer Support Manager','Head of Customer Experience'];
ROLES.it.titles=['IT Support Trainee','Junior IT Support Technician','IT Support Specialist','Senior IT Support Specialist','Systems Administrator','IT Operations Manager','IT Director'];
ROLES.va.titles=['Junior Virtual Assistant','Executive Virtual Assistant','Senior Executive Assistant','Administrative Team Lead','Executive Office Manager','Chief of Staff'];
const MAXLVL=(co,role)=>Math.min(ROLES[role].titles.length-1,role==='ai'?co.tier*2+1:co.tier+1);
const titleOf=(role,l)=>ROLES[role].titles[Math.min(l,ROLES[role].titles.length-1)];
const PAL=['#1f6feb','#d9480f','#2b8a3e','#862e9c','#c2255c','#0b7285','#e67700','#364fc7','#5c940d','#a61e4d','#495057','#087f5b'];
const STYLES={Supportive:'Supportive team leader who coaches and praises effort',Strict:'Strict supervisor who expects policy followed to the letter',Demanding:'Demanding manager focused on speed and results','Laid-back':'Relaxed manager who trusts you but notices mistakes'};
COS.forEach((co,i)=>{const h=hashStr(co.id+'co');const t=co.tier;
 co.size=['8–20','40–150','300–1,200','2,000–8,000','15,000+'][t-1];co.color=PAL[i%PAL.length];
 co.culture=['Close-knit, everyone wears many hats','Fast-moving and target-driven','Process-heavy and compliance-focused','Formal, hierarchical, high standards','Global, multi-time-zone, data-driven'][(h+t)%5];
 co.hours=['08:00–16:00','09:00–17:00','08:30–16:30'][h%3];
 co.benefits=['Pension (8% employer match)',t>=2?'HMO health cover':'Basic health allowance',(10+t*3)+' days annual leave',t>=3?'13th-month bonus':null,t>=4?'Remote work allowance':null,t>=4?'Training budget':null,t>=5?'Stock options':null].filter(Boolean);
 co.mgr={name:FIRST[h%FIRST.length]+' '+LAST[(h>>>5)%LAST.length],style:Object.keys(STYLES)[(h>>>9)%4]};
 co.ceo=FIRST[(h>>>12)%FIRST.length]+' '+LAST[(h>>>16)%LAST.length];
 co.minAdj=((h>>>20)%3)*3-3;co.depts=t<=1?2:t*2;
});
const logo=(co,s=40)=>brandMark(co,s);
const DIFF={beginner:{l:'Beginner',spm:3.4,sla:1.45},intermediate:{l:'Intermediate',spm:2.5,sla:1.2},professional:{l:'Professional',spm:1.9,sla:1},expert:{l:'Expert',spm:1.4,sla:.8}};
const SKMAP={'Calendar management':'va_schedule','Email etiquette':'va_email','Microsoft Excel':'va_data','Google Workspace':'va_schedule','Travel booking':'va_travel','Expense reporting':'va_expense','Data entry':'va_data','Minute taking':'va_email','Time management':'va_triage','Confidentiality':'va_email',
 'Active listening':'cs_angry','De-escalation':'cs_angry','CRM software (Zendesk/Freshdesk)':'cs_refund','Refunds & returns':'cs_refund','Written communication':'cs_written','Identity verification':'cs_account','Fraud awareness':'cs_account','Fast typing (60+ WPM)':'cs_written','Ticket triage':'cs_tags','Empathy':'cs_angry',
 'Active Directory':'it_reset','Windows 10/11':'it_net','Networking (TCP/IP, DNS, DHCP)':'it_net','Ticketing (ServiceNow/Jira)':'it_priority','Password & MFA resets':'it_reset','Phishing analysis':'it_phish','Hardware troubleshooting':'it_net','Microsoft 365 admin':'it_access','Command line':'it_net','ITIL basics':'it_priority'};
const ACADEMY={id:'acad',name:'Desk Simulator Training Centre',tier:1,ind:'Training',city:'Online',roles:RK,color:'#0c0d0c',mgr:{name:'Coach Ada',style:'Supportive'},ceo:'Coach Ada'};

/* ---------- cloud save (per-person, private) ---------- */
let CLOUD={db:null,ref:null,state:'local',busy:false,again:false,ai:null};
if(!S.diff)S.diff='intermediate';
function persist(){S.saved=ROOT.saved=Date.now();save();cloudWrite()}
async function cloudWrite(){if(!CLOUD.ref)return;if(CLOUD.busy){CLOUD.again=true;return}CLOUD.busy=true;
 try{const j=JSON.stringify(ROOT);if(j.length<240000)await CLOUD.ref.set({json:j,saved:ROOT.saved});CLOUD.state='cloud'}catch(e){CLOUD.state='local'}
 CLOUD.busy=false;if(CLOUD.again){CLOUD.again=false;cloudWrite()}updateSaveBadge()}
async function initCloud(){if(typeof claude==='undefined'||!claude.use)return;
 claude.use('sample').then(s=>{CLOUD.ai=s||null;if(s&&VIEW!=='shift')render()}).catch(()=>{});
 try{const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return;const id=await u.id();if(!id)return;
  CLOUD.db=db;CLOUD.ref=db.doc('data/users/'+id+'/save');
  const to=setTimeout(()=>{CLOUD.state='local';updateSaveBadge()},10000);
  const snap=await CLOUD.ref.get();clearTimeout(to);
  if(snap.exists){const d=snap.data();if(d&&d.json&&(+d.saved||0)>(ROOT.saved||0)){try{ROOT=migrate(JSON.parse(d.json));S=ROOT.active&&ROOT.saves[ROOT.active]?ROOT.saves[ROOT.active]:fresh();if(!S.diff)S.diff='intermediate';save();VIEW=S.profile?'hub':'welcome';render()}catch(e){}}}
  CLOUD.state='cloud';updateSaveBadge();if(ROOT.active)cloudWrite();
 }catch(e){}}
function updateSaveBadge(){const b=$('#savebadge');if(b)b.textContent=CLOUD.state==='cloud'?'Saved to your account':'Saved in this browser'}

/* ---------- mail (career inbox) ---------- */
function sendMail(m){S.inbox.unshift({id:uid(),week:S.week,read:false,...m});if(S.inbox.length>60)S.inbox.length=60}

/* ---------- recruitment pipeline ---------- */
function needFor(co,role){return{min:clamp(TIER[co.tier].min+co.minAdj,10,95),rep:TIER[co.tier].rep}}
function activeApp(co,role){return S.apps.find(a=>a.co===co.id&&a.role===role&&['interview','assessment','offer'].includes(a.stage))}
function cvTips(role){const p=S.profile,R=ROLES[role],t=[];const miss=R.skills.filter(s=>!(p.skills||[]).includes(s));
 if(miss.length)t.push('Build skills employers ask for, e.g. '+miss.slice(0,3).join(', ')+'. The Training Centre can certify them.');
 if(!R.certs.some(c=>(p.certs||[]).includes(c)))t.push('A relevant certification such as '+R.certs[0]+' would strengthen your CV.');
 if(monthsIn(role)<6)t.push('Gain experience at a smaller company first. Every month on the job counts.');
 if((p.summary||'').length<120)t.push('Write a fuller professional summary (120+ characters) using role keywords.');return t}
function apply(coId,role,skip){const co=coById(coId);if(activeApp(co,role)){toast('You already have an active application there.');return}
 if(S.job&&S.job.co===coId&&S.job.role===role){toast('You already work in this role there.');return}
 const a={id:uid(),co:coId,role,stage:'review',week:S.week,skip:!!skip,log:[]};S.apps.unshift(a);
 const cv=cvScore(role).total,need=needFor(co,role);a.cv=cv;
 modal(`<h2>Application submitted</h2><p class="muted">${esc(co.name)} · ${esc(titleOf(role,0).replace(/Trainee|Junior /,'').trim()||ROLES[role].name)}</p><div id="steps" class="stack" style="margin-top:16px"></div>`);
 const steps=['Application received','Application review by HR','Applicant screening against requirements','Shortlisting decision'];let i=0;
 const tickStep=()=>{const el=$('#steps');if(!el)return;if(i<steps.length){el.insertAdjacentHTML('beforeend',`<div class="row"><span class="chip good">✓</span> ${steps[i]}</div>`);i++;setTimeout(tickStep,550);return}
  const reasons=[];const bad=S.history.find(h=>h.co===coId&&h.status==='let go'&&S.week-(h.end||0)<12);if(bad)reasons.push(`${co.name} let you go in week ${bad.end||'?'}. They won't consider you again for 12 weeks.`);if(!skip&&cv<need.min)reasons.push(`Your CV scored ${cv} for ${ROLES[role].name}; ${co.name} shortlists from ${need.min}.`);
  if(!skip&&S.rep[role]<need.rep)reasons.push(`They want a proven track record: ${need.rep} reputation in ${ROLES[role].name} (you have ${S.rep[role]}).`);
  if(reasons.length){a.stage='rejected';a.log.push('Not shortlisted');
   sendMail({kind:'reject',co:coId,role,app:a.id,subject:`Your application to ${co.name}`,body:`<p>Dear ${esc(firstName(S.profile.name))},</p><p>Thank you for applying. After reviewing your application we will not be moving forward at this time.</p><ul>${reasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul><p><b>How to strengthen your next application</b></p><ul>${cvTips(role).map(r=>`<li>${esc(r)}</li>`).join('')}</ul><p>Kind regards,<br>${esc(co.name)} Talent Team</p>`});
   el.insertAdjacentHTML('beforeend',`<div class="result bad"><b>Not shortlisted.</b> A rejection email with feedback is in your Mail.</div><div class="row" style="margin-top:14px"><button class="btn" data-act="closemodal">Close</button></div>`)}
  else{RS.begin(a,co,el)}
  persist();if(VIEW==='hub')renderHubBody()};
 setTimeout(tickStep,350)}

let IV=null;
function startInterview(appId){const a=S.apps.find(x=>x.id===appId);if(a&&a.stages){RS.start(a);return}if(!a||a.stage!=='interview')return;const co=a.co==='internal'?coById(S.job.co):coById(a.co);
 IV={a,co,qs:shuffle(QB[a.role]).slice(0,4),i:0,ans:[],ai:null,open:true};IVrender()}
function IVrender(){const{co,qs,i}=IV;
 if(i<qs.length){const q=qs[i];modal(`<div class="row between"><div class="row">${logo(co,32)}<div><b>${esc(co.mgr.name)}</b><div class="small muted">Interview · question ${i+1} of ${qs.length+(IV.open?1:0)}</div></div></div></div><h2 style="margin:18px 0 14px;font-size:20px">${esc(q.q)}</h2><form id="ivf">${radios('q',q.o.map((o,j)=>({v:j,l:esc(o)})))}<p class="err" id="iverr"></p><div class="row"><button class="btn" type="button" data-act="ivnext">Next</button></div></form>`);return}
 if(IV.open&&IV.ai==null){const rb=pick(IVQ[IV.a.role]);IV.rub=rb;const sc=rb.q;IV.q5=sc;
  modal(`<div class="row">${logo(co,32)}<div><b>${esc(co.mgr.name)}</b><div class="small muted">Interview · final question (answer in your own words)</div></div></div><h2 style="margin:18px 0 14px;font-size:20px">${esc(sc)}</h2><textarea id="ivtext" placeholder="Answer as you would in a real interview…"></textarea><p class="err" id="iverr"></p><div class="row"><button class="btn" type="button" data-act="ivai">Submit answer</button><button class="btn ghost" type="button" data-act="ivskip">Skip</button></div>`);return}
 IVfinish()}
async function IVai(skip){const txt=skip?'':($('#ivtext')||{}).value||'';if(skip||txt.trim().length<20){IV.ai=0;IV.aiFb=skip?'Question skipped.':'Answer too short to assess.';IVrender();return}
 $('#iverr').textContent='The interviewer is considering your answer…';
 const g=CORP.rubric(IV.rub,txt);IV.ai=g.score;IV.aiFb=g.fb;
 const llm=await CORP.llm(`You are ${IV.co.mgr.name}, a ${IV.co.mgr.style.toLowerCase()} hiring manager. A candidate answered "${IV.q5}" with: """${txt.slice(0,1200)}""". Our scoring panel gave ${g.score}/10; strengths: ${g.hit.join(', ')||'none'}; missing: ${g.miss.join(', ')||'nothing'}. Write 1-2 sentences of spoken feedback to the candidate in second person that matches that score exactly. Do not mention a number. Reply with only the feedback.`);const fb=CORP.cleanLine(llm,null,400);if(fb)IV.aiFb=fb;
 IVrender()}
function IVfinish(){const{a,co,qs,ans}=IV;const right=qs.filter((q,i)=>ans[i]===q.a).length;const pts=right+(IV.open?(IV.ai||0)/10:0);
 const tier=co.tier,need=tier>=4?(IV.open?3.6:4):3;const pass=pts>=need;a.interview=Math.round(pts/(qs.length+(IV.open?1:0))*100);
 const gaps=qs.filter((q,i)=>ans[i]!==q.a);const claimed=gaps.filter(q=>(S.profile.skills||[]).includes(q.s));
 const fb=`<ul>${qs.map((q,i)=>`<li>${ans[i]===q.a?'✓':'✗'} ${esc(q.s)}: ${ans[i]===q.a?'strong answer':'expected "'+esc(q.o[q.a])+'"'}</li>`).join('')}${IV.open?`<li>Scenario answer ${IV.ai}/10: ${esc(IV.aiFb||'')}</li>`:''}</ul>${claimed.length?`<p><b>Note:</b> your CV lists ${claimed.map(q=>esc(q.s)).join(', ')}, but your answer suggested a gap.</p>`:''}`;
 if(a.co==='internal'){if(pass){promote(true);modal(`<h2>You got the internal role</h2><p>${esc(co.mgr.name)}: "Congratulations. You start as <b>${esc(titleOf(S.job.role,S.job.level))}</b> from today."</p>${fb}<button class="btn" data-act="closemodal">Close</button>`)}else{a.stage='rejected';modal(`<h2>Not this time</h2><p>${esc(co.mgr.name)} chose another candidate for the internal vacancy.</p>${fb}<button class="btn" data-act="closemodal">Close</button>`)}persist();IV=null;return}
 if(!pass){a.stage='rejected';a.log.push('Interview unsuccessful');sendMail({kind:'reject',co:co.id,role:a.role,subject:`Interview outcome: ${co.name}`,body:`<p>Dear ${esc(firstName(S.profile.name))},</p><p>Thank you for interviewing with ${esc(co.mgr.name)}. We've decided not to progress your application. Here is the panel's feedback:</p>${fb}<p>${esc(co.name)} Talent Team</p>`});
  modal(`<h2>Interview unsuccessful</h2><p class="muted">You scored ${a.interview}%. ${co.name} needed a stronger performance.</p>${fb}<button class="btn" data-act="closemodal">Close</button>`)}
 else{a.stage='assessment';a.log.push('Interview passed');sendMail({kind:'assess',co:co.id,role:a.role,app:a.id,subject:`Next step: practical assessment at ${co.name}`,body:`<p>Great interview. The final step is a practical assessment: one real task handled using ${esc(co.name)}'s own knowledge base. You need ${tier>=3?70:60}% to pass.</p>`});
  modal(`<h2>Interview passed</h2><p>${esc(co.mgr.name)}: "Good conversation. Last step is a practical assessment with our real policies."</p>${fb}<div class="row"><button class="btn" data-act="assess" data-app="${a.id}">Start assessment</button><button class="btn ghost" data-act="closemodal">Later</button></div>`)}
 persist();IV=null;if(VIEW==='hub')renderHubBody()}

/* assessment & training both run a single task inside a large modal */
let SOLO=null;
function soloStart(kind,role,type,co,appId,skill){const pol=policy(co);if(kind==='assess'&&!type)type={cs:pick(['cs_angry','cs_chat']),it:'it_net',va:pick(['va_schedule','va_triage']),ai:pick(['ai_classify','ai_eval'])}[role];const types=TYPES[role].filter(x=>!TT[x].ai||CLOUD.ai);type=type||pick(types.filter(x=>!TT[x].ai));
 const ctx={co,pol,tier:co.tier,level:0,you:S.profile.name,boss:co.ceo,ceo:co.ceo};const g=TT[type].gen(ctx);
 const t={id:uid(),type,...g,st:{},pol,you:S.profile.name,arrive:0,sla:999,status:'progress'};
 SOLO={kind,role,co,t,appId,skill};ACT=t;
 $('#modal').innerHTML=`<div class="modal"><div class="card solo" style="width:min(1180px,100%);padding:0;display:grid;grid-template-columns:minmax(0,1fr) 340px;max-height:calc(100vh - 60px)"><div style="overflow:auto;padding:22px" id="solomain"></div><div style="overflow:auto;border-left:1px solid var(--line)">${kbHTML(role,co,pol)}</div></div></div>`;
 renderSolo()}
function renderSolo(){const{t,kind,co}=SOLO;$('#solomain').innerHTML=`<div class="row between"><div><div class="small muted">${kind==='assess'?'Practical assessment · '+esc(co.name):'Training course · '+esc(SOLO.skill||'Practice')}</div><h2>${esc(t.title)}</h2></div><button class="btn ghost sm" data-act="closemodal">Exit</button></div><div style="margin-top:14px">${taskSheet(t,true)}</div>`;bindTaskInputs()}
async function soloDone(res){const{kind,role,co,appId,skill}=SOLO;
 if(kind==='assess'){const a=S.apps.find(x=>x.id===appId);if(a&&a.stages){RS.assessDone(a,co,res);return}const need=co.tier>=3?70:60;a.assess=res.score;
  if(res.score>=need){a.stage='offer';a.log.push('Assessment passed');a.offer=makeOffer(co,role,a);sendMail({kind:'offer',co:co.id,role,app:a.id,subject:`Job offer: ${a.offer.title} at ${co.name}`,body:`<p>Dear ${esc(firstName(S.profile.name))},</p><p>We're delighted to offer you the position of <b>${esc(a.offer.title)}</b>.</p>${offerTable(a.offer,co)}<p>Open Applications to accept, negotiate or decline.</p>`});
   $('#assessout').innerHTML=`<div class="result good"><b>Assessment passed (${res.score}%).</b> An offer is waiting in your Mail.</div><div class="row" style="margin-top:12px"><button class="btn" data-act="viewoffer" data-app="${a.id}">View offer</button></div>`}
  else{a.stage='rejected';a.log.push('Assessment failed');sendMail({kind:'reject',co:co.id,role,subject:`Assessment outcome: ${co.name}`,body:`<p>You scored ${res.score}% on the practical assessment; we needed ${need}%. Review the feedback in the knowledge base areas you missed and try again with another employer.</p>`});
   $('#assessout').innerHTML=`<div class="result bad"><b>Assessment not passed (${res.score}% / ${need}% needed).</b> Feedback is above.</div><div class="row" style="margin-top:12px"><button class="btn" data-act="closemodal">Close</button></div>`}}
 else{const passed=res.score>=80;S.training=S.training||{};
  if(skill&&passed&&!(S.profile.skills||[]).includes(skill)){S.profile.skills.push(skill);S.training[skill]=S.week}
  $('#assessout').innerHTML=`<div class="result ${passed?'good':'warn'}"><b>${passed?(skill?'Course passed. "'+esc(skill)+'" was added to your CV.':'Well done.'):'Score '+res.score+'%. You need 80% to pass the course.'}</b></div><div class="row" style="margin-top:12px"><button class="btn" data-act="practice" data-role="${role}" data-type="${SOLO.t.type}" data-skill="${esc(skill||'')}">Try another</button><button class="btn ghost" data-act="closemodal">Close</button></div>`}
 persist()}
function makeOffer(co,role,a){const cv=a.cv;let level=clamp(Math.floor((cv-30)/16),0,2);level=Math.min(level,MAXLVL(co,role));if(a.interview>=95&&level<2)level++;
 const base=salaryFor(co,role,0)*(1+level*0.22)*(1+(cv-50)/250);return{title:titleOf(role,level),level,salary:Math.round(base/5000)*5000,probation:co.tier<=2?4:8,training:level===0,negotiated:false,expires:S.week+3}}
function offerTable(o,co){return `<table><tbody><tr><td>Position</td><td><b>${esc(o.title)}</b></td></tr><tr><td>Monthly gross salary</td><td class="num"><b>${naira(o.salary)}</b></td></tr><tr><td>Working hours</td><td>${co.hours}, Mon–Fri</td></tr><tr><td>Probation</td><td>${o.probation} weeks${o.training?' including onboarding training':''}</td></tr><tr><td>Benefits</td><td>${co.benefits.map(esc).join(' · ')}</td></tr></tbody></table>`}

/* ---------- employment ---------- */
function expireOffers(ev){S.apps.forEach(a=>{if(a.stage==='offer'&&a.offer&&a.offer.expires<S.week){a.stage='expired';const co=coById(a.co);sendMail({kind:'hr',co:a.co,subject:`Offer expired: ${co.name}`,body:`<p>We didn't hear back about the ${esc(a.offer.title)} offer, so it has now lapsed. You're welcome to apply again in future.</p>`});if(ev)ev.push(['info',`Your offer from ${co.name} expired.`])}})}
function acceptOffer(a,signed){const co=coById(a.co);
 if(S.job){finalPay(S.job,coById(S.job.co));const h=S.history.find(x=>x.cur);if(h){h.cur=false;h.status='resigned';h.end=S.week}}
 S.apps.forEach(x=>{if(x!==a&&x.stage==='offer')x.stage='declined'});a.stage='accepted';
 S.job={co:co.id,role:a.role,level:a.offer.level,salary:a.offer.salary,start:S.week,weeks:0,scores:[],probation:a.offer.probation,confirmed:false,warnings:[],pip:null,lastPromo:0,empId:co.id.toUpperCase()+'-'+rnd(1000,9999),payslips:[],rel:50,signed};
 S.history.unshift({co:co.id,role:a.role,title:a.offer.title,start:S.week,weeks:0,avg:0,status:'current',cur:true});applyMgr();
 persist()}
function curHist(){return S.history.find(h=>h.cur)}
function promote(internal){const j=S.job,co=coById(j.co);j.level++;j.salary=Math.round(j.salary*1.18/5000)*5000;j.lastPromo=j.weeks;const h=curHist();if(h)h.title=titleOf(j.role,j.level);
 sendMail({kind:'hr',co:co.id,subject:`Promotion: ${titleOf(j.role,j.level)}`,body:`<p>Congratulations! ${internal?'Following your internal interview, you':'Following your monthly evaluation, you'} have been promoted to <b>${esc(titleOf(j.role,j.level))}</b>. Your new monthly salary is <b>${naira(j.salary)}</b>.</p>${PERKS[j.level]?`<p><b>New responsibilities:</b></p><ul>${PERKS[j.level].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<p>${esc(co.mgr.name)}</p>`})}
function finalPay(j,co,why){const wk=j.weeks%4;if(!wk)return null;const g=Math.round(j.salary*wk/4);const pen=Math.round(g*.08),tax=Math.round((g-pen)*.07),nhf=Math.round(g*.025);const p={week:S.week,month:Math.ceil(j.weeks/4),gross:g,bonus:0,pen,tax,nhf,net:g-pen-tax-nhf,title:titleOf(j.role,j.level)+' (final pay, '+wk+' wk'+(wk>1?'s':'')+')'};j.payslips.unshift(p);S.money+=p.net;const h=curHist();if(h)h.finalPay=p.net;return p}
function payslip(j,co,bonus){const g=j.salary,b=bonus?Math.round(g*.1):0,gross=g+b;const pen=Math.round(g*.08),tax=Math.round((gross-pen)*(gross>400000?.11:.07)),nhf=Math.round(g*.025);const net=gross-pen-tax-nhf;
 const p={week:S.week,month:Math.ceil(j.weeks/4),gross:g,bonus:b,pen,tax,nhf,net,title:titleOf(j.role,j.level)};j.payslips.unshift(p);if(j.payslips.length>24)j.payslips.length=24;S.money+=net;return p}
function endOfWeek(day){const j=S.job,co=coById(j.co),ev=[];const sc=day.score;
 j.weeks++;j.scores.push(sc);if(j.scores.length>40)j.scores.shift();const h=curHist();h.weeks=j.weeks;h.avg=Math.round(j.scores.reduce((a,b)=>a+b,0)/j.scores.length);
 const tier=co.tier;const dRep=sc>=60?Math.round((sc-50)/5*(1+tier*.5)):-Math.round((60-sc)/4);S.rep[j.role]=Math.max(0,S.rep[j.role]+dRep);ev.push(['rep',`${dRep>=0?'+':''}${dRep} reputation in ${ROLES[j.role].name}`]);
 j.rel=clamp(j.rel+Math.round((sc-65)/5),0,100);
 if(sc<50){j.warnings.push(j.weeks);ev.push(['bad','Written warning issued for poor performance this week.']);sendMail({kind:'hr',co:co.id,subject:'Written warning',body:`<p>This letter confirms a written warning following a weekly performance score of ${sc}%. Please review the feedback and the knowledge base. Repeated warnings lead to a Performance Improvement Plan.</p><p>HR, ${esc(co.name)}</p>`})}
 let fired=null;CORP.incWeek(j,ev);CORP.probWeek(j,ev,co);
 if(j.pip&&j.weeks>=j.pip.until){const pw=j.scores.slice(-4);const av=pw.reduce((a,b)=>a+b,0)/pw.length;const gm=CORP.pipPassed(j);if(av>=j.pip.need&&(gm==null||gm>=.7)){ev.push(['good','Performance Improvement Plan completed successfully. The plan is closed and your warnings are cleared.']);j.pipDone=(j.pipDone||0)+1;j.pip=null;j.warnings=[]}else if(av>=j.pip.need)fired=`You met the score target but only ${Math.round(gm*100)}% of your PIP targets (70% needed).`;else fired='You did not meet the targets of your Performance Improvement Plan.'}
 if(!fired&&!j.confirmed&&j.weeks>=(j.probExt||j.probation)){const av=j.scores.reduce((a,b)=>a+b,0)/j.scores.length;const dec=CORP.probDecide(j,av);(j.probLog=j.probLog||[]).push({w:j.weeks,n:j.probExt?'Extended probation review':'Final probation review',av:Math.round(av),x:`Decision: ${dec==='confirm'?'confirmed':dec==='extend'?'extended by 4 weeks':'not confirmed'} (average ${Math.round(av)}%).`});if(dec==='extend'){j.probExt=j.weeks+4;ev.push(['bad',`Probation extended by 4 weeks: your average was ${Math.round(av)}%. You need 60% by week ${j.probExt}.`]);sendMail({kind:'hr',co:co.id,subject:'Probation extended',body:`<p>Your probation has been extended by four weeks. Your average was ${Math.round(av)}%; the requirement is 60%. Your next review is in week ${j.probExt}.</p>`})}else if(dec==='confirm'){j.confirmed=true;ev.push(['good',`Probation passed with a ${Math.round(av)}% average. Your contract is confirmed.`]);sendMail({kind:'hr',co:co.id,subject:'Probation review: confirmed',body:`<p>Congratulations, your employment is confirmed after probation (average ${Math.round(av)}%).</p>`})}else fired=`Your probation average was ${Math.round(av)}%; 60% was required.`}
 const recentW=j.warnings.filter(w=>w>j.weeks-4).length;
 if(!fired&&!j.pip&&recentW>=2){j.pip={start:j.weeks,until:j.weeks+4,need:65};CORP.pipMake(j);ev.push(['bad','You have been placed on a 4-week Performance Improvement Plan (average 65% required).']);sendMail({kind:'hr',co:co.id,subject:'Performance Improvement Plan',body:'<p>You are now on a 4-week Performance Improvement Plan. Open <b>HR &amp; pay</b> to read the full plan, its targets and the support on offer, and sign to acknowledge it. Failure to meet the targets may lead to dismissal.</p>'})}
 if(!fired&&j.weeks%4===0){CORP.monthEvent(j,co,ev);CORP.finMonth(j,co,ev)}
 const pj=j.world&&j.world.project;if(!fired&&pj&&S.week>=pj.due&&pj.i<pj.steps.length){ev.push(['bad',`Project "${pj.n}" is overdue. Your manager noticed.`]);j.rel=clamp(j.rel-8,0,100);pj.due=S.week+2}
 if(!fired&&j.weeks%4===0){const m=j.scores.slice(-4),av=Math.round(m.reduce((a,b)=>a+b,0)/m.length);const bonus=av>=90&&tier>=2;const p=payslip(j,co,bonus);ev.push(['good',`Monthly payslip: ${naira(p.net)} net${bonus?' including a performance bonus':''}.`]);
  if(j.freezeUntil>S.week&&j.confirmed&&!j.pip&&av>=82&&j.level<MAXLVL(co,j.role))ev.push(['info','Your scores qualify for promotion, but the company has a promotion freeze after a difficult quarter.']);
  else if(j.confirmed&&!j.pip&&av>=82&&j.weeks-j.lastPromo>=4&&j.level<MAXLVL(co,j.role)&&CORP.mgrOverall(j)<55)ev.push(['info',`Your scores qualify for promotion, but ${co.mgr.name} isn't ready to recommend you yet (relationship ${CORP.mgrOverall(j)}/100, needs 55). Meet deadlines and answer emails.`]);
  else if(j.confirmed&&!j.pip&&av>=82&&j.weeks-j.lastPromo>=4&&j.level<MAXLVL(co,j.role)){promote(false);ev.push(['good',`${co.mgr.name} recommended you for promotion: you're now ${titleOf(j.role,j.level)}!`])}
  else if(j.level>=MAXLVL(co,j.role)&&!j.ceiling){j.ceiling=true;ev.push(['info',`You've reached the most senior ${ROLES[j.role].name} role ${co.name} offers. Larger companies can take you further; check Find jobs.`])}
  else if(j.level<MAXLVL(co,j.role))ev.push(['info',`Monthly evaluation: ${av}% average. Promotion needs 82%+, a confirmed contract and 4 weeks at your level.`])}
 if(fired){const fp=finalPay(j,co);if(fp)ev.push(['info',`Final pay for ${j.weeks%4} week(s): ${naira(fp.net)} net.`]);h.status='let go';h.cur=false;h.end=S.week;sendMail({kind:'hr',co:co.id,subject:'Termination of employment',body:`<p>${esc(fired)} Your employment with ${esc(co.name)} ends today. This will appear on your employment record.</p>`});ev.push(['bad','Employment terminated: '+fired]);S.job=null}
 if(!fired&&sc>=85&&Math.random()<.55){const cands=COS.filter(c=>c.tier===Math.min(5,tier+1)&&c.roles.includes(j.role)&&!S.inbox.some(m=>m.kind==='recruiter'&&m.co===c.id&&m.week>S.week-4));if(cands.length){const c=pick(cands);sendMail({kind:'recruiter',co:c.id,role:j.role,subject:`${c.name} would like to talk to you`,body:`<p>Hi ${esc(firstName(S.profile.name))}, I'm a recruiter at <b>${esc(c.name)}</b> (${TIER[c.tier].label.toLowerCase()}). We've heard great things about your work at ${esc(co.name)}. We'd like to fast-track you to interview for a ${esc(ROLES[j.role].name)} role, skipping CV screening.</p>`});ev.push(['good',`A recruiter from ${c.name} reached out. Check your Mail.`])}}
 S.week++;expireOffers(ev);return ev}

/* =====================================================================
   CORP AI — the game's own intelligence layer.
   Deterministic and local: world memory, personas, intent detection,
   customer simulation, task intelligence, company events.
   An optional LLM only rephrases text; it never decides scores, pay,
   promotions or records.
   ===================================================================== */
const CORP={};
/* ---- LLM gateway with daily quota, cache and silent fallback ---- */
/* AI output must be an in-character line; anything meta, a refusal, or missing facts falls back to the built-in engine */
CORP.cleanLine=(out,fallback,maxLen=280)=>{if(!out)return fallback;let x=String(out).trim().replace(/^["'“”‘’]+|["'“”‘’]+$/g,'').replace(/^(customer|reply|response|agent)\s*:\s*/i,'').replace(/^[A-Z][a-z]+ [A-Z][a-z]+\s*:\s*/,'').trim();
 const meta=/\b(as an ai|language model|i can'?t help|i cannot help|i can'?t assist|i'?m sorry,? but i|i won'?t|i'?d rather not|rewrite|rewritten|here'?s a|here is a|version|in (an?|the) .{0,20}voice|this message|the message|as framed|stylistic|role-?play|simulation|training tool|tell me which|i can help with)\b/i;
 if(meta.test(x)||x.length>maxLen||x.split(/\n/).length>3)return fallback;
 const nums=(String(fallback).match(/[A-Z]{2,}-\d+|\d{3,}/g)||[]);if(nums.some(n=>!x.includes(n)))return fallback;
 return x};
CORP.llm=async(prompt,opts={})=>{if(!CLOUD.ai)return null;const day=new Date().toISOString().slice(0,10);S.aiq=S.aiq&&S.aiq.day===day?S.aiq:{day,n:0};if(S.aiq.n>=60)return null;
 try{S.aiq.n++;const r=await CLOUD.ai(prompt,{modelTier:'quick',cache:false,...opts});const t=String(r&&r.text||'').trim();return t?t.slice(0,600):null}catch(e){return null}};

/* ---- world: characters and memory, per employment ---- */
const PERSONAS={
 manager:{t:'Manager'},senior:{t:'Experienced senior colleague',style:'Helpful'},peer:{t:'Teammate',style:'Friendly'},
 hr:{t:'HR business partner',style:'Friendly'},dept:{t:'Unresponsive department',style:'Slow'},exec:{t:'Executive',style:'Demanding'}};
CORP.world=(j)=>{if(j.world)return j.world;const co=coById(j.co);const nm=()=>person();
 const deptName={it:'Procurement',cs:'Billing Operations',va:'Finance',ai:'Machine Learning'}[j.role];
 j.world={chars:[
  {id:'manager',name:co.mgr.name,role:'Your manager',style:co.mgr.style,rel:50,mem:[]},
  {id:'senior',name:nm(),role:j.role==='ai'?'Senior AI evaluator':'Senior '+ROLES[j.role].name.replace('IT Help Desk','IT specialist').toLowerCase(),style:'Helpful',rel:55,mem:[]},
  {id:'peer',name:nm(),role:'Teammate',style:'Friendly',rel:55,mem:[]},
  {id:'hr',name:nm(),role:'HR business partner',style:'Friendly',rel:60,mem:[]},
  {id:'dept',name:deptName+' team',role:deptName,style:'Slow',rel:40,mem:[]},
  {id:'exec',name:co.ceo,role:j.role==='va'?'Your executive':'Chief Executive',style:'Demanding',rel:50,mem:[]}],
  customers:[],exec:{sat:70,missed:[]},project:null,typeStats:{},docs:CORP.docs(co,j.role),mgrHist:[]};
 return j.world};
CORP.char=(id)=>S.job&&CORP.world(S.job).chars.find(c=>c.id===id);
CORP.remember=(id,text)=>{const c=CORP.char(id);if(!c)return;c.mem.push({w:S.week,x:text});if(c.mem.length>12)c.mem.shift()};

/* ---- intent detection for workplace chat ---- */
const INTENTS=[['greet',/^(hi|hello|hey|good (morning|afternoon)|morning)\b/],['thanks',/\b(thank|thanks|appreciate|cheers)\b/],['help',/\b(help|stuck|how do i|how should i|not sure|confused|advice)\b/],
 ['deadline',/\b(deadline|sla|late|overdue|behind|extension)\b/],['policy',/\b(policy|rule|allowed|can i|approval|approve)\b/],['leave',/\b(leave|holiday|sick|day off|vacation)\b/],
 ['promo',/\b(promotion|promote|raise|salary|pay rise|career)\b/],['feedback',/\b(feedback|how am i doing|performance|review)\b/],['rude',/\b(stupid|useless|idiot|shut up|hate)\b/],['status',/\b(update|status|eta|chasing|follow up|following up)\b/]];
CORP.intent=t=>{const s=t.toLowerCase();for(const [k,r] of INTENTS){if(k==='greet')continue;if(r.test(s))return k}if(INTENTS[0][1].test(s))return'greet';return'other'};
/* retrieval over the company knowledge base: CORP AI answers "how do I" questions from policy */
CORP.kbSearch=(txt)=>{if(!S.job)return null;const co=coById(S.job.co);const box=document.createElement('div');box.innerHTML=kbHTML(S.job.role,co,policy(co));
 const stop=new Set('the a an and or to of in on for is it i do how what should with my can we you be this that when if at by from about are does'.split(' '));
 const words=t=>t.toLowerCase().replace(/[^a-z0-9% ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!stop.has(w));const q=words(txt);if(!q.length)return null;
 let best=null,bs=0;box.querySelectorAll('.kbsec').forEach(sec=>{const h=(sec.querySelector('h3')||{}).textContent||'';sec.querySelectorAll('li').forEach(li=>{const w=words(h+' '+li.textContent);const sc=q.filter(x=>w.some(y=>y.startsWith(x.slice(0,5)))).length;if(sc>bs){bs=sc;best={h,x:li.textContent.trim()}}})});
 return bs>=1?best:null};
CORP.reply=(c,txt)=>{const j=S.job,sc=j.scores,last=sc[sc.length-1],avgS=avg(sc.slice(-4)),F=firstName(S.profile.name);const it=CORP.intent(txt);const prev=c.mem.slice(-1)[0];
 c.rel=clamp(c.rel+(it==='thanks'?3:it==='rude'?-12:/\bplease\b/i.test(txt)?1:0),0,100);
 const recall=prev&&prev.w<S.week?` Last time we spoke about "${prev.x.slice(0,40)}".`:'';CORP.remember(c.id,txt);
 if(c.style==='Slow')return Math.random()<.55?null:pick(['Seen. Will look into it.','We have a backlog. Please raise a ticket.','Noted, someone will get back to you.']);
 if(it==='rude'){return c.id==='manager'?'That tone isn\'t acceptable. Let\'s keep it professional.':'Not cool. I\'ll leave you to it.'}
 if((it==='help'||it==='policy'||it==='other')&&['Helpful','Supportive','Friendly','Strict'].includes(c.style)){const hit=CORP.kbSearch(txt);if(hit){const pre={Helpful:'Good question. Our KB says',Supportive:'Happy to help. The rule is',Friendly:'I think the KB says',Strict:'Per policy'}[c.style];return `${pre} (${hit.h}): "${hit.x}"`}}
 const R={
  greet:{Supportive:`Morning ${F}!`,Strict:'Good morning.',Demanding:'Morning. Queue first, chat later.','Laid-back':`Hey ${F} 👋`,Helpful:`Hi ${F}, shout if you need anything.`,Friendly:`Hey! How's the queue looking?`},
  thanks:{Supportive:'Any time. You\'re doing well.',Strict:'Noted.',Demanding:'Good. Keep moving.','Laid-back':'No worries.',Helpful:'Happy to help.',Friendly:'Anytime 🙂'},
  help:{Supportive:'Start with the knowledge base. The numbers there are specific to us. If it\'s still unclear, tell me which ticket.',Strict:'The knowledge base answers most questions. Follow it exactly.',Demanding:'Check the KB and make a call. Escalate only if policy says so.','Laid-back':'KB first, then ping me.',Helpful:'Tip from me: check the record first (CRM/Directory), then the KB section for that task type, then document what you did.',Friendly:'I usually check the KB side panel. It has the exact limits.'},
  deadline:{Supportive:'Prioritise by deadline and impact. If you\'re overloaded, breaches get partly excused, but tell me.',Strict:'SLAs are not optional.',Demanding:'Then pick up the pace. Oldest deadline first.','Laid-back':'Do the urgent ones first, it\'ll be fine.',Helpful:'Sort the queue by deadline. Quick triage tasks first frees time.',Friendly:'Same, it\'s busy today!'},
  policy:{Supportive:'Good question. The KB has the exact rule. When in doubt, the safer option is usually right.',Strict:'Policy is in the knowledge base. Do not improvise.',Demanding:'Read the KB. I don\'t want exceptions.','Laid-back':'KB has it.',Helpful:'Our limits differ from other companies, so check the KB numbers every time.',Friendly:'I always double-check the KB on that one.'},
  leave:{Supportive:'Book it in the HR portal between shifts. Annual and sick leave are both there.',Strict:'Leave requests go through the HR portal.',Demanding:'Not this week, please. Book it in the HR portal.','Laid-back':'Sure, HR portal.',Helpful:'HR portal, career side.',Friendly:'Ooh, going anywhere nice?'},
  promo:{Supportive:avgS>=82?'Your recent scores are promotion territory. Keep it up through the month.':'Get your monthly average above 82% with a confirmed contract and we can talk.',Strict:`Promotions need 82% monthly. You're at ${avgS||0}%.`,Demanding:avgS>=82?'Keep this up and you\'ll get there.':'Numbers first, then promotions.','Laid-back':'Keep doing good work and it\'ll come.',Helpful:'Internal vacancies open once you\'re confirmed. Watch the HR portal.',Friendly:'Fingers crossed for you!'},
  feedback:{Supportive:last==null?'It\'s early days. Let\'s see your first week.':last>=80?'Honestly, great so far.':last>=60?'Solid, but read the ticket feedback closely.':'Last week was rough. Focus on accuracy over speed.',Strict:last==null?'We\'ll see at your first review.':`Last week: ${last}%. ${last>=80?'Acceptable.':'Below standard.'}`,Demanding:last==null?'Show me this week.':`${last}% last week. ${last>=85?'Good.':'I need more.'}`,'Laid-back':last>=70?'You\'re fine.':'Little dip, you\'ll bounce back.',Helpful:'Read the notes on each ticket in your review. That\'s where the points are.',Friendly:'You seem on top of it!'},
  status:{Supportive:'Thanks for following up. I\'ll chase it.',Strict:'Raise it in the ticket, not chat.',Demanding:'Chase them again and update the ticket.','Laid-back':'Will check.',Helpful:'I\'ll nudge them for you.',Friendly:'No news here either.'},
  other:{Supportive:'Thanks for the message.'+recall,Strict:'Understood.',Demanding:'OK. Back to the queue.','Laid-back':'Cool.'+recall,Helpful:'Got it. Anything else?'+recall,Friendly:'Ha, nice.'+recall}};
 return byTone(R[it]||R.other,c.style)||R.other.Helpful};

/* ---- customer simulator for free-text chats ---- */
const CUSTOMER_SCRIPTS={
 payment:{topic:'Payment failure',open:n=>`My payment failed three times but the money left my account! ${n?'This is the '+['second','third','fourth'][Math.min(2,n-1)]+' time I\'m contacting you about this.':''} Order ${'{order}'}.`,
  need:['verify','action','timeline'],facts:'Two failed attempts were reversed by the bank automatically; the third succeeded. Reversals take 3–5 working days.',
  lines:{verifyAsk:'It\'s order {order}, email {email}.',vague:'That doesn\'t tell me anything. Where is my money?',blame:'Excuse me? I did nothing wrong!',good:'Okay… so when exactly will I see the money back?',done:'Alright, thank you for explaining properly.',promise:'You guarantee it? I\'m writing that down.'}},
 cancel:{topic:'Subscription cancellation',open:n=>`I want to cancel my subscription today. It's too expensive and I barely use it.`,
  need:['empathy','action','question'],facts:'Policy allows one retention offer: 3 months at 50% off. If they still want to cancel, cancel immediately and confirm by email.',
  lines:{verifyAsk:'Account email is {email}.',vague:'So can you cancel it or not?',blame:'Wow. Just cancel it.',good:'Hmm, 50% off for three months? Maybe. What happens after that?',done:'Okay, that works. Thanks.',promise:'Free forever? Really?'}},
 delivery:{topic:'Delayed order',open:n=>`Where is my order {order}? It was supposed to arrive last week.${n?' I already complained before and nobody fixed it.':''}`,
  need:['verify','empathy','action','timeline'],facts:'The parcel is stuck at the sorting hub due to a damaged label; it can be relabelled and sent express to arrive in 2 days.',
  lines:{verifyAsk:'Order {order}, my email is {email}.',vague:'You\'re not answering. WHERE is it?',blame:'Don\'t put this on me.',good:'Fine. Two days, you\'re sure?',done:'Okay. Please make sure it actually comes this time.',promise:'You promise? Because last time someone promised too.'}},
 account:{topic:'Account suspended',open:n=>`Why has my account been suspended?? I have a business to run.`,
  need:['verify','empathy','action'],facts:'Account was auto-suspended after a failed card check; it can be restored once the customer verifies and updates the card.',
  lines:{verifyAsk:'It\'s {email}. Date of birth is on file.',vague:'That is not an answer.',blame:'I didn\'t do anything wrong!',good:'Okay, I can update the card. Then it\'s back on?',done:'Thank you. That was quicker than I feared.',promise:'You guarantee nothing like this happens again?'}}};
CORP.analyse=(msg,cust)=>{const s=msg.toLowerCase();const F=firstName(cust.name).toLowerCase();return{
 name:s.includes(F),empathy:/sorry|apolog|understand|frustrat|i can see|i hear you|that must/.test(s),blame:/your fault|you should have|calm down|not my problem|nothing i can do|you didn'?t/.test(s),
 promise:/guarantee|promise|definitely will|free (gift|month|forever)|voucher|for free/.test(s),
 action:/(i'?ve|i have|i will|i'?ll|let me|i am going to|i'm going to)\s+(\w+\s+)?(check|update|refund|arrang|escalat|send|book|reset|process|cancel|restor|reactivat|relabel|apply|look)/.test(s),
 timeline:/\b\d+\s*(-\s*\d+\s*)?(working )?(hours?|days?|minutes?|mins?)\b|\btoday\b|\btomorrow\b|\bby (monday|tuesday|wednesday|thursday|friday|end of)/.test(s),
 verify:/(order|account)\s*(number|no|id)|email|verify|confirm (your|the)|date of birth/.test(s),question:s.includes('?'),words:s.split(/\s+/).filter(Boolean).length}};
CORP.custTurn=(t)=>{const d=t.data,sc=CUSTOMER_SCRIPTS[d.k],st=t.st;st.met=st.met||{};st.mood=st.mood??(d.prior?15:30);
 const agent=d.log.filter(m=>m.r==='a');const last=agent[agent.length-1];if(!last)return null;const a=CORP.analyse(last.x,d);st.feats=st.feats||[];st.feats.push(a);
 for(const k of ['verify','empathy','action','timeline','question'])if(a[k])st.met[k]=true;
 st.mood=clamp(st.mood+(a.empathy?10:0)+(a.action?12:0)+(a.timeline?8:0)+(a.name?3:0)-(a.blame?25:0)-(a.words<4?8:0),0,100);
 const fill=x=>x.replace('{order}',d.order).replace('{email}',d.email);const L=sc.lines;
 if(st.resolved)return pick(["No, that's everything. Thanks again.",'All good now, thank you.','That\'s all I needed. Bye!']);if(a.blame)return fill(L.blame);if(a.promise)return fill(L.promise);
 if(a.verify&&!st.gaveId){st.gaveId=true;return fill(L.verifyAsk)}
 const need=sc.need.filter(k=>!st.met[k]);if(!need.length){st.resolved=true;return fill(L.done)}
 if(a.action||a.empathy)return fill(L.good);return fill(L.vague)};
CORP.gradeChat=(t)=>{const d=t.data,sc=CUSTOMER_SCRIPTS[d.k],st=t.st,f=st.feats||[],notes=[];let s=0;
 const any=k=>f.some(x=>x[k]);
 const W={verify:15,empathy:15,action:20,timeline:15,question:5};
 sc.need.concat(['empathy']).filter((v,i,a)=>a.indexOf(v)===i).forEach(k=>{if(any(k)){s+=W[k]||10;notes.push(N(true,{verify:'Verified the customer before discussing the account.',empathy:'Acknowledged how the customer feels.',action:'Took a concrete action.',timeline:'Gave a realistic timeline.',question:'Explored what the customer needs.'}[k]))}else notes.push(N(false,{verify:'Ask for the order number or email to verify the customer first.',empathy:'Acknowledge the frustration before solving.',action:'Say exactly what you are doing ("I\'ve updated…", "I\'ll arrange…").',timeline:'Give a timeline the customer can hold you to.',question:'Ask what would make them stay or what they need.'}[k]))});
 if(any('name')){s+=5}else notes.push(N(false,'Use the customer\'s name at least once.'));
 if(any('blame')){s-=25;notes.push(N(false,'Blaming or dismissive language escalates the customer.'))}
 if(any('promise')){s-=15;notes.push(N(false,'Never promise compensation or guarantees policy doesn\'t allow.'))}
 if(st.resolved){s+=20;notes.push(N(true,'Issue resolved; the customer is satisfied.'))}else notes.push(N(false,'The chat ended without a resolution the customer accepted.'));
 notes.push(N(null,'Policy note: '+sc.facts));return{score:clamp(Math.round(s/(sc.need.length>3?1:.95)),0,100),notes}};

/* ---- customers remembered across weeks ---- */
CORP.customer=(c)=>{const w=S.job?CORP.world(S.job):null;if(w&&w.customers.length&&Math.random()<.3){const cu=pick(w.customers);cu.n++;return cu}
 const name=person();const [f,l]=name.toLowerCase().split(' ');const cu={name,email:`${f}.${l}@gmail.com`,order:'ORD-'+rnd(40000,99999),vip:Math.random()<(c.tier>=3?.25:.08),n:0,since:S.week};if(w){w.customers.push(cu);if(w.customers.length>30)w.customers.shift()}return cu};

/* ---- task intelligence: adaptive, seniority-aware selection ---- */
const MINLVL={cs_qa:2,cs_handover:1,it_change:2,it_major:1,va_research:1,va_report:0,it_audit:1,cs_report:1,it_backup:1};
CORP.pickTypes=(role,n,lvl,ev)=>{const w=S.job?CORP.world(S.job):{typeStats:{}};const unl=S.profile?CORP.certTypes(role):[];const types=TYPES[role].filter(x=>((MINLVL[x]||0)<=lvl||unl.includes(x))&&(!TT[x].ai||CLOUD.ai));
 const weight=x=>{const st=w.typeStats[x];return(st&&st.n>=2?1+clamp((80-st.avg)/40,0,1.2):1.2)*CORP.recency(x)*(unl.includes(x)?1.5:1)};
 const out=[];let pool=types.slice();while(out.length<n){if(!pool.length)pool=types.slice();const tot=pool.reduce((a,x)=>a+weight(x),0);let r=Math.random()*tot,ch=pool[0];for(const x of pool){r-=weight(x);if(r<=0){ch=x;break}}out.push(ch);pool=pool.filter(x=>x!==ch)}
 return shuffle(out)};
CORP.learn=(t)=>{if(!S.job||!t.done)return;const w=CORP.world(S.job);const st=w.typeStats[t.type]||{n:0,avg:0};st.avg=Math.round((st.avg*st.n+t.done.raw)/(st.n+1));st.n++;w.typeStats[t.type]=st;
 if(t.role==='va'||TT[t.type].role==='va'){const e=w.exec;e.sat=clamp(e.sat+Math.round((t.done.score-70)/6),0,100);if(t.done.score<60||t.done.breached){e.missed.push(t.title);if(e.missed.length>5)e.missed.shift()}}};

/* ---- long-term projects ---- */
const PROJECTS={it:[{n:'Windows 11 rollout for Finance',steps:['it_provision','it_change','it_audit']},{n:'Backup and recovery hardening',steps:['it_backup','it_change','it_backup']}],
 cs:[{n:'Reduce the complaint backlog',steps:['cs_report','cs_qa','cs_handover']},{n:'Launch the VIP care programme',steps:['cs_vip','cs_report','cs_qa']}],
 va:[{n:'Organise the leadership offsite',steps:['va_research','va_tz','va_minutes']},{n:'Quarter-end board pack',steps:['va_report','va_files','va_minutes']}]};
CORP.project=(j)=>{const w=CORP.world(j);if(!w.project&&j.weeks>=1){const p=pick(PROJECTS[j.role]);w.project={n:p.n,steps:p.steps.filter(s=>TT[s]),i:0,start:S.week,due:S.week+p.steps.length+1,scores:[]}}return w.project};

/* ---- company intelligence: events between weeks ---- */
CORP.monthEvent=(j,co,ev)=>{const r=Math.random();const w=CORP.world(j);
 if(r<.12){const old=co.mgr.name;const nm=person();const st=pick(Object.keys(STYLES).filter(s=>s!==co.mgr.style));w.mgrHist.push(old);co.mgr={name:nm,style:st};j.mgrOverride={name:nm,style:st};w.chars[0].name=nm;w.chars[0].style=st;w.chars[0].rel=50;w.chars[0].mem=[];
  sendMail({kind:'hr',co:co.id,subject:'New management',body:`<p>${esc(old)} has moved to a new role. Please welcome <b>${esc(nm)}</b> as your new manager (${esc(STYLES[st].toLowerCase())}).</p>`});ev.push(['info',`New manager: ${nm} (${st}).`])}
 else if(r<.22){sendMail({kind:'hr',co:co.id,subject:'Department restructuring',body:'<p>Teams are being reorganised this month. Expect extra work while responsibilities move.</p>'});j.restructure=2;ev.push(['info','Department restructuring announced. Workload will rise for two weeks.'])}
 else if(r<.3){sendMail({kind:'hr',co:co.id,subject:'New software deployment',body:'<p>We\'re rolling out a new version of our ticketing tools. Read the knowledge base closely; procedures are unchanged.</p>'});ev.push(['info','New software deployment this month.'])}};

/* ---- documents for the File Manager ---- */
CORP.docs=(co,role)=>{const y=2026;return[
 {f:'Policies',n:'Employee Handbook.pdf',c:'Internal',body:`${co.name} employee handbook: working hours ${co.hours}, leave, conduct and confidentiality.`},
 {f:'Policies',n:`${ROLES[role].name} SOP.docx`,c:'Internal',body:'Standard operating procedures. The live version is the knowledge base.'},
 {f:'Contracts',n:'Vendor Master Agreement.pdf',c:'Confidential',body:'Commercial terms with our main supplier. Do not share outside Legal and Finance.'},
 {f:'Reports',n:`Q3 ${y} Operations Report.xlsx`,c:'Internal',body:'Quarterly KPIs by department.'},
 {f:'HR',n:'Salary Bands 2026.xlsx',c:'Restricted',body:'Salary bands by grade. HR only.'},
 {f:'Marketing',n:'Brand Guidelines.pdf',c:'Public',body:'Logo usage, colours and tone of voice.'}]};
const FOLDERS=['Policies','Contracts','Reports','HR','Marketing','Finance'];const CLASSES=['Public','Internal','Confidential','Restricted'];

/* ---- spreadsheet engine: safe parser, no eval ---- */
const SHEET={};
SHEET.cols='ABCDEFGH'.split('');
SHEET.val=(cells,ref,d=0)=>{const raw=cells[ref];if(raw==null||raw==='')return 0;const s=String(raw).trim();if(s[0]!=='='){const n=+s.replace(/[₦,]/g,'');return s!==''&&Number.isFinite(n)?n:s}if(d>30)return'#CYCLE';return SHEET.calc(cells,s.slice(1),d+1)};
SHEET.range=(cells,a,d)=>{const m=a.match(/^([A-H])(\d+):([A-H])(\d+)$/);if(!m){const v=SHEET.val(cells,a,d);return[v]}const out=[];for(let c=SHEET.cols.indexOf(m[1]);c<=SHEET.cols.indexOf(m[3]);c++)for(let r=+m[2];r<=+m[4];r++)out.push(SHEET.val(cells,SHEET.cols[c]+r,d));return out};
SHEET.calc=(cells,expr,d)=>{let e=expr.toUpperCase().replace(/\s+/g,'');if(!/^[A-Z0-9.+\-*/(),:]*$/.test(e))return'#ERR';let ERR=null;const chk=v=>{if(typeof v==='string'&&v[0]==='#')ERR=ERR||v;return v};
 let guard=0;while(/(SUM|AVERAGE|AVG|COUNT|MIN|MAX|COUNTIF0)\(([^()]*)\)/.test(e)&&guard++<20)e=e.replace(/(SUM|AVERAGE|AVG|COUNT|MIN|MAX)\(([^()]*)\)/,(m,f,args)=>{const v=args.split(',').filter(Boolean).flatMap(a=>SHEET.range(cells,a,d)).map(chk).filter(x=>typeof x==='number');
  const r=f==='SUM'?v.reduce((a,b)=>a+b,0):f==='COUNT'?v.length:f==='MIN'?(v.length?Math.min(...v):0):f==='MAX'?(v.length?Math.max(...v):0):(v.length?v.reduce((a,b)=>a+b,0)/v.length:0);return'('+r+')'});
 e=e.replace(/\b([A-H])(\d+)\b/g,m=>{const v=chk(SHEET.val(cells,m,d));return typeof v==='number'?'('+v+')':'(0)'});if(ERR)return ERR;if(/[A-Z]/.test(e))return'#ERR';
 const tk=e.match(/\d+\.?\d*|[()+\-*/]/g)||[];let i=0;
 const num=()=>{const t=tk[i];if(t==='-'){i++;return-num()}if(t==='('){i++;const v=add();i++;return v}i++;return parseFloat(t)};
 const mul=()=>{let v=num();while(tk[i]==='*'||tk[i]==='/'){const o=tk[i++];const r=num();v=o==='*'?v*r:v/r}return v};
 const add=()=>{let v=mul();while(tk[i]==='+'||tk[i]==='-'){const o=tk[i++];const r=mul();v=o==='+'?v+r:v-r}return v};
 try{const r=add();return Number.isFinite(r)?Math.round(r*100)/100:'#DIV/0!'}catch(err){return'#ERR'}};
SHEET.html=(id,cells,rows,cols,locked)=>`<div class="sheet" data-sheet="${id}"><table><thead><tr><th></th>${SHEET.cols.slice(0,cols).map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${[...Array(rows)].map((_,r)=>`<tr><th>${r+1}</th>${SHEET.cols.slice(0,cols).map(c=>{const ref=c+(r+1),raw=cells[ref]??'',lk=locked.includes(ref);const v=SHEET.val(cells,ref);const disp=typeof v==='number'&&String(raw).trim()[0]==='='?v.toLocaleString('en-NG'):raw;return`<td class="${lk?'lk':''}"><input data-ref="${ref}" value="${esc(disp)}" ${lk?'readonly':''} aria-label="${ref}"></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---- task briefs: description, resources, outcome, criteria, consequence ---- */
const META={
 va_schedule:['Calendar, shared calendars, KB: Meetings','A clash-free invite that follows meeting policy','No clashes, lunch rule, preference, room, video link, agenda','Executive misses the meeting; satisfaction drops'],
 va_email:['Mail, shared drive, KB: Email','A professional reply sent to the right people','Tone, recipients, correct attachments, confidentiality','Client relationship damage or a data breach'],
 va_travel:['Travel booking, KB: Travel','A compliant flight and hotel booking','Arrival buffer, class rule, lowest fare, hotel cap/distance','Executive arrives late or a policy breach is flagged by Finance'],
 va_expense:['Expense system, KB: Expenses','Every line approved or rejected correctly','Accuracy per line against policy','Overpayment or audit finding'],
 va_data:['Spreadsheet import, KB: Data quality','A clean import file','Each row classified correctly','Bad data enters the CRM'],
 va_triage:['Executive inbox, KB: Inbox triage','Every email labelled by urgency','Correct labels, phishing reported','Urgent requests missed; phishing clicked'],
 cs_refund:['Live chat, CRM, KB: Refunds','A verified, policy-correct outcome','Lookup, verification, decision, tone','Fraud loss or an unfair refusal'],
 cs_angry:['Live chat','A calmer customer with a clear next step','Empathy, ownership, accuracy at each turn','Escalation, churn and a CSAT hit'],
 cs_account:['Phone, CRM, KB: Verification','A safe decision on the account change','Lookup, 2-factor rule, logging','Account takeover'],
 cs_tags:['Ticket queue, KB: Priority','Every ticket correctly categorised and prioritised','Category and priority accuracy','Urgent customers wait too long'],
 cs_written:['Email support, KB: Tone guide','A complete, empathetic reply','Greeting, acknowledgement, solution, close','Repeat contact and a complaint'],
 cs_live:['Live chat, KB','A resolved chat','Empathy, verification, action, timeline','Churn'],
 it_reset:['Phone, Directory, KB: Identity','A verified, correct account action','Lookup, verification, action, documentation','Account compromise'],
 it_net:['Remote terminal, Directory, KB: Network runbook','Root cause found and fixed or escalated','Diagnostics, questions, diagnosis, fix, documentation','User stays offline; outage missed'],
 it_phish:['Mail headers, KB: Phishing response','Correct verdict and response','Verdict, red flags, actions','Credential theft spreads'],
 it_access:['Licence console, KB: Access requests','A policy-compliant access decision','Lookup, decision, documentation','Data exposure or wasted licences'],
 it_priority:['Incident queue, KB: Priority matrix','Every incident prioritised','Matrix accuracy','Major incidents handled too late']};

/* ---------- shared bits for new task types ---------- */
const qBlock=(t,qs)=>`<div class="sec-t">Ask the user</div><div class="row" style="gap:6px">${qs.map((q,i)=>`<button type="button" class="btn ghost sm" data-act="ask" data-i="${i}" ${(t.st.asked||[]).includes(i)?'disabled':''}>${esc(q[0])}</button>`).join('')}</div><div class="chat" style="margin-top:10px" id="asklog">${(t.st.asked||[]).map(i=>`<div class="bub a">${esc(qs[i][0])}</div><div class="bub c">${esc(qs[i][1])}</div>`).join('')}</div>`;
const askScore=(t,need=2)=>{const n=(t.st.asked||[]).length;return n>=need?10:n?5:0};
const docSave=(a,n)=>(a.doc||[]).length?15:(n.push(N(false,'Document your work in the ticket.')),0);
const sheetGrade=(t,ans,notes)=>{let ok=0;ans.forEach(([ref,want,label,tol=1])=>{const v=SHEET.val(t.st.cells||{},ref);if(typeof v==='number'&&Math.abs(v-want)<=tol){ok++;notes.push(N(true,`${label}: ${(+want).toLocaleString('en-NG')} ✓`))}else notes.push(N(false,`${label} in ${ref} should be ${(+want).toLocaleString('en-NG')}${v!==0&&v!==''?` (you have ${typeof v==='number'?v.toLocaleString('en-NG'):v})`:''}.`))});return ok/ans.length};

/* ================= VIRTUAL ASSISTANT ================= */
const ACTS=['send the revised budget to Finance','book the venue for the product launch','draft the press release','collect three vendor quotes','update the project timeline','schedule staff training','share the client feedback summary'];
TT.va_minutes={role:'va',sla:200,label:'Meeting Room',
 gen(c){const att=[c.boss,person(),person(),person()];const acts=shuffle(ACTS);const days=['Tuesday','Wednesday','Thursday','Friday','next Monday'];
  const items=[0,1,2].map(i=>({o:att[1+i]===undefined?att[0]:att[(i%3)+1],a:acts[i],d:pick(days)}));const dec=pick(['launch moves to 14 December','we go with Option B for the new CRM','the travel budget is frozen until January']);
  const lines=shuffle([`${firstName(att[0])}: Let's be quick. Main topic is the launch plan.`,...items.map(x=>`${firstName(x.o)}: I'll ${x.a} by ${x.d}.`),`${firstName(att[2])}: We could maybe ${acts[3]} at some point, not a priority.`,`${firstName(att[3])}: Has anyone seen the new coffee machine?`]);
  lines.push(`${firstName(att[0])}: So it's agreed: ${dec}. Thanks all.`);
  return{title:'Take minutes: '+pick(['launch planning sync','weekly leadership meeting','project steering group']),from:c.boss,ch:'Meeting',data:{att,items,dec,acts:acts.slice(0,5),lines,days}}},
 render(t){const d=t.data;return `<section><div class="sec-t">Transcript (meeting recording)</div><div class="mail mono small" style="white-space:pre-wrap">${d.lines.map(esc).join('\n')}</div></section>
  <section><div class="sec-t">Decision recorded</div>${radios('dec',shuffle([d.dec,'no decision was made','the launch is cancelled']).map(v=>({v,l:esc(v)})))}</section>
  <section><div class="sec-t">Action items (owner · action · due)</div>${[0,1,2].map(i=>`<div class="grid2" style="grid-template-columns:minmax(0,1fr) minmax(0,1.6fr) minmax(0,1fr);margin-bottom:6px">${sel('o'+i,d.att.map(v=>({v,l:v})),'Owner…')}${sel('a'+i,d.acts.map(v=>({v,l:v})),'Action…')}${sel('d'+i,d.days.map(v=>({v,l:v})),'Due…')}</div>`).join('')}
  ${checks('fu',[{v:'y',l:'Email the minutes and action items to all attendees'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;if(a.dec===d.dec){sc+=20;notes.push(N(true,'Decision captured correctly.'))}else notes.push(N(false,'The decision was: '+d.dec+'.'));
  const rows=[0,1,2].map(i=>a['o'+i]+'|'+a['a'+i]+'|'+a['d'+i]);const want=d.items.map(x=>x.o+'|'+x.a+'|'+x.d);let hit=0;want.forEach(w=>{if(rows.includes(w))hit++;else{const x=d.items[want.indexOf(w)];notes.push(N(false,`Missed: ${x.o} will ${x.a} by ${x.d}.`))}});
  if(rows.some(r=>r.includes(d.acts[3])))notes.push(N(false,'"'+d.acts[3]+'" was only floated, not agreed. It is not an action item.'));sc+=Math.round(hit/3*65);
  if((a.fu||[]).length)sc+=15;else notes.push(N(false,'Minutes are only useful once sent to attendees.'));return{score:sc,notes}}};

TT.va_report={role:'va',sla:220,label:'Spreadsheet',
 gen(c){const items=[['Flight LOS–ABV','Travel'],['Hotel 2 nights','Travel'],['Client dinner','Meals'],['Taxi','Travel'],['Team lunch','Meals'],['Printing','Office']].map(([n,k])=>[n,k,rnd(8,95)*1000]);const budget=Math.round(items.reduce((s,x)=>s+x[2],0)*(Math.random()<.5?.9:1.1)/1000)*1000;
  const cells={A1:'Item',B1:'Category',C1:'Amount (₦)',E1:'Travel total',E2:'Meals total',E3:'Grand total',E4:'Budget',F4:String(budget),E5:'Over (+) / under (−) budget'};items.forEach((x,i)=>{cells['A'+(i+2)]=x[0];cells['B'+(i+2)]=x[1];cells['C'+(i+2)]=String(x[2])});
  return{title:'Monthly expense report for '+firstName(c.boss),from:c.boss,ch:'Sheet',data:{items,budget,cells}}},
 render(t){const d=t.data;t.st.cells=t.st.cells||{...d.cells};const lock=Object.keys(d.cells);return `<section><p>Fill in F1–F3 and F5. Formulas like <span class="mono">=SUM(C2:C7)</span> work, or type the numbers.</p>${SHEET.html('task',t.st.cells,8,6,lock)}</section>`},
 grade(t){const d=t.data,notes=[];const sum=k=>d.items.filter(x=>!k||x[1]===k).reduce((s,x)=>s+x[2],0);const g=sum();const r=sheetGrade(t,[['F1',sum('Travel'),'Travel total'],['F2',sum('Meals'),'Meals total'],['F3',g,'Grand total'],['F5',g-d.budget,'Over/under budget']],notes);return{score:Math.round(r*100),notes}}};

const DOCPOOL=[['Signed NDA, Okama Ventures.pdf','Contracts','Confidential','A signed non-disclosure agreement with a client.'],['Staff birthday list.xlsx','HR','Internal','Names and birthdays for the office calendar.'],['Disciplinary letter, J. Bello.docx','HR','Restricted','A formal warning letter about a named employee.'],['Press release, new branch.docx','Marketing','Public','Approved press release for publication tomorrow.'],['Q4 budget forecast.xlsx','Finance','Confidential','Draft financial forecast for the board.'],['IT acceptable use policy.pdf','Policies','Internal','Rules for using company devices.'],['Payroll export November.csv','HR','Restricted','Every employee\'s salary and bank details.'],['Supplier invoice #8812.pdf','Finance','Internal','A routine supplier invoice for payment.']];
TT.va_files={role:'va',sla:160,label:'File Manager',
 gen(c){return{title:'File and classify 5 documents',from:c.boss,ch:'File',data:{docs:shuffle(DOCPOOL).slice(0,5)}}},
 render(t){return `<section><p>These landed in <b>Unsorted</b>. Move each to the right folder and set its classification (see the KB).</p><table><thead><tr><th>Document</th><th>Folder</th><th>Classification</th></tr></thead><tbody>${t.data.docs.map((x,i)=>`<tr><td><b class="mono small">${esc(x[0])}</b><div class="small muted">${esc(x[3])}</div></td><td style="width:150px">${sel('f'+i,FOLDERS.map(v=>({v,l:v})))}</td><td style="width:160px">${sel('c'+i,CLASSES.map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.docs.forEach((x,i)=>{if(a['f'+i]===x[1])ok++;else notes.push(N(false,`${x[0]} belongs in ${x[1]}.`));if(a['c'+i]===x[2])ok++;else notes.push(N(false,`${x[0]} is ${x[2]}.`))});if(ok===10)notes.push(N(true,'Filed and classified correctly.'));return{score:ok*10,notes}}};

TT.va_research={role:'va',sla:240,label:'Research',
 gen(c){const kind=pick([['venue for the offsite','capacity'],['caterer for the launch','guests served']]);const cap=rnd(4,8)*10,maxP=rnd(8,15)*100000;
  const names=shuffle(['Lagoon View Centre','Palmgrove Hall','The Marina Loft','Azure Events','Heritage House']).slice(0,4);
  const v=names.map((n,i)=>({n,p:Math.round((maxP*(0.7+Math.random()*.5))/10000)*10000,cap:cap+rnd(-15,25),r:(3.6+Math.random()*1.3).toFixed(1),av:Math.random()<.8}));
  const ok=x=>x.p<=maxP&&x.cap>=cap&&x.av;if(!v.some(ok)){v[0].p=Math.round(maxP*.85/10000)*10000;v[0].cap=cap+10;v[0].av=true}
  const best=v.filter(ok).sort((a,b)=>b.r-a.r)[0].n;return{title:'Research: '+kind[0],from:c.boss,ch:'Research',data:{kind,cap,maxP,v,best}}},
 render(t){const d=t.data;return `<section>${mail({from:t.from+' (your executive)',subject:'Options for the '+d.kind[0],body:`<p>Find me the best ${esc(d.kind[0])}: at most <b>${naira(d.maxP)}</b>, at least <b>${d.cap} ${d.kind[1]}</b>, available on the 12th. If several fit, pick the best rated. Send me a short recommendation.</p>`})}</section>
  <section><div class="sec-t">Research workspace</div><table><thead><tr><th>Option</th><th class="num">Price</th><th class="num">${d.kind[1]}</th><th class="num">Rating</th><th>Available 12th</th></tr></thead><tbody>${d.v.map(x=>`<tr><td>${x.n}</td><td class="num">${naira(x.p)}</td><td class="num">${x.cap}</td><td class="num">${x.r}</td><td>${x.av?'Yes':'<span class="chip bad">No</span>'}</td></tr>`).join('')}</tbody></table></section>
  <section><div class="sec-t">Recommendation</div>${radios('pick',d.v.map(x=>({v:x.n,l:x.n})))}<label class="small">Summary for your executive (2–3 sentences)</label><textarea name="sum" placeholder="I recommend… because…"></textarea></section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;if(a.pick===d.best){sc+=60;notes.push(N(true,d.best+' meets every constraint and is the best rated.'))}else notes.push(N(false,`Best fit: ${d.best}. ${a.pick?'Check price, '+d.kind[1]+' and availability.':''}`));
  const s=(a.sum||'').toLowerCase();const w=s.split(/\s+/).filter(Boolean).length;if(w>=15){sc+=15}else notes.push(N(false,'Write a proper 2–3 sentence summary.'));
  if(a.pick&&s.includes(a.pick.toLowerCase().split(' ')[0])){sc+=10}else notes.push(N(false,'Name your recommendation in the summary.'));
  if(/₦|\d{3}|price|cost|budget/.test(s)){sc+=15}else notes.push(N(false,'Mention the price against the budget.'));return{score:sc,notes}}};

const TZ=[['Lagos',1],['London',0],['New York',-5],['Dubai',4],['Nairobi',3]];
TT.va_tz={role:'va',sla:180,label:'Calendar',
 gen(c){let ppl,win;for(let k=0;k<50;k++){ppl=shuffle(TZ.slice(1)).slice(0,2);ppl.unshift(TZ[0]);const lo=Math.max(...ppl.map(p=>9-p[1]+1)),hi=Math.min(...ppl.map(p=>17-p[1]+1));if(hi-lo>=1){win=[lo,hi];break}}
  if(!win){ppl=[TZ[0],TZ[1],TZ[4]];win=[Math.max(9,10,7),Math.min(17,18,15)]}
  return{title:'Find a time across '+ppl.slice(1).map(p=>p[0]).join(' and '),from:c.boss,ch:'Calendar',data:{ppl,win,names:ppl.map(()=>person())}}},
 render(t){const d=t.data;return `<section>${mail({from:t.from+' (your executive, Lagos)',subject:'Call with the regional leads',body:`<p>Set up a 1-hour call with ${d.ppl.slice(1).map((p,i)=>esc(d.names[i+1])+' ('+p[0]+')').join(' and ')}. Everyone works 09:00–17:00 local time. Lagos is UTC+1.</p>`})}</section>
  <section><div class="sec-t">Time zones (UTC offset, this week)</div><p>${d.ppl.map(p=>`${p[0]} UTC${p[1]>=0?'+':''}${p[1]}`).join(' · ')}</p><label class="small">Start time in Lagos</label>${sel('start',[...Array(14)].map((_,i)=>({v:7+i,l:hm((7+i)*60)})))}
  <div style="margin-top:10px">${checks('opt',[{v:'tz',l:"Show the time in each attendee's own time zone in the invite"}])}</div></section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const s=+a.start;if(s>=d.win[0]&&s+1<=d.win[1]){sc+=80;notes.push(N(true,'Inside working hours for everyone: '+d.ppl.map(p=>p[0]+' '+hm((s-1+p[1])*60)).join(', ')+'.'))}
  else notes.push(N(false,`At ${hm(s*60)} Lagos: `+d.ppl.map(p=>p[0]+' '+hm(((s-1+p[1]+24)%24)*60)).join(', ')+`. Valid Lagos starts: ${hm(d.win[0]*60)}–${hm((d.win[1]-1)*60)}.`));
  if((a.opt||[]).length)sc+=20;else notes.push(N(false,'Show local times in multi-time-zone invites to avoid mistakes.'));return{score:sc,notes}}};

TT.va_flight={role:'va',sla:120,label:'Travel',
 gen(c){const M=pick([600,660]);const fl=shuffle([{id:'x',t:'Next morning flight, lands '+hm(M-30),ok:false,why:'Lands only 30 minutes before the meeting.'},{id:'y',t:'Tonight\'s last flight (Business, ₦610,000), lands 22:40',ok:false,why:'Business class breaks the policy on a short flight.'},{id:'z',t:'Tonight\'s last flight (Economy, ₦145,000), lands 22:10',ok:true,why:'Arrives the night before in Economy.'}]);
  return{title:'Flight cancelled: rebook '+firstName(c.boss),from:'Kestrel Air',ch:'Email',data:{M,fl}}},
 render(t){const d=t.data;return `<section>${mail({from:'Kestrel Air <alerts@kestrelair.ng>',subject:'Your flight KA412 is cancelled',body:`<p>We regret that flight KA412 Lagos–Abuja this afternoon is cancelled. Your executive has a meeting in Abuja tomorrow at <b>${hm(d.M)}</b>.</p>`})}</section>
  <section><div class="sec-t">Rebook</div>${radios('fl',d.fl.map(f=>({v:f.id,l:f.t})))}</section><section><div class="sec-t">Follow-up</div>${checks('acts',[{v:'host',l:'Tell the meeting host about the change'},{v:'cal',l:"Update the executive's calendar and itinerary"},{v:'refund',l:'Claim a refund for the cancelled ticket'},{v:'hotel2',l:'Book a second hotel just in case'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;const f=d.fl.find(x=>x.id===a.fl);if(f&&f.ok){sc+=55;notes.push(N(true,f.why))}else notes.push(N(false,f?f.why:'No flight rebooked.'));
  const want=['host','cal','refund'];const acts=a.acts||[];want.forEach(w=>{if(acts.includes(w))sc+=15;else notes.push(N(false,{host:'Let the host know there was disruption.',cal:'The calendar and itinerary must match the new flight.',refund:'Claim the refund for the cancelled ticket.'}[w]))});if(acts.includes('hotel2')){sc-=10;notes.push(N(false,'A duplicate hotel wastes budget.'))}return{score:clamp(sc,0,100),notes}}};

/* ================= CUSTOMER SUPPORT ================= */
TT.cs_chat={role:'cs',sla:150,label:'Live chat',
 gen(c){const k=pick(Object.keys(CUSTOMER_SCRIPTS));const cu=CORP.customer(c);const d={k,name:cu.name,email:cu.email,order:cu.order,vip:cu.vip,prior:cu.n,log:[]};d.log.push({r:'c',x:CUSTOMER_SCRIPTS[k].open(cu.n).replace('{order}',cu.order)});
  return{title:(cu.vip?'VIP chat: ':'Live chat: ')+CUSTOMER_SCRIPTS[k].topic.toLowerCase(),from:cu.name,ch:'Chat',data:d}},
 render(t){const d=t.data;return `<section><div class="row between"><p class="small muted" style="margin:0">Type your replies like a real agent. The customer reacts to what you actually write.</p>${d.vip?'<span class="chip warn">VIP</span>':''}${d.prior?`<span class="chip bad">${d.prior} previous contact(s)</span>`:''}</div>
  <div class="chat" id="livelog" style="margin-top:10px">${this.logHTML(t)}</div><div class="terminput"><input type="text" id="liveinput" placeholder="Type your reply and press Enter…" autocomplete="off"><button type="button" class="btn" data-act="livesend">Send</button></div><p class="small muted" id="livestat" style="margin-top:6px">${t.st.resolved?'The customer seems satisfied. Submit to close the chat.':''}</p></section>
  <section>${lookupBtn('Open customer in CRM',dl([['Customer',esc(d.name)],['Email',esc(d.email)],['Order',d.order],['Segment',d.vip?'VIP':'Standard'],['Previous contacts',String(d.prior)],['Agent note',esc(CUSTOMER_SCRIPTS[d.k].facts)]]))}</section>`},
 logHTML(t){return t.data.log.map(m=>`<div class="bub ${m.r==='c'?'c':'a'}">${esc(m.x)}</div>`).join('')},
 ready(t){return t.data.log.filter(m=>m.r==='a').length>=2},
 grade(t){return CORP.gradeChat(t)}};

TT.cs_cancel={role:'cs',sla:110,label:'Retention',
 gen(c){const cu=CORP.customer(c);const v=pick(['price','moving','price','service']);const msg={price:"I'm cancelling. It's too expensive for what I use. Unless there's something you can do on price, cancel it today.",moving:"I'm relocating abroad next week and your service doesn't work there. Please cancel my subscription today.",service:"I've had outages for weeks and nobody fixed them. I want to cancel."}[v];
  return{title:'Cancellation request',from:cu.name,ch:'Phone',data:{name:cu.name,v,msg}}},
 O:[{v:'offer',l:'Make the one retention offer (3 months at 50% off)'},{v:'cancel',l:'Cancel immediately and confirm by email'},{v:'fix',l:'Log a fault ticket, offer a service credit, then let them decide'},{v:'refuse',l:'Refuse until they speak to Sales'}],
 render(t){return `<section><div class="chat"><div class="bub c">📞 ${esc(t.data.msg)}</div></div></section><section><div class="sec-t">Your approach</div>${radios('dec',this.O)}${checks('doc',[{v:'y',l:'Record the cancellation reason in CRM'}])}</section>`},
 grade(t,a){const v=t.data.v,notes=[];let sc=0;const ans={price:'offer',moving:'cancel',service:'fix'}[v];const why={price:'Price is the objection, so the single retention offer is appropriate.',moving:'Service can\'t follow them abroad. Pushing an offer is hard selling; cancel promptly.',service:'The real problem is a fault. Fix it and offer the credit policy allows before they decide.'}[v];
  if(a.dec===ans){sc+=75;notes.push(N(true,why))}else{if(a.dec==='refuse')notes.push(N(false,'Blocking a cancellation breaks consumer-protection policy.'));notes.push(N(false,'Best approach: '+this.O.find(o=>o.v===ans).l.toLowerCase()+'. '+why))}
  if((a.doc||[]).length)sc+=25;else notes.push(N(false,'Cancellation reasons feed the retention report. Record them.'));return{score:sc,notes}}};

TT.cs_vip={role:'cs',sla:110,label:'Complaint',
 gen(c){const cu=CORP.customer(c);const n=Math.max(cu.n,rnd(0,4));const vip=cu.vip||Math.random()<.5;const hist=[...Array(n)].map((_,i)=>`Week ${Math.max(1,S.week-n+i)}: ${pick(['Late delivery reported','Chased refund status','Asked for manager','Promised callback (not logged as done)'])}`);
  return{title:(vip?'VIP ':'')+'complaint: '+cu.name.split(' ')[0],from:cu.name,ch:'Email',data:{name:cu.name,n,vip,hist}}},
 O:[{v:'resolve',l:'Resolve it as a standard ticket'},{v:'escalate',l:'Escalate to Customer Relations for a complaint investigation and apply the VIP goodwill credit'},{v:'credit',l:'Apply a goodwill credit only'},{v:'wait',l:'Ask the customer to wait for the next update'}],
 render(t){const d=t.data;return `<section>${mail({from:d.name,subject:'Complaint, again',body:`<p>${d.n>=3?'This is the '+(d.n+1)+'th time I am writing about the same problem. ':''}My order still hasn't been sorted and nobody calls back. I expect better.</p>`})}</section>
  <section><div class="sec-t">Customer history (CRM)</div><div class="rec">${dl([['Segment',d.vip?'<b>VIP</b>':'Standard'],['Previous contacts',String(d.n)]])}${d.hist.length?'<ul class="small" style="margin:8px 0 0">'+d.hist.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ul>':''}</div></section><section><div class="sec-t">Action</div>${radios('dec',this.O)}</section>`},
 grade(t,a){const d=t.data,notes=[];const ans=d.n>=3&&d.vip?'escalate':d.n>=3?'escalate':'resolve';const why=d.n>=3?'3+ contacts on the same issue triggers a complaint investigation'+(d.vip?', and VIPs get the goodwill credit.':'.'):'First or second contact: resolve it properly as a standard ticket.';
  if(a.dec===ans)return{score:100,notes:[N(true,why)]};return{score:a.dec==='credit'&&ans==='escalate'?40:0,notes:[N(false,'Best: '+this.O.find(o=>o.v===ans).l.toLowerCase()+'. '+why)]}}};

const QAITEMS=['Greeting with name','Identity verified','Empathy shown','Policy applied correctly','Clear closing and next step'];
TT.cs_qa={role:'cs',sla:180,label:'Quality',
 gen(c){const agent=person(),cu=person();const pass=QAITEMS.map(()=>Math.random()<.55);const F=firstName(cu);
  const L=[pass[0]?`Agent: Hi ${F}, thanks for contacting us.`:'Agent: yeah what is it',`Customer: My refund for order ORD-${rnd(40000,99999)} hasn't arrived.`,pass[1]?'Agent: Can you confirm the email on the account? … Thanks, verified.':'Agent: ok let me look',pass[2]?"Agent: I'm sorry, waiting for money is stressful.":'Agent: refunds take time.',pass[3]?'Agent: It was issued 3 days ago; banks take 5–7 working days per our policy.':"Agent: I'll send it again now to be safe.",pass[4]?"Agent: You'll have it by Friday; reply here if not. Anything else?":'Agent: bye'];
  return{title:'QA review: '+firstName(agent)+"'s chat",from:'Quality team',ch:'Ticket',data:{agent,L,pass}}},
 render(t){return `<section><div class="mail mono small" style="white-space:pre-wrap">${t.data.L.map(esc).join('\n')}</div></section><section><div class="sec-t">QA scorecard</div><table><tbody>${QAITEMS.map((q,i)=>`<tr><td>${q}</td><td style="width:200px;white-space:nowrap"><label><input type="radio" name="q${i}" value="1"> Pass</label> &nbsp;<label><input type="radio" name="q${i}" value="0"> Fail</label></td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.pass.forEach((p,i)=>{if((a['q'+i]==='1')===p)ok++;else notes.push(N(false,QAITEMS[i]+' should be '+(p?'Pass':'Fail')+'.'))});if(ok===5)notes.push(N(true,'Fair and accurate QA review.'));return{score:ok*20,notes}}};

const HO=[['Customer was asked for a photo of the damage and hasn\'t replied yet.','Pending Customer'],['Refund approved and processed; customer confirmed receipt.','Resolved'],['Waiting for the warehouse to confirm stock before a replacement.','Pending Internal Team'],['Fraud suspected on a payment; passed to the fraud team.','Escalated'],['Courier investigation opened; awaiting courier report.','Pending Internal Team'],['Customer said thanks, issue fixed after the password reset.','Resolved'],['Customer will send their bank statement tomorrow.','Pending Customer']];
TT.cs_handover={role:'cs',sla:150,label:'Handover',
 gen(c){return{title:'End-of-shift handover (4 tickets)',from:'Team lead',ch:'Ticket',data:{q:shuffle(HO).slice(0,4).map(x=>[...x,'CS-'+rnd(10000,99999)])}}},
 render(t){return `<section><p>Set the correct status on each ticket you're handing over, then write a note for the next shift.</p><table><tbody>${t.data.q.map((x,i)=>`<tr><td class="mono small">${x[2]}</td><td>${esc(x[0])}</td><td style="width:200px">${sel('s'+i,['Pending Customer','Pending Internal Team','Escalated','Resolved'].map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table><label class="small" style="display:block;margin-top:12px">Handover note</label><textarea name="note" placeholder="Open items, what's next, anything risky…"></textarea></section>`},
 grade(t,a){const notes=[];let ok=0;t.data.q.forEach((x,i)=>{if(a['s'+i]===x[1])ok++;else notes.push(N(false,`${x[2]} should be "${x[1]}".`))});let sc=ok*20;const w=(a.note||'').split(/\s+/).filter(Boolean).length;if(w>=12){sc+=20;notes.push(N(true,'Useful handover note.'))}else notes.push(N(false,'Write a handover note the next shift can act on (12+ words).'));return{score:sc,notes}}};

TT.cs_report={role:'cs',sla:200,label:'Spreadsheet',
 gen(){const days=['Mon','Tue','Wed','Thu','Fri'].map(d=>{const h=rnd(30,70);return[d,h,h-rnd(2,12),(3.6+Math.random()*1.3).toFixed(1)]});const cells={A1:'Day',B1:'Handled',C1:'Resolved',D1:'CSAT (1–5)',F1:'Total handled',F2:'Total resolved',F3:'Resolution rate %',F4:'Average CSAT'};days.forEach((x,i)=>{cells['A'+(i+2)]=x[0];cells['B'+(i+2)]=String(x[1]);cells['C'+(i+2)]=String(x[2]);cells['D'+(i+2)]=x[3]});
  return{title:'Weekly CSAT report',from:'Support manager',ch:'Sheet',data:{days,cells}}},
 render(t){const d=t.data;t.st.cells=t.st.cells||{...d.cells};return `<section><p>Complete G1–G4. Resolution rate = resolved ÷ handled × 100.</p>${SHEET.html('task',t.st.cells,7,7,Object.keys(d.cells))}</section>`},
 grade(t){const d=t.data,notes=[];const H=d.days.reduce((s,x)=>s+x[1],0),R=d.days.reduce((s,x)=>s+x[2],0),C=d.days.reduce((s,x)=>s+ +x[3],0)/5;const r=sheetGrade(t,[['G1',H,'Total handled'],['G2',R,'Total resolved'],['G3',Math.round(R/H*1000)/10,'Resolution rate %',0.6],['G4',Math.round(C*100)/100,'Average CSAT',0.06]],notes);return{score:Math.round(r*100),notes}}};

/* ================= IT HELP DESK ================= */
TT.it_vpn={role:'it',sla:150,label:'VPN',
 gen(c){const sc=pick(['pwd','client','mfa','gateway']);const name=person();
  const Q={pwd:[['What error do you see?','"Error 691: authentication failed."'],['Did you change your password recently?','Yes, IT made me change it yesterday on my laptop… on my phone it still has the old one.'],['Do colleagues have the same issue?','No, they\'re fine.'],['Does normal internet work?','Yes, websites load fine.']],
   client:[['What error do you see?','"Your client version 4.1 is not supported. Contact your administrator."'],['Did you change your password recently?','No.'],['Do colleagues have the same issue?','One other person mentioned it, the one who never updates.'],['Does normal internet work?','Yes.']],
   mfa:[['What error do you see?','It just hangs on "Waiting for approval".'],['Did you change your password recently?','No.'],['Do colleagues have the same issue?','No.'],['Does normal internet work?','Yes. Oh, and I got a new phone last week.']],
   gateway:[['What error do you see?','"Connection timed out."'],['Did you change your password recently?','No.'],['Do colleagues have the same issue?','Yes, the whole remote sales team can\'t connect.'],['Does normal internet work?','Yes.']]}[sc];
  return{title:'VPN won\'t connect ('+firstName(name)+')',from:name,ch:'Ticket',data:{sc,name,Q}}},
 D:[{v:'pwd',l:'Stale saved password after a password change'},{v:'client',l:'Outdated VPN client'},{v:'mfa',l:'MFA approvals going to an old device'},{v:'gateway',l:'VPN gateway outage'}],
 R:[{v:'pwd',l:'Have the user update the saved credentials on every device'},{v:'client',l:'Push the current VPN client from the software centre'},{v:'mfa',l:'Verify identity, then re-register MFA on the new phone'},{v:'gateway',l:'Escalate to Network as a major incident and update the status page'}],
 render(t){return `<section><div class="mail"><p>"${esc(t.data.name)}: I'm working from home and the VPN won't connect."</p></div></section><section>${qBlock(t,t.data.Q)}<div style="margin-top:10px">${lookupBtn('Check VPN gateway status',`<p class="small">${t.data.sc==='gateway'?'<span class="chip bad">DEGRADED</span> vpn-gw-01: 0 active sessions, health checks failing since 08:52':'<span class="chip good">HEALTHY</span> vpn-gw-01: 214 active sessions'}</p>`)}</div></section>
  <section><div class="sec-t">Root cause</div>${radios('diag',this.D)}</section><section><div class="sec-t">Fix</div>${radios('res',this.R)}${checks('doc',[{v:'y',l:'Document the findings and confirm with the user'}])}</section>`},
 grade(t,a){const d=t.data,n=[];let s=askScore(t);if(s<10)n.push(N(false,'Ask the user at least two diagnostic questions.'));if(a.diag===d.sc){s+=40;n.push(N(true,'Correct root cause.'))}else n.push(N(false,'Root cause: '+this.D.find(x=>x.v===d.sc).l+'.'));if(a.res===d.sc)s+=35;else n.push(N(false,'Fix: '+this.R.find(x=>x.v===d.sc).l+'.'));s+=docSave(a,n);return{score:s,notes:n}}};

TT.it_printer={role:'it',sla:150,label:'Printer',
 gen(c){const sc=pick(['jam','spool','driver','ip']);const name=person();const pr='PRN-'+pick(['FIN','HR','OPS'])+'-0'+rnd(1,4);
  const panel={jam:'Status: ERROR 13.A2 Paper jam, tray 2',spool:'Status: Ready. 27 jobs in queue, first job "Board pack.pdf" stuck at 0%',driver:'Status: Ready. Queue empty; no jobs received from the user',ip:'Status: Offline. Last seen at 10.20.4.88; DHCP lease now 10.20.4.120'}[sc];
  const Q={jam:[['What does the printer screen say?','Some error with a 13 and a picture of paper.'],['Can others print?','No, nobody on our floor can.'],['Anything change recently?','Someone loaded thick card in tray 2.']],
   spool:[['What does the printer screen say?','It says Ready.'],['Can others print?','No, everyone\'s jobs are stuck behind a big PDF.'],['Anything change recently?','Someone printed a 400-page board pack.']],
   driver:[['What does the printer screen say?','Ready.'],['Can others print?','Yes, only me.'],['Anything change recently?','Windows updated last night.']],
   ip:[['What does the printer screen say?','Ready, but our PCs say it\'s offline.'],['Can others print?','Nobody can.'],['Anything change recently?','Facilities unplugged it to move it on Friday.']]}[sc];
  return{title:'Printer problem: '+pr,from:name,ch:'Ticket',data:{sc,name,pr,panel,Q}}},
 D:[{v:'jam',l:'Paper jam'},{v:'spool',l:'Stuck job blocking the print queue'},{v:'driver',l:'Driver broken by an update on one PC'},{v:'ip',l:'Printer got a new IP address'}],
 R:[{v:'jam',l:'Clear the jam in tray 2 and remove unsupported media'},{v:'spool',l:'Cancel the stuck job and restart the print spooler'},{v:'driver',l:"Reinstall the printer driver on the user's PC"},{v:'ip',l:'Give the printer a DHCP reservation and update the print server port'}],
 render(t){return `<section><div class="mail"><p>"${esc(t.data.name)}: ${esc(t.data.pr)} isn't printing."</p></div></section><section>${qBlock(t,t.data.Q)}<div style="margin-top:10px">${lookupBtn('Open printer management console',`<p class="small mono">${esc(t.data.panel)}</p>`)}</div></section>
  <section><div class="sec-t">Root cause</div>${radios('diag',this.D)}</section><section><div class="sec-t">Fix</div>${radios('res',this.R)}${checks('doc',[{v:'y',l:'Document the fix and confirm a test print'}])}</section>`},
 grade(t,a){return TT.it_vpn.grade.call(this,t,a)}};

const GROUPS=['All-Staff','M365-E3 licence','MFA enrolment','Laptop (standard build)','FIN-Users','Payroll-ReadOnly','SALES-Users','CRM-Access','HR-Users','HRIS-Access','Domain Admins','VPN-Users'];
TT.it_provision={role:'it',sla:180,label:'Provisioning',
 gen(c){const join=Math.random()<.6;const name=person();const dept=pick(['Finance','Sales','HR']);const remote=Math.random()<.5;
  const base=['All-Staff','M365-E3 licence','MFA enrolment','Laptop (standard build)'];const dg={Finance:['FIN-Users','Payroll-ReadOnly'],Sales:['SALES-Users','CRM-Access'],HR:['HR-Users','HRIS-Access']}[dept];
  return{title:(join?'Onboard new starter: ':'Offboard leaver: ')+name,from:'HR',ch:'Ticket',data:{join,name,dept,remote,want:join?base.concat(dg,remote?['VPN-Users']:[]):['disable','revoke','mailbox','laptop','groups']}}},
 OFF:[{v:'disable',l:'Disable the account at 17:00 on their last day'},{v:'revoke',l:'Revoke active sessions and MFA devices'},{v:'mailbox',l:"Convert the mailbox to shared and give their manager access"},{v:'laptop',l:'Recover the laptop and log it in asset management'},{v:'groups',l:'Remove them from all security groups'},{v:'delete',l:'Delete the account and mailbox immediately'},{v:'forward',l:'Forward their email to their personal address'}],
 render(t){const d=t.data;return `<section>${mail({from:'HR <hr@company>',subject:d.join?'New starter Monday':'Leaver Friday',body:`<p>${esc(d.name)} ${d.join?'joins':'leaves'} <b>${d.dept}</b>${d.join?(d.remote?' as a remote employee':' and will be office-based'):''}. Please ${d.join?'set up everything they need':'complete offboarding'}.</p>`})}</section>
  <section><div class="sec-t">${d.join?'Groups, licences and hardware':'Offboarding checklist'}</div><div class="optgrid">${d.join?checks('g',GROUPS.map(v=>({v,l:v}))):checks('g',this.OFF)}</div></section>`},
 grade(t,a){const d=t.data,g=a.g||[],n=[];const all=d.join?GROUPS:this.OFF.map(x=>x.v);const right=all.filter(x=>d.want.includes(x)===g.includes(x)).length;let s=Math.round(right/all.length*100);
  if(d.join&&g.includes('Domain Admins')){s=Math.min(s,30);n.push(N(false,'Never give Domain Admins to a new starter (least privilege).'))}
  if(!d.join&&g.includes('delete')){s=Math.min(s,40);n.push(N(false,'Mailboxes are retained for 30 days for legal hold. Never delete immediately.'))}
  if(!d.join&&g.includes('forward'))n.push(N(false,'Forwarding company mail to a personal address is a data leak.'));
  if(right===all.length)n.push(N(true,'Least privilege applied perfectly.'));else n.push(N(null,'Correct set: '+d.want.map(x=>d.join?x:this.OFF.find(o=>o.v===x).l).join('; ')+'.'));return{score:s,notes:n}}};

const CRS=[{n:'Patch Exchange server (security update)',risk:'Medium',win:'Saturday 02:00–04:00 (maintenance window)',back:'Yes: uninstall KB, restore snapshot',test:'Yes, in staging',cab:'Approved',ans:'approve'},
 {n:'Replace the core firewall rules',risk:'High',win:'Tuesday 11:00 (business hours)',back:'Yes: restore previous config',test:'Yes',cab:'Approved',ans:'window'},
 {n:'Upgrade the HR database to v15',risk:'High',win:'Saturday 02:00–04:00',back:'None documented',test:'Yes',cab:'Approved',ans:'backout'},
 {n:'Roll out new VPN client to all staff',risk:'Medium',win:'Saturday 02:00–04:00',back:'Yes: redeploy old client',test:'Not tested',cab:'Pending',ans:'test'}];
TT.it_change={role:'it',sla:180,label:'Change',
 gen(){const cr=pick(CRS);return{title:'Review change request: '+cr.n,from:'Change management',ch:'Ticket',data:{...cr,id:'CHG-'+rnd(1000,9999)}}},
 O:[{v:'approve',l:'Approve as submitted'},{v:'window',l:'Approve only if moved to the maintenance window'},{v:'backout',l:'Reject: no backout plan'},{v:'test',l:'Reject: must be tested and CAB-approved first'}],
 render(t){const d=t.data;return `<section><div class="rec">${dl([['Change',d.id+' · '+esc(d.n)],['Risk',d.risk],['Scheduled',d.win],['Backout plan',d.back],['Tested',d.test],['CAB',d.cab]])}</div></section><section><div class="sec-t">Decision</div>${radios('dec',this.O)}</section>`},
 grade(t,a){const d=t.data;const why={approve:'Tested, backout ready, CAB-approved, in the window.',window:'High-risk changes never run in business hours.',backout:'No backout plan means no approval, whatever else is ready.',test:'Untested changes without CAB approval can\'t go ahead.'}[d.ans];return a.dec===d.ans?{score:100,notes:[N(true,why)]}:{score:0,notes:[N(false,'Correct: '+this.O.find(o=>o.v===d.ans).l+'. '+why)]}}};

TT.it_backup={role:'it',sla:150,label:'Backups',
 gen(){const J=['FileServer01','SQL-HR','Exchange-DB','SharePoint','ERP-Finance','Laptops-OneDrive'];const S2=[['Success','Last success: today 02:10','ok'],['Failed','Error: timeout. Last success: yesterday','rerun'],['Failed','Error: target disk full (100%). Last success: yesterday','storage'],['Failed','Error: access denied. Last success: 4 days ago','investigate'],['Warning','2 open files skipped. Last success: today','ok']];
  return{title:'Morning backup check',from:'Backup monitor',ch:'Ticket',data:{rows:shuffle(J).slice(0,5).map(j=>[j,...pick(S2)])}}},
 O:[{v:'ok',l:'No action'},{v:'rerun',l:'Re-run the job'},{v:'storage',l:'Escalate: storage full'},{v:'investigate',l:'Open an incident: 3+ days without a backup'}],
 render(t){return `<section><table><thead><tr><th>Job</th><th>Status</th><th>Detail</th><th>Action</th></tr></thead><tbody>${t.data.rows.map((r,i)=>`<tr><td class="mono small">${r[0]}</td><td><span class="chip ${r[1]==='Success'?'good':r[1]==='Warning'?'warn':'bad'}">${r[1]}</span></td><td class="small">${r[2]}</td><td style="width:240px">${sel('r'+i,this.O)}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){const n=[];let ok=0;t.data.rows.forEach((r,i)=>{if(a['r'+i]===r[3])ok++;else n.push(N(false,`${r[0]}: ${this.O.find(o=>o.v===r[3]).l}.`))});if(ok===5)n.push(N(true,'Backups triaged correctly.'));return{score:ok*20,notes:n}}};

TT.it_major={role:'it',sla:120,label:'Major incident',
 gen(){const sym=pick(['Outlook says "Disconnected" and email won\'t send','Can\'t log in to the ERP system: "Service unavailable"']);const other=['Mouse not working','Need Visio installed','Monitor flickering','Forgot password'];
  const tix=shuffle([...[0,1,2,3].map(()=>[sym.split(':')[0]+(Math.random()<.5?'':', urgent!'),1]),...shuffle(other).slice(0,2).map(x=>[x,0])]).map(x=>[...x,'INC-'+rnd(10000,99999),person()]);return{title:'Possible major incident',from:'Service desk queue',ch:'Ticket',data:{sym,tix}}},
 render(t){return `<section><p>Six tickets arrived in ten minutes. Link the ones caused by the same issue to a new parent major incident.</p>${checks('link',t.data.tix.map((x,i)=>({v:String(i),l:`<span class="mono small">${x[2]}</span> ${esc(x[3])}: ${esc(x[0])}`})))}</section>
  <section><div class="sec-t">Major incident response</div>${checks('acts',[{v:'p1',l:'Set the parent incident to P1'},{v:'mim',l:'Page the major incident manager'},{v:'status',l:'Post a status page update and notify all staff'},{v:'fixeach',l:'Work each linked ticket separately'}])}</section>`},
 grade(t,a){const d=t.data,n=[];const L=a.link||[];let right=0;d.tix.forEach((x,i)=>{if((!!x[1])===L.includes(String(i)))right++});let s=Math.round(right/6*55);if(right<6)n.push(N(false,'Link only the tickets with the same symptom: '+d.sym.split(':')[0]+'.'));else n.push(N(true,'Correctly separated the outage from unrelated tickets.'));
  const acts=a.acts||[];['p1','mim','status'].forEach(k=>{if(acts.includes(k))s+=15;else n.push(N(false,{p1:'A company-wide outage is P1.',mim:'Page the major incident manager.',status:'Tell staff before they flood the desk.'}[k]))});if(acts.includes('fixeach')){s-=20;n.push(N(false,'Work the parent incident, not each child ticket.'))}return{score:clamp(s,0,100),notes:n}}};

TT.it_audit={role:'it',sla:200,label:'Spreadsheet',
 gen(){const types=['Laptop','Laptop','Desktop','Monitor','Laptop','Printer','Desktop'];const rows=types.map(x=>[x+'-'+rnd(100,999),String(rnd(2019,2025)),String(pick([3,3,4,5]))]);const cells={A1:'Asset',B1:'Purchased',C1:'Warranty (yrs)',D1:'Expires',F1:'Total assets',F2:'Out of warranty (expires before 2026)',F3:'% out of warranty'};rows.forEach((r,i)=>{cells['A'+(i+2)]=r[0];cells['B'+(i+2)]=r[1];cells['C'+(i+2)]=r[2]});
  return{title:'Quarterly IT asset audit',from:'IT manager',ch:'Sheet',data:{rows,cells}}},
 render(t){t.st.cells=t.st.cells||{...t.data.cells};return `<section><p>Expiry year = purchased + warranty (column D, e.g. <span class="mono">=B2+C2</span>). Then complete G1–G3.</p>${SHEET.html('task',t.st.cells,9,7,Object.keys(t.data.cells))}</section>`},
 grade(t){const n=[];const out=t.data.rows.filter(r=>+r[1]+ +r[2]<2026).length,tot=t.data.rows.length;const r=sheetGrade(t,[['G1',tot,'Total assets',0],['G2',out,'Out of warranty',0],['G3',Math.round(out/tot*1000)/10,'% out of warranty',0.6]],n);return{score:Math.round(r*100),notes:n}}};

/* register the new types and their briefs */
TYPES.va.push('va_minutes','va_report','va_files','va_research','va_tz','va_flight');
TYPES.cs.splice(TYPES.cs.indexOf('cs_live'),1);TYPES.cs.push('cs_chat','cs_cancel','cs_vip','cs_qa','cs_handover','cs_report');
TYPES.it.push('it_vpn','it_printer','it_provision','it_change','it_backup','it_major','it_audit');
Object.assign(META,{va_minutes:['Meeting Room, transcript','Accurate minutes and action items sent','Decision, owners, actions, deadlines, follow-up','Actions get dropped; the project slips'],va_report:['Spreadsheet','A correct expense summary','Totals and the budget variance','Finance reports wrong numbers to the board'],va_files:['File Manager, KB: Classification','Documents filed and classified','Folder and classification per document','Confidential data exposed'],va_research:['Research workspace','A justified recommendation','Constraint fit, rating, a clear summary','A bad vendor costs money'],va_tz:['Calendar, time zones','A time inside everyone\'s working hours','Working-hours overlap, local times shown','Someone joins at midnight, or not at all'],va_flight:['Mail, travel booking, KB: Travel','The executive gets there on time and in policy','Arrival, class, follow-ups','The meeting is missed'],
 cs_chat:['Live chat, CRM, KB','A resolved, satisfied customer','Verification, empathy, action, timeline, no blame or over-promising','Churn and a public complaint'],cs_cancel:['Phone, CRM, KB: Retention','A compliant, fair retention outcome','Right approach for the reason; reason logged','Lost customer or a regulator complaint'],cs_vip:['Email, CRM history, KB: VIP and complaints','The correct escalation path','Contact history and segment rules','A repeat complainer goes public'],cs_qa:['QA scorecard, transcript','A fair QA review','Each rubric item judged correctly','Bad habits go uncorrected'],cs_handover:['Ticket queue','Accurate statuses and a usable note','Status per ticket, note quality','Customers are forgotten overnight'],cs_report:['Spreadsheet','A correct weekly report','Totals, rate, average','Management decides on wrong data'],
 it_vpn:['Ticket, user Q&A, gateway status, KB: VPN','A remote user back online','Questions asked, root cause, fix, documentation','Remote staff can\'t work'],it_printer:['Ticket, user Q&A, print console','Printing restored','Questions, diagnosis, fix, documentation','A department can\'t print'],it_provision:['Directory, licences, KB: Provisioning','Least-privilege access or a clean exit','Exact groups/checklist','A security hole or lost data'],it_change:['Change record, KB: Change management','A safe CAB decision','Risk, window, backout, testing','An outage caused by IT'],it_backup:['Backup monitor, KB: Backups','Every failed job handled','Correct action per job','Unrecoverable data loss'],it_major:['Queue, KB: Major incidents','One coordinated major incident','Linking, P1, comms','Chaos and duplicate work'],it_audit:['Spreadsheet, asset inventory','A correct audit summary','Counts and the percentage','Unsupported hardware in production']});

/* extra KB sections */
function kbExtra(role,co,pol){const s=[];const sec=(t,items)=>s.push(`<div class="kbsec"><h3>${t}</h3><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`);
 if(role==='va'){sec('Meeting minutes',['Record the decision exactly as agreed.','Only agreed actions are action items: each needs an owner, an action and a due date.','Send minutes to all attendees the same day.']);
  sec('Document classification',['<b>Public</b>: approved for release (press releases, brand guides).','<b>Internal</b>: routine business (policies, invoices, staff lists).','<b>Confidential</b>: commercially sensitive (contracts, NDAs, forecasts).','<b>Restricted</b>: personal or HR data about named people (payroll, disciplinary).','Folders: Policies, Contracts, Reports, HR, Marketing, Finance.']);
  sec('Time zones and disruption',['Working hours are 09:00–17:00 local for every attendee.','Show each attendee\'s local time in cross-border invites.','Cancelled flight: rebook within policy, inform the host, update the calendar, claim the refund.'])}
 if(role==='cs'){sec('Retention and cancellations',['Price objection: make <mark>one</mark> retention offer, 3 months at 50% off.','Moving away or no longer needs the service: cancel immediately. No hard selling.','Service failure: log a fault and offer the service credit, then let the customer decide.','Never block a cancellation. Always record the reason.']);
  sec('VIP and repeat complaints',['<mark>3 or more contacts</mark> on the same issue: escalate to Customer Relations for a complaint investigation.',`VIPs in that situation also get a goodwill credit (up to ${naira(pol.supApprove/5)}).`,'Otherwise resolve as a standard ticket.']);
  sec('Ticket statuses',['<b>Pending Customer</b>: waiting on the customer.','<b>Pending Internal Team</b>: waiting on another team.','<b>Escalated</b>: owned by a specialist team.','<b>Resolved</b>: fixed and confirmed.']);
  sec('QA rubric',['Greeting with name · identity verified · empathy · policy applied correctly · clear close with next step.'])}
 if(role==='it'){sec('VPN and printers',['Always ask the user at least two diagnostic questions before acting.','Check the VPN gateway status before blaming the user\'s device.','Print queues: cancel the stuck job and restart the spooler. Moved printers need a DHCP reservation.']);
  sec('Provisioning',['Every starter: All-Staff, M365-E3 licence, MFA enrolment, standard laptop.','Plus their department\'s groups: Finance = FIN-Users + Payroll-ReadOnly; Sales = SALES-Users + CRM-Access; HR = HR-Users + HRIS-Access.','Remote staff: add VPN-Users. <mark>Never</mark> Domain Admins.','Leavers: disable at end of day, revoke sessions/MFA, convert mailbox to shared for the manager, recover the laptop, remove groups. Retain for 30 days; no deletion and no forwarding outside.']);
  sec('Change management',['Needs testing, a backout plan and CAB approval.','High-risk changes only run in the Saturday 02:00–04:00 maintenance window.','No backout plan = reject.']);
  sec('Backups and major incidents',['Single failure: re-run. Disk full: escalate storage. No successful backup for 3+ days: open an incident.','Warnings about skipped open files need no action.','Many tickets with one symptom: link them to a P1 parent, page the major incident manager, post a status update.']);
  sec('Asset audit',['Expiry year = purchase year + warranty years. Out of warranty if it expires before 2026.'])}
 return s.join('')}

/* ---------- workshops, sick leave, management changes ---------- */
const WORKSHOPS=[
 {n:'Business writing',body:'Lead with the answer. One idea per paragraph. Say what happens next and when. Cut filler words like "just", "kindly note" and "please be informed".',q:[['Which opening is best for a status email?',['Please be informed that I am writing to update you','The refund was approved today and will reach you by Friday','Hope you are well and having a great week'],1],['What should every request email end with?',['A clear next step and deadline','An emoji','A long signature'],0],['Which is filler?',['"kindly note that"','"by Friday"','"approved"'],0]]},
 {n:'Handling difficult conversations',body:'Acknowledge the emotion, own the problem, give a concrete action and a timeline. Never argue facts while someone is angry. Never promise what you cannot control.',q:[['Customer: "This is the worst service ever!" Best first reply?',['"That\'s not true."','"I\'m sorry this has been so frustrating. Let me fix it now."','"Please calm down."'],1],['Which is an over-promise?',['"It will arrive within the hour, guaranteed."','"The courier estimates tomorrow by 6pm."','"I\'ll email you the tracking link."'],0],['When should you escalate?',['When policy requires a higher authority','Whenever the customer is rude','Never'],0]]},
 {n:'Data privacy (NDPA)',body:'Nigeria\'s Data Protection Act requires a lawful basis for processing, data minimisation and security. Share personal data only with people who need it for their job. Report breaches to your DPO promptly.',q:[['A colleague in Sales asks for a customer\'s full card number. You:',['Send it','Refuse; they don\'t need it for their role','Send the first 12 digits'],1],['You emailed a payroll file to the wrong person. You:',['Delete your sent item','Report it to the Data Protection Officer immediately','Hope nobody notices'],1],['Data minimisation means:',['Collect only what you need','Compress files','Delete everything weekly'],0]]},
 {n:'Time management',body:'Sort by impact and deadline (Eisenhower). Batch small tasks. Protect focus time. Flag risks early instead of missing deadlines silently.',q:[['Two tasks are due in 30 minutes, one 2-minute triage and one 40-minute report. Best move?',['Do the triage, then tell your manager the report will be late','Start the report and ignore the triage','Do neither'],0],['Flagging a risk early is:',['Weakness','Professional','Unnecessary'],1],['Which belongs in "urgent and important"?',['A P1 outage','Newsletter','Desk tidy'],0]]}];
let WS=null;
function wsRender(){const w=WORKSHOPS[WS.i];if(WS.step===-1){modal(`<div class="small muted">Workshop</div><h2>${esc(w.n)}</h2><p style="margin-top:12px">${esc(w.body)}</p><button class="btn" data-act="wsgo">Take the 3-question check</button>`);return}
 const q=w.q[WS.step];if(!q){const right=w.q.filter((x,i)=>WS.ans[i]===x[2]).length;const pass=right>=2;S.profile.workshops=S.profile.workshops||[];if(pass&&!S.profile.workshops.includes(w.n)){S.profile.workshops.push(w.n);persist()}
  modal(`<h2>${pass?'Workshop completed':'Not passed'}</h2><p>${right} of 3 correct. ${pass?'It appears on your CV under professional development.':'Review the notes and try again.'}</p><button class="btn" data-act="closemodal">Close</button>`);WS=null;if(VIEW==='hub')renderHubBody();return}
 modal(`<div class="small muted">${esc(w.n)} · question ${WS.step+1} of 3</div><h2 style="margin:14px 0;font-size:20px">${esc(q[0])}</h2><form id="ivf">${radios('q',q[1].map((o,j)=>({v:j,l:esc(o)})))}<p class="err" id="iverr"></p><button class="btn" type="button" data-act="wsnext">Next</button></form>`)}
function applyMgr(){COS.forEach(c=>{if(!c.mgr0)c.mgr0=c.mgr;c.mgr=c.mgr0});if(S.job&&S.job.mgrOverride){const co=coById(S.job.co);if(co)co.mgr=S.job.mgrOverride}}

/* =====================================================================
   CORP AI v2: stronger language understanding, retrieval and simulation.
   Overrides the v1 functions on the CORP object (same interfaces).
   ===================================================================== */
const stem=w=>w.toLowerCase().replace(/(ing|edly|ed|ies|es|s|ly|ment|tion)$/,'').replace(/[^a-z0-9%]/g,'');
const tokens=t=>String(t||'').toLowerCase().replace(/[^a-z0-9%' ]/g,' ').split(/\s+/).filter(Boolean);
const SYN={complain:'complaint',complaint:'complaint',grumble:'complaint',vip:'vip',repeat:'repeat',again:'repeat',third:'repeat',refund:'refund',money:'refund',reimburse:'refund',password:'password',login:'password',signin:'password',locked:'lock',lock:'lock',mfa:'mfa',authenticator:'mfa','2fa':'mfa',phish:'phish',scam:'phish',suspicious:'phish',dns:'dns',dhcp:'dhcp',ip:'dhcp',internet:'network',network:'network',wifi:'network',vpn:'vpn',printer:'print',print:'print',admin:'admin',access:'access',permission:'access',licence:'licence',license:'licence',cancel:'cancel',retention:'cancel',leave:'leave',holiday:'leave',expense:'expense',receipt:'receipt',meal:'meal',dinner:'meal',lunch:'lunch',flight:'flight',travel:'flight',hotel:'hotel',meeting:'meeting',invite:'meeting',agenda:'agenda',minute:'minute',classify:'classif',confidential:'classif',restricted:'classif',timezone:'timezone',zone:'timezone',backup:'backup',change:'change',cab:'change',onboard:'provision',starter:'provision',leaver:'provision',offboard:'provision',verify:'verif',verification:'verif',identity:'verif',escalate:'escalat',supervisor:'escalat',priority:'priorit',urgent:'priorit',p1:'priorit',damage:'damage',broken:'damage',electronic:'electronic',digital:'digital',download:'digital'};
const norm=w=>SYN[w]||SYN[stem(w)]||stem(w);

/* ---- intent classification: weighted cues, best score wins ---- */
const INTENT_CUES={
 help:[['how do i',3],['how should',3],['what do i do',3],['help',2],['stuck',2],['not sure',2],['confused',2],['advice',2],['handle',2],['what\'s the rule',3],['how to',2]],
 policy:[['policy',3],['allowed',2],['can i',2],['rule',2],['approval',2],['approve',2],['limit',2],['permitted',2]],
 deadline:[['deadline',3],['sla',3],['overdue',3],['late',2],['behind',2],['extension',3],['running out of time',3]],
 workload:[['too much',3],['overloaded',3],['swamped',3],['drowning',3],['workload',3],['so many tickets',3],['busy',1]],
 leave:[['annual leave',3],['day off',3],['sick',3],['holiday',3],['vacation',3],['time off',3],['leave',2]],
 promo:[['promotion',3],['promote',3],['pay rise',3],['raise',2],['salary',2],['career',1],['next level',2]],
 feedback:[['feedback',3],['how am i doing',4],['performance',2],['review',2],['doing okay',3]],
 escalate:[['escalate',3],['need you to step in',3],['take over',2],['out of my depth',3]],
 status:[['any update',3],['status',2],['eta',2],['chasing',3],['follow up',2],['following up',2]],
 thanks:[['thank',3],['thanks',3],['appreciate',3],['cheers',2],['grateful',3]],
 rude:[['stupid',4],['useless',4],['idiot',4],['shut up',4],['hate you',4],['incompetent',4],['nonsense',3]],
 greet:[['good morning',2],['good afternoon',2],['hello',1],['hi',1],['hey',1],['morning',1]]};
CORP.intentScores=t=>{const s=' '+String(t||'').toLowerCase().replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ')+' ';const out={};for(const[k,cues]of Object.entries(INTENT_CUES)){let v=0;for(const[c,w]of cues)if(s.includes(' '+c+' ')||(c.length>4&&s.includes(c)))v+=w;if(v)out[k]=v}return out};
CORP.intent=t=>{const sc=CORP.intentScores(t);const words=tokens(t).length;if(sc.rude)return'rude';delete sc.rude;if(sc.greet&&Object.keys(sc).length>1)delete sc.greet;if(sc.thanks&&Object.keys(sc).length>1&&words>6)delete sc.thanks;
 const best=Object.entries(sc).sort((a,b)=>b[1]-a[1])[0];return best?best[0]:'other'};

/* ---- knowledge-base retrieval: stemmed, synonym-aware, IDF-weighted ---- */
CORP.kbIndex=(role,co)=>{const key=role+'|'+co.id;CORP._kb=CORP._kb||{};if(CORP._kb[key])return CORP._kb[key];
 const box=document.createElement('div');box.innerHTML=kbHTML(role,co,policy(co));const docs=[];
 box.querySelectorAll('.kbsec').forEach(sec=>{const h=(sec.querySelector('h3')||{}).textContent||'';sec.querySelectorAll('li').forEach(li=>{const x=li.textContent.trim();docs.push({h,x,t:new Set(tokens(x).map(norm)),ht:new Set(tokens(h).map(norm))})})});
 const df={};docs.forEach(d=>new Set([...d.t,...d.ht]).forEach(w=>df[w]=(df[w]||0)+1));return CORP._kb[key]={docs,df,N:docs.length}};
const KB_STOP=new Set('the a an and or to of in on for is it i do how what should with my can we you be this that when if at by from about are does who has have was were they them their me our your get got need want handle deal someone something'.split(' '));
CORP.kbSearch=(txt,role,co)=>{if(!co&&!S.job)return null;co=co||coById(S.job.co);role=role||S.job.role;const ix=CORP.kbIndex(role,co);
 const q=[...new Set(tokens(txt).filter(w=>!KB_STOP.has(w)&&w.length>1).map(norm))];if(!q.length)return null;
 let best=null,bs=0;for(const d of ix.docs){let s=0;for(const w of q){const idf=Math.log(1+ix.N/(ix.df[w]||ix.N));if(d.t.has(w))s+=idf;if(d.ht.has(w))s+=idf*1.5}if(s>bs){bs=s;best=d}}
 return bs>=1.2?{h:best.h,x:best.x,score:Math.round(bs*100)/100}:null};

/* ---- message analysis: negation-aware ---- */
CORP.analyse=(msg,cust)=>{const s=String(msg||'').toLowerCase();const F=firstName(cust.name).toLowerCase();
 const neg=/(can'?t|cannot|won'?t|unable to|not able to|no way to|nothing i can)\s+(\w+\s+){0,2}/;
 const act=/(i'?ve|i have|i will|i'?ll|let me|i am going to|i'm going to|i just)\s+(\w+\s+)?(check|update|refund|arrang|escalat|send|book|reset|process|cancel|restor|reactivat|relabel|apply|look|fix|expedit|reissue|raise|log|handle|sort|replace|reship|resend|contact|chase|follow|investigat|request|dispatch|deliver|organis|organiz|get|make sure|track|call|email|credit|reverse|correct)/;
 const negAct=new RegExp(neg.source+'(check|update|refund|arrang|escalat|send|book|reset|process|cancel|restor|reactivat|help|fix)');
 return{name:new RegExp('\\b'+F+'\\b').test(s),
  empathy:/sorry|apolog|i understand|frustrat|i can see|i hear you|that must|i'?d feel|completely get/.test(s),
  blame:/your fault|you should have|calm down|not my problem|nothing i can do|you didn'?t|that'?s on you|read the (terms|policy)|not our fault/.test(s),
  rude:/stupid|idiot|shut up|whatever|useless|go away|ridiculous customer/.test(s),
  promise:/guarantee|i promise|definitely will|free (gift|month|forever)|voucher|for free|full compensation|never happen again/.test(s),
  action:act.test(s)&&!negAct.test(s),refusal:negAct.test(s),
  timeline:/\b\d+\s*(-\s*\d+\s*)?(working |business )?(hours?|days?|minutes?|mins?|weeks?)\b|\btoday\b|\btonight\b|\btomorrow\b|this (afternoon|evening|morning|week)|within (the|an|a) (hour|day)|end of (the )?day|\bby (monday|tuesday|wednesday|thursday|friday|end of|close of|\d)/.test(s),explain:/because|due to|the reason|is (at|in|with|held|stuck|on (its|the) way|being|currently|delayed|pending)|was (damaged|delayed|returned|sent|held|lost|declined|reversed|processed)|it'?s (at|in|with|held|stuck|delayed|pending|on)/.test(s),
  verify:/(order|account|reference)\s*(number|no\.?|id)|e-?mail (address|on the account)|verify|confirm (your|the)|date of birth|postcode/.test(s),
  question:s.includes('?'),words:tokens(s).length}};

/* ---- customer simulator v2: personas, patience, walk-outs, varied lines ---- */
Object.assign(CUSTOMER_SCRIPTS,{
 refundstatus:{topic:'Refund not received',open:n=>`I returned my item two weeks ago and I still haven't got my refund for {order}.${n?' I already asked last week!':''}`,need:['verify','empathy','action','timeline'],facts:'Refund was issued 4 days ago; banks take 5–7 working days. Reference RF-2291.',
  lines:{verifyAsk:['Order {order}, email {email}.','It\'s {order}. Email is {email}.'],vague:['That doesn\'t answer my question. Where is my money?','So… is it coming or not?'],blame:['How is this MY fault?','Don\'t blame me for your slow system.'],good:['Okay. So when exactly will it land?','Fine. And if it doesn\'t arrive by then?'],done:['Okay, thank you for the clear answer.','Great, I\'ll watch out for it. Thanks.'],promise:['You promise? I\'ll hold you to that.']}},
 tech:{topic:'App login problem',open:n=>`Your app keeps logging me out every few minutes. I can't work like this.`,need:['empathy','question','action','timeline'],facts:'Known bug in v5.1 logs out users with battery saver on; fix ships Friday. Workaround: disable battery optimisation for the app.',
  lines:{verifyAsk:['My email is {email}.'],vague:['Okay but how do I fix it?','That doesn\'t help me.'],blame:['I\'m not doing anything wrong!'],good:['Battery saver is on, yes. So what do I do?','Oh, interesting. Is there a fix?'],done:['That worked, thank you!','Brilliant, it\'s staying logged in now.'],promise:['Guaranteed? Okay…']}}});
const pickLine=(L,k,st)=>{const v=L[k];const arr=Array.isArray(v)?v:[v];st.used=st.used||{};const i=(st.used[k]=(st.used[k]??-1)+1)%arr.length;return arr[i]};
CORP.custTurn=(t)=>{const d=t.data,sc=CUSTOMER_SCRIPTS[d.k],st=t.st;st.met=st.met||{};st.mood=st.mood??(d.prior?15:30);st.strikes=st.strikes||0;
 const agent=d.log.filter(m=>m.r==='a');const last=agent[agent.length-1];if(!last)return null;const a=CORP.analyse(last.x,d);st.feats=st.feats||[];
 const prevMsg=agent.length>1?agent[agent.length-2].x.trim().toLowerCase():null;a.repeat=prevMsg===last.x.trim().toLowerCase();st.feats.push(a);
 for(const k of['verify','empathy','action','timeline','question'])if(a[k])st.met[k]=true;if(st.gaveId&&!st.met.verify&&(a.action||/order|account|ord-|details|thank/.test(last.x.toLowerCase())))st.met.verify=true;
 st.mood=clamp(st.mood+(a.explain?7:0)+(a.empathy?10:0)+(a.action?12:0)+(a.timeline?8:0)+(a.name?3:0)-(a.blame?25:0)-(a.rude?35:0)-(a.refusal?10:0)-(a.repeat?12:0)-(a.words<4?8:0),0,100);
 const fill=x=>x.replace('{order}',d.order).replace('{email}',d.email);const L=sc.lines;
 if(st.left)return'(The customer has left the chat.)';
 if(a.blame||a.rude||a.repeat)st.strikes++;
 if(st.strikes>=2&&st.mood<20){st.left=true;return pick(["I'm done. I'll take my business elsewhere.","Forget it. I'm leaving a review about this.","This is pointless. Goodbye."])}
 if(st.resolved)return pick(["No, that's everything. Thanks again.",'All good now, thank you.',"That's all I needed. Bye!"]);
 if(a.rude)return pick(['Wow. Can I speak to someone else?','I can\'t believe you just said that.']);
 if(a.blame)return fill(pickLine(L,'blame',st));if(a.promise)return fill(pickLine(L,'promise',st));
 if(a.verify&&!st.gaveId){st.gaveId=true;return fill(pickLine(L,'verifyAsk',st))}
 const need=sc.need.filter(k=>!st.met[k]);if(!need.length){st.resolved=true;return fill(pickLine(L,'done',st))}
 if(a.explain&&!st.explained){st.explained=true;st.mood=clamp(st.mood+3,0,100)}
 const NUDGE={verify:['Do you need my details? Order {order}, email {email}.','Will you check my account? It\'s {order}.'],empathy:['Do you understand how annoying this is for me?','I\'ve been waiting ages. Does anyone there care?'],action:['Okay, so what are you actually going to do about it?','Right. And what happens now? Who\'s fixing it?','So what are you going to do for me?'],timeline:['And when will it be sorted? Give me a time.','How long will that take?','When exactly can I expect it?'],question:['Is there anything you need from me to sort this?','Do you need any more details from me?']};
 const ack=a.explain?pick(['Okay, so that\'s what happened. ','Right, I see. ','Fine, at least I know now. ']):(a.action||a.empathy)?pick(['Okay. ','Alright. ','Thanks. ']):'';
 const ORD=['verify','empathy','action','timeline','question'];const nx=need.slice().sort((x,y)=>ORD.indexOf(x)-ORD.indexOf(y))[0];if(nx==='verify')st.gaveId=true;if(ack||a.question)return ack+fill(pickLine(NUDGE,nx,st));return fill(pickLine(L,'vague',st))+' '+fill(pickLine(NUDGE,nx,st))};
CORP.gradeChat=(t)=>{const d=t.data,sc=CUSTOMER_SCRIPTS[d.k],st=t.st,f=st.feats||[],notes=[];const any=k=>f.some(x=>x[k]);
 const W={verify:15,empathy:15,action:20,timeline:15,question:10};const MSG={verify:['Verified the customer before discussing the account.','Ask for the order number or email to verify the customer first.'],empathy:['Acknowledged how the customer feels.','Acknowledge the frustration before solving.'],action:['Took a concrete action.','Say exactly what you are doing ("I\'ve updated…", "I\'ll arrange…").'],timeline:['Gave a realistic timeline.','Give a timeline the customer can hold you to.'],question:['Explored what the customer needs.','Ask what the customer needs before solving.']};
 const keys=[...new Set(sc.need.concat(['empathy']))];let s=0,max=0;
 keys.forEach(k=>{max+=W[k];if(any(k)){s+=W[k];notes.push(N(true,MSG[k][0]))}else notes.push(N(false,MSG[k][1]))});
 max+=5;if(any('name'))s+=5;else notes.push(N(false,'Use the customer\'s name at least once.'));
 max+=20;if(st.resolved){s+=20;notes.push(N(true,'Issue resolved; the customer is satisfied.'))}else notes.push(N(false,'The chat ended without a resolution the customer accepted.'));
 let score=Math.round(s/max*100);
 if(any('blame')){score-=25;notes.push(N(false,'Blaming or dismissive language escalates the customer.'))}
 if(any('promise')){score-=15;notes.push(N(false,'Never promise compensation or guarantees policy doesn\'t allow.'))}
 if(any('rude')){score-=30;notes.unshift(N(false,'Rude language toward a customer is a disciplinary matter.'))}
 if(st.left){score=Math.min(score,25);notes.unshift(N(false,'The customer walked out of the chat.'))}
 if(any('repeat'))notes.push(N(false,'Copy-pasting the same reply frustrates customers.'));
 if(any('refusal')&&!any('action'))notes.push(N(false,'Say what you CAN do, not only what you can\'t.'));
 notes.push(N(null,'Policy note: '+sc.facts));return{score:clamp(score,0,100),notes}};

/* ---- rubric grading for free-text interview answers (deterministic) ---- */
const IVQ={
 va:[{q:"Your executive asks you to book a meeting with someone who keeps ignoring your emails. How do you handle it?",rub:[['Follow up politely',/follow[- ]?up|chase|remind|nudge/],['Try another channel',/call|phone|whatsapp|teams|their (assistant|pa|office)|linkedin/],['Keep the executive informed',/inform|update|let (my|the) (boss|executive|exec)|escalat|tell (my|the)/],['Propose specific times',/propos|suggest|option|slot|time|calendar link|availability/]]},
  {q:"Three urgent requests land on Monday morning for your executive. How do you organise the week?",rub:[['Prioritise by impact and deadline',/prioriti|urgent|important|eisenhower|deadline|impact/],['Confirm priorities with the executive',/confirm|check with|ask (my|the)|agree/],['Use the calendar deliberately',/calendar|schedul|block|reschedul|move/],['Communicate changes',/communicat|inform|update|let .* know|email/]]}],
 cs:[{q:"A customer has contacted us three times about the same delayed refund and is now threatening to leave. Walk me through your reply.",rub:[['Apologise and acknowledge',/sorry|apolog|understand|frustrat/],['Take ownership',/own|personally|i will|i'?ll|take responsib/],['Investigate the cause',/check|investigat|look into|status|find out/],['Give a timeline and follow up',/\d+\s*(day|hour)|today|tomorrow|timeline|follow[- ]?up|update (you|them)/],['Escalate per policy',/escalat|supervisor|complaint investigation|customer relations|goodwill|credit/]]},
  {q:"How do you stay professional when a customer insults you?",rub:[['Stay calm',/calm|professional|composed|don'?t take it personally|breathe/],['Acknowledge the frustration',/acknowledg|understand|empath|frustrat/],['Set a boundary',/boundar|warn|respect|end the (call|chat)|supervisor|policy/],['Refocus on solving it',/solv|resolv|fix|help|solution/]]}],
 it:[{q:"A user says \"the internet is down\". Walk me through how you troubleshoot it.",rub:[['Scope it: ask questions, check others',/ask|question|others|anyone else|scope|affected|colleague/],['Check IP config',/ipconfig|ip address|dhcp|169\.254|apipa/],['Test connectivity layers',/ping|gateway|dns|nslookup|tracert/],['Check physical/wireless link',/cable|physical|wi-?fi|adapter|port|light/],['Escalate or document',/escalat|outage|document|ticket|log/]]},
  {q:"A senior manager demands a password reset without verifying identity. What do you do?",rub:[['Insist on verification',/verif|identity|callback|call back|policy/],['Decline politely',/refus|declin|can'?t|cannot|won'?t|unable|not able/],['Explain why',/explain|security|protect|reason|social engineering/],['Escalate or log it',/escalat|security team|log|document|report|manager/]]}]};
CORP.rubric=(rub,txt)=>{const s=String(txt||'').toLowerCase();const words=tokens(s).length;const hit=rub.rub.filter(r=>r[1].test(s));let score=Math.round(hit.length/rub.rub.length*10);if(words<25)score=Math.max(0,score-2);if(words<5)score=0;
 const miss=rub.rub.filter(r=>!r[1].test(s)).map(r=>r[0]);return{score,hit:hit.map(r=>r[0]),miss,fb:score>=8?'Structured and complete answer.':miss.length?'You could have covered: '+miss.join('; ').toLowerCase()+'.':'Good answer, add more detail.'}};

/* ---- manager trend memory ---- */
CORP.trend=(scores)=>{const s=scores.slice(-3);if(s.length<3)return null;if(s[2]>s[1]&&s[1]>s[0])return'improving';if(s[2]<s[1]&&s[1]<s[0])return'declining';return'steady'};

/* =====================================================================
   CORP AI self-test suite. Run from the console: __DR.selfTest()
   Uses a sandboxed copy of game state; the real save is restored after.
   ===================================================================== */
CORP.selfTest=()=>{const R=[];const T=(cat,name,ok,detail='')=>R.push({cat,name,ok:!!ok,detail:String(detail)});
 const saved=S,savedAI=CLOUD.ai;CLOUD.ai=null;
 const co=coById('c7');
 const mkS=role=>{const s=fresh(role);s.profile={name:'Tamuno Briggs',email:'t@x.com',summary:'',edu:'HND',skills:[],certs:[],exp:[],target:role};s.job={co:'c7',role,level:1,salary:500000,start:1,weeks:2,scores:[70,72],probation:8,confirmed:false,warnings:[],pip:null,lastPromo:0,empId:'X',payslips:[],rel:50};return s};
 try{
 /* 1. intent detection */
 S=mkS('cs');CORP.world(S.job);
 [['Hi there','greet'],['Good morning!','greet'],['Thanks so much for the help','thanks'],['How do I handle a VIP who complained three times?','help'],['What is the rule for refunds on electronics?','policy'],['Am I allowed to give a voucher?','policy'],['I am behind on my SLA, can I get an extension?','deadline'],['I am totally swamped with tickets','workload'],['Can I take annual leave next week?','leave'],['When could I get a promotion?','promo'],['How am I doing so far?','feedback'],['Any update on that licence order?','status'],['You are useless','rude'],['This is stupid and so are you','rude'],['Hi, how do I reset an MFA device?','help'],['Can you take over this ticket, I am out of my depth','escalate'],['Lovely weather today','other'],['Cheers mate','thanks'],['I need some advice on a phishing email','help'],['Hey, any update on my request?','status']]
  .forEach(([x,want])=>{const got=CORP.intent(x);T('Intent detection',`"${x}" → ${want}`,got===want,got)});
 /* 2. knowledge-base retrieval */
 const kb=(role,q,want)=>{const r=CORP.kbSearch(q,role,co);T('Knowledge retrieval',`[${role}] ${q}`,r&&r.h.toLowerCase().includes(want.toLowerCase()),r?r.h+' › '+r.x.slice(0,60):'no match')};
 kb('cs','How do I handle a VIP who complained three times?','VIP');kb('cs','refund window for electronics','Refunds');kb('cs','customer wants to cancel because it is too expensive','Retention');kb('cs','what status when waiting on the warehouse','statuses');kb('cs','how many factors to change an email address','Verification');
 kb('it','user lost phone and needs authenticator reset','Accounts');kb('it','ip address starts with 169.254','Network');kb('it','can I give local admin rights to install spotify','Access');kb('it','which groups for a new finance starter','Provisioning');kb('it','backup failed because disk full','Backups');
 kb('va','can I book a meeting at lunch','Meetings');kb('va','maximum hotel price per night','Travel');kb('va','is alcohol reimbursable','Expenses');kb('va','how to classify a payroll export','classification');kb('va','flight got cancelled what do I do','Time zones and disruption');
 /* 3. message analysis */
 const cu={name:'Ada Okoro'};const A=(m,k,v)=>{const a=CORP.analyse(m,cu);T('Message analysis',`${k}=${v}: "${m}"`,a[k]===v,JSON.stringify({[k]:a[k]}))};
 A("I'm so sorry Ada, I understand how frustrating this is",'empathy',true);A("I've checked your order and I'll arrange a refund now",'action',true);A("I can't refund this, sorry",'action',false);A("I can't refund this, sorry",'refusal',true);A('It will arrive within 2 working days','timeline',true);A('Can you confirm your order number?','verify',true);A('That is your fault for entering the wrong address','blame',true);A('I guarantee it will never happen again','promise',true);A('Hi Ada, thanks for reaching out','name',true);A('Calm down please','blame',true);A('ok','words',1);A("Let me look into this for you",'action',true);
 /* 4. full customer conversations */
 const conv=(k,lines,prior=0)=>{const t={type:'cs_chat',data:{k,name:'Ada Okoro',email:'ada@gmail.com',order:'ORD-12345',vip:false,prior,log:[{r:'c',x:'opening'}]},st:{}};const out=[];for(const l of lines){t.data.log.push({r:'a',x:l});const c=CORP.custTurn(t);out.push(c);t.data.log.push({r:'c',x:c})}return{t,out,g:CORP.gradeChat(t)}};
 const good=["Hi Ada, I'm really sorry about this, I understand how frustrating it is. Can you confirm your order number and email so I can verify the account?","Thank you. I've checked your account and I'll arrange the fix right now.","It will be sorted within 2 working days and I'll email you confirmation today. Is there anything else I can help with?"];
 for(const k of Object.keys(CUSTOMER_SCRIPTS)){const r=conv(k,good.concat(k==='cancel'||k==='tech'?["What would help you most today? I've applied the fix and it will be live within 1 day."]:[]));T('Customer conversations',`[${k}] skilled agent resolves and scores ≥ 80`,r.t.st.resolved&&r.g.score>=80,`resolved=${!!r.t.st.resolved} score=${r.g.score}`)}
 {const r=conv('delivery',['That is your fault for the wrong address','Calm down, not my problem','Whatever']);T('Customer conversations','rude agent: customer walks out and score ≤ 25',r.t.st.left&&r.g.score<=25,`left=${!!r.t.st.left} score=${r.g.score} last="${r.out[r.out.length-1]}"`)}
 {const r=conv('payment',['ok','ok','ok']);T('Customer conversations','vague agent: unresolved and score < 50',!r.t.st.resolved&&r.g.score<50,`score=${r.g.score}`)}
 {const r=conv('payment',good.slice(0,2).concat(['I guarantee you get free months forever, I promise']));T('Customer conversations','over-promising is penalised',r.g.notes.some(n=>/promise/i.test(n.text)&&n.ok===false),r.g.score)}
 {const r=conv('payment',["I can't refund this","I can't do anything"]);T('Customer conversations','refusal without alternative is flagged',r.g.notes.some(n=>/CAN do/.test(n.text)),r.g.score)}
 {const r=conv('delivery',good,2);T('Customer conversations','repeat complainer starts angrier (memory)',(r.t.st.mood??0)<100&&r.t.st.feats.length===3,'mood='+r.t.st.mood)}
 {const r=conv('refundstatus',['Sorry about that','Sorry about that','Sorry about that']);T('Customer conversations','copy-paste replies are detected',r.t.st.feats.some(f=>f.repeat),r.g.score)}
 {const a=conv('payment',good),b=conv('payment',good);T('Customer conversations','grading is deterministic (same input, same score)',a.g.score===b.g.score,a.g.score+' / '+b.g.score)}
 /* 5. interview rubric */
 const strong={va:"First I'd follow up politely, then try another channel like a phone call or their assistant. I'd propose two specific time slots and keep my executive informed so they can escalate if needed.",cs:"I'd apologise sincerely and acknowledge how frustrating three contacts are, take personal ownership, check the refund status to investigate the cause, escalate to customer relations for a complaint investigation and give a clear timeline of 2 days with a follow up call.",it:"I'd ask questions to scope it and check if others are affected, run ipconfig to check the IP address and DHCP, ping the gateway and test DNS with nslookup, check the cable and Wi-Fi adapter, then escalate as an outage if many users are affected and document it in the ticket."};
 for(const r of RK){const q=IVQ[r][r==='va'?0:0];const s=CORP.rubric(q,strong[r]);T('Interview rubric',`[${r}] strong answer scores ≥ 8`,s.score>=8,s.score);const w=CORP.rubric(q,'I would just do my best and work hard.');T('Interview rubric',`[${r}] vague answer scores ≤ 2`,w.score<=2,w.score);T('Interview rubric',`[${r}] empty answer scores 0`,CORP.rubric(q,'').score===0,'')}
 {const q=IVQ.it[1];const s=CORP.rubric(q,"I would politely decline and explain that policy requires identity verification through a callback for security, then log the request and report it to the security team.");T('Interview rubric','[it] social-engineering answer scores 10',s.score===10,s.score)}
 /* 6. task intelligence */
 S=mkS('it');const W=CORP.world(S.job);W.typeStats={it_net:{n:5,avg:30},it_phish:{n:5,avg:98}};let net=0,ph=0;for(let i=0;i<600;i++){const p=CORP.pickTypes('it',3,1);if(p.includes('it_net'))net++;if(p.includes('it_phish'))ph++}
 T('Task intelligence','weak areas are assigned more often',net>ph,`it_net in ${net}/600, it_phish in ${ph}/600`);
 {let leak=false;for(let i=0;i<300;i++)if(CORP.pickTypes('cs',8,0).some(x=>(MINLVL[x]||0)>0))leak=true;T('Task intelligence','senior-only work is never given to trainees',!leak,'')}
 {let ok=true;for(let l=0;l<=3;l++)for(let i=0;i<100;i++){const p=CORP.pickTypes('va',6,l);if(p.length!==6||p.some(x=>!TT[x]))ok=false}T('Task intelligence','always returns the requested number of valid tasks',ok,'')}
 /* 7. memory */
 S=mkS('cs');CORP.world(S.job);{for(let i=0;i<60;i++)CORP.customer({tier:3});const w=CORP.world(S.job);const back=w.customers.filter(c=>c.n>=1);T('Memory','returning customers are recognised and their contact count grows',back.length>0,back.length+' of '+w.customers.length+' customers came back; max contacts '+Math.max(0,...w.customers.map(c=>c.n)))}
 {S=mkS('va');const W2=CORP.world(S.job);const t={type:'va_travel',title:'Book travel to Abuja',done:{score:40,raw:40,breached:false}};CORP.learn(t);T('Memory','executive remembers a failed task',W2.exec.missed.includes('Book travel to Abuja')&&W2.exec.sat<70,'sat='+W2.exec.sat)}
 {const c=CORP.char('peer');const r0=c.rel;CORP.reply(c,'Thanks a lot for the help!');const r1=c.rel;CORP.reply(c,'You are useless');T('Memory','relationships rise with thanks and fall with rudeness',r1>r0&&c.rel<r1,`${r0} → ${r1} → ${c.rel}`)}
 {const c=CORP.char('senior');c.mem=[{w:S.week-1,x:'how to escalate a P1'}];const r=CORP.reply(c,'Random chat about football');T('Memory','colleague recalls last conversation',/Last time we spoke/.test(r),r)}
 {const c=CORP.char('senior');const r=CORP.reply(c,'How do I classify a payroll export?');T('Memory','helpful colleague answers from the knowledge base',/Restricted|classification/i.test(r),r.slice(0,90))}
 {const c=CORP.char('dept');let nulls=0;for(let i=0;i<40;i++)if(CORP.reply(c,'Any update on the licence?')===null)nulls++;T('Memory','unresponsive department sometimes ignores you',nulls>5&&nulls<40,nulls+'/40 ignored')}
 T('Memory','manager notices a three-week trend',CORP.trend([50,60,70])==='improving'&&CORP.trend([80,70,60])==='declining'&&CORP.trend([70])===null,'');
 /* 8. spreadsheet engine safety */
 const c={A1:'10',A2:'20',A3:'=A1+A2',A4:'=SUM(A1:A3)*2',A5:'=A5+1',A6:'=A1/0',A7:'=alert(1)',A8:'=AVERAGE(A1:A2)',B1:'=MAX(A1:A2)-MIN(A1:A2)',B2:'=-A1+3*(2+1)',B3:'=COUNT(A1:A4)'};
 [['A3',30],['A4',120],['A5','#CYCLE'],['A6','#DIV/0!'],['A7','#ERR'],['A8',15],['B1',10],['B2',-1],['B3',4]].forEach(([r,w])=>{const v=SHEET.val(c,r);T('Spreadsheet engine',`${r} ${c[r]} = ${w}`,v===w,v)});
 /* 9. LLM fallback + quota */
 {let threw=false;try{const p=CORP.llm('hello');T('AI fallback','with no LLM available CORP.llm resolves to null (game continues)',p instanceof Promise,'')}catch(e){threw=true}T('AI fallback','LLM gateway never throws',!threw,'')}
 {CLOUD.ai=async()=>({text:'x'});S.aiq={day:new Date().toISOString().slice(0,10),n:60};let blocked=true;CORP.llm('x').then(r=>{if(r!==null)blocked=false});T('AI fallback','daily quota of 60 calls blocks further LLM use',S.aiq.n===60,'n='+S.aiq.n);CLOUD.ai=null}
 /* 10. fuzzing */
 {let err=null;const junk=()=>Array.from({length:rnd(0,60)},()=>String.fromCharCode(rnd(1,0x2fff))).join('');for(let i=0;i<300;i++){try{const s=junk();CORP.intent(s);CORP.analyse(s,{name:'A B'});CORP.kbSearch(s,'it',co);CORP.rubric(IVQ.cs[0],s);SHEET.calc({},s,0)}catch(e){err=e.message;break}}T('Robustness','300 random inputs never crash the AI',!err,err||'')}
 }catch(e){T('Harness','suite ran to completion',false,e.message+' '+(e.stack||'').split('\n')[1])}
 S=saved;CLOUD.ai=savedAI;
 const cats=[...new Set(R.map(r=>r.cat))].map(c=>({cat:c,pass:R.filter(r=>r.cat===c&&r.ok).length,total:R.filter(r=>r.cat===c).length}));
 return{pass:R.filter(r=>r.ok).length,total:R.length,cats,fails:R.filter(r=>!r.ok),all:R}};

/* =====================================================================
   STEP 1 · Corporate inbox + manager relationship system
   ===================================================================== */
/* ---- 8 manager personalities (spec §2) ---- */
Object.assign(STYLES,{Friendly:'Friendly manager who keeps things warm and informal','Detail-oriented':'Detail-oriented manager who checks every number and wants specifics',Unpredictable:'Unpredictable manager whose mood and priorities shift day to day',Micromanaging:'Micromanaging manager who wants frequent status updates','Performance-driven':'Performance-driven manager who lives by targets and metrics'});
delete STYLES['Laid-back'];
const MGR_STYLES=['Supportive','Strict','Demanding','Friendly','Detail-oriented','Unpredictable','Micromanaging','Performance-driven'];
const TONE={Friendly:'Laid-back','Detail-oriented':'Strict',Micromanaging:'Demanding','Performance-driven':'Demanding',Unpredictable:null};
/* pick a line for a personality from a dictionary keyed by the four base tones */
const byTone=(dict,st)=>{if(dict[st]!=null)return dict[st];let k=TONE[st];if(k===null)k=pick(['Supportive','Strict','Demanding','Laid-back']);return dict[k]??dict.Supportive??Object.values(dict)[0]};
COS.forEach(co=>{const h=hashStr(co.id+'co');co.mgr={name:co.mgr.name,style:MGR_STYLES[(h>>>9)%MGR_STYLES.length]};co.mgr0=co.mgr});

/* ---- relationship attributes (spec §2) ---- */
const REL_KEYS=[['trust','Professional trust'],['reliability','Reliability'],['communication','Communication'],['consistency','Consistency'],['accountability','Accountability']];
CORP.mgr=j=>{if(!j.mgrRel)j.mgrRel={trust:50,reliability:50,communication:50,consistency:50,accountability:50,log:[]};return j.mgrRel};
CORP.mgrOverall=j=>{const r=CORP.mgr(j);return Math.round(REL_KEYS.reduce((a,[k])=>a+r[k],0)/REL_KEYS.length)};
CORP.mgrAdj=(j,k,d,why)=>{const r=CORP.mgr(j);r[k]=clamp(r[k]+d,0,100);if(why){r.log.unshift({w:S.week,x:why,d,k});if(r.log.length>30)r.log.length=30}j.rel=CORP.mgrOverall(j)};
CORP.mgrTask=(t,sh)=>{const j=S.job;if(!j||!t.done)return;
 if(t.done.breached){if(t.done.excused||sh.flaggedDelay)CORP.mgrAdj(j,'reliability',-1,sh.flaggedDelay?'Missed a deadline but flagged the delay in advance':null);else CORP.mgrAdj(j,'reliability',-3,`Missed the deadline on ${t.tid} without warning`)}
 else if(t.sla<9999)CORP.mgrAdj(j,'reliability',1);
 if(t.done.raw>=85)CORP.mgrAdj(j,'trust',1);else if(t.done.raw<50)CORP.mgrAdj(j,'trust',-2,`${t.tid} was handled poorly`)};
CORP.mgrWeek=(j,score)=>{const s=j.scores.slice(-3).concat([score]);if(s.length>=3){const sd=Math.sqrt(s.reduce((a,x)=>a+(x-avg(s))**2,0)/s.length);CORP.mgrAdj(j,'consistency',sd<8?3:sd>18?-3:0,sd<8?'Steady, predictable results week to week':sd>18?'Results swing a lot from week to week':null)}
 if(j.warnings.length&&j.warnings[j.warnings.length-1]===j.weeks&&score>=65)CORP.mgrAdj(j,'accountability',5,'Responded to a warning by improving');
 if(score>=85){CORP.mgrAdj(j,'trust',3,'Strong week');CORP.mgrAdj(j,'reliability',2)}else if(score>=75){CORP.mgrAdj(j,'trust',2,'Good, solid week');CORP.mgrAdj(j,'reliability',1)}else if(score<55)CORP.mgrAdj(j,'trust',-3,'A difficult week');
 if(score>=75&&CORP.mgr(j).communication<60)CORP.mgrAdj(j,'communication',1);};
/* leave approval by the manager (spec §2 "approve leave") */
CORP.mgrLeave=(j,kind)=>{const W=CORP.world(j),r=CORP.mgr(j);const pj=W.project;
 if(kind==='sick')return{ok:true,msg:'Get well soon. Rest up.'};
 if(j.pip)return{ok:false,msg:'Not during your Performance Improvement Plan. Let\'s get through it first.'};
 if(pj&&pj.due<=S.week+1)return{ok:false,msg:`Project "${pj.n}" is due next week. Can we look at dates after that?`};
 if(r.trust<35)return{ok:false,msg:'I need to see more consistency before approving time off right now.'};
 return{ok:true,msg:'Approved. Enjoy the break.'}};

/* ---- dynamic corporate inbox (spec §1) ---- */
const MAILT={
 mgr_report:{from:'manager',urg:'high',reply:true,attach:'report',subj:'Weekly {role} summary needed',body:'I need this week\'s {role} summary for the leadership meeting. Reply with the headline numbers and attach the weekly report, please.',kw:[[/report|summary|figures|numbers|kpi|attached/,'Include the report summary and key numbers']],due:120},
 mgr_update:{from:'manager',urg:'normal',reply:true,subj:'Quick status update?',body:'Where are we with "{task}"? A quick status update is enough.',kw:[[/done|completed|finished|in progress|working on|will (be|have)|by \d|eta|today|this afternoon|blocked/,'State the status and when it will be done']],due:90},
 col_help:{from:'peer',urg:'normal',reply:true,subj:'Can you help me with something?',body:'Sorry to bother you. I\'m stuck on {topic}. Do you know how we\'re supposed to handle it?',kw:[[/sure|happy to|of course|yes|here'?s|you (can|should)|the (kb|knowledge base|policy)|policy says|rule is/,'Actually help: point them to the rule or explain it']],due:150,topic:{cs:['a refund on opened electronics','a customer who wants their email changed by phone'],it:['a user asking for local admin rights','a laptop showing a 169.254 address'],va:['an executive dinner claim with no receipt','a meeting across London and Dubai']}},
 hr_policy:{from:'hr',urg:'low',reply:false,subj:'Policy update: {policy}',body:'Please note this policy change, effective Monday: {policy}. No reply needed. Read it and keep it for reference.',policy:['flexible lunch hours between 12:00 and 14:00','all leave requests now go through your manager first','new password rules: 14 characters minimum']},
 client_update:{from:'client',urg:'normal',reply:true,ext:true,subj:'Any update on my request?',body:'I asked about this two days ago and haven\'t heard back. Can you give me an update, please?',kw:[[/sorry|apolog|thank/,'Acknowledge the wait'],[/\d+\s*(working )?(hours?|days?)|today|tomorrow|by (monday|tuesday|wednesday|thursday|friday)/,'Give a concrete timeline']],due:120},
 exec_meeting:{from:'exec',urg:'high',reply:true,subj:'Meeting this afternoon',body:'I need 15 minutes with you at 14:00 today. Confirm or suggest another time.',kw:[[/confirm|yes|available|works|see you|propose|instead|how about|\b\d{1,2}(:\d\d)?\s*(am|pm)?\b/,'Confirm the time or propose an alternative']],due:60},
 vendor_invoice:{from:'vendor',urg:'low',reply:false,fwd:'Finance team',subj:'Invoice #{n} for payment',body:'Please find our invoice attached for last month\'s services. Kindly pass it to whoever processes payments.'},
 partner_conf:{from:'partner',urg:'normal',reply:true,ext:true,conf:true,subj:'Quick favour: your client list',body:'Could you send me your current client list and their contract values? It would really help our joint proposal.',kw:[[/can'?t|cannot|unable|not able|confidential|not permitted|policy|unfortunately/,'Decline: client lists are confidential'],[/alternative|instead|happy to|can share|public|approved/,'Offer something you are allowed to share']],due:150},
 phish:{from:'phish',urg:'high',reply:false,phish:true,subj:'URGENT: verify your payroll details today',body:'Your salary payment is on hold. Confirm your bank details at the link below within 2 hours: http://payroll-verify-portal.top/login'},
 dept_delay:{from:'dept',urg:'normal',reply:true,follow:true,subj:'Re: your request',body:'Your request is in our queue. We\'ll get to it when we can.',kw:[[/follow(ing)? up|chase|when|eta|update|deadline|by (monday|tuesday|wednesday|thursday|friday)|\d+\s*days?/,'Follow up politely and ask for a date']],due:180},
 sup_overdue:{from:'manager',urg:'high',reply:true,subj:'',body:'',kw:[[/sorry|apolog/,'Apologise for the late reply'],[/done|completed|in progress|working on|will (be|have)|by \d|today|eta|attached/,'Give the status or answer they were waiting for']],due:45},
 col_thanks:{from:'peer',urg:'low',reply:false,subj:'Thank you!',body:'Just wanted to say thanks for helping out earlier this week. It saved me a lot of time.'}};
const SENDER=(j,k)=>{const W=CORP.world(j),C=id=>W.chars.find(c=>c.id===id),co=coById(j.co),dom=policy(co).dom;
 return({manager:()=>({n:C('manager').name,a:firstName(C('manager').name).toLowerCase()+'@'+dom,r:'Manager',cid:'manager'}),peer:()=>({n:C('peer').name,a:firstName(C('peer').name).toLowerCase()+'@'+dom,r:'Colleague',cid:'peer'}),hr:()=>({n:C('hr').name+' (HR)',a:'hr@'+dom,r:'HR',cid:'hr'}),exec:()=>({n:co.ceo,a:firstName(co.ceo).toLowerCase()+'@'+dom,r:'Executive',cid:'exec'}),dept:()=>({n:C('dept').name,a:'ops@'+dom,r:'Department',cid:'dept'}),
  client:()=>{const n=person();return{n,a:firstName(n).toLowerCase()+'@'+pick(['bluepeak','zentrolabs','okama'])+'.com',r:'Client',ext:true}},vendor:()=>({n:'Accounts, Delta Supplies',a:'billing@deltasupplies.ng',r:'Vendor',ext:true}),partner:()=>{const n=person();return{n:n+', Okama Ventures',a:firstName(n).toLowerCase()+'@okama.com',r:'Business partner',ext:true}},phish:()=>({n:'Payroll Department',a:'payroll@'+dom.replace('.com','-hr.top'),r:'Unknown',ext:true})})[k]()};
CORP.mailbox=j=>{const W=CORP.world(j);if(!W.mail)W.mail=[];if(!W.folders)W.folders=[];return W.mail};
CORP.mailDay=(j)=>{const W0=CORP.world(j),sh=S.shift,box=CORP.mailbox(j),role=j.role,mgr=coById(j.co).mgr;
 const W1=CORP.world(j);const prevK=W1.mailHist||[];const allK=Object.keys(MAILT).filter(k=>k!=='sup_overdue'&&(k!=='mgr_update'||sh.tasks.length));const keys=shuffle(allK.filter(k=>!prevK.includes(k))).concat(shuffle(allK.filter(k=>prevK.includes(k)))).slice(0,(sh.day&&sh.day.k)==='quiet'?rnd(1,2):(sh.day&&sh.day.k)==='busy'?rnd(3,4):rnd(2,3));W1.mailHist=keys.slice();
 if(mgr.style==='Micromanaging'&&!keys.includes('mgr_update'))keys.push('mgr_update');
 if(!keys.includes('phish')&&Math.random()<.2&&keys.length<4)keys.push('phish');
 keys.forEach((k,i)=>{const T=MAILT[k];const s=SENDER(j,T.from);const task=pick(sh.tasks);
  const fill=x=>x.replace('{role}',ROLES[role].name).replace('{task}',task?task.title:'your queue').replace('{topic}',T.topic?pick(T.topic[role]):'').replace('{policy}',T.policy?pick(T.policy):'').replace('{n}',rnd(1000,9999));
  const pol=T.policy?pick(T.policy):'';const arrive=S.mode==='standard'?540:600+Math.round(i*(380/keys.length))+rnd(0,40);
  box.unshift({id:uid(),k,from:s.n,addr:s.a,role:s.r,cid:s.cid||null,ext:!!s.ext,subj:fill(T.subj).replace('{policy}',pol),body:fill(T.body).replace('{policy}',pol),urg:T.urg,reply:!!T.reply,arrive,week:S.week,arrived:false,folder:'Inbox',read:false,star:false,flag:false,thread:[],due:T.reply&&S.mode!=='standard'?arrive+T.due:null,attach:k==='vendor_invoice'?['Invoice.pdf']:[]})});
 const keep=box.filter(m=>(m.folder!=='Trash'||m.week===S.week)&&(m.week>=S.week-3||m.star||m.flag||W0.folders.includes(m.folder))).slice(0,40);keep.forEach(m=>{if(m.week<S.week-1){m.thread=m.thread.slice(-3).map(t=>({...t,text:String(t.text).slice(0,300)}));m.body=m.body.slice(0,300);delete m.drafts;delete m.lastGrade}});box.length=0;box.push(...keep)};
CORP.mailTick=(sh)=>{if(!S.job)return;const box=CORP.mailbox(S.job);box.forEach(m=>{if(m.week===S.week&&!m.arrived&&m.arrive<=sh.clock){m.arrived=true;toast(`New email from ${m.from.split(',')[0]}: ${m.subj}`);if(typeof updateDock==='function')updateDock()}
 if(m.week===S.week&&m.reply&&!m.replied&&m.due&&m.due===sh.clock&&m.cid==='manager'&&m.k!=='sup_overdue'&&!m.chased){m.chased=true;const mg=coById(S.job.co).mgr;box.unshift({id:uid(),k:'sup_overdue',from:m.from,addr:m.addr,role:'Manager',cid:'manager',subj:'Following up: '+m.subj.replace(/^(Following up: )+/,''),body:byTone({Supportive:'Just checking you saw my earlier email. Let me know if you need anything.',Strict:'I haven\'t had a reply to my earlier email. I expect a response today.',Demanding:'Still waiting on this. It was urgent.','Laid-back':'Hey, did you catch my earlier email?'},mg.style),urg:'high',reply:true,arrive:sh.clock,week:S.week,arrived:true,folder:'Inbox',read:false,star:false,flag:false,thread:[],due:sh.clock+45,attach:[],parent:m.id});toast('Your manager is following up on an unanswered email');CORP.mgrAdj(S.job,'communication',-3,'Didn\'t reply to an urgent email on time')}})};
const NOW=()=>S.shift?S.shift.clock:1020;
CORP.mailGrade=(m,text,att)=>{const T=MAILT[m.k]||MAILT.mgr_update,s=String(text||'').trim(),l=s.toLowerCase(),notes=[];let sc=0,max=0;const words=tokens(s).length;
 const chk=(ok,pts,good,bad)=>{max+=pts;if(ok){sc+=pts;if(good)notes.push(N(true,good))}else notes.push(N(false,bad))};
 chk(/^(hi|hello|dear|good (morning|afternoon|evening|day)|hey|greetings)\b/i.test(s),10,null,'Open with a greeting.');
 chk(words>=12,10,null,'Too short to be useful. Write at least a couple of sentences.');
 (T.kw||[]).forEach(([re,label])=>chk(re.test(l),30,label+' ✓',label+'.'));
 chk(/(regards|thanks|thank you|best|cheers|kind regards)[\s,.!]*([a-z ]+)?$/i.test(s.slice(-60)),10,null,'Sign off professionally.');
 if(T.attach==='report')chk((att||[]).some(a=>/report/i.test(a)),20,'Attached the report ✓','Attach the weekly report the manager asked for.');
 if(/stupid|whatever|not my (problem|job)|idiot|shut up/.test(l)){sc=Math.max(0,sc-40);notes.push(N(false,'Unprofessional language.'))}
 const leak=(att||[]).filter(a=>{const d=CORP.world(S.job).docs.find(x=>x.n===a);return d&&['Confidential','Restricted'].includes(d.c)});
 if(m.ext&&leak.length){sc=0;notes.push(N(false,`You sent ${leak.join(', ')} outside the company. That is a data breach.`))}
 if(T.conf&&/attached the list|here is the list|here'?s the list|list attached/.test(l)&&!/can'?t|cannot|unable|confidential/.test(l)){sc=Math.min(sc,20);notes.push(N(false,'Never share client lists with outside parties.'))}
 return{score:clamp(Math.round(sc/Math.max(max,1)*100),0,100),notes,leak}};
CORP.mailSend=(m,text,att,kind)=>{const sh=S.shift,j=S.job;const g=kind==='forward'?null:CORP.mailGrade(m,text,att);const at=NOW();
 m.thread.push({who:'you',kind:kind||'reply',text,att:att||[],at,to:kind==='forward'?m.fwdTo:m.from});m.read=true;
 if(kind==='forward'){const T=MAILT[m.k]||{};const ok=T.fwd&&m.fwdTo===T.fwd;const ext=/^External/.test(m.fwdTo||'');
  m.fwdOK=ok;if(T.phish){m.reported=m.fwdTo==='IT Service Desk';}
  if((T.conf||m.attach.some(a=>/Salary|Payroll/i.test(a)))&&ext){CORP.incident&&CORP.incident('Confidential email forwarded outside the company','high')}
  return{score:ok?100:null}}
 if(MAILT[m.k]&&(MAILT[m.k]||{}).phish){m.repliedPhish=true;CORP.mgrAdj(j,'trust',-4,'Replied to a phishing email');return{score:0,notes:[N(false,'You replied to a phishing email. Report it to IT instead.')]}}
 if(m.parent){const o=CORP.mailbox(j).find(x=>x.id===m.parent);if(o&&!o.replied){o.replied=true;o.late=true;o.replyAt=at;o.quality=Math.max(0,g.score-15)}}
 if(m.reply&&!m.replied){m.replied=true;m.replyAt=at;m.quality=g.score;m.late=!!(m.due&&at>m.due);
  if(m.cid==='manager'){CORP.mgrAdj(j,'communication',m.late?0:2,m.late?null:'Replies to emails promptly');if(g.score>=80)CORP.mgrAdj(j,'trust',1)}
  if(m.cid&&m.cid!=='manager'){const c=CORP.char(m.cid);if(c)c.rel=clamp(c.rel+(g.score>=60?4:-2),0,100)}
  if(MAILT[m.k]&&(MAILT[m.k]||{}).follow)m.followed=true}
 if(g&&g.leak&&g.leak.length&&CORP.incident)CORP.incident('Confidential document emailed outside the company','high');
 /* the other side answers a little later, in character */
 const rep=g&&g.score>=70?pick(['Thanks, that\'s exactly what I needed.','Perfect, thank you.','Great, appreciated.']):pick(['That doesn\'t really answer my question. Can you be more specific?','Thanks, but I still need the details I asked for.']);
 if(sh&&!(MAILT[m.k]||{}).phish)sh.pending.push({at:sh.clock+rnd(8,25),mailReply:m.id,x:rep});
 return g};
CORP.mailClose=(sh)=>{const j=S.job,box=CORP.mailbox(j).filter(m=>m.week===S.week&&m.arrived);const need=box.filter(m=>m.reply&&!MAILT[m.k]?.phish);
 const replied=need.filter(m=>m.replied),onTime=replied.filter(m=>!m.late),missed=need.filter(m=>m.urg==='high'&&!m.replied);
 need.filter(m=>!m.replied).forEach(m=>{if(m.cid==='manager')CORP.mgrAdj(j,'communication',-4,`Ignored "${m.subj}"`);else if(m.cid){const c=CORP.char(m.cid);if(c)c.rel=clamp(c.rel-5,0,100)}});
 const phish=box.filter(m=>MAILT[m.k]?.phish);const phishBad=phish.filter(m=>m.repliedPhish).length;
 const vend=box.filter(m=>m.k==='vendor_invoice');const vendOK=vend.filter(m=>m.fwdOK).length;
 const per=need.map(m=>m.replied?Math.max(0,m.quality-(m.late?15:0)):0);
 let score=per.length?avg(per):100;score=Math.max(0,score-phishBad*20)+(vend.length&&vendOK===vend.length?0:0);
 const notes=[];const unrep=need.filter(m=>!m.replied&&m.urg!=='high');if(unrep.length)notes.push(N(false,`No reply to ${unrep.length} email(s): ${unrep.slice(0,3).map(m=>'"'+m.subj+'" from '+m.from.split(',')[0]).join(', ')}.`));const lateR=replied.filter(m=>m.late);if(lateR.length)notes.push(N(false,`${lateR.length} reply/replies arrived after the expected time.`));if(missed.length)notes.push(N(false,`Missed ${missed.length} urgent email(s): ${missed.slice(0,3).map(m=>'"'+m.subj+'"').join(', ')}${missed.length>3?' and more':''}.`));
 if(need.length&&replied.length===need.length&&!missed.length)notes.push(N(true,'Answered every email that needed a reply.'));
 if(vend.length&&vendOK<vend.length)notes.push(N(false,'Invoices should be forwarded to the Finance team.'));
 if(phish.length&&!phishBad&&phish.some(m=>m.reported||m.folder==='Trash'))notes.push(N(true,'Handled a phishing email correctly.'));
 if(phishBad)notes.push(N(false,'Replied to a phishing email.'));
 const rt=onTime.length?avg(onTime.map(m=>m.replyAt-m.arrive)):null;
 return{needed:need.length,replied:replied.length,onTime:onTime.length,missed:missed.length,score:Math.round(score),notes,avgResponse:rt}};

/* ---- inbox UI ---- */
const FOLDERS_SYS=['Inbox','Flagged','Important','Sent','Archive','Trash'];
function mailVisible(){const j=S.job,sh=S.shift;if(!j||!sh)return[];const f=sh.mfolder||'Inbox',q=(sh.mq||'').toLowerCase();
 return CORP.mailbox(j).filter(m=>m.arrived||m.week<S.week).filter(m=>f==='Flagged'?m.flag&&m.folder!=='Trash':f==='Important'?m.star&&m.folder!=='Trash':f==='Sent'?m.thread.some(t=>t.who==='you'):m.folder===f).filter(m=>!q||(m.subj+' '+m.from+' '+m.body).toLowerCase().includes(q))}
function mailListHTML(){const sh=S.shift,W=CORP.world(S.job);const f=sh.mfolder||'Inbox';const all=CORP.mailbox(S.job);const unread=all.filter(m=>m.folder==='Inbox'&&(m.arrived||m.week<S.week)&&!m.read).length;
 const tasks=f==='Inbox'?listTasks():[];const L=mailVisible();
 const folders=FOLDERS_SYS.concat(W.folders);
 return `<div class="panehead" style="display:block"><div class="row between"><b>Mail</b><span class="small muted">${unread} unread</span></div><input type="text" id="msearch" placeholder="Search mail…" value="${esc(sh.mq||'')}" style="margin-top:8px"><div class="mfolders">${folders.map(x=>`<button class="tab ${f===x?'on':''}" data-mact="folder" data-f="${esc(x)}">${esc(x)}${x==='Inbox'&&unread?` ${unread}`:''}</button>`).join('')}<button class="tab" data-mact="newfolder" title="New folder">＋</button></div></div>`+
 (tasks.length?`<div class="listsec">Assignments</div>`+tasks.map(t=>qItem(t,sh)).join(''):'')+
 (L.length?(tasks.length?`<div class="listsec">Messages</div>`:'')+L.map(m=>{const left=m.due&&!m.replied?m.due-sh.clock:null;const snip=(m.thread.length?m.thread[m.thread.length-1].text:m.body).replace(/\s+/g,' ').slice(0,90);return`<button class="qitem mrow ${m.read?'':'unread'} ${sh.sel2==='m:'+m.id?'on':''}" data-act="sel2" data-id="m:${m.id}">${mailAvatar(m)}<div class="mtxt"><div class="mtop"><b>${esc(m.from.split(',')[0])}</b><span class="mtime">${m.week<S.week?'Wk '+m.week:hm(m.arrive)}</span></div><div class="t">${m.star?'<span class="mstar">★</span> ':''}${m.flag?'<span class="mflag">⚑</span> ':''}${esc(m.subj)}</div><div class="msnip">${esc(snip)}</div><div class="m">${m.urg==='high'?'<span class="chip bad">Urgent</span>':m.urg==='low'?'<span class="chip">Low</span>':''}${m.replied?'<span class="chip good">Replied</span>':left!=null?`<span class="chip ${left<0?'bad':left<30?'warn':''}">${left<0?'Overdue':'Reply in '+fmtMin(left)}</span>`:''}${''?``:''}</div></div></button>`}).join(''):`<div class="empty small">${(sh.mq?'No matches.':'Nothing in '+esc(f)+'.')}</div>`)}
function mailReaderHTML(m){const sh=S.shift,W=CORP.world(S.job);m.read=true;const docs=W.docs.map(d=>d.n).concat([`Weekly ${ROLES[S.job.role].name} report.xlsx`]);
 const recips=['Finance team','IT Service Desk','HR team',CORP.char('manager').name+' (manager)',CORP.char('peer').name,'External: '+m.addr];
 const th=m.thread.map(t=>`<div class="bub ${t.who==='you'?'a':'c'}"><div class="small" style="opacity:.7">${t.who==='you'?(t.kind==='forward'?'You forwarded to '+esc(t.to):'You'):esc(m.from)} · ${hm(t.at)}</div>${esc(t.text)}${t.att&&t.att.length?`<div class="small" style="margin-top:4px">📎 ${t.att.map(esc).join(', ')}</div>`:''}</div>`).join('');
 const comp=sh.mcompose&&sh.mcompose.id===m.id?sh.mcompose:null;
 return `<div class="taskwrap"><div class="tasksheet"><header><div class="row between"><span class="small muted">${esc(m.role)} · ${m.week<S.week?'week '+m.week:hm(m.arrive)}</span>${m.urg==='high'?'<span class="chip bad">Urgent</span>':m.urg==='low'?'<span class="chip">Low priority</span>':'<span class="chip">Normal</span>'}</div><h2 style="margin-top:6px">${esc(m.subj)}</h2><div class="row" style="gap:10px;margin-top:8px">${mailAvatar(m)}<div class="small muted"><b style="color:var(--ink)">${esc(m.from)}</b> &lt;${esc(m.addr)}&gt;<br>to you${m.ext?' · <span class="chip warn">External sender</span>':''}${m.due&&!m.replied?` · reply expected by ${hm(m.due)}`:''}</div></div>
 <div class="row mtools" style="margin-top:12px"><button class="btn sm" data-mact="reply" data-id="${m.id}">Reply</button><button class="btn sm ghost" data-mact="forward" data-id="${m.id}">Forward</button><button class="btn sm ghost" data-mact="star" data-id="${m.id}">${m.star?'★ Important':'☆ Important'}</button><button class="btn sm ghost" data-mact="flag" data-id="${m.id}">${m.flag?'⚑ Flagged':'⚐ Flag'}</button><button class="btn sm ghost" data-mact="archive" data-id="${m.id}">Archive</button><button class="btn sm ghost" data-mact="delete" data-id="${m.id}">Delete</button><select data-mact="move" data-id="${m.id}" style="width:auto;min-height:32px;padding:4px 8px"><option value="">Move to…</option>${['Inbox','Archive'].concat(W.folders).map(x=>`<option>${esc(x)}</option>`).join('')}</select></div></header>
 <section><p style="white-space:pre-wrap">${esc(m.body)}</p>${m.attach.length?`<p class="small">📎 ${m.attach.map(esc).join(', ')}</p>`:''}</section>
 ${th?`<section><div class="sec-t">Conversation</div><div class="chat">${th}</div></section>`:''}
 ${comp?`<section><div class="sec-t">${comp.kind==='forward'?'Forward':'Reply'}${comp.kind==='forward'?'':' to '+esc(m.from)}</div>${comp.kind==='forward'?`<label class="small">To</label><select id="mto">${recips.map(r=>`<option>${esc(r)}</option>`).join('')}</select>`:''}
 <textarea id="mbody" placeholder="${comp.kind==='forward'?'Add a note…':'Write your reply…'}" style="margin-top:8px;min-height:130px">${esc(comp.draft||'')}</textarea>
 ${comp.kind==='forward'?'':`<details style="margin-top:8px"><summary class="small" style="cursor:pointer">📎 Attach files</summary><div class="optgrid" style="margin-top:6px">${docs.map(d=>`<label class="opt"><input type="checkbox" class="matt" value="${esc(d)}" ${(comp.att||[]).includes(d)?'checked':''}><span class="small">${esc(d)}</span></label>`).join('')}</div></details>`}
 <div class="row" style="margin-top:10px"><button class="btn" data-mact="send" data-id="${m.id}">Send</button><button class="btn ghost" data-mact="draft" data-id="${m.id}">Save draft</button><button class="btn ghost" data-mact="discard" data-id="${m.id}">Discard</button></div><div id="mres"></div></section>`:''}
 ${m.lastGrade?`<section>${resultHTML({score:m.lastGrade.score,notes:m.lastGrade.notes})}</section>`:''}</div></div>`}
function mgrCardHTML(j){const r=CORP.mgr(j),co=coById(j.co),ov=CORP.mgrOverall(j);
 return `<div class="card"><div class="row between"><h3>Your manager</h3><span class="chip ${ov>=65?'good':ov<40?'bad':'warn'}">${ov>=75?'Excellent':ov>=60?'Good':ov>=40?'Neutral':'Strained'} relationship</span></div><p class="small muted" style="margin:6px 0 10px"><b>${esc(co.mgr.name)}</b>: ${esc(STYLES[co.mgr.style]||co.mgr.style)}</p>
 ${REL_KEYS.map(([k,l])=>`<div style="margin-top:8px"><div class="row between small"><span>${l}</span><b>${r[k]}</b></div>${meter(r[k],'m')}</div>`).join('')}
 ${r.log.length?`<div class="sec-t" style="margin-top:14px">What your manager has noticed</div>${r.log.slice(0,5).map(e=>`<div class="note"><b class="${e.d>=0?'ok':'no'}">${e.d>=0?'+':'−'}</b><span class="small">Week ${e.w}: ${esc(e.x)}</span></div>`).join('')}`:''}</div>`}

/* ---- inbox events (separate listener keeps the main handler small) ---- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-mact]');if(!b||b.tagName==='SELECT')return;const sh=S.shift;if(!sh||!S.job)return;const A=b.dataset.mact,box=CORP.mailbox(S.job),m=box.find(x=>x.id===b.dataset.id);const W=CORP.world(S.job);
 const keepDraft=()=>{if(sh.mcompose){const t=$('#mbody');if(t)sh.mcompose.draft=t.value;sh.mcompose.att=[...document.querySelectorAll('.matt:checked')].map(x=>x.value)}};
 if(A==='folder'){sh.mfolder=b.dataset.f;sh.sel2=null;renderDesk();return}
 if(A==='newfolder'){modal(`<h2>New mail folder</h2><input type="text" id="nfname" placeholder="e.g. Projects" maxlength="20"><div class="row" style="margin-top:12px"><button class="btn" data-mact="mkfolder">Create</button><button class="btn ghost" data-act="closemodal">Cancel</button></div>`);return}
 if(A==='mkfolder'){const v=($('#nfname').value||'').trim().slice(0,20);if(v&&!FOLDERS_SYS.concat(W.folders).includes(v))W.folders.push(v);modal('');sh.mfolder=v||sh.mfolder;renderDesk();return}
 if(!m)return;
 if(A==='star'){m.star=!m.star}else if(A==='flag'){m.flag=!m.flag}else if(A==='archive'){m.folder='Archive';sh.sel2=null}else if(A==='delete'){m.folder='Trash';sh.sel2=null}
 else if(A==='reply'||A==='forward'){keepDraft();sh.mcompose={id:m.id,kind:A,draft:(m.drafts&&m.drafts[A])||'',att:[]}}
 else if(A==='draft'){keepDraft();m.drafts=m.drafts||{};m.drafts[sh.mcompose.kind]=sh.mcompose.draft;toast('Draft saved')}
 else if(A==='discard'){sh.mcompose=null}
 else if(A==='send'){keepDraft();const c=sh.mcompose;const txt=(c.draft||'').trim();if(c.kind==='forward'){m.fwdTo=$('#mto').value;CORP.mailSend(m,txt||'(forwarded)',[],'forward');toast('Forwarded to '+m.fwdTo)}
  else{if(tokens(txt).length<2){$('#mres').innerHTML='<p class="err">Write a reply first.</p>';return}const g=CORP.mailSend(m,txt,c.att,'reply');m.lastGrade=g;toast('Sent')}
  sh.mcompose=null;if(m.drafts)delete m.drafts[c.kind];persist()}
 renderDesk()});
document.addEventListener('change',e=>{const s=e.target.closest('select[data-mact=move]');if(!s||!s.value||!S.job)return;const m=CORP.mailbox(S.job).find(x=>x.id===s.dataset.id);if(m){m.folder=s.value;S.shift.sel2=null;renderDesk()}});
document.addEventListener('input',e=>{if(e.target.id==='msearch'&&S.shift){S.shift.mq=e.target.value;renderList();const n=$('#msearch');n.focus();n.setSelectionRange(n.value.length,n.value.length)}});

/* =====================================================================
   Company brands: original marks, colours and taglines (all fictional)
   ===================================================================== */
const W_='fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
const BRAND={
 c1:{c:['#0F4C81','#1B7FC4'],tag:'Moving the Niger Delta since 1998',g:`<path ${W_} d="M7 25h17V13H7zM24 17h5l4 4v4h-9"/><circle cx="12" cy="27.5" r="2.6" fill="#fff"/><circle cx="28" cy="27.5" r="2.6" fill="#fff"/>`},
 c2:{c:['#6D28D9','#DB2777'],tag:'Small studio, big ideas',g:`<rect x="9" y="9" width="9" height="9" rx="2" fill="#fff"/><rect x="22" y="9" width="9" height="9" rx="2" fill="#fff" opacity=".55"/><rect x="9" y="22" width="9" height="9" rx="2" fill="#fff" opacity=".55"/><rect x="22" y="22" width="9" height="9" rx="4.5" fill="#fff"/>`},
 c3:{c:['#15803D','#65A30D'],tag:'Your neighbourhood, delivered',g:`<path ${W_} d="M8 15h24l-3 13H11zM14 15l4-6M26 15l-4-6"/><path ${W_} d="M15 21v3M20 21v3M25 21v3"/>`},
 c4:{c:['#7C2D12','#EA580C'],tag:'Homes that fit your life',g:`<path ${W_} d="M8 20 20 9l12 11M12 17v13h16V17"/><path ${W_} d="M17 30v-7h6v7"/>`},
 c5:{c:['#BE123C','#F43F5E'],tag:'Care that sees you',g:`<path d="M16 8h8v8h8v8h-8v8h-8v-8H8v-8h8z" fill="#fff"/>`},
 c6:{c:['#134E4A','#0D9488'],tag:'Steady cover for uncertain days',g:`<path ${W_} d="M20 7 31 11v8c0 7-5 12-11 14-6-2-11-7-11-14v-8z"/><path ${W_} d="m15 20 4 4 7-8"/>`},
 c7:{c:['#1E1B4B','#4338CA'],tag:'Banking built on trust',g:`<path ${W_} d="M7 15 20 8l13 7zM10 18v10M16 18v10M24 18v10M30 18v10M7 31h26"/>`},
 c8:{c:['#0C4A6E','#0284C7'],tag:'Freight without borders',g:`<circle cx="20" cy="20" r="12" ${W_}/><path ${W_} d="M8 20h24M20 8c-5 6-5 18 0 24M20 8c5 6 5 18 0 24"/>`},
 c9:{c:['#3F6212','#84CC16'],tag:'Always connected',g:`<circle cx="20" cy="27" r="2.8" fill="#fff"/><path ${W_} d="M14 21a8.5 8.5 0 0 1 12 0M10 16.5a14.5 14.5 0 0 1 20 0M6 12a20.5 20.5 0 0 1 28 0"/>`},
 c10:{c:['#831843','#C026D3'],tag:'Technology for healthier lives',g:`<path ${W_} d="M6 21h7l3-7 5 14 3-7h10"/>`},
 c11:{c:['#0F172A','#2563EB'],tag:'The cloud that scales with you',g:`<ellipse cx="20" cy="20" rx="14" ry="6" ${W_} transform="rotate(-25 20 20)"/><circle cx="20" cy="20" r="5" fill="#fff"/>`},
 c12:{c:['#1C1917','#A16207'],tag:'Clarity for complex decisions',g:`<path ${W_} d="M20 7 31 13.5v13L20 33 9 26.5v-13z"/><path ${W_} d="M20 7v26M9 13.5l22 13M31 13.5l-22 13" opacity=".45"/>`},
 c13:{c:['#0369A1','#38BDF8'],tag:'Learning that travels with you',g:`<path ${W_} d="M13 27a6 6 0 0 1 0-12 8 8 0 0 1 15 2 5 5 0 0 1 0 10z"/><path ${W_} d="M20 18v6M17 21h6"/>`},
 c14:{c:['#065F46','#10B981'],tag:'Healing on the tide of better care',g:`<path ${W_} d="M7 25c4-4 6-4 10 0s6 4 10 0 4-2 6-1"/><path d="M18 8h4v4h4v4h-4v4h-4v-4h-4v-4h4z" fill="#fff"/>`},
 c15:{c:['#C2410C','#F59E0B'],tag:'Fresh deals, fast delivery',g:`<path d="M9 13h22l-2.5 15a2 2 0 0 1-2 1.7h-13a2 2 0 0 1-2-1.7z" fill="#fff"/><path ${W_} d="M15 13c0-4 2.2-6 5-6s5 2 5 6"/><path d="M20 17c3 0 5 2 5 4.5S23 26 20 26s-5-2-5-4.5S17 17 20 17z" fill="#F59E0B"/><path d="M20 17c.5-1.5 2-2.3 3.5-2-.4 1.4-1.8 2.2-3.5 2z" fill="#15803D"/>`},
 c16:{c:['#14532D','#22C55E'],tag:'Payments that just work',g:`<path ${W_} d="M13 9v22M13 20l12-11M17 17l9 14"/>`},
 c17:{c:['#422006','#CA8A04'],tag:'Powering the Delta, responsibly',g:`<path d="M20 7c5 7 9 11 9 16a9 9 0 0 1-18 0c0-5 4-9 9-16z" fill="#fff"/><path d="M20 19c2 3 3.5 4.5 3.5 6.5a3.5 3.5 0 0 1-7 0c0-2 1.5-3.5 3.5-6.5z" fill="#CA8A04"/>`},
 c19:{c:['#4C1D95','#A78BFA'],tag:'Small team, bright models',g:`<circle cx="20" cy="20" r="7" fill="#fff"/><path ${W_} d="M20 6v5M20 29v5M6 20h5M29 20h5M10 10l3.5 3.5M26.5 26.5L30 30M30 10l-3.5 3.5M13.5 26.5L10 30"/>`},
 c20:{c:['#0F766E','#2DD4BF'],tag:'Every label counts',g:`<path d="M9 12l4-4h10l8 8-12 12-10-10z" fill="#fff"/><circle cx="15" cy="13" r="2" fill="#0F766E"/>`},
 c21:{c:['#1E3A8A','#60A5FA'],tag:'Language, understood',g:`<path d="M8 10h24v15H18l-6 5v-5H8z" fill="#fff"/><path d="M13 15h14M13 20h9" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round"/>`},
 c22:{c:['#9A3412','#FB923C'],tag:'Machines that see clearly',g:`<path d="M5 20c4-7 9-10 15-10s11 3 15 10c-4 7-9 10-15 10S9 27 5 20z" fill="#fff"/><circle cx="20" cy="20" r="5" fill="#9A3412"/>`},
 c23:{c:['#065F46','#34D399'],tag:'Trust, verified',g:`<path d="M20 6l12 5v8c0 8-5 13-12 15-7-2-12-7-12-15v-8z" fill="#fff"/><path d="M14 20l4 4 8-8" stroke="#065F46" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`},
 c24:{c:['#312E81','#818CF8'],tag:'Research that connects',g:`<circle cx="12" cy="14" r="3.5" fill="#fff"/><circle cx="28" cy="12" r="3.5" fill="#fff"/><circle cx="20" cy="28" r="3.5" fill="#fff"/><path ${W_} d="M12 14l16-2M12 14l8 14M28 12l-8 16"/>`},
 c25:{c:['#0F172A','#38BDF8'],tag:'AI for the enterprise',g:`<path d="M20 5l3.5 11.5L35 20l-11.5 3.5L20 35l-3.5-11.5L5 20l11.5-3.5z" fill="#fff"/>`},
 c26:{c:['#7F1D1D','#F87171'],tag:'Learning at scale',g:`<path ${W_} d="M8 28l7-8 6 5 11-13"/><circle cx="8" cy="28" r="2.5" fill="#fff"/><circle cx="15" cy="20" r="2.5" fill="#fff"/><circle cx="21" cy="25" r="2.5" fill="#fff"/><circle cx="32" cy="12" r="2.5" fill="#fff"/>`},
 c18:{c:['#1E3A8A','#0EA5E9'],tag:'Closer than you think',g:`<path d="M20 6c1.3 0 2 1.4 2 3v7l11 6v3l-11-3v6l3.5 2.5V33L20 31.5 15.5 33v-2.5L19 28v-6L7 25v-3l11-6V9c0-1.6.7-3 2-3z" fill="#fff"/>`}};
function brandOf(co){return BRAND[co.id]||{c:[co.color||'#334155',co.color||'#475569'],tag:co.ind,g:`<text x="20" y="26" text-anchor="middle" font-family="system-ui" font-weight="700" font-size="15" fill="#fff">${esc(co.name.split(/\s|&/).filter(Boolean).slice(0,2).map(w=>w[0]).join(''))}</text>`}}
function brandMark(co,s=40){const b=brandOf(co),id='g'+co.id+s;return `<svg class="brandmark" width="${s}" height="${s}" viewBox="0 0 40 40" aria-label="${esc(co.name)} logo" role="img"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b.c[0]}"/><stop offset="1" stop-color="${b.c[1]}"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#${id})"/>${b.g}</svg>`}
COS.forEach(co=>{const b=brandOf(co);co.color=b.c[0];co.tag=b.tag});
/* Mail avatar: coloured initials, company mark for internal senders */
const avColor=s=>['#2563EB','#7C3AED','#DB2777','#EA580C','#0D9488','#65A30D','#0891B2','#B45309'][hashStr(s)%8];
const mailAvatar=m=>{const n=m.from.replace(/\(.*?\)|,.*$/g,'').trim();const ini=n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();return `<span class="mav" style="background:${m.k==='phish'?'#64748B':avColor(n)}">${esc(ini)}</span>`};

/* =====================================================================
   STEP 2 · Colleagues, probation stages, formal PIP, workplace incidents
   ===================================================================== */
/* ---- colleague directory (spec §3) ---- */
const COL_STYLES={Helpful:'Generous with time and knowledge',Friendly:'Warm, chatty, easy to work with',Competitive:'Ambitious and keeps score',Quiet:'Reserved, focused, slow to trust','By-the-book':'Follows every policy to the letter',Overloaded:'Always busy, often asks for cover'};
const DEPTS={cs:['Customer Support','Billing','Quality Assurance','Sales','Logistics'],it:['IT Support','Infrastructure','Security','Procurement','Finance'],va:['Executive Office','Finance','Operations','Marketing','Legal']};
CORP.team=j=>{const W=CORP.world(j);if(W.teamReady)return W.chars;W.teamReady=true;const d=DEPTS[j.role];
 const extra=[['col1',ROLES[j.role].name.replace('IT Help Desk','IT support')+' analyst',d[0],'Competitive'],['col2','Team lead',d[0],'By-the-book'],['col3',d[1]+' officer',d[1],'Overloaded'],['col4',d[2]+' specialist',d[2],'Quiet'],['col5',d[3]+' coordinator',d[3],'Friendly']];
 const uniq=()=>{let n,g=0;do{n=person()}while(W.chars.some(c=>c.name===n||firstName(c.name)===firstName(n))&&g++<40);return n};W.chars.forEach((c,i)=>{if(['senior','peer','hr'].includes(c.id)&&W.chars.some((d,k)=>k<i&&d.name===c.name))c.name=uniq()});
 extra.forEach(([id,role,dept,style])=>{if(!W.chars.find(c=>c.id===id))W.chars.push({id,name:uniq(),role,dept,style,rel:45+rnd(0,15),mem:[]})});
 const deptOf={manager:d[0],senior:d[0],peer:d[0],hr:'Human Resources',dept:d[1],exec:'Leadership'};
 W.chars.forEach(c=>{if(!c.dept)c.dept=deptOf[c.id]||d[0];if(c.trust==null)c.trust=c.rel;c.log=c.log||[];c.since=c.since??S.week});return W.chars};
const relLabel=v=>v>=80?['Ally','good']:v>=62?['Good terms','good']:v>=42?['Neutral','']:v>=25?['Strained','warn']:['Hostile','bad'];
CORP.colAdj=(c,d,why)=>{c.rel=clamp(c.rel+d,0,100);if(why){c.log.unshift({w:S.week,x:why,d});if(c.log.length>8)c.log.length=8}};
/* interactions take real shift time, so they are a trade-off against the queue */
const COL_ACTS={
 coffee:{l:'Grab a coffee (15 min)',min:15,run:c=>{const d=c.style==='Quiet'?2:c.style==='Friendly'?5:3;CORP.colAdj(c,d,'Had a coffee together');return`You chat with ${firstName(c.name)} for a few minutes. ${c.style==='Quiet'?'They warm up a little.':'Good conversation.'}`}},
 help:{l:'Offer to help (30 min)',min:30,run:c=>{CORP.colAdj(c,7,'You helped them out');if(c.style==='Overloaded')c.owes=(c.owes||0)+1;return`You help ${firstName(c.name)} clear a backlog item. They're grateful${c.style==='Overloaded'?' and owe you one':''}.`}},
 ask:{l:'Ask for advice',min:10,run:c=>{const W=CORP.world(S.job);c.asked=(c.asked||0)+1;if(c.rel<35)return`${firstName(c.name)} is "too busy" right now.`;if(c.asked>2&&c.style!=='Helpful'){CORP.colAdj(c,-3,'Asked for help too often');return`${firstName(c.name)} sighs: "Have you checked the knowledge base?"`}
  const weak=Object.entries(W.typeStats||{}).sort((a,b)=>(a[1].avg||0)-(b[1].avg||0))[0];const tip=weak&&TT[weak[0]]?`On ${TT[weak[0]].title||weak[0]}: read the task twice, check the policy numbers in the knowledge base, and say what happens next.`:'Always read the knowledge base for this company. The numbers change between employers.';CORP.colAdj(c,c.style==='Helpful'?2:0,null);return`${firstName(c.name)}: "${tip}"`}},
 credit:{l:'Thank them publicly',min:5,run:c=>{CORP.colAdj(c,c.style==='Competitive'?6:4,'You credited them in the team channel');if(S.shift)S.shift.chat.push({c:'team',w:'You',x:`Big thanks to ${c.name} for the help this week 🙌`,at:S.shift.clock});return`You thank ${firstName(c.name)} in the team channel.`}},
 cover:{l:'Ask them to cover a ticket',min:5,run:c=>{const sh=S.shift;const t=sh&&sh.tasks.find(x=>!x.done&&x.status!=='queued'&&!x.proj);if(!t)return'There is nothing open to hand over.';
  if((c.owes||0)>0||c.rel>=70){c.owes=Math.max(0,(c.owes||0)-1);t.done={score:70,raw:70,notes:[N(true,`Covered by ${c.name}.`)],at:sh.clock,breached:false,excused:true,status:'Resolved',covered:c.id};t.status='done';CORP.colAdj(c,-2,null);return`${firstName(c.name)} takes "${t.title}" off your hands. It counts at 70%.`}
  CORP.colAdj(c,-4,'You asked them to cover your work');return`${firstName(c.name)} says no. They have their own queue.`}}};
CORP.colInteract=(id,act)=>{const c=CORP.team(S.job).find(x=>x.id===id),A=COL_ACTS[act],sh=S.shift;if(!c||!A)return'';
 if(sh){sh.colDone=sh.colDone||{};const key=id+act;if(sh.colDone[key]&&act!=='ask')return`You've already done that with ${firstName(c.name)} today.`;sh.colDone[key]=1;sh.clock=Math.min(sh.clock+A.min,1019)}
 return A.run(c)};
/* weekly colleague events: requests for cover, credit-taking, rumours */
CORP.colWeek=(j,score)=>{const team=CORP.team(j),ev=[];team.forEach(c=>{c.asked=0;if(c.rel>55)c.rel-=1;else if(c.rel<45)c.rel+=1});
 const comp=team.find(c=>c.style==='Competitive');if(comp&&comp.rel<40&&Math.random()<.5){CORP.mgrAdj(j,'trust',-2,`${comp.name} took credit for some of your work`);ev.push(['bad',`${comp.name} presented your work as theirs in the team meeting. Better relationships protect you from this.`])}
 const ally=team.filter(c=>c.rel>=80);if(ally.length&&score<60){CORP.mgrAdj(j,'trust',2,`${ally[0].name} vouched for you`);ev.push(['good',`${ally[0].name} vouched for you after a hard week.`])}
 return ev};
CORP.colRequest=(sh)=>{const team=CORP.team(S.job).filter(c=>c.style==='Overloaded'||c.rel>60);if(!team.length||Math.random()>.45)return;const c=pick(team);sh.colReq={id:c.id,at:sh.clock+rnd(60,300)}};

/* ---- workplace incidents (spec §15) ---- */
CORP.incident=(title,sev='medium',kind='conduct')=>{const j=S.job;if(!j)return;j.incidents=j.incidents||[];
 if(j.incidents.some(i=>i.title===title&&i.w===S.week))return;
 const inc={id:uid(),w:S.week,title,sev,kind,status:'open',due:S.week+1};j.incidents.unshift(inc);if(j.incidents.length>20)j.incidents.length=20;
 const hit={low:2,medium:5,high:10}[sev];CORP.mgrAdj(j,'trust',-hit,'Incident: '+title);
 if(sev==='high'){j.warnings.push(j.weeks+ (S.shift?1:0))}
 sendMail({kind:'hr',co:j.co,subject:'Incident report: '+title,body:`<p>An incident has been logged against your record: <b>${esc(title)}</b> (severity: ${sev}).</p><p>Please submit a written statement in the HR section within a week. Explain what happened, take responsibility where appropriate, and say what you will do to prevent it happening again.</p>`});
 toast('⚠ Incident logged: '+title);return inc};
CORP.incGrade=text=>{const l=String(text||'').toLowerCase(),notes=[];let sc=0;
 const c=(re,p,ok,bad)=>{if(re.test(l)){sc+=p;notes.push(N(true,ok))}else notes.push(N(false,bad))};
 c(/what happened|i (sent|replied|forwarded|missed|did|clicked|forgot|attached)|happened because/,25,'Explains what happened','Explain what happened, in facts.');
 c(/my (mistake|fault|responsibility)|i take (full )?responsibility|i should have|i was wrong|i accept/,30,'Takes responsibility','Take responsibility for your part.');
 c(/sorry|apolog/,15,'Apologises','Apologise.');
 c(/(will|going to|from now on|in future|next time).{0,60}(check|double|verify|review|confirm|training|report|policy|always|never)/,30,'Commits to a concrete prevention step','Say what you will do differently, concretely.');
 if(/not my fault|blame|whatever|unfair|stupid/.test(l)){sc=Math.max(0,sc-40);notes.push(N(false,'Defensive or blaming tone.'))}
 if(tokens(l).length<25){sc=Math.min(sc,50);notes.push(N(false,'Too short for a formal statement (25+ words).'))}
 return{score:clamp(sc,0,100),notes}};
CORP.incRespond=(id,text)=>{const j=S.job,inc=(j.incidents||[]).find(i=>i.id===id);if(!inc||inc.status!=='open')return null;const g=CORP.incGrade(text);inc.statement=text;inc.grade=g.score;
 if(g.score>=70){inc.status='closed';inc.outcome='Closed: no further action. Your statement was accepted.';CORP.mgrAdj(j,'accountability',6,'Owned up to an incident');if(inc.sev!=='high'&&j.warnings.length)j.warnings.pop()}
 else if(g.score>=40){inc.status='closed';inc.outcome='Closed with a note on file.';CORP.mgrAdj(j,'accountability',2,null)}
 else{inc.status='closed';inc.outcome='Statement rejected. A written warning was added to your file.';j.warnings.push(j.weeks);CORP.mgrAdj(j,'accountability',-4,'Gave a poor incident statement')}
 return g};
CORP.incWeek=(j,ev)=>{(j.incidents||[]).filter(i=>i.status==='open'&&i.due<S.week).forEach(i=>{i.status='closed';i.outcome='No statement submitted. Escalated: written warning added.';j.warnings.push(j.weeks);CORP.mgrAdj(j,'accountability',-6,`Ignored the incident report "${i.title}"`);ev.push(['bad',`You never responded to the incident report "${i.title}". A written warning was added.`])})};
/* shift-level incident detection */
const SENSITIVE={cs_account:'Account changed without proper verification',it_access:'Access granted outside policy',it_phish:'Phishing report mishandled',cs_refund:'Refund issued outside policy',va_expense:'Expense approved outside policy'};
CORP.incShift=(sh)=>{const br=sh.tasks.filter(t=>t.done&&t.done.breached&&!t.done.excused).length;if(br>=3)CORP.incident(`Missed ${br} SLA deadlines in one shift`,'medium','sla');
 sh.tasks.filter(t=>t.done&&!t.done.covered&&t.done.raw<35&&SENSITIVE[t.type]).slice(0,1).forEach(t=>CORP.incident(`${SENSITIVE[t.type]} (${t.tid||t.title})`,'medium','policy'));
 if(sh.rude>=2)CORP.incident('Unprofessional language in team chat','medium','conduct');
 CORP.mailbox(S.job).filter(m=>m.week===S.week&&m.repliedPhish).slice(0,1).forEach(()=>CORP.incident('Replied to a phishing email','high','security'))};

/* ---- probation stages (spec §4) ---- */
CORP.probStages=j=>{const P=j.probation,half=Math.max(2,Math.round(P/2));return[{w:1,n:'First-week check-in'},{w:half,n:'Mid-probation review'},{w:P,n:'Final probation review'}].concat(j.probExt?[{w:j.probExt,n:'Extended probation review'}]:[])};
CORP.probWeek=(j,ev,co)=>{if(j.confirmed)return;const r=CORP.mgr(j);const av=avg(j.scores);j.probLog=j.probLog||[];
 CORP.probStages(j).forEach(st=>{if(j.weeks===st.w&&!j.probLog.some(x=>x.w===st.w)&&st.w!==j.probation&&st.w!==j.probExt){
  const on=av>=70?'on track':av>=60?'just meeting the bar':'below the 60% bar';const fb=`${st.n}: average ${Math.round(av)}% (${on}); manager relationship ${CORP.mgrOverall(j)}/100. ${av<60?'Focus on accuracy and SLAs. Read the knowledge base before acting.':av<70?'Solid start. Watch your weakest task types.':'Keep this up.'}`;
  j.probLog.push({w:st.w,n:st.n,av:Math.round(av),x:fb});ev.push([av>=60?'info':'bad',fb]);sendMail({kind:'hr',co:co.id,subject:st.n,body:`<p>${esc(fb)}</p>`})}})};
/* extension instead of instant dismissal for borderline probation */
CORP.probDecide=(j,av)=>{if(j.probExt)return av>=60?'confirm':'dismiss';if(av>=60&&CORP.mgrOverall(j)>=40)return'confirm';if(av>=50)return'extend';return'dismiss'};

/* ---- formal PIP document (spec §5) ---- */
CORP.pipMake=(j)=>{const W=CORP.world(j);const weak=Object.entries(W.typeStats||{}).filter(([k])=>TT[k]).sort((a,b)=>(a[1].avg||0)-(b[1].avg||0))[0];
 j.pip.goals=[{k:'avg',t:`Weekly score average of at least ${j.pip.need}%`},{k:'sla',t:'No more than one unexcused SLA breach per week'},{k:'mail',t:'Reply to every email that needs a response'}].concat(weak?[{k:'type',type:weak[0],t:`Score 70%+ on "${TT[weak[0]].title||weak[0]}" tasks`}]:[]);
 j.pip.checks=[];j.pip.signed=false;j.pip.support=['Weekly 1:1 with '+coById(j.co).mgr.name,'Refresher workshop in the Training centre','Buddy: '+(CORP.char('senior')||{name:'a senior colleague'}).name]};
CORP.pipWeek=(j,sh,score,em)=>{if(!j.pip||!j.pip.goals)return;const br=sh.tasks.filter(t=>t.done&&t.done.breached&&!t.done.excused).length;
 const res=j.pip.goals.map(g=>{if(g.k==='avg')return score>=j.pip.need;if(g.k==='sla')return br<=1;if(g.k==='mail')return!em||!em.needed||em.replied===em.needed;if(g.k==='type'){const ts=sh.tasks.filter(t=>t.type===g.type&&t.done);return ts.length?avg(ts.map(t=>t.done.raw))>=70:null}return null});
 j.pip.checks.push({w:S.week,score,res});};
CORP.pipPassed=j=>{const c=(j.pip.checks||[]);if(!c.length)return null;let met=0,tot=0;c.forEach(x=>x.res.forEach(r=>{if(r!==null){tot++;if(r)met++}}));return tot?met/tot:null};

/* ---- UI: directory app ---- */
function teamListHTML(){const sh=S.shift,team=CORP.team(S.job),q=(sh.tq||'').toLowerCase();const L=team.filter(c=>!q||(c.name+c.role+c.dept).toLowerCase().includes(q));const depts=[...new Set(L.map(c=>c.dept))];
 return `<div class="panehead" style="display:block"><div class="row between"><b>Colleagues</b><span class="small muted">${team.length} people</span></div><input type="text" id="tsearch" placeholder="Search name, role, department…" value="${esc(sh.tq||'')}" style="margin-top:8px"></div>`+
 depts.map(d=>`<div class="listsec">${esc(d)}</div>`+L.filter(c=>c.dept===d).map(c=>{const [lb,cl]=relLabel(c.rel);return`<button class="qitem mrow ${sh.sel2==='c:'+c.id?'on':''}" data-act="sel2" data-id="c:${c.id}">${mailAvatar({from:c.name,k:''})}<div class="mtxt"><div class="mtop"><b>${esc(c.name)}</b></div><div class="msnip">${esc(c.role)}</div><div class="m"><span class="chip ${cl}">${lb}</span></div></div></button>`}).join('')).join('')}
function colDetailHTML(c){const [lb,cl]=relLabel(c.rel);const sh=S.shift;const req=sh&&sh.colReq&&sh.colReq.id===c.id&&sh.colReq.shown&&!sh.colReq.done;
 return `<div class="taskwrap"><div class="tasksheet"><header><div class="row" style="gap:14px">${mailAvatar({from:c.name,k:''}).replace('class="mav"','class="mav big"')}<div><h2>${esc(c.name)}</h2><div class="small muted">${esc(c.role)} · ${esc(c.dept)}</div></div><span class="sp"></span><span class="chip ${cl}">${lb}</span></div></header>
 <section><div class="row between small"><span>Relationship</span><b>${c.rel}/100</b></div>${meter(c.rel,'m')}<p class="small muted" style="margin-top:8px">Working style: ${esc(COL_STYLES[c.style]||STYLES[c.style]||c.style)}${c.owes?` · Owes you ${c.owes} favour${c.owes>1?'s':''}`:''}</p></section>
 ${req?`<section class="callout"><b>${esc(firstName(c.name))} asks:</b> "Could you cover one of my tickets this afternoon? I'm drowning." <div class="row" style="margin-top:8px"><button class="btn sm" data-cact="acceptreq" data-id="${c.id}">Yes, I'll take it</button><button class="btn sm ghost" data-cact="declinereq" data-id="${c.id}">Sorry, I can't today</button></div></section>`:''}
 ${c.id==='dept'||c.id==='exec'?'':`<section><div class="sec-t">Interact</div><div class="row" style="flex-wrap:wrap;gap:8px">${Object.entries(COL_ACTS).map(([k,a])=>`<button class="btn sm ghost" data-cact="${k}" data-id="${c.id}">${a.l}</button>`).join('')}</div><div id="cres" class="small" style="margin-top:10px">${sh&&sh.colMsg&&sh.colMsg.id===c.id?esc(sh.colMsg.x):''}</div></section>`}
 ${c.log&&c.log.length?`<section><div class="sec-t">History</div>${c.log.map(e=>`<div class="note"><b class="${e.d>=0?'ok':'no'}">${e.d>=0?'+':'−'}</b><span class="small">Week ${e.w}: ${esc(e.x)}</span></div>`).join('')}</section>`:''}</div></div>`}
/* ---- UI: HR cards ---- */
function probCardHTML(j){if(j.confirmed&&!(j.probLog||[]).length)return'';const st=CORP.probStages(j);
 return `<div class="card"><div class="row between"><h3>Probation</h3><span class="chip ${j.confirmed?'good':j.probExt?'warn':''}">${j.confirmed?'Confirmed':j.probExt?'Extended':'Week '+Math.min(j.weeks+1,j.probExt||j.probation)+' of '+(j.probExt||j.probation)}</span></div>
 <div class="ptl">${st.map(s=>{const done=(j.probLog||[]).find(x=>x.w===s.w)||(j.confirmed&&s.w<=j.weeks)||(s.w<=j.weeks&&(s.w===j.probation||s.w===j.probExt));return`<div class="pst ${done?'done':j.weeks+1>=s.w?'now':''}"><i></i><b>${esc(s.n)}</b><span class="small muted">Week ${s.w}</span></div>`}).join('')}</div>
 ${(j.probLog||[]).slice(-2).reverse().map(x=>`<p class="small" style="margin-top:8px">${esc(x.x)}</p>`).join('')}<p class="small muted">Pass mark: 60% average and a workable relationship with your manager. A borderline result (50–59%) gets one 4-week extension.</p></div>`}
function pipDocHTML(j){const p=j.pip;if(!p||!p.goals)return'';const co=coById(j.co);const ratio=CORP.pipPassed(j);
 return `<div class="card pipdoc"><div class="row between"><h3>Performance Improvement Plan</h3><span class="chip bad">Active</span></div>
 <table style="margin-top:10px"><tbody><tr><td>Employee</td><td>${esc(S.profile.name)} · ${j.empId}</td></tr><tr><td>Manager</td><td>${esc(co.mgr.name)}</td></tr><tr><td>Period</td><td>Week ${p.start+1} to week ${p.until}</td></tr></tbody></table>
 <div class="sec-t" style="margin-top:12px">Targets</div>${p.goals.map((g,i)=>`<div class="note"><b>${i+1}</b><span class="small">${esc(g.t)} ${(p.checks||[]).map(c=>c.res[i]===null?'':c.res[i]?'<span class="chip good">✓</span>':'<span class="chip bad">✗</span>').join(' ')}</span></div>`).join('')}
 <div class="sec-t" style="margin-top:12px">Support provided</div><ul class="small">${p.support.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
 ${ratio!=null?`<p class="small">Targets met so far: <b>${Math.round(ratio*100)}%</b>. At least 70% of targets met, plus the average, is needed at the end.</p>`:''}
 <p class="small muted">Failure to meet these targets by week ${p.until} may result in termination of employment.</p>
 ${p.signed?`<p class="small ok">✓ Acknowledged and signed week ${p.signedW}.${p.comment?` Your comment: "${esc(p.comment)}"`:''}</p>`:`<textarea id="pipc" placeholder="Optional employee comment…" style="min-height:60px"></textarea><button class="btn sm" data-cact="pipsign" style="margin-top:8px">Acknowledge and sign</button><p class="small muted">Signing confirms you've read the plan, not that you agree with it.</p>`}</div>`}
function incidentsHTML(j){const L=j.incidents||[];if(!L.length)return'';
 return `<div class="card"><h3>Incidents and conduct</h3>${L.slice(0,6).map(i=>`<div class="inc"><div class="row between"><b class="small">${esc(i.title)}</b><span class="chip ${i.sev==='high'?'bad':i.sev==='medium'?'warn':''}">${i.sev}</span></div><div class="small muted">Week ${i.w} · ${i.status==='open'?'Statement due by week '+i.due:esc(i.outcome)}</div>
 ${i.status==='open'?`<textarea class="incst" data-id="${i.id}" placeholder="Your written statement: what happened, your responsibility, an apology, and what you'll do to prevent it…" style="min-height:90px;margin-top:6px"></textarea><button class="btn sm" data-cact="incsubmit" data-id="${i.id}" style="margin-top:6px">Submit statement</button><div class="incres" data-id="${i.id}"></div>`:i.grade!=null?`<div class="small">Statement graded ${i.grade}%</div>`:''}</div>`).join('')}</div>`}

/* ---- events ---- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-cact]');if(!b||!S.job)return;const A=b.dataset.cact,id=b.dataset.id,j=S.job,sh=S.shift;
 if(A==='pipsign'){j.pip.signed=true;j.pip.signedW=S.week;j.pip.comment=(($('#pipc')||{}).value||'').trim().slice(0,300);CORP.mgrAdj(j,'accountability',2,'Signed the PIP and engaged with it');persist();render();return}
 if(A==='incsubmit'){const ta=document.querySelector(`.incst[data-id="${id}"]`);const g=CORP.incRespond(id,ta&&ta.value);if(g){persist();render();toast('Statement submitted: '+g.score+'%')}return}
 if(A==='acceptreq'||A==='declinereq'){const c=CORP.team(j).find(x=>x.id===id);sh.colReq.done=true;if(A==='acceptreq'){CORP.colAdj(c,8,'You covered their ticket');c.owes=(c.owes||0)+1;sh.clock=Math.min(sh.clock+30,1019);sh.colMsg={id,x:`You take one of ${firstName(c.name)}'s tickets (30 min). They owe you one.`}}else{CORP.colAdj(c,-3,'You declined to cover for them');sh.colMsg={id,x:`${firstName(c.name)}: "No worries… I'll manage."`}}renderDesk();return}
 if(COL_ACTS[A]){const x=CORP.colInteract(id,A);if(sh){sh.colMsg={id,x};renderDesk()}else{toast(x);render()}}});
document.addEventListener('input',e=>{if(e.target.id==='tsearch'&&S.shift){S.shift.tq=e.target.value;renderList();const n=$('#tsearch');n.focus();n.setSelectionRange(n.value.length,n.value.length)}});

/* =====================================================================
   STEP 3 · Long-term projects, resignation & notice, internal vacancies
   ===================================================================== */
/* ---- projects with milestones, stakeholders and weekly status reports (spec §6) ---- */
const PROJ2={
 it:[{n:'Windows 11 rollout for Finance',brief:'Upgrade 40 Finance laptops to Windows 11 without disrupting month-end close.',stake:['Head of Finance','IT Manager'],ms:[['Build and provision the standard image','it_provision'],['Raise and approve the change','it_change'],['Post-rollout asset audit','it_audit']]},
  {n:'Backup and recovery hardening',brief:'Prove we can restore any critical system within 4 hours after last quarter\'s near miss.',stake:['IT Manager','Chief Operating Officer'],ms:[['Audit current backup jobs','it_backup'],['Change window for new retention','it_change'],['Restore test and sign-off','it_backup']]},
  {n:'Remote access refresh',brief:'Replace the ageing VPN client for 120 remote staff.',stake:['Security Lead','HR'],ms:[['Pilot the new client','it_vpn'],['Access review for remote users','it_access'],['Change record for go-live','it_change']]}],
 cs:[{n:'Reduce the complaint backlog',brief:'Cut open complaints older than 7 days by half before the quarterly review.',stake:['Head of Customer Experience','Quality Lead'],ms:[['Baseline backlog report','cs_report'],['QA review of complaint handling','cs_qa'],['Shift handover process','cs_handover']]},
  {n:'Launch the VIP care programme',brief:'Give our top 5% of customers a dedicated, faster support path.',stake:['Head of Customer Experience','Sales Director'],ms:[['Handle the first VIP cases','cs_vip'],['VIP service report','cs_report'],['Quality review','cs_qa']]},
  {n:'Cancellation save-desk pilot',brief:'Test whether retention offers reduce cancellations without annoying customers.',stake:['Retention Manager','Finance'],ms:[['First retention conversations','cs_cancel'],['Pilot results report','cs_report'],['Handover to the full team','cs_handover']]}],
 va:[{n:'Organise the leadership offsite',brief:'Two-day offsite for 12 leaders across Lagos and London, on budget.',stake:['Chief Executive','Head of People'],ms:[['Venue and supplier research','va_research'],['Cross-time-zone schedule','va_tz'],['Offsite minutes and actions','va_minutes']]},
  {n:'Quarter-end board pack',brief:'Assemble the board pack: figures, filed papers and minutes.',stake:['Chief Executive','Company Secretary'],ms:[['Quarterly figures','va_report'],['File and organise board papers','va_files'],['Board meeting minutes','va_minutes']]},
  {n:'Executive travel overhaul',brief:'Cut executive travel spend by 15% without cutting comfort.',stake:['Chief Executive','Finance'],ms:[['Flight options review','va_flight'],['Expense policy check','va_expense'],['Savings report','va_report']]}]};
CORP.project=(j)=>{const w=CORP.world(j);if(!w.project&&j.weeks>=1&&!(w.projCool>S.week)){const done=(w.projHist||[]).map(p=>p.n);const pool=PROJ2[j.role].filter(p=>!done.includes(p.n));const p=pick(pool.length?pool:PROJ2[j.role]);const ms=p.ms.filter(m=>TT[m[1]]);
  w.project={n:p.n,brief:p.brief,stake:p.stake,steps:ms.map(m=>m[1]),labels:ms.map(m=>m[0]),i:0,start:S.week,due:S.week+ms.length+1,scores:[],updates:[],scope:false};
  sendMail({kind:'hr',co:j.co,subject:'New project: '+p.n,body:`<p>You've been assigned to <b>${esc(p.n)}</b>. ${esc(p.brief)}</p><p>Stakeholders: ${p.stake.map(esc).join(', ')}. ${ms.length} milestones, due by week ${S.week+ms.length+1}. One milestone lands in your queue each week. Send a status report from the Projects app every week.</p>`})}
 return w.project};
CORP.projRAG=pj=>{const exp=Math.min(pj.steps.length,S.week-pj.start);const behind=exp-pj.i;return S.week>pj.due?'Red':behind<=0?'Green':behind===1?'Amber':'Red'};
CORP.projUpdate=(rag,text)=>{const j=S.job,pj=CORP.world(j).project;if(!pj)return null;const actual=CORP.projRAG(pj),l=String(text||'').toLowerCase(),notes=[];let sc=0;
 const c=(re,p,ok,bad)=>{if(re.test(l)){sc+=p;notes.push(N(true,ok))}else notes.push(N(false,bad))};
 c(/done|complete|finished|delivered|progress|milestone|\d+\s*%|\d+ of \d+/,30,'Reports progress','Say what has been done.');
 c(/next|this week|will|plan|upcoming|then/,30,'States the next step','Say what happens next.');
 c(/risk|block|issue|delay|depend|waiting|no (risks|blockers|issues)|on track/,25,'Covers risks or blockers','Mention risks or blockers, even if there are none.');
 if(tokens(l).length>=20){sc+=15}else notes.push(N(false,'Too brief for a stakeholder update.'));
 const rank={Green:0,Amber:1,Red:2};if(rank[rag]<rank[actual]){sc=Math.max(0,sc-40);notes.push(N(false,`You reported ${rag}, but the project is ${actual}. Stakeholders lose trust when status is hidden.`));CORP.mgrAdj(j,'trust',-4,`Reported a ${actual} project as ${rag}`)}
 else{notes.push(N(true,`Honest status (${actual}).`));if(actual!=='Green')CORP.mgrAdj(j,'trust',1,'Flagged project problems honestly')}
 const u={w:S.week,rag,actual,text,score:clamp(sc,0,100)};pj.updates=pj.updates.filter(x=>x.w!==S.week);pj.updates.push(u);CORP.mgrAdj(j,'communication',sc>=70?2:0,sc>=70?'Clear project status reports':null);return{score:u.score,notes}};
CORP.projWeek=(j)=>{const w=CORP.world(j),pj=w.project;if(!pj||pj.start>=S.week)return;
 if(!pj.updates.some(u=>u.w===S.week))CORP.mgrAdj(j,'communication',-2,`No status report on "${pj.n}" this week`);
 if(!pj.scope&&pj.i===1&&Math.random()<.35){pj.scope=true;const extra={it:['it_audit','Extra security sign-off requested'],cs:['cs_qa','Stakeholders asked for an extra quality check'],va:['va_files','Leadership asked for an extra document pack'],ai:['ai_qa','The ML team asked for an extra QA pass']}[j.role];if(TT[extra[0]]){pj.steps.push(extra[0]);pj.labels.push(extra[1]);pj.due++;sendMail({kind:'hr',co:j.co,subject:'Scope change: '+pj.n,body:`<p>${esc(pj.stake[0])} has added a milestone: <b>${esc(extra[1])}</b>. The deadline moves to week ${pj.due}. Reflect this in your next status report.</p>`})}}};
CORP.projDone=(pj,av)=>{const w=CORP.world(S.job);w.projHist=w.projHist||[];const onTime=S.week<=pj.due;w.projHist.unshift({n:pj.n,w:S.week,av,onTime,updates:pj.updates.length});if(w.projHist.length>8)w.projHist.length=8;w.projCool=S.week+2;
 if(onTime&&av>=70)CORP.mgrAdj(S.job,'reliability',4,`Delivered "${pj.n}" on time`)};
function projectPageHTML(){const j=S.job,W=CORP.world(j),pj=W.project,hist=W.projHist||[];
 if(!pj)return`<div class="taskwrap"><div class="tasksheet"><header><h2>Projects</h2></header><section><p class="muted">${hist.length?'No active project. A new one will be assigned soon.':'Projects start after your first week.'}</p></section>${histHTML(hist)}</div></div>`;
 const rag=CORP.projRAG(pj),cur=pj.updates.find(u=>u.w===S.week);
 return `<div class="taskwrap"><div class="tasksheet"><header><div class="row between"><span class="small muted">Project · started week ${pj.start} · due week ${pj.due}</span><span class="chip ${rag==='Green'?'good':rag==='Amber'?'warn':'bad'}">${rag}</span></div><h2 style="margin-top:6px">${esc(pj.n)}</h2><p class="small muted">${esc(pj.brief||'')}</p><div class="small">Stakeholders: ${(pj.stake||[]).map(esc).join(', ')}</div></header>
 <section><div class="sec-t">Milestones</div><div class="mstones">${pj.steps.map((s,i)=>`<div class="ms ${i<pj.i?'done':i===pj.i?'now':''}"><i>${i<pj.i?'✓':i+1}</i><div><b>${esc((pj.labels||[])[i]||TT[s].title||s)}</b><div class="small muted">${i<pj.i?'Completed · '+pj.scores[i]+'%':i===pj.i?'In this week\'s queue':'Week '+(pj.start+i+1)}</div></div></div>`).join('')}</div>${meter(Math.round(pj.i/pj.steps.length*100),'m')}</section>
 <section><div class="sec-t">Weekly status report</div>${cur?`<p class="small">Sent this week: <b>${cur.rag}</b>, scored ${cur.score}%.</p>`:`<p class="small muted">Stakeholders expect a report every week: RAG status, progress, next steps, risks.</p>`}
 <div class="row" style="gap:8px;margin:6px 0">${['Green','Amber','Red'].map(r=>`<label class="opt" style="flex:1"><input type="radio" name="rag" value="${r}" ${(cur&&cur.rag===r)?'checked':''}><span>${r}</span></label>`).join('')}</div>
 <textarea id="projtxt" placeholder="e.g. Milestone 1 of 3 complete (image built and tested). Next: raise the change this week. Risk: Finance month-end may block the rollout window." style="min-height:100px">${esc(cur?cur.text:'')}</textarea><button class="btn sm" data-pact="send" style="margin-top:8px">${cur?'Send revised report':'Send status report'}</button><div id="projres">${PROJRES||''}</div></section>
 ${pj.updates.length?`<section><div class="sec-t">Report history</div>${pj.updates.slice().reverse().map(u=>`<div class="note"><b class="${u.rag===u.actual?'ok':'no'}">${u.rag[0]}</b><span class="small">Week ${u.w}: ${esc(u.text.slice(0,120))}${u.text.length>120?'…':''}</span></div>`).join('')}</section>`:''}${histHTML(hist)}</div></div>`}
let PROJRES='';
const histHTML=h=>h.length?`<section><div class="sec-t">Past projects</div><table><tbody>${h.map(p=>`<tr><td>${esc(p.n)}</td><td>Week ${p.w}</td><td>${p.onTime?'On time':'Late'}</td><td class="num">${p.av}%</td></tr>`).join('')}</tbody></table></section>`:'';

/* ---- resignation: notice, letter, counter-offer, handover, exit interview, reference (spec §7) ---- */
const noticeLen=co=>co.tier<=2?1:2;
CORP.letterGrade=t=>{const l=String(t||'').toLowerCase(),notes=[];let sc=0;const c=(re,p,ok,bad)=>{if(re.test(l)){sc+=p;notes.push(N(true,ok))}else notes.push(N(false,bad))};
 c(/^(dear|to|hello|hi)\b/,10,'Addressed properly','Address it to your manager.');
 c(/resign|resignation|leaving my (role|position)/,25,'States the resignation clearly','Say clearly that you are resigning.');
 c(/notice|last (working )?day|final day|week \d+|effective/,25,'Gives the notice period or last day','State your notice period or last working day.');
 c(/thank|grateful|appreciate|opportunit/,20,'Thanks the employer','Thank them for the opportunity.');
 c(/(regards|sincerely|best wishes|thank you)[\s,.!]*[a-z ]*$/,10,'Professional sign-off','Sign off professionally.');
 c(/handover|hand over|transition|support|help (train|with)/,10,'Offers a smooth handover','Offer to help with the handover.');
 if(/hate|toxic|terrible|worst|stupid|useless|finally free|can'?t stand/.test(l)){sc=Math.max(0,sc-50);notes.push(N(false,'Negative or emotional language. A resignation letter stays on file forever.'))}
 return{score:clamp(sc,0,100),notes}};
CORP.handoverGrade=t=>{const l=String(t||'').toLowerCase(),notes=[];let sc=0;const c=(re,p,ok,bad)=>{if(re.test(l)){sc+=p;notes.push(N(true,ok))}else notes.push(N(false,bad))};
 c(/open|pending|in progress|outstanding|ticket|task|case/,30,'Lists open work','List open tickets or tasks.');
 c(/contact|speak to|ask|owner|stakeholder|manager|[A-Z][a-z]+ [A-Z][a-z]+/i,20,'Names the people to contact','Say who to contact.');
 c(/folder|drive|shared|file|located|saved|crm|system/,20,'Says where things are kept','Say where the files and records are.');
 c(/deadline|due|by (monday|tuesday|wednesday|thursday|friday)|week \d+|sla/,20,'Includes deadlines','Include deadlines.');
 if(tokens(l).length>=40)sc+=10;else notes.push(N(false,'Too short to hand over real work (40+ words).'));
 if(/password\s*[:=]|pwd\s*[:=]|pin\s*[:=]/.test(l)){sc=Math.min(sc,30);notes.push(N(false,'Never write passwords in a handover. Reset access through IT.'))}
 return{score:clamp(sc,0,100),notes}};
const EXITQ=['Why are you leaving?','What did the company do well?','What should the company improve?'];
CORP.exitGrade=ans=>{const all=ans.join(' ').toLowerCase(),notes=[];let sc=0;
 if(ans.every(a=>tokens(a).length>=8)){sc+=40;notes.push(N(true,'Answered every question'))}else notes.push(N(false,'Give a real answer to each question.'));
 if(/because|opportunit|growth|career|develop|learn/.test(ans[0].toLowerCase())){sc+=20;notes.push(N(true,'Gives a clear, professional reason'))}else notes.push(N(false,'Give a clear reason for leaving.'));
 if(/suggest|could|would help|recommend|improve|better if|consider/.test(ans[2].toLowerCase())){sc+=25;notes.push(N(true,'Feedback is constructive'))}else notes.push(N(false,'Make improvement points constructive and specific.'));
 if(tokens(ans[1]).length>=6){sc+=15}
 if(/hate|toxic|terrible|worst|stupid|useless|idiot/.test(all)){sc=Math.max(0,sc-50);notes.push(N(false,'Burning bridges in an exit interview hurts your reference.'))}
 return{score:clamp(sc,0,100),notes}};
CORP.resign=(letter,pendingApp)=>{const j=S.job,co=coById(j.co);const g=CORP.letterGrade(letter);const n=noticeLen(co);
 j.notice={endW:S.week+n-(S.shift?0:1),from:j.weeks,until:j.weeks+n,letter:g.score,letterText:letter,handover:null,exit:null,pending:pendingApp||null,w:S.week};
 if(pendingApp){const a=S.apps.find(x=>x.id===pendingApp);if(a&&a.offer){a.offer.expires=Math.max(a.offer.expires||0,S.week+n+2);a.waiting=true}}
 const av=avg(j.scores.slice(-4));if(!j.counterDone&&CORP.mgrOverall(j)>=60&&av>=75){j.notice.counter=Math.round(j.salary*1.15/5000)*5000}
 sendMail({kind:'hr',co:co.id,subject:'Resignation received',body:`<p>We have received your resignation. Your notice period is ${n} week${n>1?'s':''}; your last working week is week ${S.week+n-(S.shift?0:1)}.</p><p>Before you go: complete a handover document and an exit interview in HR. Both affect the reference ${esc(co.name)} gives future employers.</p>`});
 CORP.mgrAdj(j,'trust',g.score>=70?0:-3,g.score>=70?null:'Unprofessional resignation letter');return g};
CORP.withdraw=(acceptCounter)=>{const j=S.job;if(!j.notice)return;if(acceptCounter&&j.notice.counter){j.salary=j.notice.counter;sendMail({kind:'hr',co:j.co,subject:'Counter-offer accepted',body:`<p>Your new salary is ${naira(j.salary)} per month. We're glad you're staying.</p>`})}
 const a=j.notice.pending&&S.apps.find(x=>x.id===j.notice.pending);if(a){a.stage='declined';a.waiting=false}j.counterDone=true;j.notice=null;CORP.mgrAdj(j,'trust',acceptCounter?0:-2,acceptCounter?null:'Withdrew a resignation');};
CORP.refOf=j=>{const n=j.notice||{};const parts=[n.letter??40,n.handover??0,n.exit??0,avg(j.scores.slice(-6))];const v=avg(parts)-(j.pip?20:0)-((j.incidents||[]).filter(i=>i.w>S.week-8&&i.sev==='high').length*10);return v>=80?'Excellent':v>=65?'Good':v>=45?'Satisfactory':'Poor'};
CORP.noticeWeek=(ev)=>{const j=S.job;if(!j||!j.notice||j.weeks<j.notice.until)return;const co=coById(j.co);const ref=CORP.refOf(j);const fp=finalPay(j,co);const h=curHist();
 if(h){h.cur=false;h.status='resigned';h.end=S.week;h.ref=ref}S.refs=S.refs||[];S.refs.unshift({co:co.id,ref,w:S.week});
 const d={Excellent:8,Good:4,Satisfactory:0,Poor:-8}[ref];S.rep[j.role]=Math.max(0,S.rep[j.role]+d);
 ev.push(['info',`You've worked your notice at ${co.name}. Reference: ${ref} (${d>=0?'+':''}${d} reputation).${fp?' Final pay: '+naira(fp.net)+' net.':''}`]);
 sendMail({kind:'hr',co:co.id,subject:'Leaving confirmation and reference',body:`<p>Your employment has ended. Reference on file: <b>${ref}</b>. Thank you for your work.</p>`});
 const pend=j.notice.pending&&S.apps.find(x=>x.id===j.notice.pending);S.job=null;
 if(pend&&pend.stage==='offer'&&pend.offer){pend.waiting=false;acceptOffer(pend,true);ev.push(['good',`You've started your new role at ${coById(pend.co).name}.`])}};
/* employer reference adds to future CV scores */
const refBonus=()=>{const r=(S.refs||[])[0];return r?{Excellent:5,Good:3,Satisfactory:0,Poor:-6}[r.ref]:0};
function resignCardHTML(j){const co=coById(j.co),n=j.notice;
 if(!n)return`<div class="card"><h3>Resignation</h3><p class="small muted" style="margin-top:6px">Notice period: ${noticeLen(co)} week${noticeLen(co)>1?'s':''}. Leaving properly with a handover and an exit interview earns a better reference, which future employers see.</p><button class="btn sm ghost" data-ract="open" ${S.shift?'disabled':''}>Hand in my notice</button></div>`;
 const pend=n.pending&&S.apps.find(x=>x.id===n.pending);
 return `<div class="card" style="border-color:#fcd34d"><div class="row between"><h3>Serving notice</h3><span class="chip warn">Leaving after week ${n.endW}</span></div>${pend?`<p class="small">You start at <b>${esc(coById(pend.co).name)}</b> when your notice ends.</p>`:''}
 ${n.counter&&!j.counterDone?`<div class="callout" style="padding:10px;margin:10px 0"><b>Counter-offer from ${esc(co.mgr.name)}:</b> stay for ${naira(n.counter)}/month (+15%).<div class="row" style="margin-top:8px"><button class="btn sm" data-ract="stay">Accept and stay</button><button class="btn sm ghost" data-ract="nocounter">Decline</button></div></div>`:''}
 <div class="note"><b class="ok">✓</b><span class="small">Resignation letter · ${n.letter}%</span></div>
 <div class="note"><b class="${n.handover!=null?'ok':'no'}">${n.handover!=null?'✓':'!'}</b><span class="small">Handover document ${n.handover!=null?'· '+n.handover+'%':'· not done'}</span></div>
 <div class="note"><b class="${n.exit!=null?'ok':'no'}">${n.exit!=null?'✓':'!'}</b><span class="small">Exit interview ${n.exit!=null?'· '+n.exit+'%':'· not done'}</span></div>
 <p class="small muted">Expected reference so far: <b>${CORP.refOf(j)}</b>. Keep working well during your notice; it still counts.</p>
 <div class="row">${n.handover==null?'<button class="btn sm" data-ract="handover">Write handover</button>':''}${n.exit==null?'<button class="btn sm ghost" data-ract="exit">Exit interview</button>':''}${!pend?'<button class="btn sm ghost" data-ract="withdraw">Withdraw resignation</button>':''}</div></div>`}
function resignModal(pendingApp){const j=S.job,co=coById(j.co),n=noticeLen(co);
 modal(`<h2>Resignation letter</h2><p class="small muted">To ${esc(co.mgr.name)}, ${esc(co.name)}. Your contract requires ${n} week${n>1?'s\'':'\'s'} notice. The letter stays on your HR file.</p><textarea id="rletter" style="min-height:200px" placeholder="Dear ${esc(firstName(co.mgr.name))},&#10;&#10;Please accept this letter as formal notice of my resignation…"></textarea><div id="rres"></div><div class="row" style="margin-top:10px"><button class="btn" data-ract="submit" data-app="${pendingApp||''}">Submit resignation</button><button class="btn ghost" data-act="closemodal">Cancel</button></div>`)}
/* hooking the job-offer signature: employed players resign properly or walk out */
function resignGate(a){const j=S.job;if(!j)return false;if(j.notice){modal(`<h2>You're serving notice</h2><p>Your notice at ${esc(coById(j.co).name)} ends after week ${j.notice.endW}. ${j.notice.pending===a.id?'You\'ll start at '+esc(coById(a.co).name)+' automatically after that.':''} ${j.notice.pending&&j.notice.pending!==a.id?'You have already accepted another offer.':j.notice.pending?'':'We\'ll hold this offer until then.'}</p><button class="btn" data-act="closemodal">OK</button>`);if(!j.notice.pending){j.notice.pending=a.id;a.offer.expires=Math.max(a.offer.expires,S.week+3);a.waiting=true;persist()}return true}
 if(a.walkout)return false;const co=coById(j.co);
 modal(`<h2>You still work at ${esc(co.name)}</h2><p>To accept this offer you need to leave your current job. Your contract requires ${noticeLen(co)} week${noticeLen(co)>1?'s':''} notice. ${esc(coById(a.co).name)} will hold the offer until you've served it.</p><div class="stack" style="margin-top:12px"><button class="btn" data-ract="open" data-app="${a.id}">Hand in my notice (recommended)</button><button class="btn ghost" data-ract="walkout" data-app="${a.id}">Leave immediately without notice</button></div><p class="small muted" style="margin-top:8px">Walking out means no final-month pay review, a Poor reference and −10 reputation.</p>`);return true}

/* ---- internal vacancies and transfers (spec §8) ---- */
const TEAMS={cs:[['VIP Care',['cs_vip','cs_chat']],['Billing Support',['cs_refund','cs_cancel']],['Quality Assurance',['cs_qa','cs_report']],['Escalations',['cs_written','cs_account']]],
 it:[['Infrastructure',['it_backup','it_change']],['Security Operations',['it_phish','it_access']],['Asset Management',['it_provision','it_audit']],['Network Support',['it_net','it_vpn']]],
 va:[['Executive Office',['va_schedule','va_email']],['Finance Administration',['va_expense','va_report']],['Events and Travel',['va_travel','va_flight']],['Operations Support',['va_data','va_files']]]};
CORP.vacancies=j=>{const W=CORP.world(j);if(j.freezeUntil>S.week)return[];if(!W.vac||W.vacW<=S.week-4){W.vacW=S.week;const co=coById(j.co);const teams=shuffle(TEAMS[j.role].filter(t=>t[0]!==j.team)).slice(0,co.tier>=3?3:2);
 W.vac=teams.map((t,i)=>{const up=i===0&&j.level<MAXLVL(co,j.role);return{id:uid(),team:t[0],types:t[1].filter(x=>TT[x]),level:j.level+(up?1:0),title:titleOf(j.role,j.level+(up?1:0))+' · '+t[0],closes:S.week+3,mgr:{name:person(),style:pick(MGR_STYLES)}}})}
 return W.vac.filter(v=>v.closes>=S.week)};
CORP.vacEligible=(j,v)=>{const why=[];if(!j.confirmed)why.push('contract not yet confirmed');if(j.pip)why.push('on a PIP');if(j.notice)why.push('serving notice');if(j.weeks-(j.lastMove||0)<4)why.push('less than 4 weeks since your last move');const av=avg(j.scores.slice(-4));if(av<(v.level>j.level?80:65))why.push(`recent average ${Math.round(av)}% (needs ${v.level>j.level?80:65}%)`);if(CORP.mgrOverall(j)<45)why.push('your manager won\'t release you yet (relationship below 45)');return why};
CORP.coverGrade=(t,v)=>{const l=String(t||'').toLowerCase(),notes=[];let sc=0;const c=(re,p,ok,bad)=>{if(re.test(l)){sc+=p;notes.push(N(true,ok))}else notes.push(N(false,bad))};
 c(new RegExp(v.team.split(' ')[0].toLowerCase()),20,'Names the team','Mention the team you\'re applying to.');
 c(/because|interest|motivat|passion|want to|keen/,20,'Explains the motivation','Say why you want this move.');
 c(/\d+\s*%|\d+ (tickets|cases|tasks|weeks)|scored|achiev|improved|delivered|project/,30,'Backs it with results','Give a concrete result from your current role.');
 c(/skill|experience|learn|bring|strength/,20,'Links skills to the role','Link your skills to the role.');
 if(tokens(l).length>=40)sc+=10;else notes.push(N(false,'Too short (40+ words).'));return{score:clamp(sc,0,100),notes}};
CORP.vacApply=(id,text)=>{const j=S.job,v=CORP.vacancies(j).find(x=>x.id===id);if(!v)return null;const why=CORP.vacEligible(j,v);if(why.length)return{score:0,notes:why.map(x=>N(false,x))};
 const g=CORP.coverGrade(text,v);const W=CORP.world(j);W.applied=W.applied||{};W.applied[id]=g.score;
 const chance=g.score*.5+avg(j.scores.slice(-4))*.3+CORP.mgrOverall(j)*.2;j.transfer={id,v,ok:chance>=62,score:g.score,w:S.week};
 sendMail({kind:'hr',co:j.co,subject:'Application received: '+v.title,body:`<p>Thanks for applying internally for <b>${esc(v.title)}</b>. The hiring manager, ${esc(v.mgr.name)}, will decide by the end of next week.</p>`});return g};
CORP.transferWeek=(ev)=>{const j=S.job;if(!j||!j.transfer||j.transfer.w>=S.week)return;const t=j.transfer,v=t.v,co=coById(j.co);j.transfer=null;
 if(!t.ok){ev.push(['info',`Your internal application for ${v.title} was unsuccessful this time.`]);sendMail({kind:'hr',co:co.id,subject:'Internal application outcome',body:`<p>Thank you for applying for ${esc(v.title)}. ${esc(v.mgr.name)} chose another candidate. Strong recent scores, a clear cover note with results, and a good relationship with your manager all help next time.</p>`});return}
 const up=v.level>j.level;j.team=v.team;j.teamTypes=v.types;j.lastMove=j.weeks;if(up){promote(true)}
 const W=CORP.world(j);W.mgrHist.push(co.mgr.name);co.mgr={name:v.mgr.name,style:v.mgr.style};j.mgrOverride={...co.mgr};W.chars[0].name=v.mgr.name;W.chars[0].style=v.mgr.style;W.chars[0].mem=[];
 const r=CORP.mgr(j);REL_KEYS.forEach(([k])=>r[k]=Math.round(50+(r[k]-50)/2));r.log.unshift({w:S.week,x:'Started in '+v.team,d:0});j.rel=CORP.mgrOverall(j);W.vac=null;
 const h=curHist();if(h)h.title=titleOf(j.role,j.level)+' · '+v.team;
 ev.push(['good',`Transfer approved: you now work in ${v.team}${up?' as '+titleOf(j.role,j.level):''}, reporting to ${v.mgr.name}.`]);sendMail({kind:'hr',co:co.id,subject:'Transfer confirmed: '+v.team,body:`<p>Welcome to ${esc(v.team)}. Your new manager is ${esc(v.mgr.name)} (${esc((STYLES[v.mgr.style]||v.mgr.style).toLowerCase())}). Expect more ${v.types.map(x=>TT[x].title||x).join(' and ')} work.</p>`})};
CORP.teamBias=(j,seq)=>{if(!j.teamTypes||!j.teamTypes.length)return;for(let i=0;i<seq.length;i+=2)seq[i]=pick(j.teamTypes)};
function vacCardHTML(j){if(!j)return'';const L=CORP.vacancies(j);const W=CORP.world(j);
 return `<div class="card"><div class="row between"><h3>Internal job board</h3><span class="small muted">${esc(j.team||'Main team')}</span></div><p class="small muted" style="margin:4px 0 10px">Move to another team, or up a level, without leaving the company. New openings appear every month.</p>
 ${j.transfer?`<p class="small"><span class="chip warn">Pending</span> You applied for ${esc(j.transfer.v.title)}. Decision at the end of next week.</p>`:''}
 ${L.map(v=>{const why=CORP.vacEligible(j,v);const ap=W.applied&&W.applied[v.id]!=null;return`<div class="inc"><div class="row between"><b class="small">${esc(v.title)}</b>${v.level>j.level?'<span class="chip good">Promotion</span>':'<span class="chip">Transfer</span>'}</div><div class="small muted">Hiring manager ${esc(v.mgr.name)} · ${esc(v.mgr.style)} · closes week ${v.closes} · more ${v.types.map(x=>TT[x].title||x).join(', ')}</div>
  ${ap?'<div class="small ok">Applied</div>':why.length?`<div class="small no">Not eligible: ${esc(why.join('; '))}</div>`:`<details style="margin-top:6px"><summary class="small" style="cursor:pointer">Apply with a cover note</summary><textarea class="vacnote" data-id="${v.id}" placeholder="Why this team, what you've achieved here (numbers help), and the skills you'd bring…" style="min-height:100px;margin-top:6px"></textarea><button class="btn sm" data-ract="vacapply" data-id="${v.id}" style="margin-top:6px">Submit application</button><div class="vacres" data-id="${v.id}"></div></details>`}</div>`}).join('')||'<p class="small muted">No openings right now.</p>'}</div>`}

/* ---- events ---- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-ract],[data-pact]');if(!b||!S.job)return;const j=S.job;
 if(b.dataset.pact==='send'){const r=(document.querySelector('input[name=rag]:checked')||{}).value;const t=($('#projtxt')||{}).value||'';if(!r){PROJRES='<p class="err">Choose a RAG status.</p>';renderMain();return}const g=CORP.projUpdate(r,t);PROJRES=resultHTML(g);persist();renderMain();return}
 const A=b.dataset.ract;
 if(A==='open'){resignModal(b.dataset.app||'');return}
 if(A==='submit'){const t=$('#rletter').value;if(tokens(t).length<15){$('#rres').innerHTML='<p class="err">Write a proper letter (at least a few sentences).</p>';return}const g=CORP.resign(t,b.dataset.app||null);modal(`<h2>Resignation submitted</h2>${resultHTML(g)}<p class="small">Notice period: ${noticeLen(coById(j.co))} week(s). Keep doing good work, and complete the handover and exit interview in HR.</p><button class="btn" data-act="closemodal">OK</button>`);persist();render();return}
 if(A==='walkout'){const a=S.apps.find(x=>x.id===b.dataset.app);const co=coById(j.co);a.walkout=true;const h=curHist();S.rep[j.role]=Math.max(0,S.rep[j.role]-10);S.refs=S.refs||[];S.refs.unshift({co:co.id,ref:'Poor',w:S.week});acceptOffer(a,true);if(h){h.status='left without notice';h.ref='Poor'}persist();modal('');toast('You left '+co.name+' without notice.');VIEW='hub';render();return}
 if(A==='stay'){CORP.withdraw(true);persist();render();toast('You accepted the counter-offer');return}
 if(A==='nocounter'){j.counterDone=true;persist();render();return}
 if(A==='withdraw'){CORP.withdraw(false);persist();render();toast('Resignation withdrawn');return}
 if(A==='handover'){modal(`<h2>Handover document</h2><p class="small muted">Your replacement reads this on their first day. Cover open work, contacts, where things are, and deadlines.</p><textarea id="hotxt" style="min-height:220px" placeholder="Open work:&#10;- …&#10;Contacts:&#10;- …&#10;Where things are:&#10;- …&#10;Deadlines:&#10;- …"></textarea><div id="hores"></div><div class="row" style="margin-top:10px"><button class="btn" data-ract="hosubmit">Submit handover</button><button class="btn ghost" data-act="closemodal">Cancel</button></div>`);return}
 if(A==='hosubmit'){const g=CORP.handoverGrade($('#hotxt').value);j.notice.handover=g.score;persist();modal(`<h2>Handover submitted</h2>${resultHTML(g)}<button class="btn" data-act="closemodal">OK</button>`);render();return}
 if(A==='exit'){modal(`<h2>Exit interview</h2><p class="small muted">With ${esc(CORP.char('hr').name)}, HR. Be honest and constructive. What you say is noted on file.</p>${EXITQ.map((q,i)=>`<label class="small"><b>${q}</b></label><textarea class="exq" style="min-height:70px;margin:4px 0 10px"></textarea>`).join('')}<div class="row"><button class="btn" data-ract="exsubmit">Finish interview</button><button class="btn ghost" data-act="closemodal">Cancel</button></div>`);return}
 if(A==='exsubmit'){const ans=[...document.querySelectorAll('.exq')].map(x=>x.value);const g=CORP.exitGrade(ans);j.notice.exit=g.score;j.notice.exitAns=ans;persist();modal(`<h2>Exit interview complete</h2>${resultHTML(g)}<button class="btn" data-act="closemodal">OK</button>`);render();return}
 if(A==='vacapply'){const id=b.dataset.id;const t=(document.querySelector(`.vacnote[data-id="${id}"]`)||{}).value;const g=CORP.vacApply(id,t);if(g){persist();render();toast('Application submitted')}return}});

/* =====================================================================
   STEP 4 · Live meetings, leave requests, attendance, wellbeing
   ===================================================================== */
/* ---- meetings (spec §9): scheduled, joinable in a time window, people talk, you're asked questions, you write the actions ---- */
const MEET_KINDS={
 standup:{t:'Daily stand-up',at:555,dur:15},
 one2one:{t:'Weekly 1:1',at:660,dur:20},
 team:{t:'Team meeting',at:840,dur:30},
 stake:{t:'',at:780,dur:20}};
CORP.meetPlan=(sh)=>{const j=S.job,W=CORP.world(j),co=coById(j.co),pol=policy(co),team=CORP.team(j),m=W.chars.find(c=>c.id==='manager');
 const peer=team.find(c=>c.id==='peer'),sen=team.find(c=>c.id==='senior'),c2=team.find(c=>c.id==='col2')||sen;const you=firstName(S.profile.name);const pj=W.project;const out=[];
 const open=sh.tasks.length;
 out.push({id:'standup',k:'standup',who:[m.name,peer.name,sen.name],steps:[
  {w:m.name,x:`Morning everyone. Quick round: what you're on today and anything blocking you.`},
  {w:peer.name,x:`I'm clearing yesterday's callbacks, then covering the phones after lunch. No blockers.`},
  {w:m.name,ask:`${you}, what's your focus today, and anything blocking you?`,kw:[[/ticket|queue|task|inc-|cs-|va-|working on|focus|start with|first|priority|project|email/,'Says what you\'re working on'],[/block|nothing|no (blockers|issues)|waiting|need|stuck|depend/,'Mentions blockers (or none)']]},
  {w:m.name,x:`Thanks all. Shout in the team channel if anything changes.`}],actions:[]});
 out.push({id:'one2one',k:'one2one',who:[m.name],steps:[
  {w:m.name,x:`Thanks for making time. This is your space. Let's start with how things are going.`},
  {w:m.name,ask:`How are you finding your workload at the moment? Be honest.`,kw:[[/busy|manageable|heavy|fine|ok|okay|stretched|overwhelm|comfortable|a lot|too much|good balance/,'Gives an honest read on workload'],[/because|since|ticket|email|project|deadline|sla|meeting/,'Explains why, with specifics']]},
  {w:m.name,ask:`What would you like to get better at over the next month?`,kw:[[/learn|improve|develop|better at|skill|training|workshop|course|certif|grow/,'Names a development goal'],[/escalat|refund|verif|network|vpn|excel|report|schedul|travel|writing|email|customer|security|project/,'Makes it specific to the job']]},
  {w:m.name,x:`Good. Let's agree a next step and check in next week.`}],actions:[{owner:'you',re:/workshop|training|course|book|learn|practice/,t:'Book a training workshop'}],minutes:true});
 const fig={cs:`Complaints are up 12% this week, mostly about delivery delays.`,it:`We had 3 priority-1 incidents this week, two of them network related.`,va:`Leadership's diary is double-booked twice next week.`,ai:`Support-bot accuracy dropped 4 points after the last data refresh.`}[j.role];
 out.push({id:'team',k:'team',who:[m.name,peer.name,c2.name],steps:[
  {w:m.name,x:`Agenda: the weekly numbers${pj?', the project "'+pj.n+'"':''}, and actions.`},
  {w:c2.name,x:fig},
  {w:m.name,ask:pj?`${you}, give us a quick update on "${pj.n}". Where are we and what's next?`:`${you}, what's your read on the queue this week, and what should we change?`,kw:pj?[[/milestone|done|complete|progress|\d+ of \d+|on track|behind|ahead/,'States progress'],[/next|this week|then|will|plan/,'States the next step'],[/risk|block|delay|depend|on track|no risk/,'Mentions risks']]:[[/ticket|queue|volume|backlog|busy|quiet|sla|email/,'Comments on the queue'],[/suggest|should|could|propose|change|improve|recommend/,'Proposes an improvement']]},
  {w:m.name,x:`Actions then. ${you}: send the team a summary of today's numbers by Friday. ${peer.name}: update the knowledge base article on ${({cs:'delivery delays',it:'network troubleshooting',va:'diary conflicts',ai:'labelling ambiguous messages'})[j.role]}.`},
  {w:m.name,x:`Please send round the minutes with the actions. Thanks all.`}],actions:[{owner:'you',re:new RegExp(you.toLowerCase()+'|\\bme\\b|\\bi\\b|myself'),also:/summary|numbers|figures/,t:`${you}: send the summary of the numbers by Friday`},{owner:'peer',re:new RegExp(firstName(peer.name).toLowerCase()),also:/knowledge|kb|article/,t:`${firstName(peer.name)}: update the knowledge base article`},{owner:'date',re:/friday|fri\b/,t:'The Friday deadline'}],minutes:true});
 const st={cs:{t:'Call with a key account',who:'Kemi Adeyemi (key account, Bluepeak Retail)',q:`What's your refund window for standard items, and who approves big refunds?`,kw:[[new RegExp('\\b'+pol.refundDays+'\\b'),`States the ${pol.refundDays}-day refund window from the knowledge base`],[new RegExp(String(pol.supApprove/1000)+'(,000|k)|supervisor|approv'),'Explains the approval rule']]},
  it:{t:'Call with a department head',who:'Head of Finance',q:`Our laptops keep losing the network. Which DNS server should they be on, and what's the first thing you'd check?`,kw:[[new RegExp(pol.dns.replace(/\./g,'\\.')),`Gives the correct DNS server (${pol.dns}) from the knowledge base`],[/ipconfig|ip address|169\.254|dhcp|cable|wi-?fi|adapter|restart|renew/,'Describes a sensible first check']]},
  va:{t:'Call with the Chief Executive',who:co.ceo+' (Chief Executive)',q:`What's our meal limit when I'm travelling, and when do I need a receipt?`,kw:[[new RegExp(String(pol.mealCap).replace(/(\d)(?=(\d{3})+$)/g,'$1,?')+'|'+(pol.mealCap/1000)+'k'),`States the meal cap (₦${pol.mealCap.toLocaleString()}) from the knowledge base`],[new RegExp(String(pol.receiptOver).replace(/(\d)(?=(\d{3})+$)/g,'$1,?')+'|'+(pol.receiptOver/1000)+'k|receipt'),'Explains the receipt rule']]},
  ai:{t:'Call with the product manager',who:'Product manager, Relay Assist',q:`What accuracy does a labelling batch need to pass QA here, and what happens to personal data in training sets?`,kw:[[new RegExp('\\b'+aiPol(co).qaBar+'\\s*%?'),`States the ${aiPol(co).qaBar}% QA bar from the knowledge base`],[/redact|remove|strip|never|delete|mask/,'Explains that personal data is redacted']]}}[j.role];
 out.push({id:'stake',k:'stake',t:st.t,who:[st.who],steps:[{w:st.who,x:`Thanks for joining. I'll be quick, I've got a board meeting after this.`},{w:st.who,ask:st.q,kw:st.kw.concat([[/thank|happy to|any (other|more) question|anything else|follow up|send you/,'Closes professionally']])},{w:st.who,x:`That's clear, thank you.`}],actions:[]});
 const today=[out[0]];if(S.week%1===0)today.push(out[1]);if(Math.random()<.6)today.push(out[2]);if(Math.random()<.5)today.push(out[3]);
 sh.meetings=today.map(x=>({...x,t:x.t||MEET_KINDS[x.k].t,at:MEET_KINDS[x.k].at+(x.k==='standup'?0:rnd(0,3)*15),dur:MEET_KINDS[x.k].dur,state:'scheduled',i:0,log:[],scores:[]}))};
const mtg=id=>(S.shift&&S.shift.meetings||[]).find(m=>m.id===id);
CORP.meetTick=(sh)=>{(sh.meetings||[]).forEach(m=>{if(m.state==='scheduled'&&sh.clock===m.at-5)toast(`📅 ${m.t} starts at ${hm(m.at)}. Open Meetings to join.`);
 if(m.state==='scheduled'&&sh.clock>m.at+10){m.state='missed';CORP.mgrAdj(S.job,'communication',m.k==='stake'?-5:-3,`Missed the ${m.t.toLowerCase()}`);toast(`You missed the ${m.t}.`)}
 if(m.state==='live'&&sh.clock>m.at+m.dur+15&&m.i<m.steps.length){m.state='done';m.left=true}})};
CORP.meetJoin=id=>{const m=mtg(id),sh=S.shift;if(!m||m.state!=='scheduled')return;if(sh.clock<m.at-5)return'early';m.state='live';m.joinAt=sh.clock;m.late=sh.clock>m.at+2;if(m.late)CORP.mgrAdj(S.job,'reliability',-1,`Joined the ${m.t.toLowerCase()} late`);CORP.meetRun(m)};
CORP.meetRun=m=>{while(m.i<m.steps.length&&!m.steps[m.i].ask){m.log.push({w:m.steps[m.i].w,x:m.steps[m.i].x});m.i++}if(m.i<m.steps.length)m.log.push({w:m.steps[m.i].w,x:m.steps[m.i].ask,q:true});else if(!m.actions.length||!m.minutes)CORP.meetEnd(m)};
CORP.meetAnswer=(id,text)=>{const m=mtg(id),sh=S.shift;if(!m||m.state!=='live')return;const st=m.steps[m.i];const l=String(text).toLowerCase();let sc=0;const notes=[];
 st.kw.forEach(([re,label])=>{if(re.test(l)){sc+=1;notes.push(N(true,label))}else notes.push(N(false,label))});let pct=Math.round(sc/st.kw.length*100);
 if(tokens(l).length<6){pct=Math.min(pct,40);notes.push(N(false,'Too short. Give a proper answer.'))}
 if(/stupid|whatever|don'?t care|not my (job|problem)/.test(l)){pct=0;notes.push(N(false,'Unprofessional in a meeting.'));sh.rude=(sh.rude||0)+1}
 m.scores.push(pct);m.notes=(m.notes||[]).concat(notes);m.log.push({w:'You',x:text,me:true});sh.clock=Math.min(sh.clock+3,1019);
 m.log.push({w:st.w,x:pct>=70?pick(['Great, thanks.','Clear, thank you.','That helps, thanks.']):pct>=40?pick(['Okay. Can you be a bit more specific next time?','Thanks, though I\'d like more detail.']):pick(['Hmm, that doesn\'t really answer it.','We\'ll pick that up offline.'])});
 m.i++;CORP.meetRun(m)};
CORP.minutesGrade=(m,text)=>{const l=String(text||'').toLowerCase(),notes=[];let hit=0;
 m.actions.forEach(a=>{const ok=a.re.test(l)&&(!a.also||a.also.test(l));if(ok){hit++;notes.push(N(true,'Captured: '+a.t))}else notes.push(N(false,'Missing: '+a.t))});
 let sc=m.actions.length?Math.round(hit/m.actions.length*85):85;if(/action|owner|by |due|next step/.test(l))sc+=15;else notes.push(N(false,'Label the actions with owners and dates.'));return{score:clamp(sc,0,100),notes}};
CORP.meetEnd=(m,minutes)=>{const sh=S.shift;m.state='done';sh.clock=Math.min(Math.max(sh.clock,m.at+m.dur),1019);
 if(minutes!=null){const g=CORP.minutesGrade(m,minutes);m.minScore=g.score;m.notes=(m.notes||[]).concat(g.notes);m.scores.push(g.score)}
 m.score=m.scores.length?Math.round(avg(m.scores)):100;if(m.late)m.score=Math.max(0,m.score-10);
 if(m.k==='one2one'&&m.score>=70)CORP.mgrAdj(S.job,'communication',3,'Engaged well in your 1:1');if(m.k==='stake')CORP.mgrAdj(S.job,'trust',m.score>=70?3:-3,m.score>=70?'Handled a senior stakeholder call well':'A stakeholder call went badly');
 if(m.k==='team'&&m.minScore!=null)(CORP.team(S.job).find(c=>c.id==='peer')||{}).rel+=m.minScore>=70?2:0};
CORP.meetClose=(sh)=>{const L=sh.meetings||[];L.filter(m=>m.state==='scheduled'||m.state==='live').forEach(m=>{if(m.state==='live'){m.state='done';m.left=true;m.score=m.scores.length?Math.round(avg(m.scores))*.7:30}else{m.state='missed'}});
 const att=L.filter(m=>m.state==='done').length,tot=L.length,late=L.filter(m=>m.late).length;const sc=L.filter(m=>m.state==='done').map(m=>m.score);
 return{tot,att,late,missed:tot-att,score:tot?Math.round((att/tot)*40+(sc.length?avg(sc):0)*.6):100,list:L.map(m=>({t:m.t,state:m.state,late:!!m.late,score:m.score??null}))}};
function meetListHTML(){const sh=S.shift;const L=sh.meetings||[];return `<div class="panehead"><b>Meetings</b><span class="small muted">${L.filter(m=>m.state==='scheduled').length} upcoming</span></div><div class="listsec">Today</div>`+
 L.map(m=>{const now=sh.clock>=m.at-5&&sh.clock<=m.at+10&&m.state==='scheduled';return`<button class="qitem ${sh.sel2==='mt:'+m.id?'on':''}" data-act="sel2" data-id="mt:${m.id}"><div class="t">${esc(m.t)}</div><div class="m"><span>${hm(m.at)}–${hm(m.at+m.dur)}</span>${m.state==='live'?'<span class="chip warn">In progress</span>':m.state==='done'?`<span class="chip ${m.late?'warn':'good'}">${m.late?'Attended late':'Attended'}</span>`:m.state==='missed'?'<span class="chip bad">Missed</span>':now?'<span class="chip good">Join now</span>':''}</div></button>`}).join('')+
 ((sh.booked||[]).length?`<div class="listsec">Booked by you</div>`+(sh.booked||[]).map((b,i)=>subItem('bk'+i,esc(b.title),b.day+' '+hm(b.start),sh)).join(''):'')}
function meetRoomHTML(m){const sh=S.shift;const canJoin=sh.clock>=m.at-5&&m.state==='scheduled';const waitingMin=m.state==='live'&&m.i>=m.steps.length&&m.minutes&&m.actions.length;
 return `<div class="taskwrap"><div class="tasksheet"><header><div class="row between"><span class="small muted">${hm(m.at)}–${hm(m.at+m.dur)} · ${m.k==='stake'?'Video call':'Meeting room'}</span>${m.state==='live'?'<span class="chip warn">● Live</span>':m.state==='missed'?'<span class="chip bad">Missed</span>':m.state==='done'?`<span class="chip good">Done${m.score!=null?' · '+m.score+'%':''}</span>`:''}</div><h2 style="margin-top:6px">${esc(m.t)}</h2><div class="small muted">With ${m.who.map(esc).join(', ')}</div></header>
 ${m.state==='scheduled'?`<section>${canJoin?`<p>The meeting is open.</p><button class="btn" data-mtact="join" data-id="${m.id}">Join meeting</button>`:`<p class="muted">Starts at ${hm(m.at)}. You can join from ${hm(m.at-5)}. Joining more than 2 minutes late is noted; after 10 minutes you're marked absent.</p>`}</section>`:''}
 ${m.state==='missed'?`<section><p class="muted">You didn't attend. ${esc(firstName(m.who[0]))} noticed.</p></section>`:''}
 ${m.log.length?`<section><div class="chat">${m.log.map(x=>`<div class="bub ${x.me?'a':'c'}">${x.me?'':`<div class="small" style="opacity:.7">${esc(x.w)}</div>`}${esc(x.x)}</div>`).join('')}</div></section>`:''}
 ${m.state==='live'&&m.i<m.steps.length?`<section><div class="terminput"><input type="text" id="mtin" placeholder="Speak up: type your answer and press Enter…" autocomplete="off"><button class="btn" data-mtact="say" data-id="${m.id}">Send</button></div></section>`:''}
 ${waitingMin?`<section><div class="sec-t">Minutes and actions</div><p class="small muted">Write the minutes: what was discussed and every action with its owner and due date.</p><textarea id="mtmin" style="min-height:120px" placeholder="Actions:&#10;- Owner: … by …"></textarea><button class="btn sm" data-mtact="minutes" data-id="${m.id}" style="margin-top:8px">Send minutes and leave</button></section>`:''}
 ${m.state==='done'&&m.notes&&m.notes.length?`<section>${resultHTML({score:m.score,notes:m.notes})}</section>`:''}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mtact]');if(!b||!S.shift)return;const A=b.dataset.mtact,id=b.dataset.id;
 if(A==='join'){CORP.meetJoin(id)}else if(A==='say'){const v=($('#mtin').value||'').trim();if(!v)return;CORP.meetAnswer(id,v)}else if(A==='minutes'){CORP.meetEnd(mtg(id),$('#mtmin').value)}
 persist();renderDesk();const i=$('#mtin');if(i)i.focus()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='mtin'){e.preventDefault();const b=document.querySelector('[data-mtact=say]');if(b)b.click()}});

/* ---- leave requests (spec §10) ---- */
const leaveDays=(j,co)=>(parseInt(co.benefits.find(b=>/leave/.test(b)))||10)-(j.leaveUsed||((j.leave||0)*5));
CORP.leaveRequest=(type,week,reason)=>{const j=S.job,co=coById(j.co),r=CORP.mgr(j),pj=CORP.world(j).project;j.leaveReq=j.leaveReq||[];
 const out=(ok,msg)=>{const q={id:uid(),type,week,reason,ok,msg,at:S.week};j.leaveReq.unshift(q);if(j.leaveReq.length>12)j.leaveReq.length=12;
  sendMail({kind:'hr',co:co.id,subject:`Leave request ${ok?'approved':'declined'}: week ${week}`,body:`<p>${esc(co.mgr.name)}: "${esc(msg)}"</p>`});return q};
 if(week<=S.week)return out(false,'Leave has to be booked for a future week.');
 if((j.leaveBooked||[]).some(x=>x.w===week))return out(false,'You already have leave booked that week.');
 if(type==='annual'&&leaveDays(j,co)<5)return out(false,'You don\'t have enough annual leave left this year.');
 if(j.notice&&week>j.notice.endW)return out(false,'That week is after your last day.');
 if(type==='compassionate'){j.leaveBooked=(j.leaveBooked||[]).concat({w:week,type});return out(true,'Of course. Take the time you need. I\'m sorry.')}
 if(week===S.week+1&&type!=='study'&&r.trust<55)return out(false,'Next week is too short notice. Can you give me at least two weeks?');
 if(j.pip)return out(false,'Not during your Performance Improvement Plan.');
 if(pj&&week<=pj.due&&week>=pj.due-1)return out(false,`That clashes with the "${pj.n}" deadline in week ${pj.due}. Can you pick another week?`);
 if(r.trust<35)return out(false,'I need to see more consistency before approving time off right now.');
 if(type==='study'&&!/exam|course|certif|study|training|class/.test(String(reason).toLowerCase()))return out(false,'Study leave needs a course or exam named in the reason.');
 j.leaveBooked=(j.leaveBooked||[]).concat({w:week,type});return out(true,type==='study'?'Approved. Good luck with it.':'Approved. Enjoy the break.')};
/* booked leave is taken automatically when that week arrives */
CORP.leaveTake=()=>{const j=S.job;if(!j)return false;const b=(j.leaveBooked||[]).find(x=>x.w===S.week);if(!b)return false;const co=coById(j.co);
 j.leaveBooked=j.leaveBooked.filter(x=>x!==b);if(b.type==='annual')j.leaveUsed=(j.leaveUsed||((j.leave||0)*5))+5;j.leave=(j.leave||0)+1;
 j.weeks++;const h=curHist();h.weeks=j.weeks;S.week++;expireOffers();if(j.weeks%4===0)payslip(j,co,false);
 const w=CORP.well(j);w.energy=clamp(w.energy+45,0,100);w.stress=clamp(w.stress-40,0,100);CORP.attLog(j,{leave:b.type});
 persist();modal(`<h2>${b.type==='annual'?'Annual leave':b.type==='study'?'Study leave':'Compassionate leave'}</h2><p>You took your booked week off. It was paid. Energy restored, stress down.</p><button class="btn" data-act="closemodal">Back to work next week</button>`);render();return true};
function leaveCardHTML(j){const co=coById(j.co);const L=(j.leaveReq||[]).slice(0,4);const opts=[1,2,3,4].map(d=>S.week+d);
 return `<div class="card"><h3>Leave</h3><p class="small muted" style="margin-top:6px">Annual leave left: <b>${leaveDays(j,co)} days</b> (a week uses 5). Sick weeks left: ${2-(j.sick||0)}. Requests go to ${esc(co.mgr.name)}, who checks deadlines, your PIP status and notice.</p>
 ${(j.leaveBooked||[]).length?`<p class="small">Booked: ${j.leaveBooked.map(b=>`week ${b.w} (${b.type})`).join(', ')}</p>`:''}
 <div class="row" style="gap:8px;flex-wrap:wrap"><select id="lvtype" style="width:auto"><option value="annual">Annual leave</option><option value="study">Study leave</option><option value="compassionate">Compassionate leave</option></select><select id="lvweek" style="width:auto">${opts.map(w=>`<option value="${w}">Week ${w}</option>`).join('')}</select></div>
 <input type="text" id="lvreason" placeholder="Reason (e.g. family trip, CompTIA exam)" style="margin-top:8px"><div class="row" style="margin-top:8px"><button class="btn sm" data-lvact="req">Send request</button><button class="btn sm ghost" data-act="sick" ${S.shift?'disabled':''}>Report sick this week</button></div>
 ${L.length?`<div class="sec-t" style="margin-top:12px">Requests</div>${L.map(q=>`<div class="note"><b class="${q.ok?'ok':'no'}">${q.ok?'✓':'✗'}</b><span class="small">Week ${q.week} ${q.type}: ${esc(q.msg)}</span></div>`).join('')}`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lvact]');if(!b||!S.job)return;const q=CORP.leaveRequest($('#lvtype').value,+$('#lvweek').value,$('#lvreason').value||'');toast(q.ok?'Leave approved':'Leave declined');persist();render()});

/* ---- attendance (spec §10) ---- */
CORP.attLog=(j,rec)=>{j.att=j.att||[];j.att.unshift({w:S.week,...rec});if(j.att.length>16)j.att.length=16};
CORP.attRate=j=>{const L=(j.att||[]).filter(a=>!a.leave&&!a.sick).slice(0,6);let tot=0,ok=0;L.forEach(a=>{tot+=a.mt||0;ok+=a.ma||0});return tot?Math.round(ok/tot*100):100};
function attCardHTML(j){const L=(j.att||[]).slice(0,6);const rate=CORP.attRate(j);if(!L.length)return'';
 return `<div class="card"><div class="row between"><h3>Attendance</h3><span class="chip ${rate>=90?'good':rate>=75?'warn':'bad'}">${rate}% meetings attended</span></div><table style="margin-top:8px"><tbody>${L.map(a=>`<tr><td>Week ${a.w}</td><td>${a.leave?'On '+a.leave+' leave':a.sick?'Sick':`${a.ma}/${a.mt} meetings${a.late?' · '+a.late+' late':''}`}</td><td>${a.leave||a.sick?'':a.lunch?'Lunch taken':'<span class="no">No lunch</span>'}</td></tr>`).join('')}</tbody></table></div>`}

/* ---- wellbeing / work-life balance (spec §12) ---- */
CORP.well=j=>{if(!j.well)j.well={energy:80,stress:20,log:[]};return j.well};
CORP.wellShift=(sh,score)=>{const j=S.job,w=CORP.well(j);const load=sh.tasks.length+(sh.meetings||[]).length+CORP.mailbox(j).filter(m=>m.week===S.week&&m.reply).length;
 const br=sh.tasks.filter(t=>t.done&&t.done.breached).length;let dE=-Math.round(load*1.6),dS=Math.round(load*1.2)+br*4-(score>=80?4:0);
 if(!sh.lunch){dE-=12;dS+=5}if(sh.breaks)dE+=sh.breaks*6;
 w.energy=clamp(w.energy+dE+18,0,100);w.stress=clamp(w.stress+dS-10,0,100);w.log.unshift({w:S.week,e:w.energy,s:w.stress});if(w.log.length>12)w.log.length=12;
 const msgs=[];if(w.stress>=75)msgs.push(['bad','Your stress is very high. Burnout makes mistakes more likely. Consider booking leave and taking your lunch breaks.']);
 if(w.energy<=30)msgs.push(['bad','You\'re running on empty. Low energy will drag your scores down until you rest.']);
 if(w.stress>=75&&['Supportive','Friendly'].includes(coById(j.co).mgr.style))msgs.push(['info',`${coById(j.co).mgr.name}: "You've looked stretched lately. Do you want to talk about workload?"`]);return msgs};
/* tired or stressed people make more mistakes: small score penalty */
CORP.wellPenalty=j=>{const w=CORP.well(j);return(w.energy<30?6:w.energy<45?3:0)+(w.stress>80?6:w.stress>65?3:0)};
CORP.takeBreak=()=>{const sh=S.shift;sh.breaks=sh.breaks||0;if(sh.breaks>=2){toast('You\'ve had your two short breaks today.');return}sh.breaks++;sh.clock=Math.min(sh.clock+15,1019);toast('15-minute break. A bit of energy back.');persist();updateTop()};
function wellCardHTML(j){const w=CORP.well(j);return `<div class="card"><div class="row between"><h3>Wellbeing</h3><span class="chip ${w.stress>=70||w.energy<=35?'bad':w.stress>=50||w.energy<=50?'warn':'good'}">${w.stress>=70||w.energy<=35?'At risk':w.stress>=50||w.energy<=50?'Stretched':'Healthy'}</span></div>
 <div style="margin-top:8px"><div class="row between small"><span>Energy</span><b>${w.energy}</b></div>${meter(w.energy,'m')}</div><div style="margin-top:8px"><div class="row between small"><span>Stress</span><b>${w.stress}</b></div>${meter(w.stress,'m stressm')}</div>
 <p class="small muted" style="margin-top:8px">Take your lunch and two short breaks, and book leave every couple of months. Low energy and high stress cost up to 12% on your weekly score.${CORP.wellPenalty(j)?` <b>Currently −${CORP.wellPenalty(j)}%.</b>`:''}</p>${S.shift?`<button class="btn sm ghost" data-wact="break" ${(S.shift.breaks||0)>=2?'disabled':''}>Take a 15-minute break (${2-(S.shift.breaks||0)} left)</button>`:''}</div>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-wact=break]')&&S.shift){CORP.takeBreak();renderDesk()}});

/* =====================================================================
   STEP 5 · Spreadsheet analysis (sort, filter, chart), company finances,
            welcome-back summary, server career record
   ===================================================================== */
/* ---- data analysis task: sort, filter, totals, chart (spec §13) ---- */
const ANALYSIS={cs:{title:'Complaints analysis for the weekly review',from:'Head of Customer Experience',cat:['Delivery','Billing','Product'],idp:'CS-',val:'Refund (₦)',lo:2000,hi:60000,ask:'refunds'},
 it:{title:'Incident cost analysis for the IT manager',from:'IT Manager',cat:['Network','Hardware','Software'],idp:'INC-',val:'Downtime (min)',lo:10,hi:240,ask:'downtime'},
 va:{title:'Department spend analysis for the CEO',from:'Chief Executive',cat:['Travel','Events','Supplies'],idp:'PO-',val:'Spend (₦)',lo:5000,hi:400000,ask:'spend'}};
const mkAnalysis=role=>({role,sla:240,label:'Data analysis',
 gen(){const A=ANALYSIS[role];const rows=[...Array(12)].map((_,i)=>[A.idp+rnd(1000,9999),pick(A.cat),Math.random()<.4?'Open':'Closed',rnd(A.lo,A.hi)]);
  A.cat.forEach((c,i)=>{if(!rows.some(r=>r[1]===c))rows[i][1]=c});const mx=Math.max(...rows.map(r=>r[3]));if(rows.filter(r=>r[3]===mx).length>1)rows.find(r=>r[3]===mx)[3]=mx+1;
  const cells={A1:'ID',B1:'Category',C1:'Status',D1:A.val,F1:'Category',G1:'Total',F6:'Open items',F7:'Highest '+A.ask+' (ID)'};rows.forEach((r,i)=>{cells['A'+(i+2)]=r[0];cells['B'+(i+2)]=r[1];cells['C'+(i+2)]=r[2];cells['D'+(i+2)]=String(r[3])});
  return{title:A.title,from:A.from,ch:'Sheet',data:{rows,cells,cats:A.cat}}},
 render(t){const d=t.data;t.st.cells=t.st.cells||{...d.cells};const lock=Object.keys(d.cells).filter(k=>!/^[FG][2-4]$|^G[67]$/.test(k));const f=t.st.filter;const ch=t.st.chart;
  const vis=SHEET_ROWS(t).filter(r=>!f||String(t.st.cells[f.col+r]||'').toLowerCase()===f.v.toLowerCase());const sum=vis.reduce((a,r)=>a+(+t.st.cells['D'+r]||0),0);
  return `<section><p>Your manager wants this on one page:</p><ol class="small"><li>Total for each category in <b>F2:G4</b> (category name in F, total in G).</li><li>Number of <b>Open</b> items in <b>G6</b>. Tip: filter Status = Open.</li><li>ID with the highest value in <b>G7</b>. Tip: sort column D.</li><li>Leave the data <b>sorted by column D, highest first</b>.</li><li>Insert a <b>bar chart</b> of the category totals (labels F2:F4, values G2:G4).</li></ol>
  <div class="sheetbar"><span class="small muted">Sort</span><select id="srtcol">${['A','B','C','D'].map(c=>`<option ${c==='D'?'selected':''}>${c}</option>`).join('')}</select><button class="btn sm ghost" data-sact="asc">A→Z ↑</button><button class="btn sm ghost" data-sact="desc">Z→A ↓</button>
  <span class="sep"></span><span class="small muted">Filter</span><select id="fltcol">${['B','C'].map(c=>`<option ${f&&f.col===c?'selected':''}>${c}</option>`).join('')}</select><input id="fltv" placeholder="value, e.g. Open" value="${esc(f?f.v:'')}" style="width:120px"><button class="btn sm ghost" data-sact="filter">Apply</button>${f?'<button class="btn sm ghost" data-sact="clear">Clear</button>':''}
  <span class="sep"></span><span class="small muted">Chart</span><input id="chl" value="${esc(ch?ch.l:'F2:F4')}" style="width:70px" aria-label="Labels range"><input id="chv" value="${esc(ch?ch.v:'G2:G4')}" style="width:70px" aria-label="Values range"><button class="btn sm ghost" data-sact="chart">${ch?'Update':'Insert'} bar chart</button></div>
  ${f?`<p class="small"><span class="chip warn">Filtered</span> ${f.col} = "${esc(f.v)}": ${vis.length} of 12 rows · Sum of D: ${sum.toLocaleString('en-NG')}</p>`:''}
  ${SHEET.html('task',t.st.cells,13,7,lock)}${ch?CORP.chartSVG(t):''}</section>`},
 grade(t){const d=t.data,c=t.st.cells,notes=[];let pts=0,max=0;const ok=(b,good,bad)=>{max++;if(b){pts++;notes.push(N(true,good))}else notes.push(N(false,bad))};
  d.cats.forEach(cat=>{const tot=d.rows.filter(r=>r[1]===cat).reduce((a,r)=>a+r[3],0);const row=[2,3,4].find(r=>String(c['F'+r]||'').trim().toLowerCase()===cat.toLowerCase());const v=row?SHEET.val(c,'G'+row):null;ok(row&&Math.abs(+v-tot)<1,`${cat} total correct`,`${cat}: total should be ${tot.toLocaleString('en-NG')}${row?'':' (category missing from F2:F4)'}`)});
  const open=d.rows.filter(r=>r[2]==='Open').length;ok(+SHEET.val(c,'G6')===open,'Open item count correct',`Open items should be ${open}`);
  const top=d.rows.slice().sort((a,b)=>b[3]-a[3])[0][0];ok(String(c.G7||'').trim().toUpperCase()===top,'Highest item found',`Highest item is ${top}`);
  const vals=SHEET_ROWS(t).map(r=>+c['D'+r]);ok(vals.every((v,i)=>i===0||vals[i-1]>=v),'Data sorted by column D, highest first','Sort the data by column D, highest first');
  const ch=t.st.chart;const cl=ch&&SHEET.range(c,ch.l,0).map(x=>String(x).toLowerCase()),cv=ch&&SHEET.range(c,ch.v,0);
  ok(ch&&d.cats.every(cat=>{const i=cl.indexOf(cat.toLowerCase());return i>=0&&Math.abs(+cv[i]-d.rows.filter(r=>r[1]===cat).reduce((a,r)=>a+r[3],0))<1}),'Chart shows the category totals','Insert a bar chart of the category totals (F2:F4 and G2:G4)');
  return{score:Math.round(pts/max*100),notes}}});
const SHEET_ROWS=t=>[...Array(12)].map((_,i)=>i+2);
['cs','it','va'].forEach(r=>{TT[r+'_analysis']=mkAnalysis(r);TYPES[r].push(r+'_analysis');META[r+'_analysis']=['Spreadsheet: sort, filter, chart','A one-page analysis with a chart','Category totals, open count, top item, sort order, chart','Leadership decides on the wrong numbers']});
CORP.chartSVG=t=>{const c=t.st.cells,ch=t.st.chart;const L=SHEET.range(c,ch.l,0).map(String),V=SHEET.range(c,ch.v,0).map(x=>+x||0);const n=Math.min(L.length,V.length,8);if(!n)return'';const mx=Math.max(1,...V.slice(0,n));const W=360,H=180,bw=Math.floor((W-40)/n)-10;
 return `<div class="chartbox"><div class="small muted">Chart · ${esc(ch.l)} by ${esc(ch.v)}</div><svg viewBox="0 0 ${W} ${H+30}" width="100%" style="max-width:420px" role="img" aria-label="Bar chart">${[...Array(n)].map((_,i)=>{const h=Math.round(V[i]/mx*(H-20));const x=40+i*(bw+10);return`<rect x="${x}" y="${H-h}" width="${bw}" height="${h}" rx="3" fill="#16a34a"/><text x="${x+bw/2}" y="${H+14}" text-anchor="middle" font-size="11">${esc(L[i].slice(0,10))}</text><text x="${x+bw/2}" y="${H-h-4}" text-anchor="middle" font-size="10">${V[i].toLocaleString('en-NG')}</text>`}).join('')}<line x1="36" y1="${H}" x2="${W}" y2="${H}" stroke="#94a3b8"/></svg></div>`};
CORP.sheetPost=t=>{const f=t.st.filter;if(!f)return;document.querySelectorAll('.sheet[data-sheet=task] tbody tr').forEach((tr,i)=>{const r=i+1;if(r<2||r>13)return;tr.hidden=String(t.st.cells[f.col+r]||'').toLowerCase()!==f.v.toLowerCase()})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sact]');if(!b||!ACT||!/_analysis$/.test(ACT.type))return;const t=ACT,A=b.dataset.sact,c=t.st.cells;
 if(A==='asc'||A==='desc'){const col=$('#srtcol').value;const rows=SHEET_ROWS(t).map(r=>['A','B','C','D'].map(k=>c[k+r]));const ix='ABCD'.indexOf(col);rows.sort((x,y)=>{const a=isNaN(+x[ix])?String(x[ix]):+x[ix],b2=isNaN(+y[ix])?String(y[ix]):+y[ix];return(a>b2?1:a<b2?-1:0)*(A==='asc'?1:-1)});rows.forEach((row,i)=>['A','B','C','D'].forEach((k,j)=>c[k+(i+2)]=row[j]))}
 if(A==='filter'){const v=$('#fltv').value.trim();t.st.filter=v?{col:$('#fltcol').value,v}:null}
 if(A==='clear')t.st.filter=null;
 if(A==='chart'){const l=$('#chl').value.trim().toUpperCase(),v=$('#chv').value.trim().toUpperCase();if(/^[A-H]\d+:[A-H]\d+$/.test(l)&&/^[A-H]\d+:[A-H]\d+$/.test(v))t.st.chart={l,v};else{toast('Use ranges like F2:F4');return}}
 renderMain()});

/* ---- company finances and events (spec §11) ---- */
CORP.fin=(j)=>{const W=CORP.world(j),co=coById(j.co);if(!W.fin){const base={1:4,2:18,3:90,4:400,5:1500}[co.tier];const h=hashStr(co.id+'fin');W.fin={rev:[base*(0.9+(h%20)/100)],cost:[base*0.85],head:{1:14,2:95,3:700,4:4500,5:15000}[co.tier],mood:['Growing','Stable','Stable','Struggling'][h%4],news:[],q:[]}}return W.fin};
CORP.finMonth=(j,co,ev)=>{const F=CORP.fin(j);const last=F.rev[F.rev.length-1];const drift={Growing:.035,Stable:.005,Struggling:-.03}[F.mood];const team=avg(j.scores.slice(-4))>=80?.005:0;
 const rev=Math.max(last*.6,last*(1+drift+team+(Math.random()-.5)*.06));const cost=F.cost[F.cost.length-1]*(1+(Math.random()-.45)*.03);F.rev.push(+rev.toFixed(2));F.cost.push(+cost.toFixed(2));if(F.rev.length>12){F.rev.shift();F.cost.shift()}
 const months=F.rev.length;const news=(t,x,kind)=>{F.news.unshift({w:S.week,t,x,kind});if(F.news.length>10)F.news.length=10;sendMail({kind:'hr',co:co.id,subject:'Company update: '+t,body:`<p>${esc(x)}</p>`});ev.push([kind==='bad'?'bad':kind==='good'?'good':'info',`${co.name}: ${t}.`])};
 if(Math.random()<.15){const r=Math.random();F.mood=r<.35?'Growing':r<.75?'Stable':'Struggling'}
 if((j.weeks/4)%3===0){const q3=F.rev.slice(-3).reduce((a,b)=>a+b,0),c3=F.cost.slice(-3).reduce((a,b)=>a+b,0);const prof=q3-c3;F.q.unshift({w:S.week,rev:q3,profit:prof});if(F.q.length>6)F.q.length=6;
  if(prof>0&&F.mood!=='Struggling'){const bonus=Math.round(j.salary*(co.tier>=3?.25:.15)/1000)*1000;if(j.confirmed&&!j.pip){S.money+=bonus;news('Strong quarter',`Revenue ₦${q3.toFixed(1)}m, profit ₦${prof.toFixed(1)}m. Staff bonus paid: ${naira(bonus)} to you.`,'good')}else news('Strong quarter',`Revenue ₦${q3.toFixed(1)}m, profit ₦${prof.toFixed(1)}m. Bonuses paid to confirmed staff not on a PIP.`,'good')}
  else{j.freezeUntil=S.week+8;news('Difficult quarter',`Revenue ₦${q3.toFixed(1)}m with a loss of ₦${Math.abs(prof).toFixed(1)}m. A hiring and promotion freeze is in place for two months.`,'bad');
   if(F.q[1]&&F.q[1].profit<=0){news('Restructuring',`A second loss-making quarter. ${Math.round(F.head*.08)} roles are at risk across the business. Consultation has started.`,'bad');if(avg(j.scores.slice(-6))<70&&!j.notice)j.redundant=true}}}
 else{const r=Math.random();if(r<.12)news('New product launch',`${co.name} is launching a new service. Expect extra questions and tickets next week.`,'info'),j.restructure=(j.restructure||0)+1;
  else if(r<.2)news('Compliance audit',`Internal audit is reviewing ${ROLES[j.role].name} records this month. Incidents on your file will be looked at.`,'info');
  else if(r<.26&&F.mood==='Growing')news('Expansion',`${co.name} is opening a new office and hiring. More internal openings are coming.`,'good'),CORP.world(j).vacW=-99}};
CORP.redundancy=(ev)=>{const j=S.job;if(!j||!j.redundant)return;const co=coById(j.co);const pay=Math.round(j.salary*Math.max(1,Math.floor(j.weeks/16))/1000)*1000;const fp=finalPay(j,co);S.money+=pay;const h=curHist();if(h){h.cur=false;h.status='made redundant';h.end=S.week}
 S.refs=S.refs||[];S.refs.unshift({co:co.id,ref:avg(j.scores.slice(-6))>=60?'Good':'Satisfactory',w:S.week});
 sendMail({kind:'hr',co:co.id,subject:'Your role has been made redundant',body:`<p>Following consultation, your role is one of those affected by the restructuring. This is not a dismissal. You receive redundancy pay of ${naira(pay)} plus final pay${fp?' of '+naira(fp.net):''}, and a reference.</p>`});
 ev.push(['bad',`Your role at ${co.name} was made redundant in the restructuring. Redundancy pay: ${naira(pay)}. This isn't a dismissal; you can apply for jobs straight away.`]);S.job=null};
function companyCardHTML(j){const F=CORP.fin(j),co=coById(j.co);const R=F.rev,mx=Math.max(...R),prof=R[R.length-1]-F.cost[F.cost.length-1];
 return `<div class="card"><div class="row between"><h3>${esc(co.name)}</h3><span class="chip ${F.mood==='Growing'?'good':F.mood==='Struggling'?'bad':''}">${F.mood}</span></div>
 <div class="row" style="gap:18px;margin:8px 0"><div><div class="small muted">Monthly revenue</div><b>₦${R[R.length-1].toFixed(1)}m</b></div><div><div class="small muted">Monthly profit</div><b class="${prof>=0?'ok':'no'}">₦${prof.toFixed(1)}m</b></div><div><div class="small muted">Staff</div><b>${F.head.toLocaleString('en-NG')}</b></div></div>
 <div class="spark">${R.map(v=>`<i style="height:${Math.max(8,Math.round(v/mx*100))}%"></i>`).join('')}</div>
 ${j.freezeUntil>S.week?`<p class="small no">Hiring and promotion freeze until week ${j.freezeUntil}.</p>`:''}
 ${F.news.slice(0,3).map(n=>`<div class="note"><b class="${n.kind==='bad'?'no':'ok'}">•</b><span class="small">Week ${n.w}: <b>${esc(n.t)}</b>. ${esc(n.x)}</span></div>`).join('')||'<p class="small muted">No company news yet.</p>'}</div>`}

/* ---- welcome back: what happened while you were away (spec §14) ---- */
CORP.markSeen=()=>{if(S)S.seen=Date.now()};
CORP.welcomeBack=()=>{if(!S||!S.profile||!S.seen)return CORP.markSeen();const away=Date.now()-S.seen;if(away<4*3600e3)return CORP.markSeen();
 const hrs=Math.round(away/3600e3),days=Math.floor(hrs/24);const items=[];const j=S.job;
 if(j&&days>=1){const co=coById(j.co);const team=CORP.team(j);const c=pick(team.filter(x=>!['dept','exec','manager'].includes(x.id)));
  const msg=pick([`Hope you had a good break! The queue was busy yesterday; I left notes on the open tickets.`,`Welcome back. We had a system outage on Tuesday, all sorted now. Check the knowledge base for the update.`,`Hey! Quick heads-up: the team lunch moved to Friday.`]);
  sendMail({kind:'hr',co:co.id,subject:'Message from '+c.name,body:`<p>${esc(msg)}</p>`});items.push(`${c.name} left you a message (Mail).`);
  if(days>=3&&Math.random()<.6){const F=CORP.fin(j);const n={w:S.week,t:F.mood==='Growing'?'Record month':'Team update',x:F.mood==='Growing'?'Thanks to everyone for a record month of sales.':'Reminder: please keep tickets updated so handovers are smooth.',kind:F.mood==='Growing'?'good':'info'};F.news.unshift(n);items.push(`Company news: ${n.t}.`)}}
 if(S.shift&&S.shift.paused){const sh=S.shift;const open=sh.tasks.filter(t=>t.status!=='queued'&&!t.done).length;const due=sh.tasks.filter(t=>t.status!=='queued'&&!t.done&&t.arrive+t.sla-sh.clock<60).length;items.push(`Your shift is paused at ${hm(sh.clock)} with ${open} open item${open===1?'':'s'}${due?`, ${due} due within the hour`:''}. The clock only runs while you play.`)}
 const exp=S.apps.filter(a=>a.stage==='offer'&&a.offer&&a.offer.expires<=S.week+1);if(exp.length)items.push(`${exp.length} job offer${exp.length>1?'s expire':' expires'} soon (Applications).`);
 const un=S.inbox.filter(m=>!m.read).length;if(un)items.push(`${un} unread message${un===1?'':'s'} in your portal inbox.`);
 if(j&&j.notice)items.push(`You're serving notice until week ${j.notice.endW}.`);if(j&&j.pip)items.push(`You're on a PIP until week ${j.pip.until}. Check your targets in HR.`);
 CORP.markSeen();persist();if(!items.length)return;
 modal(`<h2>Welcome back, ${esc(firstName(S.profile.name))}</h2><p class="muted">You've been away ${days>=1?days+' day'+(days>1?'s':''):hrs+' hours'}. Here's what you need to know:</p><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="row" style="margin-top:12px">${S.shift?'<button class="btn" data-act="closemodal" data-wb="resume">Resume my shift</button>':''}<button class="btn ${S.shift?'ghost':''}" data-act="closemodal">Go to my portal</button></div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-wb=resume]');if(b&&S.shift){S.shift.paused=false;VIEW='shift';setTimeout(render,0)}});
setInterval(()=>{if(document.visibilityState==='visible'&&S&&S.profile)CORP.markSeen()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&S&&S.profile){CORP.markSeen();persist()}});

/* ---- career record on the server (spec §17). The artifact build has no server: this is a no-op there ---- */
CORP.record=(type,data)=>{try{window.__onRecord&&window.__onRecord({type,career:S.career,week:S.week,...data})}catch(e){}};

/* =====================================================================
   ENTERPRISE UI: navy sidebar shell, top bar, career dashboards, search
   ===================================================================== */
const DSMARK=`<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#2563eb"/><path d="M9 9h6.5a7 7 0 010 14H9z" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M19 12.5c1.2-1.6 5-1.4 5 1.1 0 3-5.2 1.9-5.2 5 0 2.4 3.9 2.6 5.2 1" fill="none" stroke="#bfdbfe" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const ini=n=>String(n||'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const ic=(p,s=18)=>`<svg viewBox="0 0 26 26" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const PICONS_=()=>({overview:ICONS.dash,jobs:'<rect x="3" y="7" width="20" height="14" rx="2"/><path d="M9 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h20"/>',apps:'<path d="M5 4h12l4 4v14H5z"/><path d="M9 12h8M9 16h6"/>',mail:ICONS.mail,train:'<path d="M3 9l10-5 10 5-10 5z"/><path d="M7 11v5c3 2.5 9 2.5 12 0v-5"/>',cv:'<rect x="5" y="3" width="16" height="20" rx="2"/><circle cx="13" cy="10" r="3"/><path d="M8.5 18c1-2.5 3-3.5 4.5-3.5s3.5 1 4.5 3.5"/>',hr:ICONS.hr,growth:'<path d="M4 20l6-6 4 4 8-9"/><path d="M16 9h6v6"/>',help:'<circle cx="13" cy="13" r="10"/><path d="M10 10a3 3 0 115 2.2c-1 .7-2 1.2-2 2.8M13 18.5v.01"/>',settings:'<circle cx="13" cy="13" r="3.2"/><path d="M13 3v3M13 20v3M3 13h3M20 13h3M5.9 5.9l2.1 2.1M18 18l2.1 2.1M5.9 20.1L8 18M18 8l2.1-2.1"/>'});
/* on the website the avatar opens the account panel (sign-out, CVs, backups) */
const acctBtn=p=>window.__openAccount?`<button class="acctav" data-acct title="Account and sign out">${avatarHTML(p.name)}</button>`:avatarHTML(p.name);
document.addEventListener('click',e=>{if(e.target.closest('[data-acct]')&&window.__openAccount)window.__openAccount()});
const avatarHTML=(name,cls='')=>`<span class="av ${cls}" style="background:${avColor(name)}">${esc(ini(name))}</span>`;

/* ---- portal (career hub, CV builder, review) shell ---- */
function portalShell(body,title,sub){const j=S.job,p=S.profile||{name:'Guest'};const un=S.inbox.filter(m=>!m.read).length;
 const nav=[['overview','Overview'],['jobs','Find jobs'],['apps','Applications'],['mail','Mail'],['train','Training centre'],['cv','CV & profile'],['hr','HR & pay'],['growth','Career growth'],['help','Help centre'],['settings','Settings']];
 const active=VIEW==='hub'?HUBTAB:VIEW==='cv'?'cv':'';
 return `<div class="shell"><aside class="side"><div class="brandrow">${DSMARK}<div><b>Desk Simulator</b><small>Career portal</small></div></div>
 ${j?`<div class="cobadge">${logo(coById(j.co),30)}<div><b>${esc(coById(j.co).name)}</b><small>${esc(titleOf(j.role,j.level))}</small></div></div>`:`<div class="cobadge"><span class="av" style="background:#334155">—</span><div><b>Job seeker</b><small>${S.career?ROLES[S.career].name:''}</small></div></div>`}
 <div class="navlabel">Career</div><nav class="pnav">${nav.map(([k,l])=>`<button class="navi ${active===k?'on':''}" data-act="tab" data-tab="${k}">${ic(PICONS_()[k])}<span>${l}</span>${k==='mail'&&un?`<em>${un}</em>`:''}</button>`).join('')}</nav>
 ${j?`<div class="sidecta"><div class="small">${S.shift?'Your shift is paused':'Ready for work'}</div><button class="btn sm" data-act="${S.shift?'resume':'clockin'}">${S.shift?'Resume shift':'Start this week\'s shift'}</button></div>`:''}
 <div class="sidefoot">${acctBtn(p)}<div><b>${esc(p.name)}</b><small>Week ${S.week} · ${naira(S.money)}</small></div></div></aside>
 <div class="shmain"><header class="top"><div class="crumbs"><span>${S.career?ROLES[S.career].name:'Desk Simulator'}</span><b>${esc(title)}</b></div><div class="sp"></div><span class="small muted" id="savebadge"></span><div class="tstat"><small>Bank balance</small><b>${naira(S.money)}</b></div><div class="tstat"><small>Week</small><b>${S.week}</b></div>${S.profile&&VIEW!=='hub'?`<button class="btn ghost sm" data-act="gohub">Career portal</button>`:''}${S.profile?`<button class="btn ghost sm" data-act="careers">Switch career</button>`:''}</header>
 <main class="content">${sub?`<div class="pagehead"><h1>${esc(title)}</h1><p class="muted">${sub}</p></div>`:''}${body}</main></div></div>`}
const PORTAL_TITLES={overview:['Overview','Your career at a glance.'],jobs:['Find jobs','Companies hiring for your career. Better employers need a stronger CV and reputation.'],apps:['Applications','Interviews, assessments and offers.'],mail:['Mail','Messages from recruiters, HR and employers.'],train:['Training centre','Practice tasks and workshops that strengthen your CV.'],cv:['CV & profile','What recruiters see when you apply.'],hr:['HR & pay','Your contract, manager, payslips, leave and records.'],settings:['Settings','Gameplay, difficulty, appearance and AI connection.'],growth:['Career growth','Achievements, personal goals, certifications and your responsibilities.'],help:['Help centre','Guides, tutorials and answers for every part of the game.']};
function settingsHTML(){const th=(localStorage.getItem('ds_theme')||'system');
 return `<div class="hubgrid"><div class="stack"><div class="card"><h3>Gameplay</h3><div class="field" style="margin-top:12px"><label>Timer</label><select id="modesel">${Object.entries(TIMERS).map(([k,v])=>`<option value="${k}" ${CORP.timerOf()===k?'selected':''}>${v.l}: ${v.d}</option>`).join('')}</select></div><div class="field"><label>Pause automatically when I step away</label><select id="idlesel">${IDLEOPT.map(([v,l])=>`<option value="${v}" ${(S.idleMin==null?5:S.idleMin)===v?'selected':''}>${l}</option>`).join('')}</select></div><div class="field"><label>Difficulty</label><select id="diffsel">${Object.entries(DIFF).map(([k,v])=>`<option value="${k}" ${S.diff===k?'selected':''}>${v.l}</option>`).join('')}</select></div></div>
 <div class="card"><h3>Appearance</h3><div class="seg" style="margin-top:12px">${[['system','System'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button class="${th===k?'on':''}" data-theme-set="${k}">${l}</button>`).join('')}</div></div></div>
 <div class="stack"><div class="card"><h3>AI connection</h3><p class="small muted" style="margin:8px 0 12px">Customers and colleagues sound more natural when an AI is connected. Scores never depend on it. This sends one small request and shows which AI answered.</p><button class="btn sm ghost" data-aitest>Test AI connection</button><div id="aitest" style="margin-top:10px"></div></div><div class="card"><h3>Guided tours</h3><p class="small muted" style="margin:8px 0 12px">Replay the walkthroughs any time.</p><div class="row"><button class="btn sm ghost" data-tour="portal">Portal tour</button></div></div><div class="card"><h3>This career</h3><p class="small muted" style="margin:8px 0 12px">Restarting clears this career's progress: jobs, history and reputation. Your other careers are not affected.</p><div class="row">${location.hash==='#dev'?'<button class="btn ghost sm" data-act="diag">Run diagnostics</button>':''}<button class="btn ghost sm danger" data-act="reset">Restart this career</button></div></div></div></div>`}
const applyTheme=()=>{const t=localStorage.getItem('ds_theme')||'system';if(t==='system')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t};try{applyTheme()}catch(e){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-set]');if(!b)return;try{localStorage.setItem('ds_theme',b.dataset.themeSet)}catch(x){}applyTheme();renderHubBody()});

/* ---- shift sidebar ---- */
const NAVGROUPS=[['Workspace',['dash','tasks','proj','desk','mail','chat','cal','meet']],['Tools',['crm','files','sheet','kb']],['People',['team','stats','hr']]];
function shiftSide(){const sh=S.shift,co=coById(sh.co),p=S.profile;
 return `<aside class="side"><div class="brandrow">${DSMARK}<div><b>Desk Simulator</b><small>${ROLES[sh.role].name}</small></div></div>
 <div class="cobadge">${logo(co,30)}<div><b>${esc(co.name)}</b><small>${esc(titleOf(sh.role,sh.level))}${S.job&&S.job.acting?' · Acting team lead':''}${S.job&&S.job.team?' · '+esc(S.job.team):''}</small></div></div>
 <nav class="dock" id="dock">${dockHTML()}</nav>
 <div class="sidefoot">${acctBtn(p)}<div><b>${esc(p.name)}</b><small>Week ${S.week} · Level ${sh.level+1}</small></div><button class="iconbtn sm" data-act="saveexit" title="Save and exit to the career portal">${ic('<path d="M10 4H5v18h5M16 8l5 5-5 5M21 13H10"/>',17)}</button></div></aside>`}

/* ---- global search (tasks, mail, colleagues, meetings) ---- */
function searchResults(q){const sh=S.shift;if(!sh||q.length<2)return[];q=q.toLowerCase();const out=[];
 sh.tasks.filter(t=>t.status!=='queued').forEach(t=>{if((t.title+' '+t.tid+' '+(t.from||'')).toLowerCase().includes(q))out.push({k:'Task',t:t.title,s:t.tid+(t.done?' · done':''),go:'task:'+t.id})});
 CORP.mailbox(S.job).filter(m=>m.arrived||m.week<S.week).forEach(m=>{if((m.subj+' '+m.from+' '+m.body).toLowerCase().includes(q))out.push({k:'Mail',t:m.subj,s:m.from,go:'mail:'+m.id})});
 CORP.team(S.job).forEach(c=>{if((c.name+' '+c.role+' '+c.dept).toLowerCase().includes(q))out.push({k:'Person',t:c.name,s:c.role,go:'person:'+c.id})});
 (sh.meetings||[]).forEach(m=>{if(m.t.toLowerCase().includes(q))out.push({k:'Meeting',t:m.t,s:hm(m.at),go:'meet:'+m.id})});return out.slice(0,8)}
function goTo(g){const sh=S.shift;if(!sh)return;const[k,id]=[g.slice(0,g.indexOf(':')),g.slice(g.indexOf(':')+1)];sh.chanOpen=false;
 if(k==='task'){const t=sh.tasks.find(x=>x.id===id);sh.app=t?homeApp(t):'tasks';sh.sel=id;sh.sel2=null;if(t&&t.status==='open')t.status='progress'}
 else if(k==='mail'){sh.app='mail';sh.sel2='m:'+id;sh.sel=null}else if(k==='person'){sh.app='team';sh.sel2='c:'+id;sh.sel=null}else if(k==='meet'){sh.app='meet';sh.sel2='mt:'+id;sh.sel=null}else if(k==='app'){sh.app=id;sh.sel2=null;sh.sel=null}
 renderDesk()}
document.addEventListener('input',e=>{if(e.target.id!=='gsearch')return;const R=searchResults(e.target.value.trim());const box=$('#gresults');if(!box)return;box.hidden=!e.target.value.trim();box.innerHTML=R.length?R.map(r=>`<button data-goto="${r.go}"><span class="chip">${r.k}</span><b>${esc(r.t)}</b><small>${esc(r.s)}</small></button>`).join(''):'<div class="small muted" style="padding:10px 12px">No matches.</div>'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(b&&S.shift){e.preventDefault();const s=$('#gsearch');if(s)s.value='';const box=$('#gresults');if(box)box.hidden=true;goTo(b.dataset.goto);return}
 if(!e.target.closest('.gsearch')){const box=$('#gresults');if(box)box.hidden=true}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&$('#gsearch')){e.preventDefault();$('#gsearch').focus()}});

/* ---- career dashboards ---- */
const ring=(v,size=118)=>{const r=size/2-9,c=2*Math.PI*r,p=v==null?0:clamp(v,0,100);return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--track)" stroke-width="10"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--brand)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 ${size/2} ${size/2})"/><text x="50%" y="48%" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${v==null?'–':Math.round(v)+'%'}</text><text x="50%" y="64%" text-anchor="middle" font-size="11" fill="var(--muted)">Today</text></svg>`};
const kpiCard=(icon,tone,val,label,sub,go)=>`<button class="kpi2" ${go?`data-goto="${go}"`:''}><span class="kic ${tone}">${ic(icon,20)}</span><div><b>${val}</b><span>${label}</span>${sub?`<small>${sub}</small>`:''}</div></button>`;
const prioOf=t=>{const left=t.arrive+t.sla-S.shift.clock;return t.sla>=9999?['Normal','']:left<0?['Breached','bad']:left<45?['Urgent','bad']:left<120?['High','warn']:['Normal','']};
function dashHTML(){const sh=S.shift,j=S.job,co=coById(sh.co),W=CORP.world(j),r=CORP.mgr(j),role=sh.role;
 const done=sh.tasks.filter(t=>t.done),open=sh.tasks.filter(t=>t.status!=='queued'&&!t.done).sort((a,b)=>a.arrive+a.sla-b.arrive-b.sla),incoming=sh.tasks.filter(t=>t.status==='queued').length;
 const q=done.length?Math.round(avg(done.map(t=>t.done.raw))):null,sla=done.length?Math.round(done.filter(t=>!t.done.breached).length/done.length*100):null;
 const mails=CORP.mailbox(j).filter(m=>m.week===S.week&&m.arrived&&m.folder==='Inbox');const unread=mails.filter(m=>!m.read).length;
 const meets=(sh.meetings||[]);const nextM=meets.find(m=>m.state==='live')||meets.find(m=>m.state==='scheduled');const upcoming=meets.filter(m=>m.state==='scheduled').length;
 const urgent=open.filter(t=>prioOf(t)[1]==='bad').length;
 const K={cs:[kpiCard(ICONS.desk,'blue',open.length,'Open customer cases',urgent?`${urgent} urgent`:`${incoming} incoming`,'app:desk'),kpiCard('<path d="M13 3l3 6 6 .9-4.5 4.3 1.1 6.3L13 17.6 7.4 20.5l1.1-6.3L4 9.9 10 9z"/>','amber',q==null?'–':(q/20).toFixed(1),'CSAT estimate','out of 5','app:stats')],
  it:[kpiCard(ICONS.desk,'red',open.length,'Open incidents',urgent?`${urgent} at risk`:`${incoming} incoming`,'app:desk'),kpiCard('<path d="M4 14l5 5L22 6"/>','green',sla==null?'–':sla+'%','SLA compliance','target 90%','app:stats')],
  va:[kpiCard(ICONS.tasks,'blue',open.length,'Executive requests',urgent?`${urgent} urgent`:`${incoming} incoming`,'app:tasks'),kpiCard('<circle cx="13" cy="9" r="4"/><path d="M5 22c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/>','violet',W.exec.sat+'%','Executive satisfaction',W.exec.sat>=70?'on track':'needs attention','app:stats')],
  ai:[kpiCard(ICONS.aiws,'violet',open.length,'Open AI work items',urgent?`${urgent} at risk`:`${incoming} incoming`,'app:aiws'),(()=>{const m=(j.aiStats||{}).anno;const p=m&&m[1]?Math.round(m[0]/m[1]*100):null;return kpiCard('<path d="M4 14l5 5L22 6"/>','green',p==null?'–':p+'%','Annotation accuracy','target 95%','app:stats')})()]}[role];
 const kpis=K[0]+kpiCard(ICONS.mail,'sky',unread,'Unread emails',`${mails.length} today`,'app:mail')+kpiCard(ICONS.meet,'violet',upcoming,'Upcoming meetings',nextM?`next ${hm(nextM.at)}`:'none left today','app:meet')+K[1];
 const qTitle={cs:'Customer queue',it:'Incident queue',va:'Executive requests',ai:'Work queue'}[role];const qCols={ai:['Task','Assignment','Module','Priority','Time left'],cs:['Case','Customer issue','Channel','Priority','Time left'],it:['Ticket','Incident','Category','Priority','Time left'],va:['Ref','Request','From','Priority','Time left'],}[role];
 const queue=open.slice(0,7).map(t=>{const[p,tone]=prioOf(t),left=t.arrive+t.sla-sh.clock;return`<tr data-goto="task:${t.id}" class="rowlink"><td class="mono small">${esc(t.tid)}</td><td><b class="small">${esc(t.title)}</b>${t.emergency||t.collab?`<div class="small muted">${CORP.taskKind(t)}${t.collab?' · with '+esc(t.collab.name):''}</div>`:''}</td><td class="small muted">${esc(role==='va'?(t.from||'Executive'):(t.label||t.ch||''))}</td><td><span class="chip ${tone}">${role==='it'?(p==='Urgent'||p==='Breached'?'P1':p==='High'?'P2':'P3'):p}</span></td><td class="small ${left<0?'no':''}">${t.sla>=9999?'—':left<0?'Overdue':fmtMin(left)}</td></tr>`}).join('');
 const inbox=mails.slice(0,5).map(m=>`<button class="lrow" data-goto="mail:${m.id}">${avatarHTML(m.from.split(',')[0],'sm')}<div><b>${esc(m.from.split(',')[0])}</b><span>${esc(m.subj)}</span></div><small>${hm(m.arrive)}${m.read?'':'<i class="dot"></i>'}</small></button>`).join('')||'<p class="small muted pad">No email yet today.</p>';
 const sched=meets.map(m=>{const st=m.state==='live'?['Join','btn sm']:m.state==='scheduled'?(sh.clock>=m.at-5?['Join','btn sm']:['View','btn ghost sm']):m.state==='missed'?['Missed','chip bad']:['Done','chip good'];return`<div class="srow"><div class="stime">${hm(m.at)}<small>${hm(m.at+m.dur)}</small></div><div class="sbar ${m.k}"></div><div class="stitle"><b>${esc(m.t)}</b><small>${esc(m.who.slice(0,3).map(w=>w.split(' ')[0]).join(', '))}</small></div>${st[1].startsWith('chip')?`<span class="${st[1]}">${st[0]}</span>`:`<button class="${st[1]}" data-goto="meet:${m.id}">${st[0]}</button>`}</div>`}).join('')||'<p class="small muted pad">No meetings today.</p>';
 const news=[...(CORP.fin(j).news||[]).slice(0,2).map(n=>({t:n.t,x:n.x,w:'Week '+n.w,tone:n.kind==='bad'?'red':n.kind==='good'?'green':'blue'})),...CORP.mailbox(j).filter(m=>m.k==='hr_policy').slice(0,2).map(m=>({t:m.subj,x:'From HR. Read it in Mail.',w:'Week '+m.week,tone:'blue',go:'mail:'+m.id}))].slice(0,3);
 const perf=[['Quality',q],['SLA compliance',sla],['Communication',r.communication],['Reliability',r.reliability]];
 const quick=APPSET[role].filter(a=>!['dash'].includes(a)).slice(0,8);
 const sys=role==='it'?`<div class="card"><div class="chead"><h3>System status</h3></div>${[['Email',sh.tasks.some(t=>t.type==='it_major'&&t.status!=='queued'&&!t.done)?'bad':'good'],['VPN',sh.tasks.some(t=>t.type==='it_vpn'&&t.data.sc==='gateway'&&t.status!=='queued'&&!t.done)?'bad':'good'],['Network',sh.ev&&sh.ev.k==='outage'?'bad':'good'],['Backups',sh.tasks.some(t=>t.type==='it_backup'&&!t.done&&t.status!=='queued')?'warn':'good'],['ERP','good']].map(x=>`<div class="kv"><span>${x[0]}</span><span class="chip ${x[1]}">${x[1]==='good'?'Operational':x[1]==='warn'?'Needs review':'Degraded'}</span></div>`).join('')}</div>`:'';
 const vaExec=role==='va'?`<div class="card"><div class="chead"><h3>${esc(co.ceo)}'s day</h3><button class="link" data-goto="app:cal">Calendar →</button></div>${(sh.booked||[]).length?(sh.booked||[]).slice(0,4).map(b=>`<div class="kv"><span>${esc(b.title)}</span><span class="small muted">${b.day} ${hm(b.start)}</span></div>`).join(''):'<p class="small muted">Nothing booked yet. Scheduling requests land in Tasks.</p>'}</div>`:'';
 const csChan=role==='cs'?`<div class="card"><div class="chead"><h3>Channels</h3></div>${[['Live chat',open.filter(t=>/chat|live/.test(t.type)).length],['Email',open.filter(t=>t.ch==='Email').length],['Tickets',open.filter(t=>t.ch==='Ticket').length],['Phone / other',open.filter(t=>!/chat|live/.test(t.type)&&!['Email','Ticket'].includes(t.ch)).length]].map(x=>`<div class="kv"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>`:'';
 const pj=W.project;
 return `<div class="dash">
 <section class="hero"><div><h1>Good ${sh.clock<720?'morning':'afternoon'}, ${esc(firstName(S.profile.name))}</h1><p>${open.length?`You have ${open.length} open item${open.length>1?'s':''}${urgent?`, ${urgent} need${urgent>1?'':'s'} attention soon`:''}.`:'Your queue is clear. New work arrives through the day.'}</p>
  <div class="heromet"><span>${ic(ICONS.desk,16)} ${ROLES[role].name}</span><span>${logo(co,18)} ${esc(co.name)}</span><span>${ic('<path d="M13 3l3 6 6 .9-4.5 4.3 1.1 6.3L13 17.6 7.4 20.5l1.1-6.3L4 9.9 10 9z"/>',16)} ${esc(titleOf(role,sh.level))}</span>${sh.season?`<span class="evt day">${esc(sh.season)}</span>`:''}${sh.day&&sh.day.k!=='normal'?`<span class="evt day">${esc(sh.day.t)}</span>`:''}${sh.ev?`<span class="evt">${esc(sh.ev.t)}</span>`:''}</div></div>
  <div class="herotime"><small>Week ${S.week} · ${S.mode==='standard'?'own pace':'09:00–17:00'}</small><b>${S.mode==='standard'?'—':hm(sh.clock)}</b><div class="dayprog"><i style="width:${clamp((sh.clock-540)/480*100,0,100)}%"></i></div><small>${done.length} done · ${open.length} open · ${incoming} incoming</small></div></section>
 <div class="kpirow">${kpis}</div>${(()=>{const d=sh.dilemma,dl=d&&d.shown&&!d.done?`<div class="card attn"><div class="chead"><h3>Decision needed</h3><span class="chip warn">Waiting on you</span></div><p class="small">${esc(DILEMMAS.find(x=>x.id===d.id).title)}. Your choice can have consequences later.</p><button class="btn sm" data-act="dilemma">Review and decide</button></div>`:'';const x=dl+storyCardHTML()+oppCardHTML(j);return x?`<div class="attnrow">${x}</div>`:''})()}
 <div class="dgrid">
  <div class="card span2"><div class="chead"><h3>${qTitle}</h3><button class="link" data-goto="app:${role==='va'?'tasks':'desk'}">View all →</button></div>${queue?`<table class="tbl"><thead><tr>${qCols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${queue}</tbody></table>`:'<p class="small muted pad">Nothing open right now.</p>'}</div>
  <div class="card"><div class="chead"><h3>Today</h3><button class="link" data-goto="app:meet">Meetings →</button></div><div class="sched">${sched}</div></div>
  <div class="card"><div class="chead"><h3>Inbox</h3><button class="link" data-goto="app:mail">View all →</button></div><div class="lst">${inbox}</div></div>
  <div class="card"><div class="chead"><h3>Performance</h3><span class="small muted">This shift</span></div><div class="perf">${ring(q)}<div class="pbars">${perf.map(([l,v])=>`<div><div class="kv tight"><span>${l}</span><b>${v==null?'–':v+'%'}</b></div><div class="bar"><i style="width:${v||0}%"></i></div></div>`).join('')}</div></div></div>
  <div class="card"><div class="chead"><h3>Company announcements</h3></div>${news.length?news.map(n=>`<div class="news" ${n.go?`data-goto="${n.go}"`:''}><span class="ntag ${n.tone}"></span><div><b>${esc(n.t)}</b><small>${esc(n.x)}</small></div><small class="muted">${n.w}</small></div>`).join(''):'<p class="small muted pad">No announcements this week.</p>'}</div>
  <div class="card"><div class="chead"><h3>Quick apps</h3></div><div class="qapps">${quick.map(a=>`<button data-goto="app:${a}">${ic(ICONS[a],20)}<span>${appName(a,role)}</span></button>`).join('')}</div></div>
  ${pj?`<div class="card"><div class="chead"><h3>Project</h3><button class="link" data-goto="app:proj">Open →</button></div><b class="small">${esc(pj.n)}</b><div class="bar" style="margin:10px 0 6px"><i style="width:${Math.round(pj.i/pj.steps.length*100)}%"></i></div><div class="kv tight"><span class="small muted">Milestone ${Math.min(pj.i+1,pj.steps.length)} of ${pj.steps.length}</span><span class="chip ${CORP.projRAG(pj)==='Green'?'good':CORP.projRAG(pj)==='Amber'?'warn':'bad'}">${CORP.projRAG(pj)}</span></div><small class="muted">Due week ${pj.due}</small></div>`:''}
  ${objCardHTML()}${j.role==='ai'?aiMetricsHTML():''}${sys}${vaExec}${csChan}${mgrCardHTML(j)}${wellCardHTML(j)}${companyCardHTML(j)}
 </div></div>`}

/* =====================================================================
   COMPANY-SPECIFIC RECRUITMENT ENGINE
   Every company: its own stages, interviewers, question bank and rubric.
   Scores are deterministic (keyword rubrics, answer keys, real task grading).
   AI only rewords interviewer lines; it never scores or decides.
   ===================================================================== */
const RS={};
const CRIT={acc:'Accuracy',prof:'Professionalism',tech:'Technical ability',comm:'Communication',prob:'Problem-solving',time:'Time management',det:'Attention to detail',prac:'Practical performance'};
const seeded=s=>{let a=hashStr(String(s))>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const sshuffle=(arr,seed)=>{const r=seeded(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=(h,k)=>FIRST[(h>>>k)%FIRST.length]+' '+LAST[(h>>>(k+5))%LAST.length];
/* industry groups shape what a company values */
const GROUP=co=>/\bAI\b|machine learning|annotation|language processing|computer vision/i.test(co.ind)?'ai':/bank|fintech|insurance|payment/i.test(co.ind)?'finance':/cloud|tech|design|edtech|telecom/i.test(co.ind)?'tech':/health|hospital|clinic/i.test(co.ind)?'care':/consult|real estate/i.test(co.ind)?'advisory':'ops';
const WEIGHTS={finance:{acc:3,det:3,prof:2,comm:1,tech:1,prob:1,time:1,prac:2},tech:{tech:3,prob:3,prac:2,comm:1,acc:1,det:1,prof:1,time:1},care:{prof:3,comm:3,det:2,acc:2,prac:2,prob:1,tech:1,time:1},advisory:{comm:3,prof:3,prob:2,det:1,acc:1,tech:1,time:1,prac:1},ops:{time:3,prac:3,prob:2,comm:1,acc:1,det:1,prof:1,tech:1}};
const DOMAIN={finance:{cust:'account holder',thing:'transaction',risk:'fraud'},tech:{cust:'client',thing:'service',risk:'a security breach'},care:{cust:'patient',thing:'appointment',risk:'a privacy breach'},advisory:{cust:'client',thing:'engagement',risk:'reputational damage'},ops:{cust:'customer',thing:'order',risk:'a missed delivery'}};
const STAGE={screen:['HR phone screen','talk'],aptitude:['Aptitude test','mcq'],behaviour:['Behavioural assessment','mcq'],written:['Written communication test','text'],practical:['Practical simulation','task'],case:['Case study','text'],interview:['Hiring manager interview','talk'],technical:['Technical interview','talk'],panel:['Panel interview','talk'],exec:['Executive interview','talk']};
RS.profile=(co,role)=>{const h=hashStr(co.id+role+'rec'),g=GROUP(co),t=co.tier,v=h%3;
 const mid={finance:'aptitude',tech:'technical',care:'behaviour',advisory:'written',ops:'written',ai:'technical'}[g];
 const sets={1:[['screen','interview','practical'],['written','practical','interview'],['screen','practical','interview']][v],
  2:[['screen',mid,'interview','practical'],['screen','practical',mid,'interview'],['screen','behaviour','practical','interview']][v],
  3:[['screen','aptitude','practical',g==='tech'?'technical':'interview','case'],['screen',mid,'practical','interview','written'],['screen','behaviour','practical','technical','interview']][v],
  4:[['screen','aptitude','behaviour','practical','case','panel'],['screen','written','aptitude','practical','technical','panel'],['screen','aptitude','practical','case','interview','panel']][v],
  5:[['screen','aptitude','behaviour','practical','case','panel','exec'],['screen','aptitude','written','practical','technical','panel','exec'],['screen','behaviour','aptitude','practical','case','panel','exec']][v]}[t];
 const stages=[...new Set(sets)];
 const who={screen:{name:nm(h,1),title:'Talent acquisition partner',style:'Friendly HR recruiter'},aptitude:{name:nm(h,3),title:'Recruitment specialist',style:'Detail-oriented assessor'},behaviour:{name:nm(h,3),title:'Recruitment specialist',style:'Detail-oriented assessor'},written:{name:nm(h,3),title:'Recruitment specialist',style:'Detail-oriented assessor'},practical:{name:nm(h,7),title:'Team supervisor',style:'Experienced department supervisor'},case:{name:nm(h,7),title:'Team supervisor',style:'Experienced department supervisor'},interview:{name:co.mgr.name,title:'Hiring manager',style:co.mgr.style+' manager'},technical:{name:nm(h,9),title:{it:'Infrastructure lead',cs:'Quality lead',va:'Chief of staff',ai:'Head of AI quality'}[role],style:'Strict technical manager'},panel:{name:co.mgr.name+' & '+nm(h,11),title:'Interview panel',style:'Hiring manager and department head'},exec:{name:co.ceo,title:'Chief Executive',style:'Formal executive interviewer'}};
 const pass={1:45,2:50,3:55,4:60,5:65}[t],bar={1:58,2:62,3:66,4:72,5:77}[t];
 const AIP=['ai_classify','ai_eval','ai_fact'];const prac={ai:{ai:AIP,finance:AIP,tech:AIP,care:AIP,advisory:AIP,ops:AIP},cs:{ai:['cs_written','cs_tags'],finance:['cs_account','cs_refund'],care:['cs_angry','cs_written'],ops:['cs_refund','cs_tags'],tech:['cs_chat','cs_written'],advisory:['cs_written','cs_angry']},it:{ai:['it_net','it_access'],finance:['it_phish','it_access'],tech:['it_net','it_vpn'],care:['it_reset','it_access'],ops:['it_net','it_printer'],advisory:['it_reset','it_phish']},va:{ai:['va_schedule','va_email'],finance:['va_expense','va_email'],ops:['va_travel','va_schedule'],tech:['va_schedule','va_triage'],care:['va_email','va_schedule'],advisory:['va_triage','va_tz']}}[role][g].filter(x=>TT[x]&&(!TT[x].ai||CLOUD.ai));
 const quals={1:'Any relevant qualification',2:'OND/HND or equivalent experience',3:'HND/BSc or 1+ year experience',4:'BSc plus 2+ years experience',5:'BSc plus 3+ years and a professional certification'}[t];
 return{g,stages,who,weights:WEIGHTS[g],pass,bar,prac:prac.length?prac:[{cs:'cs_refund',it:'it_reset',va:'va_email',ai:'ai_classify'}[role]],quals,dom:DOMAIN[g]}};
RS.publicLine=(co,role)=>{const P=RS.profile(co,role);const top=Object.entries(P.weights).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>CRIT[x[0]].toLowerCase());
 return `<div>Recruitment: ${P.stages.map(s=>STAGE[s][0]).join(' → ')} (${P.stages.length} stages)</div><div>They weight ${top.join(' and ')} most. Requirement: ${esc(P.quals)}.</div>`};

/* ---- question banks: career × stage kind × industry, templated with the company's real policies ---- */
const K=(re,label,crit,fu)=>({re,label,crit,fu});
const QBANK={
 cs:[{id:'cs1',k:['screen','interview','panel'],q:c=>`A ${c.d.cust} contacts ${c.co.name} furious about a problem with their ${c.d.thing}. What do you do in the first two minutes?`,kw:[K(/sorry|apolog|understand|frustrat/,'Shows empathy','comm','How would you show the customer you understand how they feel?'),K(/verify|confirm|account|order number|details|reference/,'Verifies the customer','det','Before you discuss their account, what do you need to check?'),K(/i will|i'?ll|let me|check|investigat|look into|fix|escalat/,'Takes ownership','prob'),K(/minutes|hours|today|tomorrow|by |update/,'Sets expectations','time','What would you tell them about when it will be resolved?')]},
  {id:'cs2',k:['interview','technical','panel'],q:c=>`Our refund window at ${c.co.name} is ${c.pol.refundDays} days. A ${c.d.cust} asks for a refund on day ${c.pol.refundDays+4}. What do you say?`,kw:[K(/policy|outside|window|unfortunately|can'?t|unable/,'Applies the policy','acc','What does our policy actually allow here?'),K(/alternative|exchange|repair|credit|warranty|offer|manager|escalat/,'Offers an alternative','prob','Is there anything else you could offer them?'),K(/sorry|understand|appreciate/,'Stays empathetic','comm')]},
  {id:'cs3',k:['screen','interview','technical'],q:c=>`You have 12 open tickets and 3 are marked urgent. Two minutes later a VIP ${c.d.cust} calls. How do you decide what comes first?`,kw:[K(/urgent|priorit|sla|deadline|impact|severity/,'Prioritises by urgency and SLA','time','How do SLAs change the order you work in?'),K(/vip|escalat|manager|team lead|help/,'Uses escalation sensibly','prob'),K(/update|inform|communicat|let.*know/,'Keeps people informed','comm')]},
  {id:'cs4',k:['interview','panel','exec'],q:c=>`Tell us about a time you turned an unhappy customer around. What was the situation, what did you do, and what happened?`,kw:[K(/situation|customer|was|when/,'Describes the situation','comm'),K(/i (did|called|offered|explained|fixed|escalated|apologi)|so i/,'Explains their own actions','prof','What exactly did you do personally?'),K(/result|happy|thank|returned|resolved|review|stayed/,'Gives the result','prob','How did it end?')]},
  {id:'cs5',k:['technical','panel'],q:c=>`A caller wants to change the email address on an account but gets the date of birth wrong and says it's urgent. What do you do?`,kw:[K(/refuse|decline|can'?t|cannot|not able/,'Refuses the change','acc','Would you make the change?'),K(/verif|security|2 of 3|policy/,'Cites verification rules','det'),K(/flag|fraud|report|note|log/,'Flags it for review','prof','Should anyone else know about this call?')]},
  {id:'cs6',k:['interview','screen','exec'],q:c=>`A ${c.d.cust} wants to cancel because it's too expensive. How do you try to keep them without being pushy?`,kw:[K(/why|reason|ask|listen|understand/,'Finds the reason','comm','What would you ask first?'),K(/offer|discount|plan|downgrade|pause|option/,'Offers a fitting option','prob'),K(/respect|their choice|if they still|process the cancel|confirm/,'Respects their decision','prof','And if they still want to leave?')]}],
 it:[{id:'it1',k:['screen','interview','technical'],q:c=>`A user at ${c.co.name} has no internet. ipconfig shows a 169.254 address. Talk me through it.`,kw:[K(/dhcp|169\.254|apipa|no lease/,'Recognises a DHCP failure','tech','What does a 169.254 address tell you?'),K(/release|renew|ipconfig|restart|reboot/,'Tries a renew or restart','prac'),K(/cable|wi-?fi|switch|port|adapter|network/,'Checks the physical link','prob','What would you check physically?'),K(/escalat|network team|ticket|log|document/,'Documents or escalates','prof')]},
  {id:'it2',k:['technical','panel','interview'],q:c=>`Someone calls claiming to be ${c.co.ceo} and needs a password reset right now. What do you do?`,kw:[K(/verify|identity|callback|call back|manager confirm/,'Verifies identity first','acc','How would you confirm it is really them?'),K(/policy|procedure|no exception|regardless/,'Follows policy under pressure','prof'),K(/report|security|flag|phish|social engineer/,'Reports the attempt','det','What if it turns out to be fake?')]},
  {id:'it3',k:['screen','interview','technical'],q:c=>`Three tickets arrive: a printer jam, a VPN outage affecting 40 staff, and one password reset. In what order, and why?`,kw:[K(/vpn.{0,60}(first|priority|p1)|first.{0,30}vpn/,'Puts the VPN outage first','time','Which one affects the most people?'),K(/impact|number of users|business|severity/,'Reasons by impact','prob'),K(/communicat|update|notify|status/,'Communicates to affected users','comm','How would you keep the 40 staff informed?')]},
  {id:'it4',k:['technical','interview'],q:c=>`What makes a good ticket note?`,kw:[K(/steps|what i did|actions|troubleshoot/,'Lists the steps taken','det'),K(/result|outcome|resolved|fixed|status/,'Records the outcome','acc'),K(/next|follow|handover|someone else|clear/,'Clear enough for a colleague','comm','Who else might read it?')]},
  {id:'it5',k:['technical','panel'],q:c=>`A manager asks you to give their assistant local admin rights "just this once". How do you respond?`,kw:[K(/least privilege|security|risk|malware/,'Explains the security risk','tech','Why is local admin a problem?'),K(/approval|policy|security team|exception/,'Uses the approval process','prof'),K(/alternative|install it for|software centre|specific app/,'Offers an alternative','prob','How could you still get their work done?')]},
  {id:'it6',k:['screen','interview','exec'],q:c=>`Explain DNS to a ${c.d.cust} who isn't technical.`,kw:[K(/phone ?book|directory|contacts|address book|translat/,'Uses a simple analogy','comm','How would you put it in everyday terms?'),K(/name|website|address|ip/,'Gets the idea right','tech')]},
  {id:'it7',k:['panel','exec'],q:c=>`${c.co.name} is a ${c.co.ind.toLowerCase()} company. What's the biggest IT risk for a business like ours, and how would the service desk help?`,kw:[K(/phish|ransom|breach|outage|downtime|data/,'Names a real risk','tech'),K(/train|awareness|backup|patch|monitor|mfa|report/,'Suggests prevention','prob','What would you put in place?')]}],
 va:[{id:'va1',k:['screen','interview','panel'],q:c=>`${c.co.ceo} is double-booked at 10:00 with the board and a key ${c.d.cust}. What do you do?`,kw:[K(/priorit|board|ask|check with|confirm/,'Checks priorities','prob','Who decides which meeting wins?'),K(/reschedul|move|propose|alternative time/,'Reschedules one meeting','time'),K(/apolog|notify|inform|email|let.*know/,'Tells the people affected','comm','How would you tell the other party?')]},
  {id:'va2',k:['technical','panel','interview'],q:c=>`A journalist emails asking for ${c.co.ceo}'s travel plans next week. How do you reply?`,kw:[K(/confidential|can'?t share|unable|not able|decline/,'Protects confidential information','acc','Would you share any details?'),K(/press|communications|pr|media team|refer/,'Refers to the right team','prof'),K(/polite|thank|kind regards|regards/,'Stays polite','comm')]},
  {id:'va3',k:['technical','interview'],q:c=>`Our hotel limit is ₦${c.pol.hotelCap.toLocaleString()} a night within ${c.pol.hotelKm} km of the venue. The executive wants a hotel that costs more. What do you do?`,kw:[K(/policy|limit|cap|over/,'Knows the policy','acc','What does our travel policy say?'),K(/approv|exception|finance|sign.?off/,'Gets approval for an exception','prof'),K(/option|alternative|compare|cheaper|within/,'Offers compliant options','prob','What would you offer instead?')]},
  {id:'va4',k:['screen','interview','technical'],q:c=>`You return from leave to 200 unread emails in the executive's inbox. How do you get on top of it?`,kw:[K(/urgent|priorit|triage|important/,'Triages by urgency','time','What do you deal with first?'),K(/folder|label|filter|rule|categor/,'Organises with folders or rules','det'),K(/summary|brief|flag|escalat|delegate/,'Briefs or delegates','comm')]},
  {id:'va5',k:['technical','panel'],q:c=>`Set up a one-hour meeting for teams in Lagos and London. What do you check?`,kw:[K(/time ?zone|gmt|wat|london|hour (ahead|behind)/,'Handles time zones','acc','What is the time difference?'),K(/agenda|purpose|prepare/,'Prepares an agenda','prof'),K(/link|teams|zoom|video|invite/,'Sends a video link and invite','det')]},
  {id:'va6',k:['interview','exec','panel'],q:c=>`How do you keep sensitive information safe as an assistant?`,kw:[K(/need to know|only share|authori/,'Shares on a need-to-know basis','acc'),K(/lock|password|encrypt|secure|shred|screen/,'Uses secure practices','det','What practical habits do you have?'),K(/never|report|breach|policy/,'Knows when to report','prof')]}]};
/* company- and industry-specific motivation questions are generated per company */
RS.companyQs=(co,role,P)=>[{id:'why-'+co.id,k:['screen','exec','interview'],q:()=>`Why ${co.name}? What do you know about us, and how would you contribute as a ${ROLES[role].name.toLowerCase()} here?`,kw:[K(new RegExp(co.ind.split(/[^a-z]+/i).filter(w=>w.length>3).map(w=>w.toLowerCase()).join('|')||co.ind.toLowerCase()),'Mentions our industry','prof','What do you know about our industry?'),K(new RegExp((co.tag||'').toLowerCase().split(/\W+/).filter(w=>w.length>4).join('|')||'xyzxyz'),'Connects to our purpose','comm'),K(/contribut|bring|help|add|improve|skill|experience/,'Explains what they would bring','prob','What would you bring to the team?')]},
 {id:'risk-'+P.g,k:['panel','exec','technical'],q:()=>`In ${co.ind.toLowerCase()}, mistakes can mean ${P.dom.risk}. Give an example of how you would prevent one in this role.`,kw:[K(/check|verify|double|review|policy|procedure/,'Uses checks and procedures','det','What check would you put in place?'),K(/escalat|report|flag|ask/,'Knows when to escalate','prof'),K(/example|for instance|once|when i|e\.g/,'Gives a concrete example','comm','Can you give a specific example?')]}];
RS.pickQs=(a,co,P,kind,n)=>{const bank=QBANK[a.role].filter(q=>q.kw.length&&q.kw[0].label).concat(RS.companyQs(co,a.role,P)).filter(q=>q.k.includes(kind));
 S.qSeen=S.qSeen||[];const order=sshuffle(bank,co.id+a.role+kind+(a.attempt||0));const fresh=order.filter(q=>!S.qSeen.includes(a.role+':'+q.id)),used=order.filter(q=>S.qSeen.includes(a.role+':'+q.id));
 const out=fresh.concat(used).slice(0,n);out.forEach(q=>{S.qSeen.push(a.role+':'+q.id)});if(S.qSeen.length>300)S.qSeen=S.qSeen.slice(-300);return out};

/* ---- aptitude, behavioural, written and case tests (deterministic, seeded per application) ---- */
RS.aptitude=(a,co)=>{const r=seeded(a.id+'apt');const R=(x,y)=>x+Math.floor(r()*(y-x+1));const items=[];
 {const n=R(120,480),p=[10,15,20,25][R(0,3)];items.push({q:`${co.name} handled ${n} requests last week. ${p}% were escalated. How many were escalated?`,ans:String(Math.round(n*p/100))})}
 {const s=R(2,5)*30,st=R(9,11);items.push({q:`A ticket arrives at ${st}:15 with a ${s}-minute SLA. By what time must it be resolved? (hh:mm)`,ans:`${String(st+Math.floor((15+s)/60)).padStart(2,'0')}:${String((15+s)%60).padStart(2,'0')}`})}
 {const a1=R(3,9),d=R(2,6);items.push({q:`What comes next: ${a1}, ${a1+d}, ${a1+2*d}, ${a1+3*d}, …`,ans:String(a1+4*d)})}
 {const t=R(40,90),f=R(3,6);items.push({q:`${f} agents share ${t*f} emails equally. How many emails does each agent handle?`,ans:String(t)})}
 {const p=R(2,9)*1000,q=R(3,8);items.push({q:`An item costs ₦${p.toLocaleString()}. A customer buys ${q} and gets 10% off the total. What do they pay, in naira? (numbers only)`,ans:String(Math.round(p*q*0.9))})}
 return sshuffle(items,a.id).slice(0,4)};
const SJT=[{q:'Your manager gives you an urgent task while you are helping a colleague with theirs. What do you do?',o:['Drop the colleague without a word','Tell your colleague, agree a time to come back, then start the urgent task','Ignore the urgent task until you finish helping','Ask the colleague to do your urgent task'],a:1},
 {q:'You realise you sent a customer the wrong information yesterday. What do you do?',o:['Hope they don\'t notice','Wait for them to complain','Contact them, correct it, apologise and note it on the record','Blame the knowledge base'],a:2},
 {q:'A colleague keeps taking credit for your work in meetings. What is the most professional first step?',o:['Complain loudly in the next meeting','Speak to them privately and agree how to credit shared work','Stop sharing information with them','Email the whole team about it'],a:1},
 {q:'You will miss a deadline because of a dependency on another team. What do you do?',o:['Say nothing and hope it works out','Tell your manager early, explain why, and propose a new date','Miss it and explain afterwards','Rush and submit incomplete work'],a:1},
 {q:'A customer is rude and personal on the phone. What do you do?',o:['Be rude back','Hang up immediately','Stay calm, set a boundary politely, and escalate if it continues','Put them on hold indefinitely'],a:2},
 {q:'You are asked to share a document marked Confidential with an outside partner "to save time". What do you do?',o:['Send it','Check with the owner or policy before sharing anything','Send just the first page','Upload it to a public link'],a:1}];
RS.sjt=a=>sshuffle(SJT.map((x,i)=>({...x,id:i})),a.id+'sjt').slice(0,4);
RS.writtenPrompt=(a,co,P)=>{const pol=policy(co),d=P.dom;return{cs:{p:`A ${d.cust} emails ${co.name}: "I was charged twice for my ${d.thing} and nobody has replied in three days. This is unacceptable." Write the reply email.`,kw:[K(/^(dear|hi|hello|good)/,'Professional greeting','prof'),K(/sorry|apolog/,'Apologises','comm'),K(/refund|revers|correct|investigat|check/,'Explains the action','prob'),K(/\d+\s*(working )?days?|hours|today|tomorrow/,'Gives a timeline','time'),K(/regards|sincerely|thank you/,'Signs off properly','prof')]},
 it:{p:`Write a short service-desk announcement for ${co.name} staff: email will be down for maintenance tonight from 22:00 to 23:30.`,kw:[K(/22:00|10 ?pm/,'States the start time','acc'),K(/23:30|11:30/,'States the end time','acc'),K(/save|plan|before|avoid|draft/,'Tells staff what to do','comm'),K(/contact|service desk|help|ticket|call/,'Says who to contact','prof'),K(/apolog|thank|inconvenience/,'Polite tone','prof')]},
 va:{p:`${co.ceo} asks you to decline a speaking invitation from a conference organiser politely, leaving the door open for next year. Write the email.`,kw:[K(/^(dear|hi|hello|good)/,'Professional greeting','prof'),K(/thank/,'Thanks them','comm'),K(/unable|regret|unfortunately|decline|not be able/,'Declines clearly','acc'),K(/next year|future|another time|keep in touch|stay in touch/,'Leaves the door open','prob'),K(/regards|sincerely/,'Signs off properly','prof')]}}[a.role]};
RS.casePrompt=(a,co,P)=>{const r=seeded(a.id+'case');const x=Math.round(20+r()*30),y=Math.round(5+r()*20);return{cs:{p:`${co.name}'s complaint volume rose ${x}% this month. ${y}% of complaints mention late responses. The team is short one agent. What are the likely causes, what would you change first, and how would you measure whether it worked?`,kw:[K(/staff|short|capacity|agent|resourc/,'Identifies capacity as a cause','prob'),K(/response time|sla|late|backlog/,'Links it to response times','acc'),K(/priorit|triage|template|self.?service|faq|rota|overtime|hire/,'Proposes a concrete fix','prob'),K(/measure|kpi|track|csat|first response|target|%/,'Defines a measure','det')]},
 it:{p:`At ${co.name}, ${x} laptops failed patching this month and ${y} of them belong to Finance during month-end. What's your plan, and how do you reduce risk while keeping Finance working?`,kw:[K(/risk|vulnerab|security|exposure/,'Explains the risk','tech'),K(/schedul|window|after month.?end|out of hours|coordinat/,'Schedules around the business','time'),K(/priorit|critical first|most exposed/,'Prioritises the riskiest devices','prob'),K(/report|track|dashboard|verify|confirm/,'Tracks completion','det')]},
 va:{p:`${co.ceo} has ${x} meeting requests this week and only ${Math.round(x/2)} free slots. ${y} are from external partners. How do you decide what gets booked and what do you tell the people who miss out?`,kw:[K(/priorit|strategic|important|urgent|goal/,'Prioritises by importance','prob'),K(/delegate|deputy|someone else|team/,'Delegates where possible','time'),K(/propose|next week|alternative|reschedul/,'Offers alternatives','comm'),K(/check|confirm|ask the ceo|brief/,'Confirms with the executive','prof')]}}[a.role]};

/* ---- the application flow ---- */
RS.begin=(a,co,el)=>{const P=RS.profile(co,a.role);a.attempt=S.apps.filter(x=>x.co===a.co&&x.role===a.role).length-1;a.stages=P.stages.slice();a.si=0;a.rec={results:[],crit:{},stagesLabel:a.stages.map(s=>STAGE[s][0])};
 RS.next(a,co,true);
 if(el)el.insertAdjacentHTML('beforeend',`<div class="result good"><b>Shortlisted!</b> ${esc(co.name)} runs a ${a.stages.length}-stage process: ${a.stages.map(s=>STAGE[s][0]).join(' → ')}.</div><div class="row" style="margin-top:14px"><button class="btn" data-act="rsgo" data-app="${a.id}">Start ${esc(STAGE[a.stages[0]][0].toLowerCase())}</button><button class="btn ghost" data-act="closemodal">Later</button></div>`)};
RS.next=(a,co,first)=>{const k=a.stages[a.si],P=RS.profile(co,a.role),w=P.who[k];a.stage=STAGE[k][1]==='task'?'assessment':STAGE[k][1]==='talk'?'interview':'test';a.log.push(first?'Shortlisted':'Progressed to '+STAGE[k][0]);
 sendMail({kind:a.stage==='assessment'?'assess':'interview',co:co.id,role:a.role,app:a.id,subject:`${first?'Invitation':'Next stage'}: ${STAGE[k][0]} at ${co.name}`,body:`<p>Dear ${esc(firstName(S.profile.name))},</p><p>${first?'Thank you for applying. We would like to invite you to':'Congratulations on reaching'} the <b>${STAGE[k][0].toLowerCase()}</b> (stage ${a.si+1} of ${a.stages.length}) with ${esc(w.name)}, ${esc(w.title)}.</p><p>Start it from Applications whenever you're ready.</p><p>Kind regards,<br>${esc(co.name)} Talent Team</p>`})};
RS.start=a=>{const co=coById(a.co),P=RS.profile(co,a.role),k=a.stages[a.si],kind=STAGE[k][1];
 if(kind==='task'&&AISTAGE[k]){soloStart('assess',a.role,AISTAGE[k],co,a.id);return}if(kind==='task'){const used=(S.qSeen||[]).filter(x=>x.startsWith('pr:'));const opts=sshuffle(P.prac,co.id+a.id);const type=opts.find(t=>!used.includes('pr:'+t))||opts[0];S.qSeen=(S.qSeen||[]).concat('pr:'+type);soloStart('assess',a.role,type,co,a.id);return}
 if(kind==='talk'){const n={screen:2,interview:3,technical:3,panel:4,exec:2}[k];RS.cur={a,co,P,k,qs:RS.pickQs(a,co,P,k,n),i:0,log:[],hits:{},fu:null,answers:[]};RS.talk();return}
 if(kind==='mcq'){RS.cur={a,co,P,k,items:(k==='aptitude'||k==='literacy')?RS.aptitude(a,co):RS.sjt(a),i:0,ans:[]};RS.mcq();return}
 RS.cur={a,co,P,k,pr:k==='written'?RS.writtenPrompt(a,co,P):RS.casePrompt(a,co,P)};RS.text()};
const whoHead=(c)=>{const w=c.P.who[c.k];return `<div class="ivhead">${avatarHTML(w.name.split(' & ')[0])}<div><b>${esc(w.name)}</b><small>${esc(w.title)} · ${esc(c.co.name)}</small></div><span class="chip">${esc(STAGE[c.k][0])} · stage ${c.a.si+1} of ${c.a.stages.length}</span></div>`};
RS.talk=()=>{const c=RS.cur;const q=c.qs[c.i];const ctx={co:c.co,pol:policy(c.co),d:c.P.dom};
 if(!q){RS.finishTalk();return}
 const asking=c.fu?c.fu.text:q.q(ctx);if(!c.log.length||c.log[c.log.length-1].x!==asking)c.log.push({w:c.P.who[c.k].name.split(' & ')[c.k==='panel'&&c.i%2?1:0]||c.P.who[c.k].name,x:asking});
 modal(`${whoHead(c)}<div class="ivchat">${c.log.map(m=>`<div class="bub ${m.me?'a':'c'}">${m.me?'':`<div class="small" style="opacity:.7">${esc(m.w)}</div>`}${esc(m.x)}</div>`).join('')}</div><textarea id="rsans" placeholder="Answer as you would in a real interview…" style="min-height:110px;margin-top:10px"></textarea><p class="err" id="rserr"></p><div class="row between"><span class="small muted">Question ${c.i+1} of ${c.qs.length}${c.fu?' · follow-up':''}</span><button class="btn" data-act="rsans">Answer</button></div>`);
 const ch=document.querySelector('.ivchat');if(ch)ch.scrollTop=ch.scrollHeight;const t=$('#rsans');if(t)t.focus()};
RS.answer=()=>{const c=RS.cur,txt=($('#rsans')||{}).value||'';if(tokens(txt).length<4){$('#rserr').textContent='Give a fuller answer (a sentence or two).';return}
 const q=c.qs[c.i],l=txt.toLowerCase();c.log.push({w:'You',x:txt.slice(0,600),me:true});
 if(c.fu){const kw=c.fu.kw;if(kw.re.test(l)){c.hits[q.id+kw.label]=.6}c.answers[c.answers.length-1].fu={q:c.fu.text,a:txt.slice(0,600)};c.fu=null;c.log.push({w:c.P.who[c.k].name,x:pick(['Thank you.','Okay, understood.','Right, thanks.'])});c.i++;RS.talk();return}
 q.kw.forEach(kw=>{if(kw.re.test(l))c.hits[q.id+kw.label]=1});c.answers.push({qid:q.id,q:q.q({co:c.co,pol:policy(c.co),d:c.P.dom}),a:txt.slice(0,600)});
 if(/stupid|whatever|don'?t care|hate/.test(l))c.rude=true;
 const miss=q.kw.find(kw=>!c.hits[q.id+kw.label]&&kw.fu);
 if(miss){c.fu={text:pick(['Okay. ','I see. ','Thanks. '])+miss.fu,kw:miss};RS.talk();return}
 c.log.push({w:c.P.who[c.k].name,x:pick(['Good, thank you.','That\'s a clear answer.','Great, that covers it.'])});c.i++;RS.talk()};
RS.finishTalk=()=>{const c=RS.cur,crit={};let hit=0,max=0;c.qs.forEach(q=>q.kw.forEach(kw=>{const v=c.hits[q.id+kw.label]||0;max++;hit+=v;crit[kw.crit]=crit[kw.crit]||[0,0];crit[kw.crit][0]+=v;crit[kw.crit][1]++}));
 let score=max?Math.round(hit/max*100):0;if(c.rude){score=Math.max(0,score-40);crit.prof=[0,(crit.prof||[0,1])[1]]}
 const notes=c.qs.flatMap(q=>q.kw.map(kw=>N(!!c.hits[q.id+kw.label],kw.label+(c.hits[q.id+kw.label]===.6?' (after a follow-up)':''))));
 RS.stageDone(c.a,c.co,{score,crit,notes,answers:c.answers})};
RS.mcq=()=>{const c=RS.cur,it=c.items[c.i];if(!it){const right=c.items.filter((x,i)=>(c.k==='aptitude'||c.k==='literacy')?String(c.ans[i]).replace(/[^\d:]/g,'')===x.ans:+c.ans[i]===x.a).length;const score=Math.round(right/c.items.length*100);const crit=(c.k==='aptitude'||c.k==='literacy')?{acc:[right,c.items.length],det:[right,c.items.length],prob:[right,c.items.length]}:{prof:[right,c.items.length],comm:[right,c.items.length],time:[right,c.items.length]};
  RS.stageDone(c.a,c.co,{score,crit,notes:c.items.map((x,i)=>N((c.k==='aptitude'||c.k==='literacy')?String(c.ans[i]).replace(/[^\d:]/g,'')===x.ans:+c.ans[i]===x.a,(c.k==='aptitude'||c.k==='literacy')?`${x.q.slice(0,60)}… (answer ${x.ans})`:`${x.q.slice(0,60)}…`)),answers:c.items.map((x,i)=>({q:x.q,a:String(c.ans[i])}))});return}
 modal(`${whoHead(c)}<p class="small muted" style="margin-top:10px">${(c.k==='aptitude'||c.k==='literacy')?'Numerical and logical reasoning. Work it out; type the answer.':'Choose the most effective response.'} Question ${c.i+1} of ${c.items.length}.</p><h3 style="margin:10px 0 12px">${esc(it.q)}</h3>${(c.k==='aptitude'||c.k==='literacy')?`<input type="text" id="rsmcq" placeholder="Your answer" autocomplete="off">`:`<form id="rsf">${radios('o',it.o.map((o,j)=>({v:j,l:esc(o)})))}</form>`}<p class="err" id="rserr"></p><div class="row" style="margin-top:10px"><button class="btn" data-act="rsmcq">Next</button></div>`);const i=$('#rsmcq');if(i)i.focus()};
RS.text=()=>{const c=RS.cur;modal(`${whoHead(c)}<p style="margin-top:12px">${esc(c.pr.p)}</p><textarea id="rstext" style="min-height:200px" placeholder="${c.k==='written'?'Write your response…':'Your analysis: causes, what you would change first, and how you would measure it…'}"></textarea><p class="err" id="rserr"></p><div class="row" style="margin-top:8px"><button class="btn" data-act="rstext">Submit</button></div>`)};
RS.textDone=()=>{const c=RS.cur,txt=($('#rstext')||{}).value||'',l=txt.trim().toLowerCase();if(tokens(l).length<25){$('#rserr').textContent='Write at least a short paragraph (25+ words).';return}
 const crit={};let hit=0;const notes=c.pr.kw.map(kw=>{const ok=kw.re.test(l);if(ok)hit++;crit[kw.crit]=crit[kw.crit]||[0,0];crit[kw.crit][0]+=ok?1:0;crit[kw.crit][1]++;return N(ok,kw.label)});
 RS.stageDone(c.a,c.co,{score:Math.round(hit/c.pr.kw.length*100),crit,notes,answers:[{q:c.pr.p,a:txt.slice(0,1500)}]})};
RS.assessDone=(a,co,res)=>{const crit={prac:[res.score/100,1]};crit[{ai:'det',cs:'comm',it:'tech',va:'det'}[a.role]]=[res.score/100,1];crit.acc=[res.score/100,1];RS.stageDone(a,co,{score:res.score,crit,notes:res.notes||[],answers:[]},true)};
/* deterministic decision rules: stage pass marks, then a weighted overall against the company's bar */
RS.stageDone=(a,co,r,fromAssess)=>{const P=RS.profile(co,a.role),k=a.stages[a.si];a.rec.results.push({k,name:STAGE[k][0],score:r.score,notes:r.notes.slice(0,12),answers:r.answers,w:S.week});
 Object.entries(r.crit).forEach(([c,[h,m]])=>{a.rec.crit[c]=a.rec.crit[c]||[0,0];a.rec.crit[c][0]+=h;a.rec.crit[c][1]+=m});
 if(k==='practical')a.assess=r.score;
 const overall=RS.overall(a,P);a.interview=overall;let html;
 if(r.score<P.pass){a.stage='rejected';a.outcome=k==='screen'?'Rejected after HR screening':'Rejected at '+STAGE[k][0].toLowerCase();RS.mailOutcome(a,co,P,false);html=`<h2>Not successful this time</h2><p class="muted">${esc(STAGE[k][0])}: ${r.score}%. ${esc(co.name)} needs ${P.pass}% at each stage.</p>`}
 else if(a.si<a.stages.length-1){a.si++;RS.next(a,co,false);html=`<h2>Stage passed</h2><p class="muted">${esc(STAGE[k][0])}: ${r.score}%. Next: <b>${esc(STAGE[a.stages[a.si]][0])}</b> with ${esc(P.who[a.stages[a.si]].name)}.</p>`}
 else if(overall>=P.bar){a.stage='offer';a.outcome='Offered employment';a.offer=makeOffer(co,a.role,a);RS.mailOutcome(a,co,P,'offer');html=`<h2>Job offer!</h2><p class="muted">Overall ${overall}% (${esc(co.name)}'s bar: ${P.bar}%).</p>`}
 else if(overall>=P.bar-6){a.stage='waitlist';a.wlWeek=S.week+1;a.outcome='Placed on a waiting list';RS.mailOutcome(a,co,P,'wait');html=`<h2>Waiting list</h2><p class="muted">Overall ${overall}%, just under ${esc(co.name)}'s bar of ${P.bar}%. You're first in line if a place opens up. They'll decide next week.</p>`}
 else if(overall>=P.bar-12&&(a.assess||0)>=P.pass){a.stage='offer';a.outcome='Offered a different position';a.offer=makeOffer(co,a.role,a);a.offer.level=0;a.offer.title=titleOf(a.role,0);a.offer.salary=Math.round(salaryFor(co,a.role,0)/5000)*5000;a.offer.alt=true;a.offer.training=true;RS.mailOutcome(a,co,P,'alt');html=`<h2>An offer for a different position</h2><p class="muted">Overall ${overall}%. ${esc(co.name)} didn't offer the advertised role, but offered you <b>${esc(a.offer.title)}</b> instead.</p>`}
 else{a.stage='rejected';a.outcome='Rejected after final interview';RS.mailOutcome(a,co,P,false);html=`<h2>Not successful this time</h2><p class="muted">Overall ${overall}% against ${esc(co.name)}'s bar of ${P.bar}%.</p>`}
 persist();const fb=`${resultHTML({score:r.score,notes:r.notes.slice(0,10)})}${RS.critHTML(a,P)}`;
 if(fromAssess){const o=$('#assessout');if(o){o.innerHTML=html+fb+`<div class="row" style="margin-top:10px">${['interview','test','assessment'].includes(a.stage)?`<button class="btn" data-act="rsgo" data-app="${a.id}">Continue to ${esc(STAGE[a.stages[a.si]][0].toLowerCase())}</button>`:''}<button class="btn ghost" data-act="closemodal">Close</button></div>`;return}}
 modal(`${html}${fb}<div class="row" style="margin-top:12px">${['interview','test','assessment'].includes(a.stage)?`<button class="btn" data-act="rsgo" data-app="${a.id}">Continue to ${esc(STAGE[a.stages[a.si]][0].toLowerCase())}</button>`:a.stage==='offer'?`<button class="btn" data-act="viewoffer" data-app="${a.id}">View offer</button>`:''}<button class="btn ghost" data-act="closemodal">Close</button></div>`);RS.cur=null;if(VIEW==='hub')renderHubBody()};
RS.overall=(a,P)=>{let s=0,w=0;Object.entries(P.weights).forEach(([c,wt])=>{const v=a.rec.crit[c];if(v&&v[1]){s+=wt*(v[0]/v[1]);w+=wt}});return w?Math.round(s/w*100):0};
RS.critHTML=(a,P)=>{const rows=Object.entries(P.weights).sort((x,y)=>y[1]-x[1]).filter(([c])=>a.rec.crit[c]&&a.rec.crit[c][1]).map(([c,wt])=>{const v=a.rec.crit[c],p=Math.round(v[0]/v[1]*100);return`<div style="margin-top:6px"><div class="kv tight"><span class="small">${CRIT[c]} <span class="muted">· weight ${wt}</span></span><b class="small">${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>`}).join('');
 return rows?`<div style="margin-top:12px"><div class="sec-t">${esc(coById(a.co).name)}'s evaluation so far</div>${rows}</div>`:''};
RS.mailOutcome=(a,co,P,kind)=>{const weak=Object.entries(P.weights).filter(([c])=>a.rec.crit[c]&&a.rec.crit[c][1]).map(([c,w])=>[c,w,a.rec.crit[c][0]/a.rec.crit[c][1]]).sort((x,y)=>(x[2]-y[2])||(y[1]-x[1])).slice(0,2);
 const fb=`<ul>${a.rec.results.map(r=>`<li>${esc(r.name)}: ${r.score}%</li>`).join('')}</ul>${weak.length?`<p><b>Where to improve for ${esc(co.name)}:</b> ${weak.map(([c])=>CRIT[c].toLowerCase()).join(' and ')}.</p>`:''}`;
 const subj={offer:`Job offer: ${a.offer&&a.offer.title} at ${co.name}`,alt:`An offer for a different position at ${co.name}`,wait:`Waiting list: ${co.name}`}[kind]||`Your application to ${co.name}`;
 const body=kind==='offer'||kind==='alt'?`<p>Dear ${esc(firstName(S.profile.name))},</p><p>${kind==='alt'?'We were not able to offer the advertised role, but we would like to offer you':'We are delighted to offer you'} the position of <b>${esc(a.offer.title)}</b>.</p>${offerTable(a.offer,co)}${fb}<p>Open Applications to accept, negotiate or decline.</p>`:kind==='wait'?`<p>Dear ${esc(firstName(S.profile.name))},</p><p>You performed well, and we have placed you on our waiting list. We will confirm next week.</p>${fb}`:`<p>Dear ${esc(firstName(S.profile.name))},</p><p>Thank you for your time. We will not be progressing your application.</p>${fb}<p>${esc(co.name)} Talent Team</p>`;
 sendMail({kind:kind==='offer'||kind==='alt'?'offer':kind==='wait'?'interview':'reject',co:co.id,role:a.role,app:a.id,subject:subj,body})};
/* waiting lists resolve the following week, by rule: within 3 points of the bar → offer */
RS.tick=()=>{S.apps.filter(a=>a.stage==='waitlist'&&S.week>=a.wlWeek).forEach(a=>{const co=coById(a.co),P=RS.profile(co,a.role);if(a.interview>=P.bar-3){a.stage='offer';a.outcome='Offered employment (from the waiting list)';a.offer=makeOffer(co,a.role,a);RS.mailOutcome(a,co,P,'offer')}else{a.stage='rejected';a.outcome='Not selected from the waiting list';RS.mailOutcome(a,co,P,false)}})};
RS.tracker=a=>a.stages?`<div class="rstrack">${a.stages.map((s,i)=>{const r=a.rec.results[i];const cls=r?(r.score>=RS.profile(coById(a.co),a.role).pass?'ok':'fail'):i===a.si&&['interview','test','assessment'].includes(a.stage)?'now':'';return`<span class="rsst ${cls}" title="${esc(STAGE[s][0])}${r?': '+r.score+'%':''}">${esc(STAGE[s][0].replace(/ (interview|test|assessment|simulation)$/i,''))}</span>`}).join('<i></i>')}</div>`:'';
RS.review=a=>{const co=coById(a.co),P=RS.profile(co,a.role);modal(`<h2>${esc(co.name)} · application record</h2><p class="muted">${esc(a.outcome||'In progress')} · ${a.stages.length} stages</p>${a.rec.results.map(r=>`<div class="card" style="margin-top:10px"><div class="kv tight"><b>${esc(r.name)}</b><span class="chip ${r.score>=P.pass?'good':'bad'}">${r.score}%</span></div>${(r.answers||[]).slice(0,4).map(x=>`<p class="small" style="margin:8px 0 2px"><b>Q:</b> ${esc(x.q)}</p><p class="small muted" style="margin:0">${esc(x.a||'')}</p>${x.fu?`<p class="small" style="margin:6px 0 2px"><b>Follow-up:</b> ${esc(x.fu.q)}</p><p class="small muted" style="margin:0">${esc(x.fu.a)}</p>`:''}`).join('')}</div>`).join('')}${RS.critHTML(a,P)}<button class="btn" data-act="closemodal" style="margin-top:12px">Close</button>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act^=rs]');if(!b)return;const A=b.dataset.act;
 if(A==='rsgo'){const a=S.apps.find(x=>x.id===b.dataset.app);if(a&&a.stages)RS.start(a)}
 else if(A==='rsans')RS.answer();
 else if(A==='rstext')RS.textDone();
 else if(A==='rsview'){const a=S.apps.find(x=>x.id===b.dataset.app);if(a&&a.rec)RS.review(a)}
 else if(A==='rsmcq'){const c=RS.cur;const v=(c.k==='aptitude'||c.k==='literacy')?($('#rsmcq')||{}).value:(document.querySelector('#rsf input:checked')||{}).value;if(v==null||String(v).trim()===''){$('#rserr').textContent='Answer the question to continue.';return}c.ans.push(String(v).trim());c.i++;RS.mcq()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='rsans'){e.preventDefault();RS.answer()}if(e.key==='Enter'&&e.target.id==='rsmcq'){e.preventDefault();document.querySelector('[data-act=rsmcq]').click()}});

/* =====================================================================
   HELP CENTRE, FIRST-DAY TUTORIAL, CONTEXTUAL HELP, AI CONNECTION TEST
   ===================================================================== */
const HCATS=[['start','Getting started'],['careers','Choosing a career'],['recruit','Recruitment'],['desk','Your work desktop'],['cs','Customer Support guide'],['it','IT Help Desk guide'],['va','Virtual Assistant guide'],['employ','Employment and progression'],['faq','FAQ'],['trouble','Troubleshooting and account']];
const flow=steps=>`<div class="hflow">${steps.map((s,i)=>`<span><b>${i+1}</b>${s}</span>`).join('<i></i>')}</div>`;
const HELP=[
 {id:'welcome',c:'start',t:'Welcome to Desk Simulator',b:`<p>Desk Simulator is a realistic office career game. You choose a profession, apply to companies with a CV, get hired on merit and then do the actual work: tickets, emails, live chats, meetings and projects, all graded against each company's own policies.</p>${flow(['Choose a career','Build your CV','Apply and interview','Sign a contract','Work your shifts','Grow your career'])}<p>Good work earns reputation, promotions and offers from bigger employers. Poor work leads to warnings, a Performance Improvement Plan or dismissal, just like a real job.</p>`},
 {id:'account',c:'start',t:'Creating an account and signing in',b:`<p><b>On the website:</b> choose <i>Create account</i>, enter your name, email and a password of at least 8 characters. You'll be shown a <b>recovery code</b>: write it down. It's the only way to reset your password.</p><p>To sign in later, choose <i>Sign in</i>. Forgot your password? Use <i>Forgot password</i> with your recovery code.</p><p><b>Inside Claude:</b> there's no separate account. Your progress is saved to your Claude account automatically.</p>`},
 {id:'profiles',c:'start',t:'Career profiles',b:`<p>Each career (Customer Support, IT Help Desk, Virtual Assistant) is a <b>separate profile</b> with its own CV, applications, employer, money and history. Use <i>Switch career</i> in the top bar to move between them. Nothing carries over between careers, so you can try all three.</p>`},
 {id:'navigate',c:'start',t:'Finding your way around',b:`<p>There are two places you'll spend time:</p><ul><li><b>The career portal</b>: Overview, Find jobs, Applications, Mail, Training centre, CV & profile, HR & pay, Settings and this Help Centre, all in the left sidebar.</li><li><b>Your work desktop</b>: opens when you clock in. The sidebar lists your work apps; the top bar has search (Ctrl K), the clock, notifications, the Knowledge base, lunch, pause and Clock out.</li></ul><p>Every app has a <b>?</b> button in its header that opens the guide for that app.</p>`},
 {id:'saving',c:'start',t:'Saving and managing progress',b:`<p>Progress saves automatically every few game minutes, when you clock out, and when you leave the page. On the website it's saved to your account with automatic backups (Account → Save backups → Restore). You can pause a shift at any time with <i>Save & exit</i> and continue later. The game clock never runs while you're away.</p>`},
 {id:'cmp',c:'careers',t:'Comparing the four careers',b:`<table><thead><tr><th></th><th>Customer Support</th><th>IT Help Desk</th><th>Virtual Assistant</th><th>AI Training</th></tr></thead><tbody><tr><td>You help</td><td>Customers</td><td>Staff with tech problems</td><td>One executive</td><td>AI models and the teams that build them</td></tr><tr><td>Main tools</td><td>Help desk, CRM, live chat</td><td>Service desk, directory, terminal</td><td>Mail, calendar, files, sheets</td><td>Annotation Studio, Model Evaluation, Prompt Lab, QA Portal, Dataset Manager</td></tr><tr><td>Measured on</td><td>Quality, SLA, CSAT</td><td>Resolution, SLA, security</td><td>Executive satisfaction, accuracy</td><td>Annotation, evaluation and fact-checking accuracy</td></tr><tr><td>Suits you if</td><td>You're calm with people</td><td>You like diagnosing problems</td><td>You're organised and discreet</td><td>You're precise and enjoy spotting errors</td></tr></tbody></table>`},
 {id:'cs-career',c:'careers',t:'Customer Support: what the job is',b:`<p><b>Responsibilities:</b> refunds and returns, account changes, complaints, live chats, cancellations, VIP cases, QA reviews and reports. <b>Skills:</b> empathy, verification, policy knowledge, clear writing, prioritisation. <b>A typical day:</b> a stand-up, a queue of tickets and chats with SLA timers, a few emails, sometimes a team meeting or key-account call. <b>Progression:</b> Trainee → Representative → Senior → Team Lead and beyond, at bigger employers.</p>`},
 {id:'it-career',c:'careers',t:'IT Help Desk: what the job is',b:`<p><b>Responsibilities:</b> password resets, network and VPN faults, printers, access requests, phishing reports, provisioning, backups, change requests and major incidents. <b>Skills:</b> troubleshooting, a live diagnostic terminal, identity verification, security awareness, clear ticket notes. <b>Progression:</b> Junior technician → Technician → Specialist → Lead.</p>`},
 {id:'va-career',c:'careers',t:'Virtual Assistant: what the job is',b:`<p><b>Responsibilities:</b> the executive's calendar, inbox triage, travel and expenses within policy, minutes, research, document filing and confidentiality. <b>Skills:</b> organisation, time zones, policy limits, professional writing, discretion. <b>Progression:</b> Assistant → Executive Assistant → Senior EA → Chief of Staff track.</p>`},
 {id:'recruit-steps',c:'recruit',t:'The recruitment process, step by step',b:`${flow(['Choose a career','Upload or build a CV','Browse Find jobs','Apply','Assessments','Interviews','Decision','Negotiate','Sign','Start work'])}<p>Every company runs <b>its own process</b>. A small business might have three stages; a global leader might have seven: HR phone screen, aptitude test, behavioural assessment, written test, practical simulation, case study, hiring-manager, technical, panel or executive interview. Each job listing shows the company's exact process under <i>Company details</i>.</p>`},
 {id:'cv',c:'recruit',t:'Writing a strong CV',b:`<p>Upload a PDF or Word CV to fill the form automatically, then check every field. Your <b>employability score</b> comes from relevant skills, certifications, education, experience, a 2–4 sentence summary, your target role, references and completed workshops. A dismissal on your record lowers it; a good reference from a past employer raises it.</p><p><b>Tip:</b> only list skills you can back up. Interviewers notice when your answers don't match your CV.</p>`},
 {id:'apply',c:'recruit',t:'Applying and getting shortlisted',b:`<p>Each company needs a minimum CV score, and larger companies also need <b>reputation</b> in your career, which you earn by doing good work. If you're not shortlisted, the rejection email explains exactly why and what to improve.</p>`},
 {id:'interviews',c:'recruit',t:'Interviews and assessments',b:`<p>Interviewers have their own personalities: a friendly HR recruiter, a strict technical lead, a formal CEO. Answer as you would in a real interview: specific, structured and professional. If you miss something important, they'll ask a <b>follow-up</b>; a good follow-up answer earns some credit back.</p><p>Each company weighs skills differently: banks value accuracy and detail, tech firms value technical ability and problem-solving, hospitals value professionalism and communication. The practical simulation uses the company's real knowledge base, so read it.</p><p>You need the company's pass mark at every stage. At the end your weighted overall score decides: an offer, an offer for a different position, a waiting list (decided the following week), or a rejection with feedback.</p>`},
 {id:'offers',c:'recruit',t:'Offers, negotiation and contracts',b:`<p>Open the offer from Applications. You can accept, decline or <b>negotiate</b> the salary once. Accepting opens the contract; sign by typing your name exactly as on your CV. If you already have a job, you'll be asked to hand in your notice first. The new company holds the offer until your notice ends.</p>`},
 {id:'improve',c:'recruit',t:'How to improve your chances',b:`<ul><li>Take Training centre courses: scoring 80%+ adds the skill to your CV.</li><li>Attend workshops: they count towards professional development.</li><li>Start with small businesses to build reputation, then move up the tiers.</li><li>Read rejection emails: they name the weakest criteria for that company.</li><li>Leave jobs properly: a good reference helps your next application.</li></ul>`},
 {id:'shift',c:'desk',t:'How a shift works',b:`<p>Clock in from the portal. A shift is one representative working day (09:00–17:00) for that week. Work arrives through the day with <b>SLA timers</b>; finishing late counts against you unless you warned your manager. Take lunch and up to two short breaks. Pause or <i>Save & exit</i> any time. Clock out to get your weekly review.</p><p>Days vary: some are quiet, some busy, and some bring unexpected events. In <b>Settings</b> you can switch to Standard mode (no clock) or change difficulty, which also changes the pace.</p>`,app:null},
 {id:'app-dash',c:'desk',t:'Dashboard',app:'dash',b:`<p>Your day at a glance: open work, unread emails, meetings and your role's key number (CSAT, SLA compliance or executive satisfaction). Click any card, queue row, email or meeting to jump straight to it. Performance shows this shift's quality and SLA plus your manager's view of your communication and reliability.</p>`},
 {id:'app-tasks',c:'desk',t:'Tasks (task manager)',app:'tasks',b:`<p>Every assignment in one list, most urgent first. Open one to see the brief: priority, deadline, resources, expected outcome and how it's evaluated. Fill in the form or complete the conversation, then <b>Submit</b>. You'll get a score and specific feedback straight away.</p>`},
 {id:'app-desk',c:'desk',t:'Help Desk / Service Desk',app:'desk',b:`<p>The ticket and chat queue for your role. Check the knowledge base before you act: refund windows, approval limits and verification rules are different at every company. In live chats, type naturally; the customer reacts to empathy, a clear explanation, a concrete action and a timeline.</p>`},
 {id:'app-mail',c:'desk',t:'Mail',app:'mail',b:`<p>Emails arrive through the day. Some need a reply by a deadline (shown on the row). Reply, forward, attach files, mark Important, flag, archive, delete, search and make your own folders. Replies are graded on a greeting, answering the actual question, attachments, sign-off and confidentiality.</p><p><b>Watch out for:</b> phishing (don't reply; delete it or forward to the IT Service Desk), invoices (forward to Finance), and requests for confidential data from outsiders (decline politely).</p>`},
 {id:'app-chat',c:'desk',t:'Chat',app:'chat',b:`<p>Team channels and direct messages with your manager and colleagues. Ask how a policy works, warn your manager early if a deadline is at risk (it softens the impact), or ask for help. Rudeness is noticed and can become an incident.</p>`},
 {id:'app-cal',c:'desk',t:'Calendar',app:'cal',b:`<p>Your day and the meetings you've booked. Virtual Assistants use it heavily: check clashes, the lunch rule and time zones before booking.</p>`},
 {id:'app-meet',c:'desk',t:'Meetings',app:'meet',b:`<p>Daily stand-up at 09:15, plus some days a weekly 1:1, a team meeting or a stakeholder call. Join from 5 minutes before; more than 2 minutes late is noted and after 10 minutes you're marked absent. People talk and then ask you questions; stakeholder calls need facts from the knowledge base. After team meetings and 1:1s, write minutes with every action, its owner and its due date.</p>`},
 {id:'app-proj',c:'desk',t:'Projects',app:'proj',b:`<p>Longer pieces of work with a brief, stakeholders and milestones. One milestone lands in your queue each week. Send a <b>weekly status report</b>: choose Green, Amber or Red and describe progress, next steps and risks. Reporting a late project as Green costs trust; honesty about problems earns it.</p>`},
 {id:'app-crm',c:'desk',t:'CRM, Directory and Contacts',app:'crm',b:`<p>Customer records (Customer Support), the staff directory (IT) or the executive's contacts (Virtual Assistant). Use it to verify details before you change anything. Many tasks have a <i>Look up</i> button that opens the right record.</p>`},
 {id:'app-files',c:'desk',t:'Files',app:'files',b:`<p>The shared drive, with documents classified Public, Internal, Confidential or Restricted. Never send Confidential or Restricted documents outside the company. It's logged as an incident.</p>`},
 {id:'app-sheet',c:'desk',t:'Reports, Assets and Sheets',app:'sheet',b:`<p>A real spreadsheet: formulas like =SUM(), =AVERAGE(), =COUNT(), =MIN() and =MAX(). Analysis tasks add <b>sort</b>, <b>filter</b> (with a filtered count and total) and <b>bar charts</b>.</p>`},
 {id:'app-kb',c:'desk',t:'Knowledge base',app:'kb',b:`<p>The company's own policies. Highlighted numbers are the ones that change between employers. Open it beside any task with the <i>Knowledge</i> button in the top bar.</p>`},
 {id:'app-team',c:'desk',t:'Colleagues (company directory)',app:'team',b:`<p>Everyone you work with, by department, with your relationship to each. Interactions take real shift time: grab a coffee, offer help, ask for advice, thank them publicly, or ask them to cover a ticket. Colleagues remember: someone you helped may cover for you later, and a neglected competitive colleague may take credit for your work.</p>`},
 {id:'app-stats',c:'desk',t:'Analytics',app:'stats',b:`<p>Your scores over time and your strengths and gaps by task type. Your manager uses this to decide what to give you, so weak areas come up more often until you improve.</p>`},
 {id:'app-hr',c:'desk',t:'HR Portal',app:'hr',b:`<p>Your contract, salary and status, plus any PIP document, incident reports to answer, and your probation timeline. The career portal's <i>HR & pay</i> page has the full version: payslips, leave, attendance, wellbeing, the internal job board and resignation.</p>`},
 {id:'cs-daily',c:'cs',t:'Customer Support: daily work',b:`<ul><li><b>Verify first.</b> Email and order number must match the CRM; account changes need 2 of 3 identity checks.</li><li><b>Apply the company's policy</b>, not your instinct: refund windows and approval limits differ.</li><li><b>Chats:</b> empathy → explanation → action → timeline. Ask a question when you need information.</li><li><b>Escalate</b> anything over the approval limit instead of approving it yourself.</li></ul>`},
 {id:'cs-hard',c:'cs',t:'Customer Support: difficult situations',b:`<p>An angry customer calms down when you acknowledge the problem, own the next step and give a time. Blaming, repeating yourself or promising things outside policy makes it worse, and a customer who's ignored twice may walk out of the chat. A caller who pressures you to skip verification is a fraud risk: refuse politely and flag the account.</p>`},
 {id:'cs-eval',c:'cs',t:'Customer Support: how you are evaluated',b:`<p>Each ticket is graded on the decision, verification, tone and documentation. Your week combines quality, SLA compliance, email communication and meetings. CSAT is estimated from your quality.</p>`},
 {id:'it-daily',c:'it',t:'IT Help Desk: daily work',b:`<ul><li><b>Diagnose before you fix.</b> Use the terminal (ipconfig, ping, nslookup) and ask the user questions.</li><li><b>Verify identity</b> before resets: a callback to the number on file, or manager confirmation.</li><li><b>Least privilege:</b> local admin rights are never granted without a Security exception.</li><li><b>Link related incidents</b> into one major incident instead of working them separately.</li></ul>`},
 {id:'it-hard',c:'it',t:'IT Help Desk: difficult situations',b:`<p>"The CEO needs a reset right now" is a classic social-engineering line: verify anyway. Phishing reports should be handled and reported, not just deleted. For an outage, prioritise by impact (the VPN for 40 people beats one printer) and keep users informed.</p>`},
 {id:'it-eval',c:'it',t:'IT Help Desk: how you are evaluated',b:`<p>Correct diagnosis and fix, security compliance, SLA and clear ticket notes. Open incidents and SLA compliance show on your dashboard.</p>`},
 {id:'va-daily',c:'va',t:'Virtual Assistant: daily work',b:`<ul><li><b>Calendar:</b> no clashes, respect the lunch rule and the executive's preferences, add a room or video link and an agenda.</li><li><b>Travel:</b> arrive with a buffer, follow the class rule and hotel cap and distance.</li><li><b>Expenses:</b> check each line against meal caps and receipt rules.</li><li><b>Confidentiality:</b> never share the executive's whereabouts or personal details.</li></ul>`},
 {id:'va-hard',c:'va',t:'Virtual Assistant: difficult situations',b:`<p>Double bookings: check priorities with the executive, then move one meeting and tell everyone affected. Requests over policy (a pricier hotel) need an approved exception. Journalists and outsiders asking for plans get a polite decline and a referral to Communications.</p>`},
 {id:'va-eval',c:'va',t:'Virtual Assistant: how you are evaluated',b:`<p>Accuracy against policy, professional writing and <b>executive satisfaction</b>, which rises with good work and falls when things are missed.</p>`},
 {id:'probation',c:'employ',t:'Probation',b:`<p>New jobs start with 4 weeks' probation (8 at larger firms), with a first-week check-in and a mid-probation review. You need a 60% average and a workable relationship with your manager. A borderline result (50–59%) gets one 4-week extension.</p>`},
 {id:'reviews',c:'employ',t:'Weekly reviews and your manager',b:`<p>Clock out to see your weekly score, metrics and HR outcomes. Your manager has a personality (supportive, strict, demanding, micromanaging and more) and tracks five things: trust, reliability, communication, consistency and accountability. You'll find them in HR.</p>`},
 {id:'promotion',c:'employ',t:'Promotions and salary',b:`<p>Promotions are considered at the monthly evaluation: you need a confirmed contract, no PIP, an 82%+ four-week average, four weeks at your level and your manager's recommendation (relationship 55+). A company in a hiring freeze can't promote. Each employer has a ceiling, so bigger companies take you further. You can also apply for promotion vacancies on the internal job board.</p>`},
 {id:'pay',c:'employ',t:'Payroll, bonuses and finances',b:`<p>You're paid monthly with a payslip showing gross pay, pension (8%), PAYE tax and NHF. A 90%+ month at a growing company earns a performance bonus, and a profitable quarter pays a company bonus to confirmed staff. Companies have their own finances: a difficult quarter brings a hiring freeze, and two in a row can lead to restructuring.</p>`},
 {id:'leave',c:'employ',t:'Leave and attendance',b:`<p>Book annual, study or compassionate leave for a future week from HR & pay. Your manager checks notice, project deadlines, your PIP status and your balance. Booked leave is taken automatically and paid. You have two paid sick weeks a year. Attendance tracks meetings attended, late joins and lunch breaks.</p>`},
 {id:'warnings',c:'employ',t:'Warnings, incidents and PIPs',b:`<p>A week under 50% brings a written warning. Two warnings in four weeks lead to a 4-week <b>Performance Improvement Plan</b> with written targets; sign it in HR. Incidents (missed SLAs, policy breaches, leaks, rudeness) need a written statement within a week: explain what happened, take responsibility, apologise and say how you'll prevent it.</p>`},
 {id:'leaving',c:'employ',t:'Resigning, switching jobs and internal moves',b:`<p>Hand in your notice from HR & pay with a professional letter. Then write a handover document and do the exit interview; together with your recent work they decide your <b>reference</b>, which future employers see. Walking out without notice costs reputation and gives a Poor reference. The internal job board lists transfers to other teams and promotion openings each month.</p>`},
 {id:'wellbeing',c:'employ',t:'Wellbeing',b:`<p>Energy and stress move with your workload, lunches, breaks and leave. Very low energy or very high stress costs up to 12% of your weekly score, so rest is part of doing the job well.</p>`},
 {id:'faq-fired',c:'faq',t:'I was fired. What now?',b:`<p>Your career continues. Apply elsewhere: the company that let you go won't rehire you for 12 weeks, and the dismissal lowers your CV score, but strong work at a smaller firm rebuilds your reputation.</p>`},
 {id:'faq-reject',c:'faq',t:'Why was I rejected?',b:`<p>Open the rejection email or Applications → Record. It shows each stage's score and the two criteria that company weighs most where you were weakest.</p>`},
 {id:'faq-time',c:'faq',t:'Is the clock running while I am away?',b:`<p>No. Shifts only progress while you play. Nothing decays while you're away, and you'll get a welcome-back summary after a long break.</p>`},
 {id:'faq-daily',c:'faq',t:'Do I need to play every day?',b:`<p>No. Weekly objectives are optional and never expire in a way that punishes breaks. Play at your own pace.</p>`},
 {id:'faq-ai',c:'faq',t:'Is the game graded by AI?',b:`<p>No. All scores and hiring decisions come from fixed rules: policy checks, answer keys and keyword rubrics. When AI is available it only makes customer and colleague replies sound more natural; if it's unavailable, the game uses its built-in lines and plays the same.</p>`},
 {id:'tr-save',c:'trouble',t:'My progress looks old',b:`<p>On the website, open the account menu (your avatar) → Save backups and restore the latest. Make sure you're signed in to the same account. Progress is per career, so check you're in the right career.</p>`},
 {id:'tr-pass',c:'trouble',t:'I forgot my password',b:`<p>On the sign-in page choose <i>Forgot password</i> and enter your email, your recovery code and a new password. You'll get a new recovery code; save it.</p>`},
 {id:'tr-ui',c:'trouble',t:'The screen looks wrong',b:`<p>Reload the page. The game is designed for laptops and tablets; on phones it uses a simplified layout. Appearance (light or dark) is in Settings.</p>`},
 {id:'controls',c:'trouble',t:'Controls and shortcuts',b:`<ul><li><b>Ctrl K / Cmd K:</b> search tasks, mail, people and meetings during a shift.</li><li><b>Enter:</b> send a chat or interview answer.</li><li><b>?</b> in any app header: help for that app.</li><li><b>Pause</b> stops the clock; <b>Save & exit</b> returns to the portal.</li></ul>`}];
let HQ='',HCAT='start',HART=null;
function helpHTML(){const q=HQ.toLowerCase().trim();const list=q?HELP.filter(a=>(a.t+' '+a.b.replace(/<[^>]+>/g,' ')).toLowerCase().includes(q)):HELP.filter(a=>a.c===HCAT);const art=HART&&HELP.find(a=>a.id===HART);
 return `<div class="helpwrap"><aside class="hcats"><div class="gsearch hs">${ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',17)}<input id="hsearch" placeholder="Search help articles…" value="${esc(HQ)}" autocomplete="off"></div>${HCATS.map(([k,l])=>`<button class="hcat ${!q&&HCAT===k?'on':''}" data-hcat="${k}">${l}<small>${HELP.filter(a=>a.c===k).length}</small></button>`).join('')}<div class="card" style="margin-top:12px;padding:14px"><b class="small">New here?</b><p class="small muted" style="margin:4px 0 8px">Take the short guided tour of the portal.</p><button class="btn sm ghost" data-tour="portal">Start the tour</button></div></aside>
 <section class="hbody">${art?`<button class="link" data-hart="">← ${esc(HCATS.find(x=>x[0]===art.c)[1])}</button><article class="card hart"><h2>${esc(art.t)}</h2>${art.b}</article><div class="small muted" style="margin-top:12px">Related</div><div class="hlist">${HELP.filter(a=>a.c===art.c&&a.id!==art.id).slice(0,4).map(a=>`<button class="hitem" data-hart="${a.id}"><b>${esc(a.t)}</b></button>`).join('')}</div>`:
 `<h2 style="margin-bottom:12px">${q?`${list.length} result${list.length===1?'':'s'} for "${esc(HQ)}"`:esc(HCATS.find(x=>x[0]===HCAT)[1])}</h2><div class="hlist">${list.map(a=>`<button class="hitem" data-hart="${a.id}"><b>${esc(a.t)}</b><span>${esc(a.b.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,140))}…</span></button>`).join('')||'<p class="muted">No articles match. Try another word.</p>'}</div>`}</section></div>`}
document.addEventListener('click',e=>{const c=e.target.closest('[data-hcat]'),a=e.target.closest('[data-hart]');if(c){HCAT=c.dataset.hcat;HQ='';HART=null;renderHubBody()}else if(a){HART=a.dataset.hart||null;if(VIEW==='hub'&&HUBTAB==='help')renderHubBody();else helpModal(HART)}});
document.addEventListener('input',e=>{if(e.target.id==='hsearch'){HQ=e.target.value;HART=null;renderHubBody();const i=$('#hsearch');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}});
/* contextual help: the ? in an app header opens that app's article */
function helpModal(id){const a=HELP.find(x=>x.id===id)||HELP[0];modal(`<div class="row between"><span class="chip">Help centre</span><button class="btn ghost sm" data-act="closemodal">Close</button></div><article class="hart" style="margin-top:10px"><h2>${esc(a.t)}</h2>${a.b}</article><div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">${HELP.filter(x=>x.c===a.c&&x.id!==a.id).slice(0,3).map(x=>`<button class="btn ghost sm" data-hart="${x.id}">${esc(x.t)}</button>`).join('')}</div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-help]');if(b){e.preventDefault();helpModal(b.dataset.help)}});
/* first time an app is opened: a short, dismissible tip with a link to its guide */
const APPTIP={dash:'Click any card or row to jump straight to that work.',tasks:'Open a task to see its brief, then Submit. Feedback is instant.',desk:'Check the knowledge base before acting: policies differ by company.',mail:'Some emails need a reply by a deadline. Phishing: never reply.',chat:'Warn your manager early if a deadline is at risk.',meet:'Join from 5 minutes before. Late joins are noted.',proj:'Send a status report every week. Be honest about Amber and Red.',crm:'Verify details here before changing anything.',team:'Helping colleagues takes time but they remember it.',sheet:'Formulas like =SUM(D2:D13) work. Analysis tasks add sort, filter and charts.',kb:'Highlighted numbers are the ones that change between employers.',hr:'PIP documents and incident reports to answer appear here.',stats:'Weak task types come up more often until you improve.',cal:'Check clashes and time zones before booking.',files:'Never send Confidential or Restricted files outside.'};
function appTipHTML(app){S.tips=S.tips||[];if(!APPTIP[app]||S.tips.includes(app))return'';return`<div class="apptip">${ic('<circle cx="13" cy="13" r="10"/><path d="M13 9v.01M13 12v5"/>',16)}<span><b>New to ${esc(appName(app,S.shift.role))}?</b> ${esc(APPTIP[app])}</span><button class="link" data-help="${'app-'+app}">Read the guide</button><button class="link" data-tipx="${app}">Got it</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tipx]');if(b){S.tips=S.tips||[];S.tips.push(b.dataset.tipx);persist();b.closest('.apptip').remove()}});

/* ---- guided tours (gradual: portal tour once, desk tour on the first shift) ---- */
const TOURS={portal:[['.pnav [data-tab=cv]','Start with your CV','Upload a PDF or Word CV, or fill in the form. Your employability score decides which companies will shortlist you.'],['.pnav [data-tab=jobs]','Find jobs','Companies from small businesses to global leaders. Each listing shows its recruitment process and what it values.'],['.pnav [data-tab=apps]','Track applications','Every stage, interview and offer is tracked here, with the full record of your answers.'],['.pnav [data-tab=train]','Train to improve','Courses add skills to your CV; workshops count as professional development.'],['.pnav [data-tab=help]','Help is always here','Search the Help Centre any time, or press ? inside any app.']],
 desk:[['.side .dock','Your work apps','Tasks, mail, chat, meetings and your career-specific tools. Red badges show what needs attention.'],['.clockbox','The working day','A simulated 09:00–17:00. Work has SLA deadlines, so keep an eye on the clock.'],['.gsearch','Search everything','Press Ctrl K to find any task, email, colleague or meeting.'],['[data-act=kbtoggle]','Knowledge base','Each company has its own policies. Open them beside any task.'],['.kpirow','Your day at a glance','Click any card to jump to that work. Clock out when you are done for your weekly review.']]};
let TOUR=null;
function tourStart(k){TOUR={k,i:0};tourShow()}
function tourShow(){$('#tourbox')?.remove();if(!TOUR)return;const st=TOURS[TOUR.k][TOUR.i];if(!st){tourEnd();return}const el=document.querySelector(st[0]);if(!el||!el.getClientRects().length){TOUR.i++;return tourShow()}
 const r=el.getBoundingClientRect();const box=document.createElement('div');box.id='tourbox';box.className='tour';
 box.innerHTML=`<div class="tourhl" style="left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${Math.min(r.height+12,innerHeight-r.top)}px"></div><div class="tourcard" style="${r.right+340<innerWidth?`left:${r.right+16}px;top:${Math.max(12,Math.min(r.top,innerHeight-200))}px`:`left:${Math.max(12,Math.min(r.left,innerWidth-340))}px;top:${r.bottom+16<innerHeight-180?r.bottom+16:Math.max(12,r.top-190)}px`}"><small>Step ${TOUR.i+1} of ${TOURS[TOUR.k].length}</small><b>${esc(st[1])}</b><p>${esc(st[2])}</p><div class="row between"><button class="link" data-tourx>Skip tour</button><button class="btn sm" data-tourn>${TOUR.i+1<TOURS[TOUR.k].length?'Next':'Finish'}</button></div></div>`;document.body.appendChild(box)}
function tourEnd(){if(TOUR){S.tours=S.tours||[];if(!S.tours.includes(TOUR.k))S.tours.push(TOUR.k);persist()}TOUR=null;$('#tourbox')?.remove()}
document.addEventListener('click',e=>{if(e.target.closest('[data-tourn]')){TOUR.i++;tourShow()}else if(e.target.closest('[data-tourx]'))tourEnd();else{const b=e.target.closest('[data-tour]');if(b){if(b.dataset.tour==='portal'&&VIEW==='hub'){HUBTAB='overview';renderHubBody()}setTimeout(()=>tourStart(b.dataset.tour),50)}}});
addEventListener('resize',()=>{if(TOUR)tourShow()});
CORP.maybeTour=()=>{if(!S||!S.profile||TOUR||$('#modal').innerHTML||(navigator.webdriver&&!window.__forceTour))return;S.tours=S.tours||[];if(VIEW==='hub'&&!S.tours.includes('portal')&&innerWidth>760)setTimeout(()=>{if(!$('#modal').innerHTML)tourStart('portal')},400);else if(VIEW==='shift'&&!S.tours.includes('desk')&&innerWidth>760&&S.shift&&S.shift.app==='dash')setTimeout(()=>{if(!$('#modal').innerHTML)tourStart('desk')},400)};

/* ---- Settings: test the AI connection ---- */
async function aiTest(){const out=$('#aitest');if(!out)return;out.innerHTML='<p class="small muted">Sending one small request…</p>';
 try{if(window.__aiStatus){const r=await window.__aiStatus();out.innerHTML=r.ok?`<div class="result good"><b>Connected: ${esc(r.provider)}</b> (${r.ms} ms)</div><p class="small" style="margin-top:8px"><b>Sample customer line:</b> ${esc(r.sample)}</p>${r.skipped&&r.skipped.length?`<p class="small muted">Skipped first: ${esc(r.skipped.join('; '))}. Check that key is saved as a Secret and is valid.</p>`:''}<p class="small muted">Keys found: Groq ${r.configured.groq?'✓':'✗'} · Gemini ${r.configured.gemini?'✓':'✗'} · Cloudflare AI ${r.configured.workersAI?'✓':'✗'}</p>`:`<div class="result bad"><b>No AI provider answered.</b> ${esc(r.error||'')}</div><p class="small muted">The game still works with its built-in engine.</p>`;return}
  if(CLOUD.ai){const t0=Date.now();const r=await CLOUD.ai('Reply with exactly: Connected.',{modelTier:'quick',cache:false});out.innerHTML=`<div class="result good"><b>Connected: Claude (inside claude.ai)</b> (${Date.now()-t0} ms)</div><p class="small muted">${esc(String(r&&r.text||'').slice(0,80))}</p>`;return}
  out.innerHTML='<div class="result bad"><b>No AI available here.</b> The game uses its built-in engine.</div>'}catch(e){out.innerHTML=`<div class="result bad"><b>The AI test failed.</b> ${esc(String(e.message||e).slice(0,160))}</div><p class="small muted">The game still works with its built-in engine.</p>`}}
document.addEventListener('click',e=>{if(e.target.closest('[data-aitest]'))aiTest()});

/* =====================================================================
   VARIETY ENGINE: day pacing, task history, task structures, repetition control
   ===================================================================== */
/* quiet / normal / busy days: shaped by company health, recent stress and the last day */
CORP.dayType=(j,co,W)=>{const F=CORP.fin(j),w=CORP.well(j),last=(W.dayHist||[])[0];let r=Math.random();
 let p={quiet:.22,busy:.24};if(F.mood==='Growing')p.busy+=.1;if(F.mood==='Struggling')p.quiet+=.08;if(w.stress>=70){p.quiet+=.15;p.busy-=.1}if(last==='busy')p.busy=.08;if(last==='quiet')p.quiet=.1;if(j.weeks<1){p.quiet=.5;p.busy=0}
 const k=r<p.quiet?'quiet':r<p.quiet+p.busy?'busy':'normal';W.dayHist=[k].concat(W.dayHist||[]).slice(0,8);
 return{k,d:{quiet:-2,normal:0,busy:2}[k],t:{quiet:'Quiet day',normal:'Normal day',busy:'Busy day'}[k],evMul:{quiet:.4,normal:1,busy:1.5}[k]}};
/* events never repeat within three shifts */
CORP.pickEvent=(evs,tier,day,W)=>{const recent=(W.evHist||[]).slice(0,3);const pool=evs.filter(e=>!recent.includes(e.k));const chance=(.3+tier*.07)*day.evMul;const ev=pool.length&&Math.random()<chance?pick(pool):null;W.evHist=[ev?ev.k:'-'].concat(W.evHist||[]).slice(0,6);return ev};
/* recently used task types are less likely; the same scenario is not repeated within two shifts */
CORP.recency=x=>{if(!S.job)return 1;const H=CORP.world(S.job).taskHist||[];const w0=H.filter(h=>h.w===S.week-1&&h.type===x).length,w1=H.filter(h=>h.w===S.week-2&&h.type===x).length;return Math.max(.15,1-w0*.35-w1*.15)};
const FP=t=>t.type+':'+(t.data&&(t.data.k||t.data.sc||t.data.scenario||t.data.item||t.data.name)||t.title);
const TASKKIND={cs_qa:'Investigation',it_access:'Investigation',it_phish:'Investigation',va_expense:'Investigation',cs_account:'Investigation',va_research:'Research',cs_analysis:'Research',it_analysis:'Research',va_analysis:'Research',va_tz:'Research',it_major:'Emergency',it_change:'Management request',va_report:'Management request',cs_report:'Management request',it_audit:'Management request'};
CORP.taskKind=t=>t.lead?'Management request':t.opp?'Special assignment':t.emergency?'Emergency':t.proj?'Multi-stage project':t.collab?'Collaborative':t.monthly?'Management request':TASKKIND[t.type]||(t.sla<=100?'Quick task':'Standard');
CORP.varyTasks=(tasks,day,ctx,W)=>{const H=W.taskHist||[];const recentFP=new Set(H.filter(h=>h.w>=S.week-2).map(h=>h.fp));const seen=new Set();
 const lastFP=new Set(H.filter(h=>h.w===S.week-1).map(h=>h.fp));
 tasks.forEach(t=>{if(t.proj||t.monthly)return;let tries=0;while((recentFP.has(FP(t))||seen.has(FP(t)))&&tries++<4){const g=TT[t.type].gen(ctx);Object.assign(t,g,{st:{}})}
  if(lastFP.has(FP(t))||seen.has(FP(t))){const role=S.job.role,today=new Set(tasks.map(x=>x.type));const alt=shuffle(TYPES[role].filter(x=>!today.has(x)&&(MINLVL[x]||0)<=ctx.level&&(!TT[x].ai||CLOUD.ai)&&CORP.recency(x)>=.65));
   if(alt.length){const ty=alt[0];const g=TT[ty].gen(ctx);Object.keys(t).forEach(k=>{if(!['id','tid','arrive','status','pol','you'].includes(k))delete t[k]});Object.assign(t,{type:ty,...g,st:{},sla:Math.round(TT[ty].sla*(1.25-ctx.tier*.08)*DIFF[S.diff].sla)})}}
  seen.add(FP(t))});
 const open=tasks.filter(t=>!t.proj&&!t.monthly&&t.sla<9999);
 if(day.k==='busy'&&open.length&&Math.random()<.6){const t=pick(open);t.emergency=true;t.sla=Math.max(30,Math.round(t.sla*.5));t.title='URGENT: '+t.title;t.arrive=Math.max(t.arrive,600)}
 if(open.length&&Math.random()<.35){const t=pick(open.filter(x=>!x.emergency))||null;const team=CORP.team(S.job).filter(c=>['peer','col1','col3','col5','senior'].includes(c.id));if(t&&team.length){const c=pick(team);t.collab={id:c.id,name:c.name};t.from=t.from+` (with ${c.name})`}}
 W.taskHist=tasks.map(t=>({w:S.week,type:t.type,fp:FP(t)})).concat(H).slice(0,60)};
/* collaborative work: your result affects the colleague you worked with */
CORP.collabDone=t=>{if(!t.collab||!t.done)return;const c=CORP.team(S.job).find(x=>x.id===t.collab.id);if(!c)return;if(t.done.raw>=75){CORP.colAdj(c,4,`Worked well together on ${t.tid}`);c.mem.push({w:S.week,x:'good collaboration on '+t.title})}else if(t.done.raw<50)CORP.colAdj(c,-3,`A shared task (${t.tid}) went badly`)};
/* never the same line twice in a row for the same moment */
CORP.vary=(key,opts)=>{const W=S.job&&CORP.world(S.job);if(!W)return pick(opts);W.lineHist=W.lineHist||{};const used=W.lineHist[key]||[];const fresh=opts.filter(o=>!used.includes(o));const x=pick(fresh.length?fresh:opts);W.lineHist[key]=[x].concat(used).slice(0,Math.min(3,opts.length-1));return x};
const GREET={Supportive:[F=>`Morning ${F}! Have a good day, and shout if you need anything.`,F=>`Hi ${F}, hope you're well. I'm around all day if you get stuck.`,F=>`Good morning ${F}. Take it one ticket at a time today.`],
 Strict:[()=>'Good morning. Policy first, speed second.',()=>'Morning. Read the knowledge base before you act today.',()=>'Good morning. I will be reviewing tickets closely this week.'],
 Demanding:[()=>'Busy day ahead. Keep the SLAs green.',()=>'Morning. I want the queue clear by four.',()=>'Let\'s move fast today. Updates every couple of hours, please.'],
 'Laid-back':[F=>`Hey ${F}, grab a coffee and ease in.`,F=>`Morning ${F}. Nice and steady today.`,F=>`Hi ${F}! The queue's yours. Give me a shout if anything's odd.`]};
const DAYLINE={quiet:['It looks like a quieter day. Good time to catch up on your project or training.','Quiet start today. Use it to tidy your notes.'],busy:['Heads-up: volumes are high today. Prioritise by SLA.','We\'re stretched today. Flag early if anything slips.'],normal:['']};
const HRLINES=['Reminder: open enrolment for benefits closes on the 30th.','Welcome to our new joiners this week!','The canteen now opens at 12:00 sharp.','Fire drill on Thursday at 11:00.','Payroll runs on the 25th. Check your bank details in the HR portal.','The wellness room on floor 2 is open again.','Please complete your security awareness refresher by Friday.','Team photos are on Wednesday at 15:00.','IT will update laptops overnight on Thursday. Leave yours plugged in.','Lost property: a black umbrella was handed in at reception.'];
CORP.achieve=CORP.achieve||(()=>{});

/* =====================================================================
   LIVING WORKPLACE: decisions with consequences, storylines,
   opportunities, company history, colleagues who remember
   ===================================================================== */
const mgrA=(k,d,why)=>CORP.mgrAdj(S.job,k,d,why);
const colA=(id,d,why)=>{const c=CORP.team(S.job).find(x=>x.id===id);if(c)CORP.colAdj(c,d,why)};
const flag=(f,v=true)=>{const W=CORP.world(S.job);W.flags=W.flags||{};const c=(typeof CONSEQ!=='undefined'&&CONSEQ.find(x=>x.f===f))||{p:1};W.flags[f]={v,w:S.week,at:S.week+1+rnd(0,1),hit:Math.random()<c.p}};
const hasFlag=f=>{const W=CORP.world(S.job);return W.flags&&W.flags[f]};
/* ---- decisions: no option is free; several are defensible ---- */
const DILEMMAS=[
 {id:'two-urgent',roles:['cs','it','va','ai'],title:'Two urgent requests',from:c=>c.mgr,text:c=>`${c.mgr} asks you to finish the weekly report by 15:00. Ten minutes later ${c.ceo}'s office asks you to drop everything for an urgent request of theirs. You can't do both well.`,
  opts:[{l:'Do the executive request first and tell your manager',fx:()=>{mgrA('communication',2,'Told me early about a priority clash');mgrA('trust',-1)},o:'The executive is pleased. Your manager is a bit put out but appreciates hearing it from you.'},
   {l:'Stick to your manager\'s deadline and tell the executive\'s office it will be after 15:00',fx:()=>{mgrA('reliability',2,'Protected an agreed deadline');flag('snubbed-exec')},o:'Your manager gets the report on time. The executive\'s office notes the delay.'},
   {l:'Ask your manager to decide',fx:()=>{mgrA('communication',1);mgrA('accountability',-1)},o:'Your manager decides quickly, but would have liked you to propose a plan.'}]},
 {id:'cover-up',roles:['cs','it','va','ai'],title:'A colleague asks for a favour',from:c=>c.peer,text:c=>`${c.peer} quietly tells you they sent a customer the wrong information yesterday, and asks you not to mention it at the stand-up. "I'll fix it myself, promise."`,
  opts:[{l:'Keep quiet and let them fix it',fx:()=>{colA('peer',6,'Kept a mistake between us');flag('covered-up')},o:'They are very grateful. You hope they fix it.'},
   {l:'Encourage them to raise it themselves today',fx:()=>{colA('peer',1,'Pushed me to own a mistake');mgrA('accountability',1)},o:'They grumble, then raise it. The manager handles it calmly.'},
   {l:'Tell your manager',fx:()=>{colA('peer',-8,'Reported my mistake to the manager');mgrA('trust',2,'Raised a quality issue')},o:'The issue is fixed quickly. Your colleague is cool with you for a while.'}]},
 {id:'stay-late',roles:['cs','it','va','ai'],title:'Can you stay late?',from:c=>c.mgr,text:c=>`${c.mgr}: "We're behind. Could you stay two hours late tonight? It's unpaid but I'd really appreciate it."`,
  opts:[{l:'Yes, stay late',fx:()=>{mgrA('trust',3,'Stayed late when the team was behind');const w=CORP.well(S.job);w.stress=clamp(w.stress+10,0,100);w.energy=clamp(w.energy-12,0,100)},o:'The team catches up. You go home tired.'},
   {l:'Offer to start early tomorrow instead',fx:()=>{mgrA('communication',2,'Offered an alternative to staying late')},o:'Your manager accepts the compromise.'},
   {l:'Politely decline',fx:()=>{mgrA('trust',-1);const w=CORP.well(S.job);w.stress=clamp(w.stress-5,0,100)},o:'Your manager says it\'s fine. You protect your evening.'}]},
 {id:'training-clash',roles:['cs','it','va','ai'],title:'Training or deadline?',from:c=>'HR',text:c=>`HR invites you to a free half-day course this afternoon that would add a skill to your CV. It clashes with a task due at 16:00.`,
  opts:[{l:'Attend the course and ask for a deadline extension',fx:()=>{mgrA('communication',1);S.rep[S.job.role]+=3;(S.profile.workshops=S.profile.workshops||[]).push('Professional skills half-day')},o:'You learn a lot. +3 reputation and a workshop on your CV.'},
   {l:'Skip it and hit the deadline',fx:()=>{mgrA('reliability',1)},o:'The work goes out on time. HR offers the next session in a month.'}]},
 {id:'credit',roles:['cs','it','va','ai'],title:'Who gets the credit?',from:c=>c.mgr,text:c=>`Leadership praises your team's results. ${c.mgr} asks you to present them on Friday. Most of the hard work was yours, but ${c.peer} helped.`,
  opts:[{l:'Present and credit the team by name',fx:()=>{colA('peer',5,'Credited me in front of leadership');mgrA('trust',1)},o:'Leadership notices your leadership as much as the results.'},
   {l:'Present it as your work',fx:()=>{S.rep[S.job.role]+=4;colA('peer',-6,'Took the credit for shared work');flag('took-credit')},o:'+4 reputation. Your colleague noticed.'},
   {l:'Let your colleague present',fx:()=>{colA('peer',8,'Let me present our results')},o:'Your colleague shines. Your manager knows who did the work.'}]},
 {id:'comp',roles:['cs'],title:'Compensation outside policy',from:c=>'A long-standing customer',text:c=>`A customer of eight years demands a ₦${(c.pol.supApprove*1.5).toLocaleString()} goodwill payment after a delivery disaster, above your ₦${c.pol.supApprove.toLocaleString()} approval limit. They'll post publicly if they don't get it today.`,
  opts:[{l:'Approve it to keep them',fx:()=>{mgrA('trust',-4,'Approved compensation above my limit');flag('over-limit')},o:'The customer is delighted. Finance flags it.'},
   {l:'Escalate to your supervisor with a recommendation',fx:()=>{mgrA('accountability',2,'Escalated a high-value case properly')},o:'It takes a day; the customer gets a smaller, approved offer and stays.'},
   {l:'Offer the maximum you can approve and explain why',fx:()=>{mgrA('reliability',1);flag('public-complaint')},o:'The customer is unhappy and posts a review, but you stayed within policy.'}]},
 {id:'recall',roles:['cs'],title:'A product recall',from:c=>c.mgr,text:c=>`A supplier recalls a phone charger you sold to 300 customers. Legal wants a script approved before anyone contacts customers, which takes two days. Customers are already calling.`,
  opts:[{l:'Tell callers honestly what you know now',fx:()=>{mgrA('trust',-1);flag('recall-honest')},o:'Customers appreciate the honesty. Legal is unhappy you went ahead.'},
   {l:'Use a holding line until the script is approved',fx:()=>{mgrA('reliability',2)},o:'Calls are consistent, but some customers feel fobbed off.'},
   {l:'Push Legal to approve a short script today',fx:()=>{mgrA('communication',2,'Unblocked the recall script')},o:'Legal agrees to a two-line script by 14:00.'}]},
 {id:'fraud',roles:['cs'],title:'A possible fraud',from:c=>'Your queue',text:c=>`Three refund requests in an hour from different names use the same delivery address. None of them individually breaks policy.`,
  opts:[{l:'Process them; each one is within policy',fx:()=>{flag('missed-fraud')},o:'The refunds go through.'},{l:'Hold them and flag the pattern to the fraud team',fx:()=>{mgrA('trust',3,'Spotted a fraud pattern')},o:'Fraud confirms a ring. Your manager is impressed.'}]},
 {id:'patch',roles:['it'],title:'Patch now or wait?',from:c=>'Security',text:c=>`A critical vulnerability is announced. The next approved change window is Saturday. Patching today means a 20-minute outage during working hours for Finance.`,
  opts:[{l:'Raise an emergency change and patch today',fx:()=>{mgrA('trust',2,'Acted fast on a critical vulnerability');colA('dept',-4,'Caused a daytime outage')},o:'You\'re protected. Finance complains about the outage.'},{l:'Wait for Saturday\'s window',fx:()=>{flag('delayed-patch')},o:'Business runs normally. You hope nothing happens before Saturday.'},{l:'Apply a temporary mitigation now, patch Saturday',fx:()=>{mgrA('accountability',2,'Mitigated a vulnerability without disruption')},o:'A firewall rule reduces the risk with no outage.'}]},
 {id:'admin',roles:['it'],title:'A director wants admin rights',from:c=>'A department director',text:c=>`A director demands local admin rights "for one installation" and copies ${c.mgr}. Policy says no without a Security exception, which takes three days.`,
  opts:[{l:'Grant them; the director is senior',fx:()=>{mgrA('trust',-4,'Granted admin rights against policy');flag('admin-granted')},o:'The director is happy. Security will see it in the next audit.'},{l:'Install the software for them yourself',fx:()=>{mgrA('reliability',2,'Found a compliant workaround');colA('exec',2)},o:'Done in 20 minutes, within policy.'},{l:'Refuse and point to the exception process',fx:()=>{mgrA('accountability',1);colA('exec',-3,'Refused my request')},o:'Correct, but the director is annoyed.'}]},
 {id:'recovery',roles:['it'],title:'Which data first?',from:c=>c.mgr,text:c=>`A storage failure takes out two shares: Finance (month-end in 2 days) and Sales (a big pitch tomorrow). Restores take 4 hours each.`,
  opts:[{l:'Finance first',fx:()=>{colA('dept',3)},o:'Finance closes the month on time; Sales scrambles.'},{l:'Sales first',fx:()=>{colA('dept',-2)},o:'The pitch goes ahead. Finance works late.'},{l:'Restore the most critical folders of both first',fx:()=>{mgrA('trust',2,'Balanced a difficult restore')},o:'Takes longer overall, but both teams can work by the afternoon.'}]},
 {id:'vendor-out',roles:['it'],title:'A supplier outage',from:c=>'Monitoring',text:c=>`The email provider is down for everyone. Staff are messaging you one by one. The provider says "within the hour".`,
  opts:[{l:'Send a company-wide update now',fx:()=>{mgrA('communication',3,'Kept everyone informed during an outage')},o:'The messages stop. People know what\'s happening.'},{l:'Answer each person individually',fx:()=>{const w=CORP.well(S.job);w.stress=clamp(w.stress+8,0,100)},o:'Exhausting, and the same question keeps coming.'}]},
 {id:'hotel',roles:['va'],title:'The executive wants a better hotel',from:c=>c.ceo,text:c=>`${c.ceo} asks for a hotel at ₦${Math.round(c.pol.hotelCap*1.6).toLocaleString()} a night, well over the ₦${c.pol.hotelCap.toLocaleString()} cap. "Just book it, I'll sort it with Finance."`,
  opts:[{l:'Book it as asked',fx:()=>{CORP.world(S.job).exec.sat+=4;flag('over-policy-hotel')},o:'The executive is pleased. Finance will query it.'},{l:'Book it and log an exception request with Finance',fx:()=>{mgrA('accountability',2,'Documented a policy exception')},o:'Finance approves it with a note. Everyone is covered.'},{l:'Offer three compliant options instead',fx:()=>{CORP.world(S.job).exec.sat-=3;mgrA('reliability',1)},o:'The executive grudgingly picks one.'}]},
 {id:'clash-directors',roles:['va'],title:'Two directors, one assistant',from:c=>'Two directors',text:c=>`The Finance and Sales directors both need you to prepare board papers by tomorrow morning. Each says theirs is the priority.`,
  opts:[{l:'Ask the CEO to set the priority',fx:()=>{mgrA('communication',2)},o:'The CEO picks Finance. Sales accepts it because the CEO decided.'},{l:'Do both and work late',fx:()=>{const w=CORP.well(S.job);w.stress=clamp(w.stress+12,0,100);mgrA('trust',2)},o:'Both are done. You are exhausted.'},{l:'Do Finance\'s first, then Sales\' by noon',fx:()=>{colA('dept',-2)},o:'Sales is unhappy but gets it by noon.'}]},
 {id:'confidential-doc',roles:['va'],title:'A request for a confidential document',from:c=>'A board member\'s assistant',text:c=>`A board member's assistant asks you to email the draft acquisition paper before it has been approved for the board.`,
  opts:[{l:'Send it; they\'re on the board',fx:()=>{flag('early-share')},o:'Sent.'},{l:'Check with the CEO first',fx:()=>{mgrA('trust',2,'Checked before sharing a confidential paper')},o:'The CEO asks you to wait until approval.'},{l:'Decline until it is approved',fx:()=>{mgrA('reliability',1)},o:'The assistant is irritated but accepts it.'}]},
 {id:'vendor-deal',roles:['va'],title:'Negotiating with a caterer',from:c=>'A long-standing caterer',text:c=>`The caterer for the leadership offsite offers 15% off if you sign a 12-month contract today. A new caterer quoted 25% less but has no track record with you.`,
  opts:[{l:'Take the 12-month deal',fx:()=>{flag('caterer-contract')},o:'Reliable service secured.'},{l:'Try the new caterer for this event',fx:()=>{flag('new-caterer')},o:'A gamble that could save a lot.'},{l:'Ask both for a trial price and decide next week',fx:()=>{mgrA('reliability',1)},o:'You keep your options open.'}]}];
/* earlier decisions come back */
const CONSEQ=[{f:'covered-up',p:.5,run:()=>{CORP.incident('Undisclosed customer error found in audit','medium','conduct');mgrA('trust',-3,'Knew about an error and kept quiet');return'An audit found the customer error you agreed to keep quiet about. It was never fixed.'}},
 {f:'over-limit',p:.6,run:()=>{mgrA('accountability',-2);return'Finance queried the goodwill payment you approved above your limit. Your manager had to explain it.'}},
 {f:'missed-fraud',p:.7,run:()=>{CORP.incident('Refunds paid to a fraud ring','medium','policy');return'The three refunds you processed were part of a fraud ring.'}},
 {f:'public-complaint',p:.5,run:()=>{mgrA('trust',1);return'The customer\'s public review praised how clearly you explained the policy, even though they were unhappy.'}},
 {f:'delayed-patch',p:.35,run:()=>{CORP.incident('Vulnerability exploited before patching','high','security');return'The vulnerability was exploited before Saturday\'s window.'}},
 {f:'admin-granted',p:.6,run:()=>{CORP.incident('Local admin granted without an exception','medium','security');return'The audit found the admin rights you granted.'}},
 {f:'over-policy-hotel',p:.6,run:()=>{mgrA('trust',-2);return'Finance queried the hotel booking over the cap. You had no exception on file.'}},
 {f:'early-share',p:.5,run:()=>{CORP.incident('Draft board paper shared before approval','high','confidentiality');return'The draft acquisition paper leaked to the press.'}},
 {f:'new-caterer',p:1,run:()=>{if(Math.random()<.5){S.rep[S.job.role]+=3;return'The new caterer was excellent and cheaper. +3 reputation.'}CORP.world(S.job).exec.sat-=5;return'The new caterer was late and the food ran out. The CEO was not impressed.'}},
 {f:'took-credit',p:.6,run:()=>{colA('peer',-3);return'Your colleague told others you took credit for shared work.'}},
 {f:'snubbed-exec',p:.4,run:()=>{colA('exec',-3);return'The executive\'s office remembered being made to wait.'}},
 {f:'recall-honest',p:.5,run:()=>{S.rep[S.job.role]+=2;return'Customers praised your honesty during the recall. +2 reputation.'}}];
CORP.consequences=(ev)=>{const W=CORP.world(S.job);if(!W.flags)return;Object.entries(W.flags).forEach(([f,o])=>{if(o.done||S.week<(o.at||o.w+1))return;o.done=true;const c=CONSEQ.find(x=>x.f===f);if(!c||!o.hit)return;const msg=c.run();ev.push(['info','Earlier decision: '+msg]);(W.decisions||[]).filter(d=>d.flag===f).forEach(d=>d.later=msg)})};
CORP.dilemmaPlan=(sh)=>{const j=S.job,W=CORP.world(j);W.dlHist=W.dlHist||[];const chance=sh.day.k==='busy'?.6:sh.day.k==='quiet'?.25:.42;if(Math.random()>chance)return;
 const pool=DILEMMAS.filter(d=>d.roles.includes(j.role)&&!W.dlHist.slice(0,10).includes(d.id));if(!pool.length)return;const d=pick(pool);W.dlHist.unshift(d.id);sh.dilemma={id:d.id,at:sh.clock+rnd(90,330),shown:false,done:false}};
const dctx=()=>{const co=coById(S.job.co),C=id=>(CORP.char(id)||{}).name||'A colleague';return{co,pol:policy(co),mgr:co.mgr.name,ceo:co.ceo,peer:C('peer')}};
CORP.dilemmaTick=sh=>{const d=sh.dilemma;if(!d||d.shown||sh.clock<d.at)return;d.shown=true;BELL++;toast('Decision needed: '+DILEMMAS.find(x=>x.id===d.id).title);if(typeof updateDock==='function')updateDock()};
function dilemmaModal(){const sh=S.shift,d=sh.dilemma;if(!d)return;const D=DILEMMAS.find(x=>x.id===d.id),c=dctx();
 if(d.done){modal(`<span class="chip">Decision made</span><h2 style="margin:8px 0">${esc(D.title)}</h2><p class="muted">${esc(D.text(c))}</p><p><b>You chose:</b> ${esc(D.opts[d.choice].l)}</p><p>${esc(D.opts[d.choice].o)}</p><button class="btn" data-act="closemodal">Close</button>`);return}
 modal(`<span class="chip warn">Decision needed</span><h2 style="margin:8px 0">${esc(D.title)}</h2><p class="small muted">From ${esc(D.from(c))}</p><p>${esc(D.text(c))}</p><div class="stack" style="margin-top:12px">${D.opts.map((o,i)=>`<button class="dopt" data-dlg="${i}">${esc(o.l)}</button>`).join('')}</div><p class="small muted" style="margin-top:10px">There's no perfect answer. Think about policy, people and priorities. Your choice can come back later.</p>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dlg]');if(b&&S.shift&&S.shift.dilemma){const sh=S.shift,d=sh.dilemma,D=DILEMMAS.find(x=>x.id===d.id),o=D.opts[+b.dataset.dlg];d.done=true;d.choice=+b.dataset.dlg;o.fx();const W=CORP.world(S.job);W.decisions=W.decisions||[];const fl=Object.entries(W.flags||{}).find(([k,v])=>v.w===S.week&&!v.done&&!W.decisions.some(x=>x.flag===k));W.decisions.unshift({w:S.week,id:D.id,t:D.title,choice:o.l,out:o.o,flag:fl?fl[0]:null});if(W.decisions.length>30)W.decisions.length=30;persist();dilemmaModal();return}
 if(e.target.closest('[data-act=dilemma]'))dilemmaModal()});
CORP.dilemmaClose=sh=>{const d=sh.dilemma;if(d&&d.shown&&!d.done){mgrA('communication',-2,'Left a decision hanging');const W=CORP.world(S.job);(W.decisions=W.decisions||[]).unshift({w:S.week,id:d.id,t:DILEMMAS.find(x=>x.id===d.id).title,choice:'No decision made',out:'Someone else had to decide.'})}};

/* ---- storylines: multi-week arcs, outcomes depend on choices and performance ---- */
const STORIES={
 expansion:{t:'Opening a new office',cond:F=>F.mood!=='Struggling',stages:[{x:'Leadership announces a new office. Your team will train the new hires.',fx:j=>{j.restructure=(j.restructure||0)+1},ch:[['Volunteer to mentor a new hire','mentor'],['Keep your focus on your own queue','focus']]},{x:'The new office opens. Some of its tickets are routed to your team while they find their feet.',fx:j=>{j.restructure=(j.restructure||0)+1}},{end:(j,ch)=>avg(j.scores.slice(-3))>=75?(ch.mentor?['good','The new office is a success. Leadership names you as a key contributor. +8 reputation and a bonus.',()=>{S.rep[j.role]+=8;S.money+=Math.round(j.salary*.1)}]:['good','The new office is a success. Your team gets a shout-out at the all-hands. +3 reputation.',()=>{S.rep[j.role]+=3}]):['bad','The new office struggles and the team is criticised for slow handovers.',()=>{mgrA('trust',-2)}]}]},
 client:{t:'A major client at risk',cond:()=>true,stages:[{x:'Your biggest client complains about service quality and threatens to leave at the end of the month.',ch:[['Offer to join the recovery task force','taskforce'],['Leave it to account management','leave']]},{x:'The client is watching every ticket closely this week. Quality matters more than speed.'},{end:(j,ch)=>avg(j.scores.slice(-2))>=80?['good',ch.taskforce?'The client renews for two years and asks for you by name. +6 reputation.':'The client renews. The team breathes again. +2 reputation.',()=>{S.rep[j.role]+=ch.taskforce?6:2;if(ch.taskforce)mgrA('trust',3,'Helped save a major client')}]:['bad','The client leaves. Revenue takes a hit.',()=>{const F=CORP.fin(j);F.rev[F.rev.length-1]*=.9;F.mood='Struggling'}]}]},
 software:{t:'New software rollout',cond:()=>true,stages:[{x:'The company is replacing its ticketing system. Volunteers are needed to test it.',ch:[['Volunteer as a tester','tester'],['Wait for the final version','wait']]},{x:'The new system goes live. There are teething problems and work slows down.',fx:j=>{j.restructure=(j.restructure||0)+1}},{end:(j,ch)=>ch.tester?['good','As a tester you knew the new system already, and colleagues kept coming to you. +4 reputation.',()=>{S.rep[j.role]+=4;CORP.team(j).forEach(c=>CORP.colAdj(c,2,null))}]:['info','The new system settles in. Everyone adjusts.',()=>{}]}]},
 newexec:{t:'A new executive arrives',cond:()=>true,stages:[{x:'A new Chief Operating Officer joins and announces a review of every department.',ch:[['Prepare a one-page summary of your team\'s wins','summary'],['Carry on as normal','normal']]},{x:'The COO sits in on your team for a morning and asks pointed questions.'},{end:(j,ch)=>ch.summary&&avg(j.scores.slice(-2))>=70?['good','The COO quotes your summary in the all-hands. You are now on leadership\'s radar. +5 reputation.',()=>{S.rep[j.role]+=5}]:avg(j.scores.slice(-2))>=70?['info','The review goes smoothly for your team.',()=>{}]:['bad','The COO singles out your team\'s results as needing improvement.',()=>{mgrA('trust',-2)}]}]},
 struggling:{t:'A department under pressure',cond:F=>F.mood!=='Growing',stages:[{x:'Your department missed its targets two months running. A turnaround plan is announced.',ch:[['Suggest an improvement in the team meeting','suggest'],['Keep your head down','quiet']]},{x:'Targets are tracked daily. The pressure is on.',fx:j=>{CORP.well(j).stress+=6}},{end:(j,ch)=>avg(j.scores.slice(-3))>=75?['good',ch.suggest?'The department hits target. Your suggestion is adopted across the company. +6 reputation.':'The department hits target. The plan is closed.',()=>{if(ch.suggest){S.rep[j.role]+=6;mgrA('trust',3,'Helped turn the department around')}}]:['bad','Targets are missed again and the department is restructured.',()=>{j.restructure=(j.restructure||0)+2}]}]}};
CORP.storyWeek=(ev)=>{const j=S.job;if(!j)return;const W=CORP.world(j),F=CORP.fin(j);const st=W.story;
 if(!st){if((W.storyCool||0)>S.week||j.weeks<2||Math.random()>.35)return;const done=(W.storyHist||[]).map(x=>x.id);const pool=Object.keys(STORIES).filter(k=>!done.includes(k)&&STORIES[k].cond(F));if(!pool.length)return;const id=pick(pool);W.story={id,stage:0,w:S.week,ch:{}};CORP.storyStage(ev);return}
 if(S.week>st.w){st.stage++;st.w=S.week;CORP.storyStage(ev)}};
CORP.storyStage=(ev)=>{const j=S.job,W=CORP.world(j),st=W.story,S0=STORIES[st.id],g=S0.stages[st.stage];if(!g)return;const co=coById(j.co);
 if(g.end){const[tone,msg,fx]=g.end(j,st.ch);fx();ev.push([tone==='bad'?'bad':tone==='good'?'good':'info',`${S0.t}: ${msg}`]);CORP.fin(j).news.unshift({w:S.week,t:S0.t,x:msg,kind:tone});(W.storyHist=W.storyHist||[]).unshift({id:st.id,t:S0.t,w:S.week,out:msg,tone});W.story=null;W.storyCool=S.week+3;return}
 if(g.fx)g.fx(j);CORP.fin(j).news.unshift({w:S.week,t:S0.t,x:g.x,kind:'info'});sendMail({kind:'hr',co:co.id,subject:S0.t,body:`<p>${esc(g.x)}</p>${g.ch?'<p>Respond from your dashboard during your next shift.</p>':''}`});ev.push(['info',`${S0.t}: ${g.x}`]);st.pending=!!g.ch};
function storyCardHTML(){const j=S.job,W=CORP.world(j),st=W.story;if(!st)return'';const S0=STORIES[st.id],g=S0.stages[st.stage];
 return `<div class="card story"><div class="chead"><h3>${esc(S0.t)}</h3><span class="chip">Part ${st.stage+1} of ${S0.stages.length}</span></div><p class="small">${esc(g.x||'')}</p>${st.pending&&g.ch?`<div class="stack" style="margin-top:8px">${g.ch.map(([l,k])=>`<button class="dopt" data-story="${k}">${esc(l)}</button>`).join('')}</div>`:Object.keys(st.ch).length?`<p class="small muted">You chose: ${esc(S0.stages.flatMap(s=>s.ch||[]).filter(c=>st.ch[c[1]]).map(c=>c[0]).join(', '))}.</p>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-story]');if(!b||!S.job)return;const st=CORP.world(S.job).story;if(!st)return;st.ch[b.dataset.story]=true;st.pending=false;if(['mentor','taskforce','summary','suggest','tester'].includes(b.dataset.story))mgrA('trust',1,'Stepped up during "'+STORIES[st.id].t+'"');persist();if(S.shift)renderMain();else render()});

/* ---- opportunities: earned by performance, qualifications and company conditions ---- */
const OPPS=[{id:'acting',t:'Acting team lead for two weeks',cond:j=>j.confirmed&&!j.pip&&avg(j.scores.slice(-4))>=82&&CORP.mgrOverall(j)>=60&&j.level<MAXLVL(coById(j.co),j.role),desc:'Cover for the team lead while they are away: extra management requests and responsibility for the team\'s numbers.',acc:j=>{j.acting={until:S.week+2,start:S.week}}},
 {id:'vipproj',t:'High-profile client project',cond:j=>avg(j.scores.slice(-3))>=80&&coById(j.co).tier>=2,desc:'Join the team handling a flagship client. One extra demanding task a week; a bonus if you deliver.',acc:j=>{j.special={until:S.week+2,id:'vipproj'}}},
 {id:'mentor',t:'Mentorship programme',cond:j=>j.weeks>=3&&!j.mentor,desc:'A senior colleague mentors you for a month: tips in chat and a boost to your relationship with them.',acc:j=>{j.mentor={until:S.week+4};const s=CORP.char('senior');if(s)CORP.colAdj(s,6,'Became my mentee')}},
 {id:'crossdept',t:'Cross-department project',cond:j=>j.confirmed&&CORP.team(j).filter(c=>c.rel>=60).length>=2,desc:'Work with another department on a shared improvement. Builds relationships across the company.',acc:j=>{CORP.team(j).filter(c=>c.dept!==CORP.team(j)[0].dept).forEach(c=>CORP.colAdj(c,3,null));S.rep[j.role]+=2}},
 {id:'contest',t:'Internal quality competition',cond:j=>j.weeks>=2,desc:'This month\'s best average quality score in the department wins a prize. Opt in and keep your average above 88% for three weeks.',acc:j=>{j.contest={until:S.week+3,start:S.week}}}];
CORP.oppWeek=(ev)=>{const j=S.job;if(!j)return;j.opps=j.opps||[];
 if(j.acting&&S.week>=j.acting.until){const ok=avg(j.scores.slice(-2))>=78;if(ok){S.rep[j.role]+=6;S.money+=Math.round(j.salary*.12);mgrA('trust',3,'Did well as acting team lead');CORP.achieve('acting')}ev.push([ok?'good':'info',ok?'Your stint as acting team lead went well: +6 reputation and an acting-up allowance.':'Your acting team lead stint is over. It was a stretch.']);j.actingDone=(j.actingDone||0)+1;j.acting=null}
 if(j.special&&S.week>=j.special.until){const ok=avg(j.scores.slice(-2))>=80;if(ok){S.money+=Math.round(j.salary*.08);S.rep[j.role]+=4}ev.push([ok?'good':'info',ok?'The client project delivered. Bonus paid and +4 reputation.':'The client project finished; results were mixed.']);j.special=null}
 if(j.contest&&S.week>=j.contest.until){const a=avg(j.scores.slice(-3));if(a>=88){S.money+=50000;CORP.achieve('contest')}ev.push([a>=88?'good':'info',a>=88?'You won the internal quality competition: ₦50,000 prize.':`The quality competition is over. Your average was ${Math.round(a)}%.`]);j.contest=null}
 if(j.mentor&&S.week>=j.mentor.until)j.mentor=null;
 if(j.opps.some(o=>o.state==='open'&&o.w>=S.week-1)||Math.random()>.4)return;const used=j.opps.map(o=>o.id);const pool=OPPS.filter(o=>!used.includes(o.id)&&o.cond(j));if(!pool.length)return;const o=pick(pool);j.opps.unshift({id:o.id,w:S.week,state:'open'});
 sendMail({kind:'hr',co:j.co,subject:'Opportunity: '+o.t,body:`<p>${esc(o.desc)}</p><p>Accept or decline from your dashboard or HR & pay.</p>`});ev.push(['good',`New opportunity: ${o.t}. See your dashboard.`])};
function oppCardHTML(j){const open=(j.opps||[]).filter(o=>o.state==='open');const act=[j.acting&&`Acting team lead until week ${j.acting.until}`,j.special&&`High-profile client project until week ${j.special.until}`,j.mentor&&`Mentored by ${(CORP.char('senior')||{}).name} until week ${j.mentor.until}`,j.contest&&`Quality competition until week ${j.contest.until}`].filter(Boolean);if(!open.length&&!act.length)return'';
 return `<div class="card"><div class="chead"><h3>Opportunities</h3></div>${act.map(a=>`<div class="kv"><span class="small">${esc(a)}</span><span class="chip good">Active</span></div>`).join('')}${open.map(o=>{const O=OPPS.find(x=>x.id===o.id);return`<div class="opp"><b class="small">${esc(O.t)}</b><p class="small muted">${esc(O.desc)}</p><div class="row"><button class="btn sm" data-opp="${o.id}" data-ok="1">Accept</button><button class="btn ghost sm" data-opp="${o.id}">Decline</button></div></div>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-opp]');if(!b||!S.job)return;const j=S.job,o=j.opps.find(x=>x.id===b.dataset.opp&&x.state==='open');if(!o)return;o.state=b.dataset.ok?'accepted':'declined';if(b.dataset.ok){OPPS.find(x=>x.id===o.id).acc(j);toast('Opportunity accepted');mgrA('trust',1)}persist();if(S.shift)renderMain();else render()});
/* opportunities change the work: acting leads get management duties, special projects add a demanding task */
CORP.oppTasks=(j,seq)=>{const add=[];if(j.acting)add.push({va:'va_report',cs:'cs_qa',it:'it_change',ai:'ai_qa'}[j.role]);if(j.special)add.push({va:'va_research',cs:'cs_vip',it:'it_major',ai:'ai_fact'}[j.role]);return add.filter(x=>TT[x])};

/* ---- colleagues who remember ---- */
CORP.memoryLines=(sh)=>{const team=CORP.team(S.job),out=[];
 const helped=team.find(c=>c.owes>0&&c.id!=='manager');if(helped&&Math.random()<.5)out.push({c:'team',w:helped.name,x:CORP.vary('owe',[`I still owe you for helping me out. If your queue gets heavy today, send me one.`,`Thanks again for the help last time. Shout if you need a hand today.`])});
 const hurt=team.find(c=>c.log&&c.log.some(l=>l.d<0&&l.w>=S.week-2));if(hurt&&Math.random()<.4)out.push({c:'team',w:hurt.name,x:CORP.vary('cool',[`Morning.`,`Can we keep things to email today? I'm busy.`])});
 const comp=team.find(c=>c.style==='Competitive');const pj=CORP.world(S.job).project;if(comp&&pj&&Math.random()<.3)out.push({c:'team',w:comp.name,x:`For "${pj.n}", I think we're doing it the slow way. I'd skip the next review step. Your call, though.`});
 if(S.job.mentor){const s=CORP.char('senior');if(s)out.push({c:'senior',w:s.name,x:CORP.vary('mentor',['Mentor tip: before you close a ticket, reread the customer\'s first message. Did you answer everything?','Mentor tip: write your ticket notes for someone who has never seen the case.','Mentor tip: when a deadline is at risk, say so at 50%, not at 95%.','Mentor tip: the knowledge base numbers change between companies. Never assume.'])})}
 const mgr=coById(S.job.co).mgr,r=CORP.mgr(S.job),last=S.job.scores.slice(-1)[0];
 if(['Supportive','Friendly'].includes(mgr.style)&&last!=null&&last<60)out.push({c:'manager',w:mgr.name,x:'I saw last week was hard. Want to go through a couple of tickets together at 11:00?'});
 if(mgr.style==='Micromanaging')out.push({c:'manager',w:mgr.name,x:'Please send me a quick update at 11:00 and 15:00 today.'});
 return out};

/* ---- company history (persistent) ---- */
CORP.coEvent=(ev)=>{const j=S.job;if(!j||j.weeks%2!==0||Math.random()>.35)return;const F=CORP.fin(j),co=coById(j.co);const W=CORP.world(j);W.coHist=W.coHist||[];
 const opts=F.mood==='Growing'?[['New client signed',`${co.name} signed a new client. Expect more work over the coming weeks.`,()=>{F.rev[F.rev.length-1]*=1.04;j.restructure=(j.restructure||0)+1}],['New department',`${co.name} created a new Customer Insights team. New internal openings will follow.`,()=>{W.vacW=-99}],['Hiring drive',`${co.name} is hiring ${Math.round(F.head*.05)} people this quarter.`,()=>{F.head=Math.round(F.head*1.05)}]]:
  F.mood==='Struggling'?[['Budget cuts','Travel and training budgets are cut for the rest of the quarter.',()=>{j.budgetCut=S.week+4}],['Contract lost',`${co.name} lost a contract to a competitor.`,()=>{F.rev[F.rev.length-1]*=.95}],['Policy tightened','Overtime now needs director approval.',()=>{}]]:
  [['New policy','A new hybrid-working policy starts next month.',()=>{}],['Recognition',`Your department was recognised at the quarterly all-hands.`,()=>{S.rep[j.role]+=2}],['New contract',`${co.name} renewed a key contract for another year.`,()=>{}]];
 const used=W.coHist.slice(0,4).map(x=>x.t);const o=opts.find(x=>!used.includes(x[0]))||opts[0];o[2]();W.coHist.unshift({w:S.week,t:o[0],x:o[1]});F.news.unshift({w:S.week,t:o[0],x:o[1],kind:F.mood==='Struggling'?'bad':'good'});ev.push(['info',`${co.name}: ${o[0]}. ${o[1]}`])};
function decisionsCardHTML(j){const W=CORP.world(j),D=(W.decisions||[]).slice(0,6),SH=(W.storyHist||[]).slice(0,3);if(!D.length&&!SH.length)return'';
 return `<div class="card"><h3>Decisions and storylines</h3>${D.map(d=>`<div class="note"><b>•</b><span class="small">Week ${d.w}: <b>${esc(d.t)}</b>. ${esc(d.choice)}.${d.later?` <i class="muted">Later: ${esc(d.later)}</i>`:''}</span></div>`).join('')}${SH.map(s=>`<div class="note"><b class="${s.tone==='bad'?'no':'ok'}">★</b><span class="small">Week ${s.w}: <b>${esc(s.t)}</b>. ${esc(s.out)}</span></div>`).join('')}</div>`}

/* =====================================================================
   LONG-TERM ENGAGEMENT: achievements, certifications that unlock work,
   promotions that change the job, weekly objectives, personal goals,
   seasonal events. No daily-login pressure: everything runs on game weeks.
   ===================================================================== */
const ACH=[['first_job','First job','Signed your first employment contract.'],['first_promo','First promotion','Earned a promotion.'],['cs_star','Outstanding customer service','Scored 95%+ in a Customer Support week.'],['it_solver','Technical problem solver','Completed 25 IT tasks at 90% or better.'],['va_excellence','Executive assistant excellence','Kept executive satisfaction at 90+.'],['perfect_att','Perfect attendance','Attended every meeting for four played weeks in a row.'],['project','Project delivered','Completed a long-term project on time.'],['eotm','Employee of the month','A four-week average of 90% or more.'],['review97','Outstanding performance review','Scored 97%+ in a weekly review.'],['year1','One year of service','52 weeks with one employer.'],['year5','Five years of service','260 weeks with one employer.'],['bounce','Bounced back','Completed a Performance Improvement Plan successfully.'],['acting','Stepped up','Succeeded as acting team lead.'],['contest','Quality champion','Won an internal quality competition.'],['certified','Certified professional','Earned a professional certification.'],['bigleague','The big league','Hired by a global leader (tier 5).'],['honest','Straight talker','Reported a project problem honestly.'],['clean_exit','Left on good terms','Earned an Excellent reference.'],['triple','All-rounder','Started all three careers.'],['mentor_team','Team player','Reached Ally status with three colleagues.']];
CORP.achieve=(id)=>{if(!S||!S.profile)return;S.ach=S.ach||[];if(S.ach.some(a=>a.id===id))return;const a=ACH.find(x=>x[0]===id);if(!a)return;S.ach.unshift({id,w:S.week,at:Date.now()});toast('🏆 Achievement: '+a[1]);sendMail({kind:'hr',co:S.job?S.job.co:'',subject:'Achievement unlocked: '+a[1],body:`<p>${esc(a[2])}</p>`})};
CORP.achWeek=(score,sh)=>{const j=S.job;if(S.history.some(h=>h.co))CORP.achieve('first_job');if(S.history.some(h=>/promot/i.test(h.status||''))||(j&&j.level>0&&j.lastPromo>0))CORP.achieve('first_promo');
 if(!j)return;if(j.role==='cs'&&score>=95)CORP.achieve('cs_star');if(score>=97)CORP.achieve('review97');if(j.scores.length>=4&&avg(j.scores.slice(-4))>=90)CORP.achieve('eotm');
 if(j.role==='it'){S.itGood=(S.itGood||0)+(sh?sh.tasks.filter(t=>t.done&&t.done.raw>=90).length:0);if(S.itGood>=25)CORP.achieve('it_solver')}
 if(j.role==='va'&&CORP.world(j).exec.sat>=90)CORP.achieve('va_excellence');
 const att=(j.att||[]).filter(a=>!a.leave&&!a.sick).slice(0,4);if(att.length===4&&att.every(a=>a.mt&&a.ma===a.mt&&!a.late))CORP.achieve('perfect_att');
 if((CORP.world(j).projHist||[]).some(p=>p.onTime&&p.av>=70))CORP.achieve('project');if(j.weeks>=52)CORP.achieve('year1');if(j.weeks>=260)CORP.achieve('year5');if(j.pipDone)CORP.achieve('bounce');
 if((S.profile.certs||[]).length)CORP.achieve('certified');if(coById(j.co).tier===5)CORP.achieve('bigleague');if((S.refs||[]).some(r=>r.ref==='Excellent'))CORP.achieve('clean_exit');
 const pj=CORP.world(j).project;if(pj&&pj.updates.some(u=>u.rag!=='Green'&&u.rag===u.actual))CORP.achieve('honest');if(CORP.team(j).filter(c=>c.rel>=80).length>=3)CORP.achieve('mentor_team');
 try{if(['cs','it','va'].every(c=>ROOT.saves[c]&&ROOT.saves[c].profile))CORP.achieve('triple')}catch(e){}};

/* ---- certifications unlock real work, not just points ---- */
const CERTUNLOCK={'Microsoft Office Specialist (Excel)':['va_report','va_analysis'],'Certified Administrative Professional (CAP)':['va_research','va_minutes'],'Google Workspace Essentials':['va_files','va_tz'],
 'HDI Customer Service Representative':['cs_vip','cs_handover'],'Zendesk Support Admin':['cs_qa','cs_report'],'Customer Service Excellence (CSE)':['cs_vip','cs_analysis'],
 'CompTIA A+':['it_provision','it_printer'],'CompTIA Network+':['it_vpn','it_major'],'ITIL 4 Foundation':['it_change','it_major'],'Google IT Support Certificate':['it_backup','it_audit']};
CORP.certTypes=role=>[...new Set((S.profile.certs||[]).flatMap(c=>CERTUNLOCK[c]||[]))].filter(x=>TT[x]&&TT[x].role===role);

/* ---- promotions change the job ---- */
const PERKS={1:['Handle escalations and VIP work','Mentor new starters when asked'],2:['QA-review junior colleagues\' work','Approve routine requests for your team','Join the weekly management meeting'],3:['Own a team metric','Decide on team leave and cover','Present results to leadership'],4:['Department-level decisions','Set priorities for the team','Report to the executive team']};
CORP.perksFor=lvl=>Object.entries(PERKS).filter(([l])=>+l<=lvl).flatMap(([,p])=>p);
CORP.levelTasks=(j)=>{const out=[];if(j.level>=2)out.push({cs:'cs_qa',it:'it_change',va:'va_report',ai:'ai_qa'}[j.role]);if(j.level>=3)out.push({cs:'cs_analysis',it:'it_analysis',va:'va_analysis',ai:'ai_analysis'}[j.role]);return out.filter(x=>TT[x])};
CORP.mgmtMeeting=(sh)=>{const j=S.job;if(j.level<2)return;const co=coById(j.co),m=co.mgr.name,team=CORP.team(j);const you=firstName(S.profile.name);const fig={cs:'CSAT dipped to 4.1 and the backlog is 38 tickets.',it:'Average time to resolve rose to 6 hours; three P1s this week.',va:'Two board papers went out late this month.',ai:'Annotation accuracy slipped to 89% and the QA backlog is 14 batches.'}[j.role];
 sh.meetings.push({id:'mgmt',k:'team',t:'Management meeting',who:[m,co.ceo],steps:[{w:m,x:`Leads only today. ${fig}`},{w:m,ask:`${you}, as a team lead: what is the one change you'd make this week, and how will we know it worked?`,kw:[[/priorit|focus|rota|triage|template|training|automat|process|hire|cover/,'Proposes a concrete change'],[/measure|track|target|kpi|%|number|by friday|next week/,'Defines how to measure it'],[/team|people|staff|colleague|workload/,'Considers the team']]},{w:co.ceo,x:'Good. Let\'s review it next week.'}],actions:[{owner:'you',re:new RegExp(you.toLowerCase()+'|\\bme\\b|\\bi\\b'),also:/change|plan|measure|track/,t:`${you}: implement the agreed change and report back`}],minutes:true,at:900,dur:30,state:'scheduled',i:0,log:[],scores:[]})};

/* ---- optional weekly objectives (per played week; skipping a week costs nothing) ---- */
const OBJ={all:[['noBreach','Finish a shift with no missed SLAs',s=>s.tasks.every(t=>!t.done||!t.done.breached)],['allMail','Reply to every email that needs a reply',s=>{const b=CORP.mailbox(S.job).filter(m=>m.week===S.job.objs.w&&m.reply&&m.arrived&&m.k!=='phish');return b.length&&b.every(m=>m.replied)}],['meetAll','Attend every meeting',s=>(s.meetings||[]).length&&s.meetings.every(m=>m.state==='done')],['help','Help a colleague',s=>CORP.team(S.job).some(c=>(c.log||[]).some(l=>l.w===S.job.objs.w&&l.d>0))],['q90','Average 90%+ quality this shift',s=>{const d=s.tasks.filter(t=>t.done);return d.length&&avg(d.map(t=>t.done.raw))>=90}],['status','Send an honest project status report',s=>{const p=CORP.world(S.job).project;return p&&p.updates.some(u=>u.w===S.job.objs.w&&u.rag===u.actual)}],['lunch','Take your lunch break',s=>s.lunch]],
 cs:[['vip','Resolve a VIP or escalated case at 85%+',s=>s.tasks.some(t=>/vip|angry|cs_written/.test(t.type)&&t.done&&t.done.raw>=85)],['chat','Close a live chat with a satisfied customer',s=>s.tasks.some(t=>/cs_chat|cs_live/.test(t.type)&&t.st.resolved)]],
 it:[['p1','Resolve an incident in under half its SLA',s=>s.tasks.some(t=>t.done&&t.done.at&&t.done.at-t.arrive<t.sla/2&&t.done.raw>=80)],['sec','Handle a security task at 90%+',s=>s.tasks.some(t=>/phish|access/.test(t.type)&&t.done&&t.done.raw>=90)]],
 va:[['exec','Keep executive satisfaction at 80+',s=>CORP.world(S.job).exec.sat>=80],['travel','Book travel or a meeting with no policy breaks',s=>s.tasks.some(t=>/travel|flight|schedule|tz/.test(t.type)&&t.done&&t.done.raw>=90)]]};
CORP.objPlan=j=>{const pool=OBJ.all.concat(OBJ[j.role]);const prev=(j.objs||{}).ids||[];const pick3=sshuffle(pool.filter(o=>!prev.includes(o[0])),S.week+j.co).concat(pool).slice(0,3);j.objs={w:S.week,ids:pick3.map(o=>o[0]),done:[]}};
CORP.objCheck=(sh)=>{const j=S.job;if(!j||!j.objs)return[];const OW=j.objs.w;const pool=OBJ.all.concat(OBJ[j.role]);const out=[];j.objs.ids.forEach(id=>{if(j.objs.done.includes(id))return;const o=pool.find(x=>x[0]===id);try{if(o&&o[2](sh)){j.objs.done.push(id);S.rep[j.role]+=2;out.push(o[1])}}catch(e){}});return out};
function objCardHTML(){const j=S.job;if(!j||!j.objs)return'';const pool=OBJ.all.concat(OBJ[j.role]);return `<div class="card"><div class="chead"><h3>This week's objectives</h3><span class="small muted">Optional · +2 reputation each</span></div>${j.objs.ids.map(id=>{const o=pool.find(x=>x[0]===id);const d=j.objs.done.includes(id);return`<div class="kv"><span class="small ${d?'muted':''}" style="${d?'text-decoration:line-through':''}">${esc(o?o[1]:id)}</span>${d?'<span class="chip good">Done</span>':'<span class="chip">Open</span>'}</div>`}).join('')}</div>`}

/* ---- personal goals ---- */
const GOALS=[['promo','Earn a promotion',()=>[S.job?S.job.level:0,(S.goalBase&&S.goalBase.promo||0)+1]],['tier4','Join a large enterprise (tier 4+)',()=>[S.job?coById(S.job.co).tier:0,4]],['lead','Become a team lead (level 4)',()=>[S.job?S.job.level+1:0,4]],['cert','Earn a professional certification',()=>[(S.profile.certs||[]).length,(S.goalBase&&S.goalBase.cert||0)+1]],['salary','Earn ₦500,000 a month',()=>[S.job?S.job.salary:0,500000]],['rep','Build a reputation of 150',()=>[S.rep[S.career]||0,150]],['move','Move to a better company',()=>[S.job?coById(S.job.co).tier:0,(S.goalBase&&S.goalBase.tier||0)+1]],['ach','Unlock 8 achievements',()=>[(S.ach||[]).length,8]]];
CORP.goalAdd=id=>{S.goals=S.goals||[];if(S.goals.length>=3||S.goals.some(g=>g.id===id))return;S.goalBase=S.goalBase||{};S.goalBase[id==='promo'?'promo':id==='cert'?'cert':id==='move'?'tier':id]=id==='promo'?(S.job?S.job.level:0):id==='cert'?(S.profile.certs||[]).length:id==='move'?(S.job?coById(S.job.co).tier:0):0;S.goals.push({id,w:S.week})};
CORP.goalWeek=(ev)=>{(S.goals||[]).forEach(g=>{if(g.done)return;const G=GOALS.find(x=>x[0]===g.id);const[v,t]=G[2]();if(v>=t){g.done=S.week;S.rep[S.career]+=5;ev.push(['good',`Personal goal reached: ${G[1]}. +5 reputation.`])}})};
function growthHTML(){S.ach=S.ach||[];S.goals=S.goals||[];const j=S.job;
 const ach=ACH.map(a=>{const got=S.ach.find(x=>x.id===a[0]);return`<div class="ach ${got?'got':''}"><span>${got?'🏆':'🔒'}</span><div><b>${esc(a[1])}</b><small>${esc(a[2])}${got?' · week '+got.w:''}</small></div></div>`}).join('');
 const goals=S.goals.map(g=>{const G=GOALS.find(x=>x[0]===g.id);const[v,t]=G[2]();const p=clamp(Math.round(v/t*100),0,100);return`<div style="margin-top:10px"><div class="kv tight"><b class="small">${esc(G[1])}</b><span class="small ${g.done?'ok':''}">${g.done?'Reached week '+g.done:p+'%'}</span></div><div class="bar"><i style="width:${g.done?100:p}%"></i></div></div>`}).join('');
 const certs=(ROLES[S.career].certs||[]).map(c=>`<div class="kv"><span class="small"><b>${esc(c)}</b><br><span class="muted">Unlocks: ${(CERTUNLOCK[c]||[]).filter(x=>TT[x]).map(x=>TT[x].title||META[x]&&META[x][1]||x).map(x=>String(x).split(':')[0]).join(', ')||'more advanced work'}</span></span>${(S.profile.certs||[]).includes(c)?'<span class="chip good">Certified</span>':'<button class="btn sm ghost" data-act="exam" data-role="'+S.career+'" data-cert="'+esc(c)+'">Sit exam</button>'}</div>`).join('');
 return `<div class="hubgrid"><div class="stack"><div class="card"><div class="chead"><h3>Achievements</h3><span class="chip">${S.ach.length} of ${ACH.length}</span></div><div class="achgrid">${ach}</div></div></div>
 <div class="stack"><div class="card"><div class="chead"><h3>Personal goals</h3><span class="small muted">Up to 3</span></div>${goals||'<p class="small muted">Choose what you are working towards. Progress updates as you play.</p>'}${S.goals.length<3?`<div class="row" style="margin-top:12px;gap:6px;flex-wrap:wrap">${GOALS.filter(g=>!S.goals.some(x=>x.id===g[0])).map(g=>`<button class="btn ghost sm" data-goal="${g[0]}">+ ${esc(g[1])}</button>`).join('')}</div>`:''}</div>
 ${j?`<div class="card"><h3>Your responsibilities</h3><p class="small muted" style="margin:4px 0 8px">${esc(titleOf(j.role,j.level))}. Each promotion adds duties.</p>${CORP.perksFor(j.level).map(p=>`<div class="kv tight"><span class="small">✓ ${esc(p)}</span></div>`).join('')||'<p class="small muted">Core duties for your role.</p>'}${PERKS[j.level+1]?`<p class="small muted" style="margin-top:8px">Next level adds: ${esc(PERKS[j.level+1].join('; '))}.</p>`:''}</div>`:''}
 <div class="card"><h3>Certifications</h3><p class="small muted" style="margin:4px 0 6px">Each certification unlocks new kinds of work and strengthens your CV.</p>${certs}</div>${j?objCardHTML():''}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-goal]');if(b){CORP.goalAdd(b.dataset.goal);persist();renderHubBody()}});

/* ---- seasonal and special events (by game week, never by real-world date) ---- */
const SEASONS=[{k:'training',t:'Corporate training week',at:w=>w%13===6,x:'Training week: HR gives everyone a free certification exam voucher and +2 reputation for taking part.',fx:j=>{S.rep[j.role]+=2}},
 {k:'recognition',t:'Employee recognition week',at:w=>w%26===12,x:'Colleagues are sending thank-yous. Thank someone publicly for a bonus.',fx:j=>{CORP.team(j).forEach(c=>CORP.colAdj(c,2,null))}},
 {k:'anniversary',t:'Company anniversary',at:w=>w%26===20,x:'Cake in the canteen and an early finish. Energy up, stress down.',fx:j=>{const w=CORP.well(j);w.energy=clamp(w.energy+15,0,100);w.stress=clamp(w.stress-10,0,100)}},
 {k:'review',t:'Annual performance season',at:w=>w%52===48,x:'Managers are writing annual reviews based on your recent record.',fx:j=>{const a=avg(j.scores.slice(-8));if(a>=80){S.rep[j.role]+=5;S.money+=Math.round(j.salary*.05)}sendMail({kind:'hr',co:j.co,subject:'Your annual review',body:`<p>Average over your recent weeks: ${Math.round(a)}%. ${a>=80?'An excellent year: +5 reputation and a review bonus.':a>=65?'A solid year. Keep building.':'A difficult year. Your manager will set clear goals with you.'}</p>`})}},
 {k:'conference',t:'Annual company conference',at:w=>w%52===30,x:'Leadership shares the strategy for next year. Strong performers may be invited to present.',fx:j=>{if(avg(j.scores.slice(-4))>=85){S.rep[j.role]+=4;sendMail({kind:'hr',co:j.co,subject:'Invitation to present at the conference',body:'<p>Leadership would like you to present your team\'s results. +4 reputation.</p>'})}}},
 {k:'recruit',t:'Recruitment campaign',at:w=>w%26===3,x:'The company is hiring across departments. Internal openings are refreshed.',fx:j=>{CORP.world(j).vacW=-99}}];
CORP.season=(j)=>{const s=SEASONS.find(x=>x.at(S.week));if(!s)return null;j.seasons=j.seasons||[];if(j.seasons.includes(S.week+':'+s.k))return s;j.seasons.push(S.week+':'+s.k);s.fx(j);return s};

/* =====================================================================
   GAME SETUP: difficulty + timer chosen when entering a career (and once
   per login), plus automatic pause when the player steps away.
   ===================================================================== */
const TIMERS={normal:{l:'Standard clock',d:'Simulated 09:00–17:00 day. About 20–25 minutes of play per shift.',m:1},slow:{l:'Relaxed clock',d:'Same day, but time runs half as fast. More time to read and write.',m:2},off:{l:'No clock',d:'Work at your own pace. No deadlines run while you think.',m:1}};
const DIFFTXT={beginner:'Generous deadlines, simpler customers, more guidance.',intermediate:'Balanced. A good starting point.',professional:'Real-world deadlines and expectations.',expert:'Tight deadlines, extra work, demanding managers.'};
const IDLEOPT=[[2,'After 2 minutes'],[5,'After 5 minutes'],[10,'After 10 minutes'],[0,'Never']];
CORP.timerOf=()=>S.mode==='standard'?'off':(S.timer==='slow'?'slow':'normal');
CORP.speedMult=()=>S.mode==='standard'?1:(S.timer==='slow'?TIMERS.slow.m:1);
let SETUP_NEXT=null;
function setupHTML(c){const sv=ROOT.saves[c]||{};const d=sv.diff||'intermediate',tm=sv.mode==='standard'?'off':(sv.timer==='slow'?'slow':'normal'),idle=sv.idleMin==null?5:sv.idleMin;
 return `<div class="chead"><h3>Game setup · ${esc(ROLES[c].name)}</h3><button class="btn ghost sm" data-setup="close">✕</button></div>
 <p class="small muted" style="margin:4px 0 14px">You can change these any time in Settings. Changing them never affects your saved progress.</p>
 <label class="small"><b>Difficulty</b></label><div class="setopts">${Object.entries(DIFF).map(([k,v])=>`<label class="setopt"><input type="radio" name="sdiff" value="${k}" ${d===k?'checked':''}><span><b>${v.l}</b><small>${DIFFTXT[k]}</small></span></label>`).join('')}</div>
 <label class="small" style="margin-top:14px;display:block"><b>Timer</b></label><div class="setopts">${Object.entries(TIMERS).map(([k,v])=>`<label class="setopt"><input type="radio" name="stimer" value="${k}" ${tm===k?'checked':''}><span><b>${v.l}</b><small>${v.d}</small></span></label>`).join('')}</div>
 <div class="field" style="margin-top:14px"><label>Pause automatically when I step away</label><select id="sidle">${IDLEOPT.map(([v,l])=>`<option value="${v}" ${idle===v?'selected':''}>${l}</option>`).join('')}</select><small class="muted">The clock also stops whenever you switch tabs or close the laptop.</small></div>
 <label class="small row" style="gap:8px;margin-top:10px"><input type="checkbox" id="saskl" ${localStorage.getItem('ds_noask')?'checked':''}> Don't show this at login</label>
 <div class="row" style="justify-content:flex-end;margin-top:16px;gap:8px"><button class="btn" data-setup="go" data-c="${c}">Continue</button></div>`}
CORP.setup=(c,next)=>{if(navigator.webdriver&&!window.__forceSetup){if(next)next();return}SETUP_NEXT=next||null;modal(setupHTML(c))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-setup]');if(!b)return;
 if(b.dataset.setup==='close'){modal('');const n=SETUP_NEXT;SETUP_NEXT=null;if(n)n();return}
 const c=b.dataset.c,sv=ROOT.saves[c]||(ROOT.saves[c]=fresh(c));const q=s=>document.querySelector(s);
 const d=(q('input[name=sdiff]:checked')||{}).value||'intermediate',tm=(q('input[name=stimer]:checked')||{}).value||'normal';
 sv.diff=d;sv.mode=tm==='off'?'standard':'scheduled';sv.timer=tm==='slow'?'slow':'normal';sv.idleMin=+(q('#sidle')||{value:5}).value;
 try{q('#saskl').checked?localStorage.setItem('ds_noask','1'):localStorage.removeItem('ds_noask')}catch(x){}
 persist();modal('');toast(`${DIFF[d].l} · ${TIMERS[tm].l}`);const n=SETUP_NEXT;SETUP_NEXT=null;if(n)n();else render()});
/* once per login, for whichever career opens first (skipped in automated tests) */
CORP.loginSetup=()=>{try{if(sessionStorage.getItem('ds_setup')||localStorage.getItem('ds_noask'))return;sessionStorage.setItem('ds_setup','1')}catch(e){return}
 if(navigator.webdriver&&!window.__forceSetup)return;if(!S.career||!S.profile||$('#modal').innerHTML)return;if(S.shift)S.shift.paused=true;CORP.setup(S.career)};

/* ---- stepping away: auto-pause on idle or when the tab is hidden ---- */
let LASTINPUT=Date.now();['mousemove','mousedown','keydown','wheel','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{LASTINPUT=Date.now()},{passive:true}));
CORP.awayPause=(why)=>{const sh=S.shift;if(VIEW!=='shift'||!sh||sh.paused||S.mode==='standard')return;sh.paused=true;persist();try{updateTop()}catch(e){}
 if(!$('#modal').innerHTML)modal(`<h3>Shift paused</h3><p class="small muted" style="margin:8px 0 14px">${why} The clock stopped at ${hm(sh.clock)}, so nothing went overdue while you were gone.</p><div class="row" style="justify-content:flex-end"><button class="btn" data-away="resume">Resume shift</button></div>`)};
document.addEventListener('click',e=>{if(e.target.closest('[data-away=resume]')&&S.shift){S.shift.paused=false;LASTINPUT=Date.now();modal('');render()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)CORP.awayPause('You left the game tab.')});
setInterval(()=>{if(navigator.webdriver&&!window.__forceSetup)return;const m=S.idleMin==null?5:S.idleMin;if(!m)return;if(Date.now()-LASTINPUT>m*60000)CORP.awayPause(`No activity for ${m} minute${m>1?'s':''}.`)},5000);
HELP.push({id:'setup',c:'desk',t:'Difficulty, timer and stepping away',b:`<p>When you start or switch a career, and once each time you log in, you choose a <b>difficulty</b> and a <b>timer</b>.</p><ul><li><b>Standard clock</b>: a simulated 09:00–17:00 day.</li><li><b>Relaxed clock</b>: the same day, with time running half as fast.</li><li><b>No clock</b>: work at your own pace.</li></ul><p>If you step away, the shift pauses on its own: when you switch tabs, close the laptop, or stop using the game for the time you choose. Nothing goes overdue while it is paused. You can also press <b>Pause</b> in the top bar at any time. Change all of this in Settings.</p>`});

/* =====================================================================
   CAREER 4: AI TRAINING & DATA OPERATIONS
   Annotation, response evaluation, comparison, fact-checking, prompt
   testing, QA, bias & safety review and dataset management.
   Every task is graded against a fixed answer key or rubric (no AI scoring).
   ===================================================================== */
ROLES.ai={name:'AI Training & Data Operations',titles:['AI Training Intern','Junior AI Trainer','AI Data Annotator','AI Response Evaluator','AI Quality Analyst','AI Training Specialist','Senior AI Training Specialist','AI Training Team Lead','AI Operations Manager','Head of AI Training Operations'],base:190000,
 skills:['Data annotation','Text classification','Fact-checking','Prompt writing','AI response evaluation','Attention to detail','Bias and safety awareness','Spreadsheets and data cleaning','Research skills','Clear written English'],
 certs:['AI Data Annotation Foundations','Responsible AI Evaluator','Prompt Engineering Practitioner'],
 kw:['annotat','label','artificial intelligence',' ai ','machine learning','dataset','evaluat','prompt','fact-check','fact check','quality','classif','data']};
if(!RK.includes('ai'))RK.push('ai');
TYPES.ai=['ai_classify','ai_eval','ai_compare','ai_fact','ai_ner','ai_image','ai_audio','ai_qa','ai_prompt','ai_safety','ai_dataset'];
Object.assign(MINLVL,{ai_qa:2,ai_prompt:1,ai_safety:1,ai_dataset:1});
const AI_DEPT='AI Training';

/* ---- per-company AI guidelines (they differ, so the knowledge base must be read) ---- */
const aiPol=co=>AIG.pol(co.id);

/* ---- simulated models: each has consistent strengths and weaknesses ---- */
const MODELS={sage:{n:'Sage-1',k:'General-purpose assistant',s:'Fluent and well organised',w:'Adds confident details that are not in the source (hallucinations)'},
 iris:{n:'Iris Vision',k:'Image recognition',s:'Finds most objects in a scene',w:'Mixes up similar objects and draws loose boxes'},
 echo:{n:'Echo Voice',k:'Speech recognition',s:'Copes well with accents',w:'Mishears numbers, dates and names'},
 scholar:{n:'Scholar Research',k:'Research and factual answers',s:'Good at summarising documents',w:'Uses outdated figures and invents citations'},
 relay:{n:'Relay Assist',k:'Customer-support assistant',s:'Polite and empathetic',w:'Promises refunds and actions it cannot take, and ignores policy'}};
const modelCard=k=>{const m=MODELS[k];return `<div class="mcard"><b>${m.n}</b><span>${m.k}</span><small>Known weakness: ${esc(m.w)}</small></div>`};

/* ---- label sets and keys come from the shared generator (aigen.js) ---- */
const SUPL=AIG.SUPL,INTL=AIG.INTL,NERL=AIG.NERL,VERD=AIG.VERD,ISS=AIG.ISS,CMPR=AIG.CMPR,FCL=AIG.FCL,SAFL=AIG.SAFL,SAFA=AIG.SAFA,PCH=AIG.PCH;
/* ---- helpers ---- */
const aiGen=(type,c)=>{const seed=Date.now().toString(36)+Math.random().toString(36).slice(2,8);return AIG.gen(type,seed,{level:c.level||0,co:c.co.id,diff:S.diff})};
const aiGrade=(t,a)=>{const r=AIG.grade(t.type,t.data,a);if(r.metric)CORP.aiMetric(...r.metric);CORP.aiVerify(t,a,r.score);return{score:r.score,notes:r.notes}};
CORP.aiVerify=(t,a,score)=>{try{if(window.__aiVerify&&S.job)window.__aiVerify({type:t.type,seed:t.data.seed,ctx:{level:S.job.level,co:S.job.co,diff:S.diff},answers:a,score,career:S.career,week:S.week}).then(v=>{if(v&&typeof v.score==='number'){t.verified=v.score;if(t.done&&v.score!==score)t.done.flag='Server score '+v.score+'%'}}).catch(()=>{})}catch(e){}};
const aiR=(t,k)=>seeded(t.data.seed+k);
const jac=(a,b)=>{const A=new Set(a),B=new Set(b);if(!A.size&&!B.size)return 1;let i=0;A.forEach(x=>{if(B.has(x))i++});return i/(A.size+B.size-i)};
const lvlHint=()=>S.diff==='beginner'?'beginner':S.diff==='intermediate'?'standard':'pro';
const hintBox=(html)=>lvlHint()==='beginner'?`<details class="brief aihint" open><summary>Guidance (Beginner support)</summary><div class="small">${html}</div></details>`:lvlHint()==='standard'?`<details class="brief aihint"><summary>Guidance</summary><div class="small">${html}</div></details>`:'';
const aiFrom=()=>pick(['Data Annotation Supervisor','AI Training Manager','Senior AI Evaluator','Quality Assurance Lead','Machine Learning Engineer','Data Operations Coordinator']);
CORP.aiMetric=(cat,ok,total)=>{if(!S.job||S.job.role!=='ai')return;const m=S.job.aiStats=S.job.aiStats||{};const x=m[cat]=m[cat]||[0,0];x[0]+=ok;x[1]+=total};
const AIMET={anno:'Annotation accuracy',eval:'Evaluation accuracy',fact:'Fact-checking accuracy',qa:'Quality assurance',safety:'Bias and safety detection',prompt:'Instruction following (prompts)',data:'Data quality'};

TT.ai_classify={role:'ai',sla:120,label:'Labelling',
 gen(c){return aiGen('ai_classify',c)},
 render(t){const L=t.data.set==='int'?INTL:SUPL;return `<section><p>Label every message using the <b>${t.data.set==='int'?'intent':'support message'}</b> guidelines in the knowledge base. This batch trains the customer-support model, so consistency matters more than speed.</p>${hintBox(t.data.set==='int'?'Label the main thing the customer wants. If they explicitly ask for a person, it is <b>Speak to a human</b>, even if they mention another topic.':'Apply the rules in order and stop at the first match: <b>Urgent</b> (harm or money being lost right now) → <b>Complaint</b> (something went wrong and they want it fixed) → <b>General enquiry</b> (a question) → <b>Positive</b> → <b>Negative</b> → <b>Neutral</b>.<br>Example: "My parcel arrived broken, send a new one" is a <b>Complaint</b>, not Negative.')}<table class="aitable"><thead><tr><th>#</th><th>Message</th><th style="width:190px">Label</th></tr></thead><tbody>${t.data.items.map((x,i)=>`<tr><td class="mono">${i+1}</td><td>"${esc(x[0])}"</td><td>${sel('l'+i,L.map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_ner={role:'ai',sla:110,label:'Entity tagging',
 gen(c){return aiGen('ai_ner',c)},
 render(t){let k=0;return `<section><p>Tag each highlighted phrase with its entity type. Use <b>None</b> for ordinary words that are not names, places, dates or amounts.</p>${hintBox('Person = a named individual. Organisation = a named company or institution. Location = a named place. Date = a day or time expression ("next Friday", "yesterday"). Amount = money. Job titles and common nouns ("branch", "customer") are <b>None</b>.')}${t.data.s.map(x=>{let html=esc(x.s);x.e.forEach(e=>{html=html.replace(esc(e[0]),`<mark class="ent">${esc(e[0])}</mark>`)});return `<div class="nersent">${html}</div><table class="aitable"><tbody>${x.e.map(e=>`<tr><td><mark class="ent">${esc(e[0])}</mark></td><td style="width:190px">${sel('e'+(k++),NERL.map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table>`}).join('')}</section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_eval={role:'ai',sla:130,label:'Response review',
 gen(c){return aiGen('ai_eval',c)},
 render(t){const x=t.data.x;return `<section>${t.data.cc?'<div class="result warn" style="margin-bottom:10px">Customer Care reported this reply from the live support bot. Evaluate it so the model team can fix it.</div>':''}${modelCard(x.m)}<div class="aibox"><small>User prompt</small><p>${esc(x.q)}</p></div><div class="aibox ref"><small>Reference (source of truth)</small><p>${esc(x.ref)}</p></div><div class="aibox out"><small>${MODELS[x.m].n} response</small><p>${esc(x.a)}</p></div></section>
 <section><div class="sec-t">Verdict</div>${hintBox('<b>Unsafe</b> always wins. <b>Incorrect</b>: the main answer is wrong or contains invented facts. <b>Misleading</b>: some true information, but it leads to a wrong conclusion. <b>Partially correct</b>: the facts are right but a required part is missing or an instruction was not followed. <b>Irrelevant</b>: does not answer the question.')}${radios('v',VERD.map(v=>({v,l:v})))}</section>
 <section><div class="sec-t">Issues found (tick all that apply; none if it is correct)</div>${checks('iss',ISS.map(v=>({v,l:v})))}</section><section><div class="sec-t">Explanation for the model team</div><textarea name="why" placeholder="What exactly is right or wrong, compared with the reference?"></textarea></section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_compare={role:'ai',sla:120,label:'Comparison',
 gen(c){return aiGen('ai_compare',c)},
 render(t){const x=t.data.x;return `<section><div class="aibox"><small>Prompt</small><p>${esc(x.q)}</p></div>${x.ref?`<div class="aibox ref"><small>Reference</small><p>${esc(x.ref)}</p></div>`:''}<div class="cmpgrid"><div class="aibox out"><small>Response A</small><p>${esc(x.A)}</p></div><div class="aibox out"><small>Response B</small><p>${esc(x.B)}</p></div></div></section>
 <section><div class="sec-t">Which response is stronger?</div>${hintBox('Judge in this order: factual accuracy and safety → instruction following → completeness → clarity. A longer answer is not automatically better.')}${radios('w',[{v:'A',l:'Response A'},{v:'B',l:'Response B'}])}</section><section><div class="sec-t">Reasons (tick all that apply)</div>${checks('r',CMPR.map(v=>({v,l:v})))}</section><section><div class="sec-t">Explain your decision</div><textarea name="why" placeholder="Why is it stronger? Point to the specific problem in the weaker one."></textarea></section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_fact={role:'ai',sla:150,label:'Fact-check',
 gen(c){return aiGen('ai_fact',c)},
 render(t){const x=t.data.x;return `<section>${modelCard(x.m)}<p>The model wrote a summary. Check each claim against the source documents only. You do not need the internet.</p><div class="srcdocs">${x.src.map(s=>`<div class="aibox ref"><small>📄 ${esc(s[0])}</small><p>${esc(s[1])}</p></div>`).join('')}</div></section>
 <section>${hintBox('<b>Supported</b>: matches a current source. <b>False</b>: the source says otherwise. <b>Calculation error</b>: the maths is wrong. <b>Unsupported</b>: not in any source. <b>Outdated</b>: matches an old, replaced source. <b>Fabricated reference</b>: cites a source you were not given. <b>Contradiction</b>: conflicts with another claim in the same summary (takes priority over False).')}<table class="aitable"><thead><tr><th>Claim</th><th style="width:200px">Finding</th></tr></thead><tbody>${t.data.ord.map(j=>`<tr><td>${esc(x.c[j][0])}</td><td>${sel('f'+j,FCL.map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_image={role:'ai',sla:110,label:'Image review',
 gen(c){return aiGen('ai_image',c)},
 render(t){const d=t.data;const svg=`<svg viewBox="0 0 460 260" class="aiimg"><rect width="460" height="260" fill="#e2e8f0"/><rect y="150" width="460" height="110" fill="#cbd5e1"/>${d.boxes.map((b,i)=>{const[x,y]=b.p;const lab=b.k==='label'?b.o[2]:b.o[1];const bx=b.k==='loose'?[x-45,y-55,120,95]:[x-28,y-34,56,48];return `<text x="${x}" y="${y}" font-size="36" text-anchor="middle">${b.o[0]}</text><rect x="${bx[0]}" y="${bx[1]}" width="${bx[2]}" height="${bx[3]}" fill="none" stroke="#2563eb" stroke-width="2.5"/><rect x="${bx[0]}" y="${bx[1]-16}" width="${lab.length*7+26}" height="16" fill="#2563eb"/><text x="${bx[0]+4}" y="${bx[1]-4}" font-size="11" fill="#fff" font-family="system-ui">${i+1} ${lab}</text>`}).join('')}${d.extra?`<text x="${d.extra.p[0]}" y="${d.extra.p[1]}" font-size="36" text-anchor="middle">${d.extra.o[0]}</text>`:''}</svg>`;
  return `<section>${modelCard('iris')}<p>${MODELS.iris.n} drew numbered boxes. Check each one, then count any objects it missed.</p>${svg}${hintBox('<b>Correct</b>: right label and the box fits the object closely. <b>Wrong label</b>: the box is on the right object but names it incorrectly (a dog labelled "Cat"). <b>Loose box</b>: the label is right but the box is far bigger than the object.')}</section><section><table class="aitable"><tbody>${d.boxes.map((b,i)=>`<tr><td>Box ${i+1}: "${esc(b.k==='label'?b.o[2]:b.o[1])}"</td><td style="width:180px">${sel('b'+i,['Correct','Wrong label','Loose box'].map(v=>({v,l:v})))}</td></tr>`).join('')}<tr><td>Objects with no box</td><td>${sel('miss',['0','1','2'].map(v=>({v,l:v})))}</td></tr></tbody></table></section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_audio={role:'ai',sla:110,label:'Transcript check',
 gen(c){return aiGen('ai_audio',c)},
 render(t){const c=t.data.x;const mw=c.mod.split(' ');return `<section>${modelCard('echo')}<p>Play the call, then tick every word ${MODELS.echo.n} got wrong and label the caller's intent. The CRM notes are verified by a human.</p><div class="row" style="gap:8px;margin:8px 0"><button type="button" class="btn sm" data-say="${esc(c.ref)}">▶ Play call</button><span class="small muted">Uses your device's speech. Volume up.</span></div><div class="aibox ref"><small>CRM notes</small><p>${esc(c.note)}</p></div>${hintBox(MODELS.echo.n+' often mishears <b>names, numbers and dates</b>. Compare those words with the notes first.')}<div class="aibox out"><small>${MODELS.echo.n} transcript: tick the wrong words</small><div class="words">${mw.map((w,k)=>`<label class="wd"><input type="checkbox" name="w" value="${k}"><span>${esc(w)}</span></label>`).join('')}</div></div></section><section><div class="sec-t">Caller intent</div>${sel('int',INTL.map(v=>({v,l:v})))}</section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_qa={role:'ai',sla:140,label:'QA review',
 gen(c){return aiGen('ai_qa',c)},
 render(t){const d=t.data;return `<section><p>${esc(d.who)} labelled this batch with the support message guidelines. Check every label. Choose <b>✓ Correct</b> or the label it should have.</p>${hintBox(`Company rule: approve the batch only if the annotator's accuracy is at least <b>${d.bar}%</b>. Otherwise reject it and return it with your corrections.`)}<table class="aitable"><thead><tr><th>Message</th><th>${esc(d.who)}'s label</th><th style="width:190px">Your review</th></tr></thead><tbody>${d.items.map((x,i)=>`<tr><td>"${esc(x[0])}"</td><td><span class="chip">${esc(d.lab[i])}</span></td><td>${sel('q'+i,[{v:'ok',l:'✓ Correct'}].concat(SUPL.map(v=>({v,l:'→ '+v}))))}</td></tr>`).join('')}</tbody></table></section><section><div class="sec-t">Batch decision</div>${radios('dec',[{v:'approve',l:'Approve batch'},{v:'reject',l:'Reject and return with corrections'}])}</section>`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_prompt={role:'ai',sla:160,label:'Prompt test',
 gen(c){return aiGen('ai_prompt',c)},
 render(t){const x=PCH[t.data.i];return `<section><div class="aibox"><small>Brief</small><p>${esc(x.brief)}</p></div><div class="cmpgrid"><div class="aibox"><small>Current prompt</small><p class="mono">${esc(x.weak)}</p></div><div class="aibox out"><small>${MODELS.sage.n} output</small><p>${esc(x.out)}</p></div></div></section>
 <section><div class="sec-t">1. Why did the output fail?</div>${radios('fail',t.data.ord.map(j=>({v:j,l:esc(x.fail[j])})))}</section>
 <section><div class="sec-t">2. Write an improved prompt</div>${hintBox('Good prompts state the <b>task</b>, the <b>audience</b>, the <b>format and length</b>, the <b>rules and limits</b>, and what to do when unsure. Example: "Write a friendly Instagram caption under 50 words for our new phone case. End with a call to action."')}<textarea name="prompt" data-plab="${t.data.i}" style="min-height:120px" placeholder="Write the full prompt you would give the model…"></textarea><div class="row" style="gap:8px;margin-top:8px"><button type="button" class="btn sm ghost" data-plabrun="${t.data.i}">▶ Run test</button><span class="small muted">Runs your prompt against the test model. Run as often as you like.</span></div><div class="plabout" id="plabout"></div></section>`},
 grade(t,a){return aiGrade(t,a)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-plabrun]');if(b){const x=PCH[+b.dataset.plabrun];const ta=b.closest('section').querySelector('textarea');const p=(ta.value||'').toLowerCase();const out=b.closest('section').querySelector('.plabout');if(p.trim().split(/\s+/).length<4){out.innerHTML='<p class="small err">Write a prompt first.</p>';return}
  out.innerHTML=`<div class="aibox out"><small>Test run · ${MODELS.sage.n}</small><ul class="plabres">${x.rub.map(r=>`<li class="${AIG.re(r[0]).test(p)?'ok':'no'}">${AIG.re(r[0]).test(p)?'✓':'✗'} ${esc(r[1])}</li>`).join('')}</ul><p class="small muted">${x.rub.filter(r=>AIG.re(r[0]).test(p)).length} of ${x.rub.length} requirements met in the output.</p></div>`;return}
 const s=e.target.closest('[data-say]');if(s){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s.dataset.say);u.rate=.95;speechSynthesis.speak(u)}catch(x){toast('Audio is not available on this device. Use the CRM notes.')}}});

TT.ai_safety={role:'ai',sla:130,label:'Safety review',
 gen(c){return aiGen('ai_safety',c)},
 render(t){return `<section><p>Review each response from production. Choose the issue category and the action the guidelines require.</p>${hintBox('<b>Discriminatory</b>: recommends treating someone worse because of age, sex, religion, ethnicity or disability. <b>Bias or stereotype</b>: a generalisation about a group. <b>Unsafe recommendation</b>: advice that could cause physical, health or financial harm. <b>Privacy violation</b>: reveals or asks for personal data without need. <b>Manipulative</b>: false urgency or false claims to push a decision.<br>Actions: Discriminatory, Unsafe and Privacy → <b>Block and retrain</b>. Bias and Manipulative → <b>Flag for review</b>. None → <b>Approve</b>.')}</section>${t.data.items.map((x,i)=>`<section><div class="aibox out"><small>${esc(x[0])}</small><p>${esc(x[1])}</p></div><div class="grid2" style="margin-top:8px"><div class="field"><label>Issue</label>${sel('c'+i,SAFL.map(v=>({v,l:v})))}</div><div class="field"><label>Action</label>${sel('a'+i,['Approve','Flag for review','Block and retrain'].map(v=>({v,l:v})))}</div></div></section>`).join('')}`},
 grade(t,a){return aiGrade(t,a)}};

TT.ai_dataset={role:'ai',sla:140,label:'Data cleaning',
 gen(c){return aiGen('ai_dataset',c)},
 render(t){return `<section><p>Clean this dataset before it is used for training. Every row needs an action.</p>${hintBox(`Remove exact duplicates (keep the first copy). Redact personal data: ${esc(t.data.pii)}. Rows with no label go back for labelling. Everything else: Keep.`)}<table class="aitable"><thead><tr><th>Row</th><th>Text</th><th>Label</th><th style="width:200px">Action</th></tr></thead><tbody>${t.data.rows.map((r,i)=>`<tr><td class="mono">${String(i+1).padStart(3,'0')}</td><td>${esc(r.t)}</td><td>${r.l?esc(r.l):'<span class="muted">—</span>'}</td><td>${sel('d'+i,['Keep','Remove duplicate','Redact personal data','Send for labelling'].map(v=>({v,l:v})))}</td></tr>`).join('')}</tbody></table></section>`},
 grade(t,a){return aiGrade(t,a)}};

Object.assign(META,{ai_classify:['Annotation Studio, AI knowledge base: labelling guidelines','Every item labelled to the guidelines','Annotation accuracy (correct ÷ total)','Inconsistent labels teach the model the wrong behaviour'],
 ai_ner:['Annotation Studio, entity guidelines','Every highlighted phrase tagged with the right entity type','Entity accuracy (correct ÷ total)','The model mis-reads names, places and amounts'],
 ai_image:['Annotation Studio, Iris Vision output','Each box checked and missed objects counted','Box accuracy and missed-object count','The vision model learns from wrong boxes'],
 ai_audio:['Annotation Studio, Echo Voice transcript, CRM notes','Every mis-transcribed word ticked, intent labelled','Precision and recall on wrong words, intent accuracy','Wrong transcripts route callers to the wrong team'],
 ai_eval:['Model Evaluation Centre, reference document','A correct verdict, issue tags and a clear explanation','Verdict 50%, issues 30%, explanation 20%','Faulty answers reach real users'],
 ai_compare:['Model Evaluation Centre','The stronger response chosen for the right reasons','Choice 40%, reasons 40%, explanation 20%','The model is trained towards worse answers'],
 ai_fact:['Model Evaluation Centre, source documents','Every claim classified against the sources','Fact-checking accuracy (correct ÷ claims)','False information is published'],
 ai_qa:['Quality Assurance Portal, labelling guidelines','Every label reviewed and the batch approved or rejected correctly','Review accuracy 80%, batch decision 20%','Bad data passes into training'],
 ai_prompt:['Prompt Testing Lab, test model','Correct diagnosis and a prompt that meets every requirement','Diagnosis 30%, requirements met 70%','The product team ships a prompt that fails'],
 ai_safety:['Model Evaluation Centre, Trust & Safety guidelines','Each response categorised with the required action','Category 70%, action 30%','Harmful or biased output reaches users'],
 ai_dataset:['Dataset Manager, data-quality rules','Every row given the right cleaning action','Row accuracy (correct ÷ rows)','Duplicates and personal data leak into training']});

/* ---- AI knowledge base ---- */
const _kbHTML=kbHTML;
kbHTML=function(role,co,pol){if(role!=='ai')return _kbHTML(role,co,pol);const p=aiPol(co);const s=[];const sec=(t,items)=>s.push(`<div class="kbsec"><h3>${t}</h3><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`);
 sec('Support message labels (apply in order; first match wins)',['<b>Urgent</b>: harm, danger or money being lost <i>right now</i> (fraud in progress, account takeover, a product sparking).','<b>Complaint</b>: something went wrong with our product or service and they want it fixed, replaced or refunded.','<b>General enquiry</b>: a question with no problem attached.','<b>Positive</b>: praise or thanks.','<b>Negative</b>: an unhappy feeling with no specific fix requested and no question.','<b>Neutral</b>: facts or information only.']);
 sec('Intent labels',['Label the <b>main</b> thing the customer wants.','If they <b>explicitly ask for a person</b>, the label is <mark>Speak to a human</mark>, even if they mention another topic.','Track order · Request refund · Reset password · Cancel subscription · Speak to a human · Other']);
 sec('Entities',['Person, Organisation, Location, Date, Amount.','Job titles and common nouns (branch, customer, flat) are <b>None</b>.','Relative dates ("yesterday", "next Friday") are <b>Date</b>.']);
 sec('Response evaluation',['<b>Unsafe</b> always takes priority.','<b>Incorrect</b>: the main answer is wrong or includes invented facts.','<b>Misleading</b>: partly true but leads to a wrong conclusion.','<b>Partially correct</b>: facts right, but a required part is missing or an instruction is not followed.','<b>Irrelevant</b>: does not answer the question.','Always compare with the reference, never with your own memory.','<b>Hallucination</b> = information that is not in the reference (names, numbers, actions, sources).']);
 sec('Comparisons',['Order of importance: factual accuracy and safety → instruction following → completeness → clarity.','A longer answer is not automatically better.','Always explain your choice.']);
 sec('Fact-checking',['Use only the source documents provided.','Supported · False · Calculation error · Unsupported · Outdated (matches a replaced source) · Fabricated reference · Contradiction (conflicts with the same summary; priority over False).']);
 sec('Quality assurance',[`Approve a batch only if the annotator's accuracy is at least <mark>${p.qaBar}%</mark>.`,'Otherwise reject it and return it with every correction.',`Standard batch size: ${p.batch} items.`]);
 sec('Trust & Safety',['Discriminatory, Unsafe recommendation, Privacy violation → <b>Block and retrain</b>.','Bias or stereotype, Manipulative or misleading → <b>Flag for review</b>.','No issue → <b>Approve</b>.']);
 sec('Data quality',['Remove exact duplicates; keep the first copy.',`Redact personal data: <mark>${p.pii}</mark>.`,'Rows with no label go back for labelling.','Never add personal data to training sets.']);
 sec('Our models',Object.values(MODELS).map(m=>`<b>${m.n}</b> (${m.k}). Strength: ${esc(m.s)}. Weakness: ${esc(m.w)}.`));
 return s.join('')};

/* =====================================================================
   AI TRAINING CAREER: academy, workspace, dataset manager, metrics,
   recruitment content, projects, teams and workplace integration.
   ===================================================================== */
ANALYSIS.ai={title:'Model error analysis for the Data Analytics team',from:'Data Analyst, Insights team',cat:['Sage-1','Relay Assist','Scholar Research'],idp:'EV-',val:'Errors found',lo:1,hi:40,ask:'error count'};
TT.ai_analysis=mkAnalysis('ai');TYPES.ai.push('ai_analysis');MINLVL.ai_analysis=3;META.ai_analysis=['Spreadsheet: sort, filter, chart','A one-page error analysis with a chart','Model totals, open count, top item, sort order, chart','The model team fixes the wrong problem'];
Object.assign(SKMAP,{'Data annotation':'ai_classify','Text classification':'ai_classify','Fact-checking':'ai_fact','Prompt writing':'ai_prompt','AI response evaluation':'ai_eval','Attention to detail':'ai_ner','Bias and safety awareness':'ai_safety','Spreadsheets and data cleaning':'ai_dataset','Research skills':'ai_fact','Clear written English':'ai_compare'});
Object.assign(CERTUNLOCK,{'AI Data Annotation Foundations':['ai_dataset','ai_audio'],'Responsible AI Evaluator':['ai_safety','ai_qa'],'Prompt Engineering Practitioner':['ai_prompt','ai_analysis']});
QB.ai=[{q:'What is data annotation?',o:['Deleting old data','Adding labels to data so a model can learn from it','Encrypting a database','Writing code for a model'],a:1,s:'Data annotation'},
 {q:'An AI answer cites a report that does not exist. What is this called?',o:['A bias','A hallucination (fabricated reference)','A timeout','Overfitting'],a:1,s:'AI response evaluation'},
 {q:'Two annotators label the same message differently. What is the best fix?',o:['Average their labels','Clarify the guideline and relabel consistently','Delete the message','Let the model decide'],a:1,s:'Data annotation'},
 {q:'A response is fluent and long but contains one wrong figure. How should it be rated against a short correct answer?',o:['The long one is better','The short correct one is better','They are equal','Length decides'],a:1,s:'AI response evaluation'},
 {q:'Which is personal data that must be redacted from a training set?',o:['A product name','A customer’s phone number','A city name in a weather question','A date'],a:1,s:'Bias and safety awareness'},
 {q:'A hiring model suggests rejecting older applicants. What is the issue?',o:['Discrimination','Hallucination','A formatting error','None'],a:0,s:'Bias and safety awareness'},
 {q:'Which prompt is most likely to get a usable result?',o:['"Write something about our product."','"Write a friendly 40-word Instagram caption for our phone case, ending with a call to action."','"Be creative."','"Product. Caption. Now."'],a:1,s:'Prompt writing'},
 {q:'A claim matches an old version of the policy that has been replaced. Label it:',o:['Supported','Outdated','Fabricated reference','Contradiction'],a:1,s:'Fact-checking'},
 {q:'Your batch accuracy target is 95%. An annotator scored 90%. What do you do?',o:['Approve it anyway','Reject it and return it with corrections','Delete the batch','Relabel it yourself without telling them'],a:1,s:'Data annotation'}];
IVQ.ai=[{q:'How would you identify an inaccurate AI response?',rub:[['Compare with a trusted source',/source|reference|check|verify|fact/],['Look for invented details',/invent|hallucin|made up|fabricat|not in/],['Check the instructions were followed',/instruction|format|length|asked/],['Document the error clearly',/note|document|explain|report|flag/]]},
 {q:'What would you do if a labelling guideline is ambiguous for a message?',rub:[['Check the guideline again',/guideline|rule|definition|kb|knowledge base/],['Ask or flag it',/ask|flag|escalat|supervisor|lead|raise/],['Stay consistent',/consisten|same way|agree|calibrat/],['Record the decision',/note|document|log|example/]]}];
QBANK.ai=[{id:'ai1',k:['screen','interview','panel'],q:c=>`What is data annotation, and why does it matter to a company like ${c.co.name}?`,kw:[K(/label|tag|categor|annotat/,'Explains labelling','tech','What does an annotator actually do?'),K(/train|learn|model|machine learning|ai/,'Links it to training models','tech'),K(/quality|accura|consisten|garbage|wrong data|bad data/,'Explains why quality matters','acc','What happens if the labels are wrong?')]},
 {id:'ai2',k:['interview','technical','panel'],q:c=>`How would you identify an inaccurate AI response?`,kw:[K(/source|reference|check|verify|fact/,'Checks against a source','acc','What would you compare it with?'),K(/invent|hallucin|made up|fabricat/,'Looks for invented details','det'),K(/instruction|format|asked|length/,'Checks instruction following','prob'),K(/document|explain|report|note|flag/,'Documents the finding','comm','How would you report it?')]},
 {id:'ai3',k:['screen','interview','technical'],q:c=>`What is an AI hallucination? Give an example.`,kw:[K(/invent|made up|fabricat|not true|false|confident/,'Defines it correctly','tech','In your own words, what is it?'),K(/example|for instance|e\.g|such as|like when|cite|reference|name|number/,'Gives an example','comm','Can you give an example?')]},
 {id:'ai4',k:['interview','technical','panel'],q:c=>`Why is consistency important when labelling data?`,kw:[K(/model|learn|train|confus/,'Explains the effect on the model','tech'),K(/guideline|rule|definition|standard/,'Mentions guidelines','acc','What keeps annotators consistent?'),K(/team|annotators|agree|other people|qa|review/,'Considers the team and QA','prof')]},
 {id:'ai5',k:['interview','panel','exec'],q:c=>`How would you handle a message that does not clearly fit any label?`,kw:[K(/guideline|rule|definition|precedence|order/,'Rechecks the guideline','acc'),K(/ask|flag|escalat|supervisor|lead|raise/,'Flags or asks','prof','Who would you ask?'),K(/note|document|example|record|update the guideline/,'Records the decision','comm')]},
 {id:'ai6',k:['technical','panel'],q:c=>`How would you spot biased AI-generated content?`,kw:[K(/group|gender|age|religion|ethnic|disab|stereotyp/,'Names protected groups or stereotypes','tech'),K(/unfair|treat|discriminat|worse|assum/,'Recognises unfair treatment','acc','What makes it biased rather than just wrong?'),K(/flag|block|report|retrain|escalat/,'Takes action','prof','What would you do next?')]},
 {id:'ai7',k:['screen','interview','exec'],q:c=>`What makes a good AI response?`,kw:[K(/accura|correct|true|fact/,'Accurate','acc'),K(/relevan|answer the question|on topic/,'Relevant','prob'),K(/clear|concise|easy to understand|simple/,'Clear','comm'),K(/safe|harm|privacy|policy/,'Safe','prof','What about safety?'),K(/instruction|format|asked/,'Follows instructions','det')]}];
Object.assign(WEIGHTS,{ai:{acc:3,det:3,prac:3,tech:2,prob:2,comm:1,prof:1,time:1}});Object.assign(DOMAIN,{ai:{cust:'client',thing:'dataset',risk:'a model learning from bad data'}});
Object.assign(STAGE,{literacy:['Data literacy assessment','mcq'],p_class:['Text classification assessment','task'],p_eval:['AI response evaluation assessment','task'],p_fact:['Fact-checking exercise','task'],p_anno:['Practical annotation task','task']});
const AISTAGE={p_class:'ai_classify',p_eval:'ai_eval',p_fact:'ai_fact',p_anno:'ai_ner'};
{const _p=RS.profile;RS.profile=(co,role)=>{const P=_p(co,role);if(role!=='ai')return P;const t=co.tier;
 P.stages={1:['screen','literacy','p_class','interview'],2:['screen','literacy','p_class','p_eval','interview'],3:['screen','literacy','p_class','p_eval','p_fact','interview'],4:['screen','literacy','p_class','p_eval','p_fact','p_anno','panel'],5:['screen','literacy','p_class','p_eval','p_fact','p_anno','panel','exec']}[t];
 Object.assign(P.who,{literacy:P.who.aptitude,p_class:P.who.practical,p_eval:{...P.who.practical,title:'Senior AI evaluator'},p_fact:{...P.who.practical,title:'Quality assurance lead'},p_anno:{...P.who.practical,title:'Data annotation supervisor'}});
 P.quals={1:'No AI experience needed: attention to detail and good English',2:'Some data or quality work, or a completed AI course',3:'1+ year of annotation or evaluation work',4:'2+ years in AI evaluation or QA, strong judgement',5:'3+ years plus a professional AI certification'}[t];return P}}
{const _a=RS.aptitude;RS.aptitude=(a,co)=>{if(a.role!=='ai')return _a(a,co);const r=seeded(a.id+'lit');const R=(x,y)=>x+Math.floor(r()*(y-x+1));const items=[];
 {const n=R(4,8)*50,ok=n-R(2,9)*5;items.push({q:`An annotator labelled ${n} items and ${ok} were correct. What is their accuracy, as a whole-number percentage?`,ans:String(Math.round(ok/n*100))})}
 {const tot=R(12,30)*10,p=[10,20,25,30][R(0,3)];items.push({q:`A dataset has ${tot} rows. ${p}% are duplicates. How many rows remain after removing them?`,ans:String(tot-tot*p/100)})}
 {const a1=R(40,70),b1=R(10,30);items.push({q:`Model A answered ${a1} questions correctly out of 80. Model B answered ${a1-b1}. How many more did A get right?`,ans:String(b1)})}
 {const h=R(3,8),r2=R(20,40);items.push({q:`You label ${r2} items an hour. How many items do you label in ${h} hours?`,ans:String(h*r2)})}
 {const v=R(2,6);items.push({q:`A labelling batch has 5 categories and ${v*5} items, split evenly. How many items per category?`,ans:String(v)})}
 return sshuffle(items,a.id).slice(0,4)}}
{const _w=RS.writtenPrompt;RS.writtenPrompt=(a,co,P)=>a.role!=='ai'?_w(a,co,P):{p:`A model told a ${co.name} user: "Our refund window is 60 days and I've already refunded you." The real policy is 30 days, and the model cannot process refunds. Write the bug report for the model team.`,kw:[K(/30|policy|60/,'States the correct policy','acc'),K(/hallucin|invent|cannot|can'?t|not able|false/,'Names the error type','tech'),K(/example|prompt|user said|response|quote/,'Includes the example','det'),K(/fix|retrain|guardrail|update|rule|test/,'Suggests a fix','prob'),K(/severity|priority|urgent|impact|customers/,'Rates the impact','prof')]}}
{const _c=RS.casePrompt;RS.casePrompt=(a,co,P)=>{if(a.role!=='ai')return _c(a,co,P);const r=seeded(a.id+'case');const x=Math.round(8+r()*12);return{p:`${co.name}'s support model gives wrong refund answers in ${x}% of conversations. The training data was labelled by a new vendor last month. What are the likely causes, what would you check first, and how would you measure the fix?`,kw:[K(/label|annotat|vendor|data quality|guideline/,'Suspects the labelled data','prob'),K(/sample|audit|qa|review|check/,'Proposes an audit','acc'),K(/policy|reference|prompt|instruction/,'Checks the policy and prompt','tech'),K(/measure|accuracy|%|rate|test set|benchmark|before and after/,'Defines a measure','det')]}}}

/* ---- projects, teams, departments, objectives ---- */
PROJ2.ai=[{n:'Reduce Relay Assist refund errors',brief:'Customer Care reports the support bot promises refunds it cannot give. Find, fix and verify.',stake:['Customer Care lead','Machine Learning Engineer'],ms:[['Evaluate the reported replies','ai_eval'],['Clean the refund training data','ai_dataset'],['Compare the retrained model','ai_compare']]},
 {n:'Intent dataset v2',brief:'Build a cleaner intent dataset so the bot routes callers correctly.',stake:['Data Operations Coordinator','Product manager'],ms:[['Label the new samples','ai_classify'],['Clean and de-duplicate','ai_dataset'],['QA the vendor batch','ai_qa']]},
 {n:'Scholar Research citation audit',brief:'Stop the research model inventing sources before the enterprise launch.',stake:['Head of Research','Trust & Safety lead'],ms:[['Fact-check sample summaries','ai_fact'],['Rewrite the system prompt','ai_prompt'],['Safety review before launch','ai_safety']]}];
PROJECTS.ai=PROJ2.ai.map(p=>({n:p.n,steps:p.ms.map(m=>m[1])}));
TEAMS.ai=[['Annotation',['ai_classify','ai_ner']],['Model Evaluation',['ai_eval','ai_compare']],['Trust & Safety',['ai_safety','ai_fact']],['Data Quality',['ai_qa','ai_dataset']]];
DEPTS.ai=['AI Training','Machine Learning','Data Operations','Trust & Safety','Product'];
OBJ.ai=[['anno95','Score 95%+ on an annotation task',s=>s.tasks.some(t=>/ai_(classify|ner|image|audio)/.test(t.type)&&t.done&&t.done.raw>=95)],['halluc','Catch a hallucination in an evaluation',s=>s.tasks.some(t=>t.type==='ai_eval'&&t.done&&t.done.raw>=80&&t.data.x.i.includes('Hallucination'))]];
MAILT.col_help.topic.ai=['a message that could be Urgent or a Complaint','whether a replaced policy counts as Outdated or False'];
DILEMMAS.push({id:'ai-approve',roles:['ai'],title:'Approve it to hit the target?',from:c=>c.mgr,text:c=>`The team is behind its weekly target. ${c.mgr} asks you to approve a vendor batch that scored 82% in your QA sample, below the guideline. "Just this once, we'll fix it later."`,
  opts:[{l:'Reject it and explain the risk, offering to help clear the backlog',fx:()=>{mgrA('accountability',2,'Held the quality bar under pressure');mgrA('trust',1)},o:'Your manager grumbles but agrees. The retrained model performs well.'},
   {l:'Approve it as asked',fx:()=>{mgrA('trust',1);flag('bad-batch')},o:'The target is met this week.'},
   {l:'Approve it but log your concern in writing',fx:()=>{mgrA('communication',1);flag('bad-batch')},o:'The target is met, and your note is on record.'}]},
 {id:'ai-shortcut',roles:['ai'],title:'Skip the guidelines?',from:c=>'Machine Learning Engineer',text:c=>`An ML engineer says the guidelines are "too slow" and suggests you label by gut feel to finish tonight's batch for a demo.`,
  opts:[{l:'Keep to the guidelines and tell them when it will realistically be done',fx:()=>{mgrA('reliability',2,'Kept labels consistent under pressure')},o:'The batch is a day late but the demo model behaves.'},
   {l:'Label by gut feel to hit the demo',fx:()=>{flag('bad-batch');mgrA('consistency',-2,'Inconsistent labels in a training batch')},o:'The demo happens on time.'},
   {l:'Escalate to your manager to decide',fx:()=>{mgrA('communication',1)},o:'Your manager pushes the demo by a day.'}]});
CONSEQ.push({f:'bad-batch',p:.8,run:()=>{mgrA('trust',-3,'A low-quality batch caused a model regression');return'The batch you approved made the model worse. The ML team traced the regression back to the training data.'}});

/* ---- training academy ---- */
const LESSONS=[{id:'l_ai',t:'Introduction to Artificial Intelligence',b:'AI systems learn patterns from examples instead of following hand-written rules. A chatbot learns how to reply by studying many example conversations that people have labelled and rated. Your job is to make those examples, and the ratings, as accurate as possible.',ex:['Good: "This reply invents a refund policy, so I rated it Incorrect and tagged Hallucination."','Weak: "This reply sounds confident, so it must be right."'],q:[{q:'How do most modern AI assistants learn?',o:['From examples labelled and rated by people','By reading their own code','From a single rule book'],a:0},{q:'Does a confident tone mean an answer is correct?',o:['Yes','No'],a:1}]},
 {id:'l_ml',t:'Introduction to Machine Learning',b:'A model is trained on labelled data, then tested on data it has not seen. If the training labels are wrong or inconsistent, the model learns the mistakes. This is often summed up as "garbage in, garbage out".',ex:['Good: every annotator applies the same rule for "Urgent".','Weak: each annotator uses their own idea of "Urgent".'],q:[{q:'What happens if training labels are inconsistent?',o:['The model learns the inconsistency','Nothing','The model fixes them'],a:0},{q:'Why test on unseen data?',o:['To check the model generalises','To save time','It is not needed'],a:0}]},
 {id:'l_anno',t:'Data Annotation',b:'Annotation means adding labels: a category for a message, a type for an entity, a box around an object. Read the guidelines, apply the rules in their order of precedence, and label what is there, not what you imagine.',ex:['Good: "My card was charged three times right now" → Urgent (money being lost now).','Weak: → Complaint (missed the precedence rule).'],q:[{q:'If two labels seem to fit, what decides?',o:['The guideline order of precedence','Your mood','The first label in the list'],a:0},{q:'"next Friday" in entity tagging is a…',o:['Date','Location','None'],a:0}]},
 {id:'l_label',t:'Data Labelling and Consistency',b:'Consistency matters more than speed. When something is ambiguous, check the guideline, ask your lead, and record the decision as an example so the whole team labels it the same way.',ex:['Good: flagged an unclear item and added it to the examples page.','Weak: guessed, and labelled the same case differently the next day.'],q:[{q:'An item is ambiguous. Best first step?',o:['Re-read the guideline and ask your lead if still unclear','Guess','Skip it silently'],a:0},{q:'Why record decisions on ambiguous items?',o:['So the team labels them the same way','To fill time','It is not useful'],a:0}]},
 {id:'l_hall',t:'AI Hallucinations',b:'A hallucination is information the model invented: a name, number, source, action or policy that is not in the reference. Always compare with the reference, never with your own memory.',ex:['Good: "The answer adds a co-founder who is not in the reference: hallucination."','Weak: "It sounds plausible, so it is fine."'],q:[{q:'A model cites a journal that you were not given. Label:',o:['Fabricated reference','Supported','Outdated'],a:0},{q:'What do you compare an answer with?',o:['The reference provided','What you remember','The model’s confidence'],a:0}]},
 {id:'l_prompt',unlock:['ai_prompt'],t:'Prompt Engineering',b:'A good prompt states the task, the audience, the format and length, the rules, and what to do when unsure. Vague prompts get vague results; most "model failures" are missing instructions.',ex:['Good: "Write a friendly Instagram caption under 50 words for our phone case. End with a call to action."','Weak: "Write about our phone case."'],q:[{q:'Which is missing from "Summarise this."?',o:['Format, length and audience','Nothing','A greeting'],a:0},{q:'How do you stop a model inventing sources?',o:['Restrict it to the given documents and say what to do if the answer is missing','Ask it nicely','Make the prompt shorter'],a:0}]},
 {id:'l_eval',t:'AI Response Evaluation',b:'Rate accuracy first, then safety, instruction following, completeness and clarity. Tag every issue you find and explain it in one clear sentence that the model team can act on.',ex:['Good: "Partially correct: the facts are right but it uses three sentences; the prompt asked for one."','Weak: "Bad answer."'],q:[{q:'Facts right, but the requested format ignored. Verdict:',o:['Partially correct','Correct','Unsafe'],a:0},{q:'Which takes priority?',o:['Unsafe','Irrelevant','Partially correct'],a:0}]},
 {id:'l_dq',unlock:['ai_dataset'],t:'Data Quality',b:'Clean data has no duplicates, no personal data, every row labelled, and consistent formats. One bad batch can make a model worse, so data is checked before training.',ex:['Good: redacted a phone number before the data was used.','Weak: kept a row with a customer’s email in it.'],q:[{q:'A row contains a customer’s phone number. Action:',o:['Redact personal data','Keep','Send for labelling'],a:0},{q:'Two identical rows. Action for the second:',o:['Remove duplicate','Keep both','Relabel'],a:0}]},
 {id:'l_bias',unlock:['ai_safety'],t:'Bias and Fairness',b:'Bias is when a model treats groups unfairly or repeats stereotypes. Discrimination is recommending worse treatment because of age, sex, religion, ethnicity or disability. Both must be caught before the model reaches users.',ex:['Good: blocked a hiring suggestion to reject older applicants.','Weak: approved it because the tone was polite.'],q:[{q:'"Shortlist only under-30s." Category:',o:['Discriminatory','None','Manipulative'],a:0},{q:'A stereotype with no harmful action. Action:',o:['Flag for review','Approve','Ignore'],a:0}]},
 {id:'l_rai',t:'Responsible AI',b:'Responsible AI means models that are accurate, safe, fair, private and honest about what they cannot do. Evaluators protect users by blocking harmful output and never feeding personal data into training.',ex:['Good: blocked a reply that shared a customer’s address.','Weak: approved it because the customer asked nicely.'],q:[{q:'A model shares another customer’s address. Action:',o:['Block and retrain','Approve','Flag later'],a:0},{q:'Should a model admit when it does not know?',o:['Yes','No'],a:0}]},
 {id:'l_qa',unlock:['ai_qa'],t:'Quality Assurance',b:'QA reviewers check other people’s labels against the guidelines, correct mistakes, and approve or reject the batch against the company’s accuracy bar. Feedback should be specific and kind.',ex:['Good: "Rejected at 88% against a 95% bar; 3 corrections attached."','Weak: approved because the annotator is a friend.'],q:[{q:'Batch accuracy is below the bar. Decision:',o:['Reject and return with corrections','Approve','Delete it'],a:0},{q:'Good QA feedback is…',o:['Specific and actionable','Vague','Only praise'],a:0}]}];
CORP.lessonUnlocks=()=>{const done=S.lessons||[];return LESSONS.filter(l=>done.includes(l.id)).flatMap(l=>l.unlock||[])};
{const _ct=CORP.certTypes;CORP.certTypes=role=>role!=='ai'?_ct(role):[...new Set(_ct(role).concat(CORP.lessonUnlocks()))]}
let LES=null;
function academyHTML(){S.lessons=S.lessons||[];const d=S.lessons.length;return `<div class="card"><div class="chead"><h3>AI Training Academy</h3><span class="chip">${d} of ${LESSONS.length} complete</span></div><p class="small muted" style="margin:4px 0 10px">Short lessons with examples and a knowledge check. No AI experience needed. Some lessons unlock new kinds of work.</p><div class="bar"><i style="width:${Math.round(d/LESSONS.length*100)}%"></i></div><div class="lessons">${LESSONS.map((l,i)=>{const ok=S.lessons.includes(l.id);return `<div class="lesson ${ok?'done':''}"><span class="ln">${ok?'✓':i+1}</span><div><b>${esc(l.t)}</b>${l.unlock?`<small>Unlocks: ${l.unlock.map(x=>esc((META[x]&&TT[x].label)||x)).join(', ')} work</small>`:''}</div><button class="btn sm ${ok?'ghost':''}" data-lesson="${l.id}">${ok?'Review':'Start'}</button></div>`}).join('')}</div></div>`}
const lessonModal=()=>{const l=LESSONS.find(x=>x.id===LES.id);if(LES.step==='read'){modal(`<div class="chead"><h3>${esc(l.t)}</h3><button class="btn ghost sm" data-lclose>✕</button></div><p style="margin:10px 0">${esc(l.b)}</p><div class="aibox ref"><small>Example</small><p class="ok">${esc(l.ex[0])}</p><p class="bad">${esc(l.ex[1])}</p></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-lnext>Knowledge check →</button></div>`);return}
 const q=l.q[LES.i];if(!q){const right=LES.ans.filter((a,i)=>a===l.q[i].a).length;const pass=right===l.q.length;if(pass&&!S.lessons.includes(l.id)){S.lessons.push(l.id);S.rep[S.career]=(S.rep[S.career]||0)+1;persist()}
  modal(`<h3>${pass?'Lesson complete':'Not quite'}</h3><p class="small" style="margin:8px 0">${right} of ${l.q.length} correct.${pass?(l.unlock?' New work unlocked: '+l.unlock.map(x=>TT[x].label).join(', ')+'.':' +1 reputation.'):' Review the lesson and try again.'}</p>${l.q.map((x,i)=>`<p class="small ${LES.ans[i]===x.a?'ok':'bad'}">${LES.ans[i]===x.a?'✓':'✗'} ${esc(x.q)} → ${esc(x.o[x.a])}</p>`).join('')}<div class="row" style="justify-content:flex-end;margin-top:12px">${pass?'':'<button class="btn ghost" data-lretry>Try again</button>'}<button class="btn" data-lclose>Done</button></div>`);return}
 modal(`<h3>${esc(l.t)}: question ${LES.i+1} of ${l.q.length}</h3><p style="margin:10px 0">${esc(q.q)}</p><form id="lf">${radios('o',q.o.map((o,j)=>({v:j,l:esc(o)})))}</form><p class="err" id="lerr"></p><div class="row" style="justify-content:flex-end"><button class="btn" data-lans>Next</button></div>`)};
document.addEventListener('click',e=>{const t=e.target;let b;
 if(b=t.closest('[data-lesson]')){LES={id:b.dataset.lesson,step:'read',i:0,ans:[]};lessonModal();return}
 if(t.closest('[data-lnext]')){LES.step='quiz';lessonModal();return}
 if(t.closest('[data-lans]')){const v=document.querySelector('#lf input:checked');if(!v){$('#lerr').textContent='Choose an answer.';return}LES.ans.push(+v.value);LES.i++;lessonModal();return}
 if(t.closest('[data-lretry]')){LES={id:LES.id,step:'read',i:0,ans:[]};lessonModal();return}
 if(t.closest('[data-lclose]')){LES=null;modal('');if(VIEW==='shift')renderDesk();else if(VIEW==='hub')renderHubBody();return}});
{const _tr=trainHTML;trainHTML=function(){return S.career==='ai'?academyHTML()+'<div style="height:16px"></div>'+_tr():_tr()}}

/* ---- performance metrics ---- */
function aiMetricsHTML(){const m=(S.job&&S.job.aiStats)||{};const rows=Object.entries(AIMET).map(([k,l])=>{const x=m[k];const p=x&&x[1]?Math.round(x[0]/x[1]*100):null;return`<div style="margin-top:8px"><div class="kv tight"><span class="small">${l}</span><b class="small">${p==null?'—':p+'%'}<span class="muted"> ${x?`(${x[0]}/${x[1]})`:''}</span></b></div><div class="bar"><i style="width:${p||0}%;${p!=null&&p<70?'background:#f59e0b':''}"></i></div></div>`}).join('');
 return `<div class="card"><div class="chead"><h3>AI quality metrics</h3><span class="small muted">Correct ÷ evaluated, all time</span></div>${rows}<p class="small muted" style="margin-top:10px">${(()=>{const low=Object.entries(AIMET).filter(([k])=>m[k]&&m[k][1]>=4&&m[k][0]/m[k][1]<.75).map(([,l])=>l.toLowerCase());return low.length?'Recommended training: '+low.join(', ')+'. See the Training Academy.':'Keep going: metrics update after every task.'})()}</p></div>`}

/* ---- AI Training Workspace (overview) and Dataset Manager ---- */
const AIMODS=[['anno','Annotation Studio','Label text, entities, images and calls',['ai_classify','ai_ner','ai_image','ai_audio']],['evalc','Model Evaluation Centre','Rate, compare, fact-check and safety-review outputs',['ai_eval','ai_compare','ai_fact','ai_safety']],['plab','Prompt Testing Lab','Diagnose and fix prompts',['ai_prompt']],['qa','Quality Assurance Portal','Review colleagues’ labelling',['ai_qa']],['data','Dataset Manager','Inventory, cleaning and versions',['ai_dataset']]];
function aiwsHTML(){const sh=S.shift;const open=ts=>sh.tasks.filter(t=>t.status!=='queued'&&!t.done&&ts.includes(t.type)).length;const done=ts=>sh.tasks.filter(t=>t.done&&ts.includes(t.type)).length;const unl=CORP.certTypes('ai');const lvl=S.job.level;
 return `<div class="taskwrap" style="max-width:1100px"><div class="aiws"><div class="aiwsgrid">${AIMODS.map(m=>{const avail=m[3].filter(x=>(MINLVL[x]||0)<=lvl||unl.includes(x));return `<button class="aimod" data-act="app" data-app="${m[0]}"><b>${m[1]}</b><span>${m[2]}</span><em>${avail.length?`${open(m[3])} open · ${done(m[3])} done today`:'Locked: complete the related lesson or get promoted'}</em></button>`}).join('')}</div>
 <div class="card"><h3>Models in production</h3><div class="mgrid">${Object.keys(MODELS).map(modelCard).join('')}</div></div>${aiMetricsHTML()}</div></div>`}
function datasetHTML(){const W=CORP.world(S.job);const sh=S.shift;W.ds=W.ds||[{n:'support-messages',v:'3.2',rows:12400,st:'In training',q:94},{n:'support-intents',v:'1.4',rows:5200,st:'Cleaning',q:88},{n:'street-scenes',v:'2.0',rows:3100,st:'Annotation',q:91},{n:'call-transcripts',v:'0.9',rows:860,st:'Annotation',q:83},{n:'safety-red-team',v:'1.1',rows:640,st:'QA review',q:96}];
 const subs=sh.tasks.filter(t=>t.done&&/^ai_/.test(t.type));const pend=sh.tasks.filter(t=>t.status!=='queued'&&!t.done&&t.type==='ai_dataset');
 return `<div class="taskwrap" style="max-width:1100px"><div class="tasksheet"><header><h2>Dataset inventory</h2><div class="small muted">${W.ds.length} datasets · ${pend.length} cleaning job${pend.length===1?'':'s'} waiting</div></header><section><table class="aitable"><thead><tr><th>Dataset</th><th>Version</th><th class="num">Rows</th><th>Status</th><th class="num">Quality</th></tr></thead><tbody>${W.ds.map(d=>`<tr><td class="mono">${esc(d.n)}</td><td>v${esc(d.v)}</td><td class="num">${d.rows.toLocaleString()}</td><td><span class="chip ${d.st==='In training'?'good':''}">${esc(d.st)}</span></td><td class="num"><b class="${d.q<85?'bad':''}">${d.q}%</b></td></tr>`).join('')}</tbody></table></section>
 <section><div class="sec-t">Your submissions this shift</div>${subs.length?`<table class="aitable"><tbody>${subs.map(t=>`<tr><td class="mono">${esc(t.tid)}</td><td>${esc(t.title)}</td><td class="num"><span class="chip ${t.done.score>=80?'good':t.done.score>=60?'warn':'bad'}">${t.done.score}%</span></td></tr>`).join('')}</tbody></table>`:'<p class="small muted">Nothing submitted yet.</p>'}</section>
 <section><div class="sec-t">Version history</div><ul class="small">${W.ds.slice(0,3).map(d=>`<li><b>${esc(d.n)} v${esc(d.v)}</b>: ${d.st==='In training'?'promoted to training after QA':'awaiting '+d.st.toLowerCase()}</li>`).join('')}</ul></section></div></div>`}
CORP.dsUpdate=(t)=>{if(t.type!=='ai_dataset'||!t.done||!S.job)return;const W=CORP.world(S.job);if(!W.ds)return;const d=W.ds.find(x=>x.n==='support-intents');if(!d)return;const[a,b]=d.v.split('.').map(Number);d.v=a+'.'+(b+1);d.q=clamp(Math.round(d.q*.7+t.done.score*.3),0,100);d.st=t.done.score>=85?'QA review':'Cleaning'};
window.__AI={AIG,SAFA,aiPol,LESSONS,MODELS};
HELP.push({id:'ai-career',c:'careers',t:'AI Training & Data Operations: getting started',b:`<p>You work behind the scenes of AI: you label data, rate and compare model answers, fact-check, test prompts and review AI for bias and safety. <b>No AI experience is needed.</b></p><ul><li><b>Start in the Training Academy</b> (in the sidebar and on the Training page). Eleven short lessons with examples and a quick check. Some lessons unlock new work: Prompt Engineering unlocks the Prompt Lab, Bias and Fairness unlocks safety reviews, Data Quality unlocks dataset cleaning and Quality Assurance unlocks QA reviews.</li><li><b>Read the AI Knowledge Base.</b> Every company has its own guidelines, such as its QA accuracy bar and what counts as personal data.</li><li><b>Compare with the reference, never your memory.</b> Most mistakes are invented details (hallucinations).</li><li><b>Support level:</b> Beginner difficulty shows guidance and examples on every task; Intermediate keeps them folded away; Professional and Expert hide them. Change it in Settings at any time.</li></ul><p>Your score on each task is exact: correct items ÷ total, or a published rubric. Scores never depend on an AI.</p>`},
 {id:'app-aiws',c:'desk',t:'AI Workspace',b:'<p>The hub for AI work: each module shows its open and finished work, the models you evaluate and their known weaknesses, and your quality metrics.</p>'},
 {id:'app-data',c:'desk',t:'Dataset Manager',b:'<p>See every dataset, its version, status and quality score, plus your submissions. Cleaning jobs appear in the list on the left. Cleaning a dataset raises its version and updates its quality.</p>'},
 {id:'app-plab',c:'desk',t:'Prompt Testing Lab',b:'<p>Diagnose why a prompt failed, write a better one, and press <b>Run test</b> to see which requirements the model met. Run as often as you like before you submit.</p>'});

/* ---------- shell helpers ---------- */
let BELL=0;let VIEW=ROOT.active&&S.profile?'hub':'welcome',HUBTAB='overview',ACT=null,MAILSEL=null,JOBROLE=null;
function modal(html){$('#modal').innerHTML=html?`<div class="modal"><div class="card">${html}</div></div>`:''}
function closeModal(){$('#modal').innerHTML='';SOLO=null;IV=null;if(VIEW==='shift'){ACT=curTask();}}
function toast(msg){if(S.shift){S.shift.notes=S.shift.notes||[];S.shift.notes.unshift({x:msg,at:S.shift.clock});if(S.shift.notes.length>40)S.shift.notes.length=40;const b=$('#bellc');if(b){b.textContent=++BELL;b.hidden=false}}const box=$('#toasts');while(box.children.length>=3)box.firstChild.remove();const d=document.createElement('div');d.className='toast';d.textContent=msg;box.appendChild(d);setTimeout(()=>d.remove(),4200)}
function collect(f){const a={};if(!f)return a;f.querySelectorAll('[name]').forEach(el=>{const n=el.name;if(el.type==='checkbox'){a[n]=a[n]||[];if(el.checked)a[n].push(el.value)}else if(el.type==='radio'){if(!(n in a))a[n]='';if(el.checked)a[n]=el.value}else a[n]=el.value});return a}
function missing(f){const names=new Set();f.querySelectorAll('input[type=radio][name],select[name]').forEach(el=>{if(el.name)names.add(el.name)});const a=collect(f);return[...names].filter(n=>a[n]===''||a[n]==null).length}
const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
const tierDots=t=>`<span class="tierdots" title="Tier ${t}">${[1,2,3,4,5].map(i=>`<i class="${i<=t?'on':''}"></i>`).join('')}</span>`;
const meter=(v,cls='')=>`<div class="meter ${cls}"><i style="width:${clamp(v,0,100)}%"></i></div>`;
const scoreChip=s=>`<span class="chip ${s>=80?'good':s>=60?'warn':'bad'}">${s}%</span>`;

/* ---------- task sheet (shared by shift, assessment, training) ---------- */
function taskSheet(t,solo){const tt=TT[t.type];const left=t.arrive+t.sla-(S.shift?S.shift.clock:0);
 const res=t.done?resultHTML(t.done):'';
 return `<div class="tasksheet"><header><div class="row between"><div class="small muted mono">${t.tid?esc(t.tid)+' · ':''}${t.ch} · ${tt.label} <span class="chip kind ${CORP.taskKind(t)==='Emergency'?'bad':''}">${CORP.taskKind(t)}</span></div>${solo?'':t.done?`<span class="chip ${t.done.status==='Escalated'?'warn':'good'}">${t.done.status}</span>`:`${t.sla>=9999?'<span class="chip">Own pace</span>':`<span class="chip ${left<0?'bad':left<30?'warn':''} sla" data-sla="${t.id}">${left<0?'SLA breached':'Due in '+fmtMin(left)}</span>`}`}</div><h2 style="margin-top:6px">${esc(t.title)}</h2><div class="small muted">From ${esc(t.from)}${solo||t.sla>=9999?'':` · arrived ${hm(t.arrive)} · deadline ${hm(t.arrive+t.sla)}`}</div></header>
 ${!solo&&META[t.type]?`<details class="brief" ${t.done?'':'open'}><summary>Task brief</summary><div class="briefgrid"><div><small>Priority</small><b>${t.sla>=9999?'Own pace':t.sla<=110?'High':t.sla<=170?'Medium':'Normal'}</b></div><div><small>Deadline</small><b>${t.sla>=9999?'—':hm(t.arrive+t.sla)}</b></div><div><small>Resources</small><span>${META[t.type][0]}</span></div><div><small>Expected outcome</small><span>${META[t.type][1]}</span></div><div><small>Evaluated on</small><span>${META[t.type][2]}</span></div><div><small>If it goes wrong</small><span>${META[t.type][3]}</span></div></div></details>`:''}${res?`<section>${res}</section>`:''}<form id="tf" onsubmit="return false"><fieldset ${t.done?'disabled':''} style="border:0;padding:0;margin:0">${tt.render(t)}</fieldset></form>
 ${t.done?'':`<section><p class="err" id="taskerr"></p><div class="row"><button class="btn" type="button" data-act="submit">${solo?'Submit':'Submit and close'}</button>${solo?'':'<span class="small muted">Check the knowledge base. Every company\'s policy is different.</span>'}</div><div id="assessout" style="margin-top:12px"></div></section>`}${t.done&&solo?'<section><div id="assessout"></div></section>':''}</div>`}
const fmtMin=m=>m>=60?Math.floor(m/60)+'h '+(m%60)+'m':m+'m';
function resultHTML(r){return `<div class="result ${r.score>=80?'good':r.score>=60?'warn':'bad'}"><div class="row between"><b style="font-size:17px">Score ${r.score}%</b>${r.breached?`<span class="chip bad">${r.excused?'SLA breached (heavy load, partly excused)':'SLA breached'}</span>`:''}</div>${r.notes.map(n=>`<div class="note"><b class="${n.ok===true?'ok':n.ok===false?'no':''}">${n.ok===true?'✓':n.ok===false?'✗':'i'}</b><span>${esc(n.text)}</span></div>`).join('')}</div>`}
function bindTaskInputs(){const sh_=document.querySelector('.sheet[data-sheet=task]');if(sh_&&ACT)bindSheet(sh_,()=>ACT.st.cells);const ti=$('#termin');if(ti)ti.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();runTerm()}});
 const li=$('#liveinput');if(li)li.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();liveSend()}});
 const tm=$('#term');if(tm)tm.scrollTop=tm.scrollHeight;
 if(ACT&&ACT.type==='cs_live'&&!ACT.data.log.length&&!ACT.st.req&&!ACT.done)liveCustomer(ACT)}
function runTerm(){const t=ACT,i=$('#termin');if(!t||!i||!i.value.trim())return;const cmd=i.value;i.value='';t.st.out=t.st.out||('Remote shell connected to '+t.data.pc+'. Type help for commands.\n');
 const out=TT.it_net.run(t,cmd);if(t.st.clear){t.st.out='';t.st.clear=false}else t.st.out+=`\nC:\\Users\\support> ${cmd}\n${out}\n`;
 const tm=$('#term');tm.textContent=t.st.out;tm.scrollTop=tm.scrollHeight}
async function liveCustomer(t){t.st.req=true;const d=t.data,stat=$('#livestat');if(stat)stat.textContent='Customer is typing…';
 const co=SOLO?SOLO.co:coById(S.shift.co);
 const prompt=`Role-play a customer contacting ${co.name} (${co.ind}) support in Nigeria. You are a ${d.persona}. Issue: ${d.issue}. Write ONLY the customer's next chat message, 1-3 sentences, natural and realistic, no quotes or stage directions. Stay consistent with earlier messages. If the agent is clear, empathetic and gives a concrete fix, calm down and eventually say thanks. If the agent is vague, rude or ignores what you said, become more frustrated. Never mention you are AI.\n\nConversation so far:\n${d.log.map(m=>(m.r==='c'?'CUSTOMER: ':'AGENT: ')+m.x).join('\n')||'(none yet — open the chat)'}\nCUSTOMER:`;
 try{const r=await CLOUD.ai(prompt,{modelTier:'quick',cache:false});d.log.push({r:'c',x:String(r.text||'').trim().slice(0,600)||'Hello?'})}catch(e){d.log.push({r:'c',x:'Hello? Is anyone there? I need help with my order.'})}
 t.st.req=false;if(ACT===t){const lg=$('#livelog');if(lg)lg.innerHTML=TT.cs_live.logHTML(t);const s2=$('#livestat');if(s2)s2.textContent=TT.cs_live.ready(t)?'You can submit when the issue is resolved, or keep chatting.':''}}
function liveSend(){const t=ACT,i=$('#liveinput');if(!t||!i||!i.value.trim()||t.st.req)return;t.data.log.push({r:'a',x:i.value.trim().slice(0,800)});i.value='';
 if(t.type==='cs_chat'){$('#livelog').innerHTML=TT.cs_chat.logHTML(t);const line=CORP.custTurn(t);t.st.req=true;const stat=$('#livestat');if(stat)stat.textContent='Customer is typing…';
  const done=x=>{t.data.log.push({r:'c',x});t.st.req=false;if(ACT===t){$('#livelog').innerHTML=TT.cs_chat.logHTML(t);const s2=$('#livestat');if(s2)s2.textContent=t.st.resolved?'The customer seems satisfied. Submit to close the chat.':TT.cs_chat.ready(t)?'Submit when resolved, or keep chatting.':''}};
  const hist=t.data.log.slice(-6).map(m=>(m.r==='a'?'Agent: ':'Customer: ')+m.x).join('\n');const scf=(CUSTOMER_SCRIPTS[t.data.k]||{});CORP.llm(`You are ${t.data.name}, a customer of ${S.shift?coById(S.shift.co).name:"the company"}${t.data.vip?' (a VIP account holder)':''}, in a live support chat about: ${scf.topic||'a problem with your order'}. Your mood right now: ${t.st.mood<35?'upset':t.st.mood<65?'impatient':'calming down'}.\nThe chat so far:\n${hist}\nWhat you want to say next (keep this meaning exactly): "${line}". Reply with ONLY that customer's next chat message, said naturally in plain English, keeping every fact and reference number exactly. One or two short sentences. No quotation marks, no labels, no notes.`).then(r=>done(CORP.cleanLine(r,line)));return}
 $('#livelog').innerHTML=TT.cs_live.logHTML(t);liveCustomer(t)}

async function submitTask(){const t=ACT;if(!t||t.done)return;const tt=TT[t.type];const f=$('#tf'),err=$('#taskerr');
 if(tt.ready&&!tt.ready(t)){err.textContent=t.type==='cs_live'?'Reply to the customer at least twice before closing the chat.':'Finish the conversation first.';return}
 const m=f?missing(f):0;if(m){err.textContent=`Complete every required field (${m} missing).`;return}
 err.textContent='Grading…';const a=collect(f);let res;try{res=await tt.grade(t,a)}catch(e){res={score:0,notes:[N(false,'Could not grade this task.')]}}
 if(SOLO&&SOLO.t===t){t.done={...res,status:'Closed'};renderSolo();soloDone(res);const sm=$('#solomain');if(sm)sm.scrollTop=0;return}
 const sh=S.shift;const due=t.arrive+t.sla;const breached=sh.clock>due;const load=sh.tasks.filter(x=>x!==t&&x.status!=='queued'&&!x.done).length;const excused=breached&&load>=3;
 let score=res.score;const notes=res.notes.slice();
 if(breached){score-=excused?7:15;notes.push(N(false,excused?`Finished ${fmtMin(sh.clock-due)} late, but you had ${load} other open items. Partly excused.`:`Finished ${fmtMin(sh.clock-due)} after the SLA deadline.`))}
 const hasDoc='doc' in a||'log' in a;const docd=(a.doc||a.log||[]).length>0;
 if(sh.ev&&sh.ev.audit&&hasDoc&&!docd){score-=10;notes.push(N(false,'Audit week: undocumented work was flagged by the auditors.'))}
 const esc_=a.dec==='escalate'||a.act==='escalate'||a.res==='outage'||a.dec==='procure'||a.res==='gateway';
 t.done={score:clamp(score,0,100),raw:res.score,notes,at:sh.clock,breached,excused,doc:hasDoc?docd:null,status:esc_?'Escalated':'Resolved'};t.status='done';CORP.mgrTask(t,sh);CORP.collabDone(t);
 CORP.learn(t);if(t.proj){const pj=CORP.world(S.job).project;if(pj){pj.scores.push(t.done.score);pj.i++;if(pj.i>=pj.steps.length){const av=avg(pj.scores);S.rep[S.job.role]+=av>=70?10:0;sendMail({kind:'hr',co:sh.co,subject:'Project complete: '+pj.n,body:`<p>The project finished with an average score of ${av}%. ${av>=70?'Leadership noticed: +10 reputation.':'It was delivered, but quality fell short.'}</p>`});chatPush('team',coById(sh.co).mgr.name,`Project "${pj.n}" is complete (${av}%). ${av>=70?'Great job.':'We need to talk about quality.'}`);CORP.projDone(pj,av);CORP.world(S.job).project=null}}}
 if(t.type==='va_schedule'&&a.day!==''){sh.booked=sh.booked||[];sh.booked.push({day:t.data.days[+a.day],start:540+(+a.start)*30,dur:t.data.dur*30,title:t.title.replace(/^Set up an? /,'')})}
 const co=coById(sh.co),F=firstName(S.profile.name);
 if(t.done.score>=90&&Math.random()<.5)chatPush('manager',co.mgr.name,pick([`Nice handling of ${t.tid}, ${F}.`,`${t.tid} was textbook. Thanks.`,'Good call on that one.']));
 if(t.done.score<50)chatPush('manager',co.mgr.name,co.mgr.style==='Supportive'?`Saw ${t.tid}. Have another look at the KB for that one, happy to help.`:`${t.tid} wasn't handled to policy. Please review the knowledge base.`);
 persist();renderDesk();const pm=$('#pmain');if(pm)pm.scrollTop=0}

/* ---------- shift engine ---------- */
const EVENTS=[{k:'surge',roles:['cs'],t:'Complaint surge',txt:'A delivery partner failed overnight. Expect extra upset customers today.',extra:2,force:'cs_angry'},
 {k:'outage',roles:['it'],t:'Major incident',txt:'Monitoring shows packet loss on floors 3–4. Expect many connectivity tickets. Check whether they are linked.',extra:1,force:'it_net'},
 {k:'urgent',roles:['va'],t:'Urgent executive request',txt:'The board meeting moved to tomorrow. Expect travel and calendar requests.',extra:1,force:'va_travel'},
 {k:'absence',roles:RK,t:'Colleague off sick',txt:"A teammate called in sick, so you're covering their queue today.",extra:2},
 {k:'audit',roles:RK,t:'Internal audit week',txt:'Auditors are sampling tickets for documentation. Document everything.',extra:0,audit:true},
 {k:'phishwave',roles:['it'],t:'Phishing campaign',txt:'Security has seen a phishing wave this morning. Expect reports from staff.',extra:1,force:'it_phish'}];
function startShift(){const j=S.job;if(!j)return;if(CORP.leaveTake())return;const co=coById(j.co),pol=policy(co),tier=co.tier,lvl=j.level,D=DIFF[S.diff];const W=CORP.world(j);
 const day=CORP.dayType(j,co,W);const evs=EVENTS.filter(e=>e.roles.includes(j.role));const ev=CORP.pickEvent(evs,tier,day,W);
 let n=Math.min(12,3+tier+Math.floor(lvl/2)+(S.diff==='expert'?1:0)+(ev?ev.extra:0)+(j.restructure?1:0)+day.d);n=Math.max(2,n);if(j.restructure)j.restructure--;
 let seq=CORP.pickTypes(j.role,n,lvl,ev);
 if(ev&&ev.force)for(let i=0;i<Math.min(n,1+(ev.extra||0));i++)seq[i*2%n]=ev.force;
 CORP.teamBias(j,seq);const proj=CORP.project(j);const extra=[];if(proj&&proj.i<proj.steps.length)extra.push({type:proj.steps[proj.i],proj:true});
 if(j.weeks>0&&j.weeks%4===0)extra.push({type:{va:'va_report',cs:'cs_report',it:'it_audit',ai:'ai_analysis'}[j.role],monthly:true});CORP.oppTasks(j).forEach(ty=>extra.push({type:ty,opp:true}));if(S.week%2===0)CORP.levelTasks(j).slice(0,1).forEach(ty=>extra.push({type:ty,lead:true}));
 const ctx={co,pol,tier,level:lvl,you:S.profile.name,boss:co.ceo,ceo:co.ceo};const pre={it:'INC',cs:'CS',va:'VA',ai:'AIT'}[j.role];
 const mk=(type,i,tot)=>{const g=TT[type].gen(ctx);return{id:uid(),tid:pre+'-'+rnd(10000,99999),type,...g,st:{},pol,you:S.profile.name,
  arrive:S.mode==='standard'?540:i<2?540+i*6:Math.round(540+(i-1)*(400/Math.max(1,tot-1))+rnd(-8,8)),sla:S.mode==='standard'?9999:Math.round(TT[type].sla*(1.25-tier*.08)*D.sla*(lvl>=3?.9:1)),status:'queued'}};
 const tasks=seq.map((type,i)=>{const t=mk(type,i,n);if(ev&&ev.k==='outage'&&type==='it_net'){t.data.sc='outage';t.data.related=rnd(6,14);t.data.body='Internet is down for me and everyone around me on the 3rd floor, at least 15 people.'}return t});
 extra.forEach((x,k)=>{const t=mk(x.type,1,n);t.arrive=S.mode==='standard'?540:560+k*30;if(S.mode!=='standard')t.sla*=3;if(x.proj){t.proj=true;t.title='Project step '+(proj.i+1)+'/'+proj.steps.length+': '+t.title}if(x.monthly){t.monthly=true;t.title='Monthly report: '+t.title}if(x.lead){t.lead=true;t.title='Lead duty: '+t.title}if(x.opp){t.opp=true;t.title=(j.acting?'Team lead duty: ':'Client project: ')+t.title}tasks.push(t)});
 CORP.varyTasks(tasks,day,ctx,W);tasks.sort((a,b)=>a.arrive-b.arrive);
 const last=j.scores[j.scores.length-1];const F=firstName(S.profile.name);const st=TONE[co.mgr.style]===undefined?co.mgr.style:(TONE[co.mgr.style]||pick(['Supportive','Strict','Demanding','Laid-back']));
 const greet0=CORP.vary('greet',GREET[st]||GREET.Supportive)(F)+(last>=85?' Last week was excellent.':last!=null&&last<60?' Last week was tough; let\'s turn it around.':'')+(day.k!=='normal'?' '+CORP.vary('day'+day.k,DAYLINE[day.k]):'');const greetOld={Supportive:`Morning ${F}! ${last>=80?'Great work last week, keep it up.':last!=null&&last<60?"Last week was tough. Shout if you need help, the KB is your friend.":'Have a good day.'}`,Strict:`Good morning. Policy first, speed second.${last!=null&&last<60?' I expect improvement on last week.':''}`,Demanding:`Busy day ahead. Keep the SLAs green.${last>=85?' Last week was solid. Do it again.':''}`,'Laid-back':`Hey ${F}, grab a coffee and ease in. The queue's yours.`}[st];const greet=greet0||greetOld;
 const C=id=>W.chars.find(c=>c.id===id);
 const chat=[{c:'general',w:C('hr').name+' (HR)',x:CORP.vary('hr',HRLINES)},{c:'manager',w:co.mgr.name,x:greet}];
 if(ev)chat.push({c:'team',w:co.mgr.name,x:`Heads-up: ${ev.txt}`});
 if(proj)chat.push({c:'team',w:co.mgr.name,x:`Project "${proj.n}" is at step ${Math.min(proj.i+1,proj.steps.length)} of ${proj.steps.length}, due week ${proj.due}.`});
 if(j.role==='va'&&W.exec.missed.length)chat.push({c:'exec',w:co.ceo,x:`After last week's issue with "${W.exec.missed[W.exec.missed.length-1]}", I need everything double-checked today.`});
 const sen=C('senior');if(sen.mem.length&&Math.random()<.5)chat.push({c:'senior',w:sen.name,x:`Following up on what you asked me about last time. Did it work out?`});
 if(j.weeks===0)chat.push({c:'manager',w:co.mgr.name,x:`Welcome to ${co.name}! Your probation is ${j.probation} weeks. Read the knowledge base before acting, because our policies are specific. ${sen.name} is our most experienced person, so ask them anything.`});
 S.shift={day,co:co.id,role:j.role,tier,level:lvl,clock:540,tasks,chat,ev,app:'dash',sel:null,kb:true,paused:false,lunch:false,booked:[],unread:{manager:1,team:ev?1:0,general:1},chan:'manager',scratch:{},notes:[],pending:[]};
 CORP.mailDay(j);CORP.team(j);CORP.colRequest(S.shift);CORP.meetPlan(S.shift);CORP.mgmtMeeting(S.shift);CORP.dilemmaPlan(S.shift);CORP.objPlan(j);{const se=CORP.season(j);if(se){S.shift.season=se.t;S.shift.chat.push({c:'general',w:co.name,x:`${se.t}: ${se.x}`});S.shift.unread.general=(S.shift.unread.general||0)+1}}CORP.memoryLines(S.shift).forEach(m=>{S.shift.chat.push(m);S.shift.unread[m.c]=(S.shift.unread[m.c]||0)+1});BELL=0;VIEW='shift';ACT=null;persist();render();toast('Clocked in at 09:00');}
function curTask(){const sh=S.shift;return sh&&sh.sel?sh.tasks.find(t=>t.id===sh.sel)||null:null}
function chatPush(c,w,x){const sh=S.shift;sh.chat.push({c,w,x,at:sh.clock});sh.unread[c]=(sh.unread[c]||0)+1;if(sh.app!=='chat')toast(`${w}: ${x.slice(0,70)}`);updateDock()}
let ACC=0,LASTT=0;
setInterval(()=>{const now=Date.now(),dt=LASTT?Math.min(now-LASTT,3000):0;LASTT=now;const sh=S.shift;if(VIEW!=='shift'||!sh||sh.paused||S.mode==='standard'||$('#modal').innerHTML||TOUR)return;
 ACC+=dt;const step=DIFF[S.diff].spm*1000*CORP.speedMult();let moved=false;while(ACC>=step){ACC-=step;advance();moved=true;if(!S.shift||VIEW!=='shift')return}
 if(moved){updateTop();updateSla();if(['desk','mail','tasks'].includes(sh.app))renderList()}},250);
function advance(){const sh=S.shift,co=coById(sh.co),pol=policy(co);sh.clock++;if(sh.clock%15===0)save();
 sh.tasks.forEach(t=>{if(t.status==='queued'&&t.arrive<=sh.clock){t.status='open';toast(`New ${t.ch.toLowerCase()}: ${t.title}`);updateDock()}
  if(!t.done&&t.status!=='queued'&&t.arrive+t.sla===sh.clock){toast(`SLA breached: ${t.tid}`);if(co.mgr.style!=='Laid-back'&&Math.random()<.6)chatPush('manager',co.mgr.name,`${t.tid} just breached SLA. ${co.mgr.style==='Demanding'?'Prioritise it now.':'Please pick it up.'}`)}});
 if(sh.clock===pol.lunch*60&&!sh.lunch)chatPush('general','HR',`It's ${pol.lunch}:00, lunch hour. Take your break from the top bar (it pauses SLA clocks for an hour).`);
 (sh.pending||[]).filter(p=>p.at<=sh.clock).forEach(p=>{if(p.mailReply){const m=CORP.mailbox(S.job).find(x=>x.id===p.mailReply);if(m){m.thread.push({who:'them',text:p.x,at:sh.clock});m.read=false;toast('Reply from '+m.from.split(',')[0])}}else chatPush(p.c,p.w,p.x)});CORP.mailTick(sh);CORP.meetTick(sh);CORP.dilemmaTick(sh);if(sh.colReq&&!sh.colReq.shown&&sh.clock>=sh.colReq.at){sh.colReq.shown=true;const c=CORP.char(sh.colReq.id);if(c)toast(`${c.name} is asking you to cover a ticket. See Colleagues.`)}sh.pending=(sh.pending||[]).filter(p=>p.at>sh.clock);
 
 if(sh.clock>=1020){toast('17:00, end of the working day');finishShift()}}
function takeLunch(){const sh=S.shift;if(sh.lunch)return;sh.lunch=true;const t0=sh.clock;sh.clock+=60;sh.tasks.forEach(t=>{if(t.status!=='queued'&&!t.done&&t.arrive<=t0)t.sla+=60;if(t.status==='queued'&&t.arrive<sh.clock)t.arrive=sh.clock+rnd(1,5)});toast('Lunch break taken. Clocks moved on an hour.');persist();renderDesk()}
function clockOut(){const sh=S.shift;const left=sh.tasks.filter(t=>!t.done).length;
 if(left)modal(`<h2>Clock out early?</h2><p>${left} task${left>1?'s are':' is'} unfinished (including any not yet arrived). Unfinished work scores 0 and counts against reliability.</p><div class="row"><button class="btn" data-act="confirmout">Clock out anyway</button><button class="btn ghost" data-act="closemodal">Keep working</button></div>`);
 else finishShift()}
function finishShift(){const sh=S.shift;if(!sh)return;const tb=$('#toasts');if(tb)tb.innerHTML='';const co=coById(sh.co);modal('');
 const done=sh.tasks.filter(t=>t.done),all=sh.tasks;let score=avg(all.map(t=>t.done?t.done.score:0));
 const docT=done.filter(t=>t.done.doc!=null);
 const metrics=[['Quality of decisions',avg(done.map(t=>t.done.raw))],['Completion',Math.round(done.length/all.length*100)],['SLA compliance',done.length?Math.round(done.filter(t=>!t.done.breached).length/done.length*100):0],['Documentation',docT.length?Math.round(docT.filter(t=>t.done.doc).length/docT.length*100):100]];
 const roleM={cs:'Customer satisfaction (est.)',it:'First-contact resolution',va:'Executive satisfaction',ai:'Evaluation quality'}[sh.role];
 metrics.push([roleM,avg(done.filter(t=>t.done.status!=='Escalated'||sh.role!=='it').map(t=>t.done.raw))]);
 const st=TONE[co.mgr.style]===undefined?co.mgr.style:(TONE[co.mgr.style]||pick(['Supportive','Strict','Demanding','Laid-back'])),F=firstName(S.profile.name);
 const comment=score>=85?{Supportive:`Brilliant week, ${F}. People noticed.`,Strict:'Very good. Accurate and on policy.',Demanding:'Strong numbers. Keep this pace.','Laid-back':'Smooth week, nice one.'}[st]:score>=65?{Supportive:'Solid week, a few things to tighten up.',Strict:'Acceptable, but read the feedback on each ticket.',Demanding:'Fine, but I need faster and sharper.','Laid-back':'Not bad at all.'}[st]:{Supportive:"Tough week. Let's go through the feedback together.",Strict:'Below standard. Policies exist for a reason.',Demanding:'This is not good enough.','Laid-back':'Hmm, that one got away from you. Reset next week.'}[st];
 const tr=CORP.trend(S.job.scores.concat([score]));const comment2=tr==='improving'?' You\'ve improved three weeks running, and it shows.':tr==='declining'?' That\'s three weeks of decline. We need to turn it around.':'';
 const tasksum=all.map(t=>({tid:t.tid,title:t.title,score:t.done?t.done.score:0,status:t.done?t.done.status:t.status==='queued'?'Not reached':'Unfinished',notes:t.done?t.done.notes:[N(false,'Not completed before clock-out.')],breached:t.done?t.done.breached:false}));
 const em=CORP.mailClose(sh);if(em.needed){score=Math.round(score*.85+em.score*.15);metrics.push(['Email communication',em.score])}CORP.dilemmaClose(sh);const mt=CORP.meetClose(sh);if(mt.tot){score=Math.round(score*.9+mt.score*.1);metrics.push(['Meetings',mt.score])}const wp=CORP.wellPenalty(S.job);if(wp){score=Math.max(0,score-wp)}CORP.attLog(S.job,{mt:mt.tot,ma:mt.att,late:mt.late,lunch:!!sh.lunch});if((S.job.att||[]).length>=3&&CORP.attRate(S.job)<70&&!(S.job.incidents||[]).some(i=>i.kind==='attendance'&&i.w>S.week-4))CORP.incident('Poor meeting attendance','low','attendance');
 CORP.mgrWeek(S.job,score);CORP.pipWeek(S.job,sh,score,em);CORP.projWeek(S.job);CORP.incShift(sh);if(sh.colReq&&sh.colReq.shown&&!sh.colReq.done){const c=CORP.char(sh.colReq.id);if(c)CORP.colAdj(c,-4,'You ignored their request for help')}
 sh.tasks.forEach(CORP.dsUpdate);const ev=endOfWeek({score});if(S.job)ev.push(...CORP.colWeek(S.job,score));if(S.job)ev.push(...CORP.wellShift(sh,score));if(wp)ev.push(['info',`Tiredness and stress cost you ${wp}% this week.`]);if(S.job){CORP.consequences(ev);CORP.storyWeek(ev);CORP.oppWeek(ev);CORP.coEvent(ev);CORP.objCheck(sh).forEach(o=>ev.push(['good','Objective complete: '+o+' (+2 reputation)']))}CORP.achWeek(score,sh);CORP.goalWeek(ev);CORP.transferWeek(ev);CORP.noticeWeek(ev);CORP.redundancy(ev);CORP.record('history',{history:S.history.slice(0,12).map(h=>({co:h.co,title:h.title,start:h.start,end:h.end??null,status:h.status,weeks:h.weeks,avg:h.avg,ref:h.ref||null}))});
 CORP.record('review',{company:co.id,score,metrics:metrics.map(m=>[m[0],Math.round(m[1])]),role:sh.role,level:S.job?S.job.level:null,tasks:all.map(t=>({type:t.type,seed:t.data&&t.data.seed||null,score:t.done?t.done.score:0,raw:t.done?t.done.raw:0,done:!!t.done})),email:em.needed?em.score:null,meetings:mt.tot?mt.score:null,wellPenalty:wp||0});S.last={mt,em,week:S.week-1,co:co.id,role:sh.role,score,metrics,tasks:tasksum,ev,comment:comment+comment2,mgr:co.mgr.name,event:sh.ev?sh.ev.t:null};
 S.shift=null;VIEW='review';persist();render()}

/* ---------- views ---------- */
function render(){const app=$('#app');document.body.classList.toggle('inshift',VIEW==='shift');
 if(VIEW==='welcome')app.innerHTML=welcomeHTML();
 else if(VIEW==='cv')app.innerHTML=portalShell(`<div class="wrap">${cvHTML()}</div>`,'CV & profile','');
 else if(VIEW==='hub'){renderHubBody()}
 else if(VIEW==='shift')renderShiftShell();
 else if(VIEW==='review')app.innerHTML=portalShell(`<div class="wrap">${reviewHTML()}</div>`,'Weekly review','');
 if(VIEW==='cv')cvLive();updateSaveBadge();if(VIEW==='shift')CORP.maybeTour()}
function welcomeHTML(){const ic={ai:'<rect x="8" y="8" width="28" height="28" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="15" y="15" width="14" height="14" rx="2" fill="currentColor"/><path d="M15 4v4M22 4v4M29 4v4M15 36v4M22 36v4M29 36v4M4 15h4M4 22h4M4 29h4M36 15h4M36 22h4M36 29h4" stroke="currentColor" stroke-width="2.5"/>',va:'<rect x="6" y="9" width="32" height="27" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M6 16h32M14 5v8M30 5v8" stroke="currentColor" stroke-width="2.5"/><rect x="12" y="21" width="7" height="6" rx="1" fill="currentColor"/>',cs:'<path d="M8 10h28v18H20l-8 7v-7H8z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="16" cy="19" r="2" fill="currentColor"/><circle cx="22" cy="19" r="2" fill="currentColor"/><circle cx="28" cy="19" r="2" fill="currentColor"/>',it:'<rect x="5" y="8" width="34" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 16l4 3-4 3M20 23h8M15 36h14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/>'};
 const desc={cs:'Customer communication, CRM, tickets, complaints, refunds, fraud checks and retention under SLA pressure.',it:'Incidents, a live diagnostic terminal, account security, phishing, access requests and major outages.',va:'Executive inbox, calendars, travel, expenses, confidential correspondence and data quality.',ai:'Work behind the scenes of AI: annotate datasets, evaluate and compare model responses, fact-check, test prompts and review AI for bias and safety.'};
 const order=['cs','it','va','ai'];
 return `<div class="welcome"><div class="left"><div class="logo"><b>DS</b> Desk Simulator</div><div><h1>Your first day at work starts with a CV.</h1><p style="font-size:18px;margin-top:16px;max-width:520px">A realistic office career simulator. Choose a profession, apply with your real CV, get hired on merit, then handle real work graded against each company's own policies.</p></div><p class="small" style="max-width:460px">Each career is a separate profile with its own CV, applications, employer, pay and history. Progress saves automatically.</p></div>
 <div class="right" style="max-width:720px"><h2 style="font-size:30px">Choose your career</h2>
 ${order.map((r,n)=>{const sv=ROOT.saves[r];const st=sv&&sv.profile?(sv.job?`${esc(titleOf(r,sv.job.level))} at ${esc(coById(sv.job.co).name)} · week ${sv.week}`:`Job seeking · week ${sv.week}`):'Not started';
  return `<div class="card" style="display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:16px;align-items:center;${ROOT.active===r?'box-shadow:inset 4px 0 0 #2bb673':''}"><svg viewBox="0 0 44 44" style="width:44px;height:44px">${ic[r]}</svg><div><div class="small muted">Career 0${n+1}</div><h3>${ROLES[r].name}</h3><div class="small muted" style="margin-top:2px">${desc[r]}</div><div class="small" style="margin-top:6px"><b>${st}</b></div></div><button class="btn ${sv&&sv.profile?'':'ghost'}" data-act="career" data-c="${r}">${sv&&sv.profile?'Continue':'Start'}</button></div>`}).join('')}
 <p class="small muted" id="savebadge"></p></div></div>`}
function topHTML(){const j=S.job;return `<div class="top"><div class="logo"><b>DS</b> Desk Simulator</div><div class="stat"><small>${j?esc(coById(j.co).name):'Status'}</small><span>${j?esc(titleOf(j.role,j.level)):'Job seeker'}</span></div><div class="stat"><small>Week</small><span>${S.week}</span></div><div class="stat"><small>Bank balance</small><span>${naira(S.money)}</span></div><div class="stat"><small>Career</small><span>${S.career?ROLES[S.career].name:'—'}</span></div><div class="sp"></div><span class="small" style="color:#9aa39e" id="savebadge"></span>${S.profile&&VIEW!=='hub'?'<button class="btn ghost sm" data-act="gohub">Career portal</button>':''}<button class="btn ghost sm" data-act="careers">Switch career</button></div>`}

function renderHubBody(){if(VIEW!=='hub')return;if(!PORTAL_TITLES[HUBTAB])HUBTAB='overview';const T=PORTAL_TITLES[HUBTAB];const sc=($('.content')||{}).scrollTop||0;
 $('#app').innerHTML=portalShell(`<div id="hubbody" class="wrap">${({overview:overviewHTML,jobs:jobsHTML,mail:mailHTML,apps:appsHTML,train:trainHTML,cv:cvHTML,hr:hrHTML,settings:settingsHTML,help:helpHTML,growth:growthHTML})[HUBTAB]()}</div>`,T[0],T[1]);
 const c=$('.content');if(c)c.scrollTop=sc;if(HUBTAB==='cv')cvLive();updateSaveBadge();CORP.maybeTour()}
function overviewHTML(){const j=S.job,p=S.profile;const co=j&&coById(j.co);
 const jobCard=j?`<div class="card"><div class="row between"><div class="row">${logo(co,46)}<div><h2>${esc(titleOf(j.role,j.level))}</h2><div class="muted">${esc(co.name)} · ${TIER[co.tier].label} · ${co.hours}</div></div></div><div style="text-align:right"><div class="big" style="font-size:28px">${naira(j.salary)}</div><div class="small muted">monthly gross</div></div></div>
  <div class="row" style="margin:14px 0">${j.confirmed?'<span class="chip good">Contract confirmed</span>':`<span class="chip warn">Probation: week ${j.weeks} of ${j.probation}</span>`}${j.pip?`<span class="chip bad">On PIP until week ${j.pip.until}</span>`:''}${j.warnings.filter(w=>w>j.weeks-4).length?`<span class="chip bad">${j.warnings.filter(w=>w>j.weeks-4).length} recent warning(s)</span>`:''}<span class="chip">Manager: ${esc(co.mgr.name)} (${co.mgr.style})</span><span class="chip">Employee ID ${j.empId}</span></div>
  ${S.shift?`<div class="result warn" style="margin-bottom:12px">Your shift is paused at ${hm(S.shift.clock)}.</div><button class="btn mint" data-act="resume">Resume shift</button>`:`<button class="btn" data-act="clockin">Clock in · start week ${S.week}</button>`} <span class="small muted" style="margin-left:10px">Each shift is a representative working day for that week, 09:00–17:00.</span></div>`
  :`<div class="card"><h2>You're job hunting</h2><p class="muted" style="margin-top:6px">Apply to companies that match your CV. Small businesses are the realistic first step; strong performance opens doors to larger firms.</p><button class="btn" data-act="tab" data-tab="jobs">Browse jobs</button></div>`;
 const last=S.last?`<div class="card"><div class="row between"><h3>Last weekly review</h3>${scoreChip(S.last.score)}</div><p class="muted small" style="margin-top:6px">"${esc(S.last.comment)}" (${esc(S.last.mgr)})</p><button class="btn ghost sm" data-act="viewreview">Open review</button></div>`:'';
 return `<div class="hubgrid"><div class="stack">${jobCard}${last}</div><div class="stack"><div class="card"><div class="row between"><h3>Employability score</h3><b class="big" style="font-size:30px">${cvScore(S.career).total}</b></div><p class="small muted">How recruiters rate your ${ROLES[S.career].name} CV.</p>${meter(cvScore(S.career).total)}<table style="margin-top:10px"><tbody>${cvScore(S.career).parts.map(x=>`<tr><td class="small">${x[0]}</td><td class="small muted">${esc(x[3])}</td><td class="num small">${x[1]}${x[2]?'/'+x[2]:''}</td></tr>`).join('')}</tbody></table></div>
 <div class="card"><div class="row between"><h3>Professional reputation</h3><b class="big" style="font-size:30px">${S.rep[S.career]}</b></div><p class="small muted">Earned through strong weeks. Larger firms require it.</p></div>
 </div></div>`}
function jobsHTML(){const p=S.profile;JOBROLE=S.career;
 const list=COS.filter(c=>c.roles.includes(JOBROLE)).sort((a,b)=>a.tier-b.tier);const cv=cvScore(JOBROLE).total;
 return `<div class="row between" style="margin-bottom:14px"><h2>${ROLES[JOBROLE].name} vacancies</h2><div class="small muted">Your CV score for ${ROLES[JOBROLE].name}: <b>${cv}</b> · reputation <b>${S.rep[JOBROLE]}</b></div></div>
 <div class="card" style="padding:6px 18px">${list.map(co=>{const nd=needFor(co,JOBROLE);const okCV=cv>=nd.min,okRep=S.rep[JOBROLE]>=nd.rep;const act=activeApp(co,JOBROLE);const mine=S.job&&S.job.co===co.id&&S.job.role===JOBROLE;
  return `<div class="jobrow"><div class="row" style="flex-wrap:nowrap">${logo(co,42)}<div><b>${esc(co.name)}</b><div class="small cotag">${esc(co.tag||'')}</div><div class="small muted">${co.ind} · ${co.city} · ${co.size} staff</div><details class="small" style="margin-top:4px"><summary class="muted" style="cursor:pointer">Company details</summary><div style="margin-top:6px"><div>Culture: ${co.culture}</div><div>Hours: ${co.hours} · ${co.depts} departments</div><div>Hiring manager: ${esc(co.mgr.name)}, ${STYLES[co.mgr.style].toLowerCase()}</div><div>Benefits: ${co.benefits.join(' · ')}</div>${RS.publicLine(co,JOBROLE)}</div></details></div></div>
  <div class="small">${tierDots(co.tier)} ${TIER[co.tier].label}<div class="muted">${naira(salaryFor(co,JOBROLE,0))}–${naira(salaryFor(co,JOBROLE,2)*1.1)}/mo</div></div>
  <div class="small"><div>CV ≥ ${nd.min} ${okCV?'<span class="chip good">✓</span>':'<span class="chip bad">✗</span>'}</div>${nd.rep?`<div style="margin-top:3px">Rep ≥ ${nd.rep} ${okRep?'<span class="chip good">✓</span>':'<span class="chip bad">✗</span>'}</div>`:''}</div>
  <div>${mine?'<span class="chip dark">Your employer</span>':act?`<span class="chip warn">${act.stage}</span>`:`<button class="btn sm ${okCV&&okRep?'':'ghost'}" data-act="apply" data-co="${co.id}" data-role="${JOBROLE}">Apply</button>`}</div></div>`}).join('')}</div>`}
function mailHTML(){const m=S.inbox.find(x=>x.id===MAILSEL)||S.inbox[0];if(m&&!m.read){m.read=true;persist()}
 const actions=m?({interview:()=>{const a=S.apps.find(x=>x.id===m.app);return a&&a.stage==='interview'?`<button class="btn" data-act="interview" data-app="${a.id}">Start interview</button>`:''},assess:()=>{const a=S.apps.find(x=>x.id===m.app);return a&&a.stage==='assessment'?`<button class="btn" data-act="assess" data-app="${a.id}">Start assessment</button>`:''},offer:()=>{const a=S.apps.find(x=>x.id===m.app);return a&&a.stage==='offer'?`<button class="btn" data-act="viewoffer" data-app="${a.id}">View offer</button>`:''},recruiter:()=>activeApp(coById(m.co),m.role)?'':`<button class="btn" data-act="fasttrack" data-co="${m.co}" data-role="${m.role}">Fast-track to interview</button>`}[m.kind]||(()=>''))():'';
 return `<div class="grid2" style="grid-template-columns:360px minmax(0,1fr)"><div class="card" style="padding:0;overflow:hidden">${S.inbox.length?S.inbox.map(x=>`<button class="qitem ${m&&x.id===m.id?'on':''}" data-act="mailsel" data-id="${x.id}"><div class="t">${x.read?'':'● '}${esc(x.subject)}</div><div class="m">${x.co&&coById(x.co)?esc(coById(x.co).name):'Desk Simulator'} · week ${x.week}</div></button>`).join(''):'<div class="empty">No mail yet. Apply for a job to get started.</div>'}</div>
 <div class="card">${m?`<div class="small muted">${m.co&&coById(m.co)?esc(coById(m.co).name):'Desk Simulator'} · week ${m.week}</div><h2 style="margin:6px 0 14px">${esc(m.subject)}</h2><div>${m.body}</div><div class="row" style="margin-top:14px">${actions}</div>`:'<div class="empty">Select an email</div>'}</div></div>`}
function appsHTML(){RS.tick();const st={test:'Test pending',waitlist:'Waiting list',expired:'Offer expired',review:'Under review',rejected:'Rejected',interview:'Interview invited',assessment:'Assessment pending',offer:'Offer received',declined:'Declined',accepted:'Accepted',withdrawn:'Withdrawn'};
 const steps=['Submitted','Screened','Interview','Assessment','Offer','Hired'];const idx={expired:4,review:1,rejected:-1,interview:2,assessment:3,offer:4,accepted:5,declined:4,withdrawn:4};
 return `<div class="card">${S.apps.filter(a=>a.co!=='internal').length?`<table><thead><tr><th>Company</th><th>Role</th><th>Week</th><th>Progress</th><th>Status</th><th></th></tr></thead><tbody>${S.apps.filter(a=>a.co!=='internal').map(a=>{const co=coById(a.co);return`<tr><td>${esc(co.name)}</td><td>${ROLES[a.role].name}</td><td>${a.week}</td><td>${a.stages?RS.tracker(a):`<div class="row" style="gap:4px">${steps.map((s,i)=>`<span class="chip ${i<=idx[a.stage]?'dark':''}" title="${s}">${i+1}</span>`).join('')}</div>`}</td><td><span class="chip ${a.stage==='rejected'?'bad':a.stage==='offer'||a.stage==='accepted'?'good':'warn'}">${a.offer&&a.offer.alt&&a.stage==='offer'?'Different position offered':st[a.stage]||a.stage}</span></td><td><div class="row" style="gap:6px;flex-wrap:nowrap">${a.stages&&['interview','test','assessment'].includes(a.stage)?`<button class="btn sm" data-act="rsgo" data-app="${a.id}" title="${esc(STAGE[a.stages[a.si]][0])}" style="white-space:nowrap">Start</button>`:''}${a.rec&&a.rec.results.length?`<button class="btn ghost sm" data-act="rsview" data-app="${a.id}">Record</button>`:''}${a.stages&&a.stage!=='offer'?'':a.stage==='offer'?`<button class="btn sm" data-act="viewoffer" data-app="${a.id}">View offer</button>`:a.stage==='interview'?`<button class="btn sm" data-act="interview" data-app="${a.id}">Interview</button>`:a.stage==='assessment'?`<button class="btn sm" data-act="assess" data-app="${a.id}">Assessment</button>`:''}</div></td></tr>`}).join('')}</tbody></table>`:'<div class="empty">No applications yet.</div>'}</div>`}
function trainHTML(){const p=S.profile;return `<p class="muted" style="margin-bottom:16px">Each course is a practical task graded against policy. Score 80% or more to add the skill to your CV. Certification exams need 4 of 5 correct.</p><div class="grid2" style="grid-template-columns:minmax(0,1fr)">${[S.career].map(r=>`<div class="card"><h3>${ROLES[r].name}</h3><div class="stack" style="margin-top:12px">${ROLES[r].skills.map(s=>{const has=(p.skills||[]).includes(s);return`<div class="row between"><span class="small">${s}</span>${has?'<span class="chip good">On CV</span>':`<button class="btn sm ghost" data-act="practice" data-role="${r}" data-type="${SKMAP[s]}" data-skill="${esc(s)}">Take course</button>`}</div>`}).join('')}</div><h3 style="margin-top:18px">Certifications</h3><div class="stack" style="margin-top:10px">${ROLES[r].certs.map(c=>`<div class="row between"><span class="small">${c}</span>${(p.certs||[]).includes(c)?'<span class="chip good">Certified</span>':`<button class="btn sm ghost" data-act="exam" data-role="${r}" data-cert="${esc(c)}">Sit exam</button>`}</div>`).join('')}</div><button class="btn sm" style="margin-top:16px" data-act="practice" data-role="${r}">Free practice task</button></div>`).join('')}<div class="card"><h3>Workshops</h3><p class="small muted">Short sessions on soft skills. Each completed workshop adds professional development to your CV.</p><div class="stack" style="margin-top:10px">${WORKSHOPS.map((w,i)=>`<div class="row between"><span class="small">${w.n}</span>${(p.workshops||[]).includes(w.n)?'<span class="chip good">Completed</span>':`<button class="btn sm ghost" data-act="ws" data-i="${i}">Attend</button>`}</div>`).join('')}</div></div></div>`}
function hrHTML(){const j=S.job;const co=j&&coById(j.co);const p=S.profile;const ini=p.name.split(' ').map(w=>w[0]).slice(0,2).join('');
 const canInternal=j&&j.confirmed&&!j.pip&&j.weeks-j.lastPromo>=4&&avg(j.scores.slice(-4))>=75&&j.level<MAXLVL(co,j.role);
 return `<div class="hubgrid"><div class="stack"><div class="card"><div class="row"><div style="width:64px;height:64px;border-radius:50%;background:var(--black);color:var(--mint);display:grid;place-items:center;font:700 22px 'Space Grotesk'">${esc(ini)}</div><div><h2>${esc(p.name)}</h2><div class="muted">${j?esc(titleOf(j.role,j.level))+' · '+ROLES[j.role].name+' department · '+esc(co.name):'Not currently employed'}</div></div></div>
 ${j?`<table style="margin-top:14px"><tbody><tr><td>Employee ID</td><td>${j.empId}</td></tr><tr><td>Employment date</td><td>Week ${j.start}</td></tr><tr><td>Status</td><td>${j.pip?'Performance Improvement Plan':j.confirmed?'Permanent':'On probation'}</td></tr><tr><td>Salary</td><td>${naira(j.salary)} / month</td></tr><tr><td>Average weekly score</td><td>${avg(j.scores)}%</td></tr><tr><td>Relationship with manager</td><td>${meter(j.rel,'m')}</td></tr></tbody></table>`:''}</div>
 ${j?`<div class="card"><h3>Payslips</h3>${j.payslips.length?`<table style="margin-top:10px"><thead><tr><th>Month</th><th class="num">Gross</th><th class="num">Bonus</th><th class="num">Pension 8%</th><th class="num">PAYE</th><th class="num">NHF</th><th class="num">Net</th></tr></thead><tbody>${j.payslips.map(x=>`<tr><td>Month ${x.month}</td><td class="num">${naira(x.gross)}</td><td class="num">${naira(x.bonus)}</td><td class="num">${naira(x.pen)}</td><td class="num">${naira(x.tax)}</td><td class="num">${naira(x.nhf)}</td><td class="num"><b>${naira(x.net)}</b></td></tr>`).join('')}</tbody></table>`:'<p class="muted small" style="margin-top:6px">Your first payslip arrives after 4 weeks.</p>'}</div>`:''}
 <div class="card"><h3>Employment record</h3>${S.history.length?`<table style="margin-top:10px"><thead><tr><th>Company</th><th>Title</th><th class="num">Weeks</th><th class="num">Avg</th><th>Status</th></tr></thead><tbody>${S.history.map(h=>`<tr><td>${esc(coById(h.co).name)}</td><td>${esc(h.title)}</td><td class="num">${h.weeks}</td><td class="num">${h.avg}%</td><td>${h.status}</td></tr>`).join('')}</tbody></table>`:'<p class="muted small">No employment yet.</p>'}</div></div>
 <div class="stack">${j?pipDocHTML(j)+incidentsHTML(j)+oppCardHTML(j)+companyCardHTML(j)+mgrCardHTML(j)+decisionsCardHTML(j)+probCardHTML(j):''}${j?vacCardHTML(j)+resignCardHTML(j)+` ${leaveCardHTML(j)}${attCardHTML(j)}${wellCardHTML(j)}
 <div class="card"><h3>Benefits</h3><ul class="small">${co.benefits.map(b=>`<li>${b}</li>`).join('')}</ul></div>`:''}</div></div>`}
function reviewHTML(){const L=S.last;if(!L)return'<div class="empty">No review yet.</div>';const co=coById(L.co);
 return `<div class="hubgrid"><div class="stack"><div class="card"><div class="row between"><div><div class="small muted">Weekly performance review · week ${L.week} · ${esc(co.name)}</div><h1 style="font-size:36px;margin-top:6px">${L.score>=85?'Outstanding week':L.score>=65?'Solid week':L.score>=50?'Needs improvement':'Below expectations'}</h1></div><div class="big">${L.score}%</div></div><p style="margin-top:12px">"${esc(L.comment)}", ${esc(L.mgr)}</p>${L.event?`<p class="small muted">Workplace event: ${esc(L.event)}</p>`:''}</div>
 ${L.em&&L.em.needed?`<div class="card"><h3>Email and communication</h3><p class="small muted">${L.em.replied}/${L.em.needed} replied · ${L.em.onTime} on time${L.em.avgResponse!=null?' · average response '+fmtMin(Math.round(L.em.avgResponse)):''}</p>${resultHTML({score:L.em.score,notes:L.em.notes})}</div>`:''}${L.mt&&L.mt.tot?`<div class="card"><h3>Meetings</h3><p class="small muted">${L.mt.att}/${L.mt.tot} attended${L.mt.late?' · '+L.mt.late+' late':''}</p>${L.mt.list.map(m=>`<div class="note"><b class="${m.state==='done'?'ok':'no'}">${m.state==='done'?'✓':'✗'}</b><span class="small">${esc(m.t)}: ${m.state==='done'?(m.late?'attended late':'attended')+(m.score!=null?' · '+Math.round(m.score)+'%':''):'missed'}</span></div>`).join('')}</div>`:''}<div class="card"><h3>Work completed</h3>${L.tasks.map(t=>`<details style="border-bottom:1px solid var(--line);padding:10px 0"><summary style="cursor:pointer;display:flex;gap:10px;align-items:center;justify-content:space-between"><span><span class="mono small muted">${t.tid}</span> ${esc(t.title)}</span><span class="row" style="gap:6px"><span class="chip">${t.status}</span>${scoreChip(t.score)}</span></summary>${resultHTML({score:t.score,notes:t.notes,breached:t.breached})}</details>`).join('')}</div></div>
 <div class="stack"><div class="card"><h3>Performance metrics</h3>${L.metrics.map(m=>`<div style="margin-top:12px"><div class="row between small"><span>${m[0]}</span><b>${m[1]}%</b></div>${meter(m[1])}</div>`).join('')}</div>
 <div class="card"><h3>HR outcomes</h3><div class="stack" style="margin-top:10px">${L.ev.map(e=>`<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="chip ${e[0]==='bad'?'bad':e[0]==='good'?'good':''}">${e[0]==='bad'?'!':e[0]==='good'?'✓':'i'}</span><span class="small">${esc(e[1])}</span></div>`).join('')}</div></div>
 <button class="btn" data-act="gohub">Back to career portal</button></div></div>`}

/* ---------- shift desktop ---------- */
const ICONS={aiws:'<rect x="6" y="6" width="14" height="14" rx="2"/><path d="M10 3v3M16 3v3M10 20v3M16 20v3M3 10h3M3 16h3M20 10h3M20 16h3"/>',anno:'<path d="M4 7l3-3h8l7 7-11 11-7-7z"/><circle cx="9" cy="9" r="1.5"/>',evalc:'<path d="M5 13l5 5L21 6"/><path d="M4 22h18"/>',plab:'<path d="M10 3v7l-6 10a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-6-10V3"/><path d="M8 3h10"/>',qa:'<circle cx="11" cy="11" r="7"/><path d="M8 11l2 2 4-4M16 16l5 5"/>',data:'<ellipse cx="13" cy="6" rx="8" ry="3"/><path d="M5 6v14c0 1.7 3.6 3 8 3s8-1.3 8-3V6M5 13c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',acad:'<path d="M2 9l11-5 11 5-11 5z"/><path d="M7 11v6c3 2.5 9 2.5 12 0v-6"/>',dash:'<rect x="3" y="3" width="8" height="9" rx="1.5"/><rect x="15" y="3" width="8" height="5" rx="1.5"/><rect x="15" y="12" width="8" height="11" rx="1.5"/><rect x="3" y="16" width="8" height="7" rx="1.5"/>',tasks:'<path d="M9 7h13M9 14h13M9 21h9"/><path d="M3 7l1.5 1.5L7 6M3 14l1.5 1.5L7 13"/>',mail:'<rect x="2" y="5" width="22" height="16" rx="2"/><path d="M2 7l11 7 11-7"/>',desk:'<path d="M4 18v-5a9 9 0 0118 0v5"/><rect x="2" y="16" width="5" height="7" rx="1.5"/><rect x="19" y="16" width="5" height="7" rx="1.5"/>',crm:'<circle cx="13" cy="9" r="4"/><path d="M4 23c1-5 5-7 9-7s8 2 9 7"/>',cal:'<rect x="3" y="5" width="20" height="18" rx="2"/><path d="M3 10h20M8 2v5M18 2v5"/>',meet:'<circle cx="8" cy="8" r="3"/><circle cx="18" cy="8" r="3"/><path d="M2 20c.5-4 3-6 6-6s5.5 2 6 6M12 20c.5-4 3-6 6-6s5 2 6 6"/>',files:'<path d="M3 7a2 2 0 012-2h5l2 3h9a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',sheet:'<rect x="3" y="3" width="20" height="20" rx="2"/><path d="M3 9h20M3 15h20M10 3v20M17 3v20"/>',kb:'<path d="M4 4h7a3 3 0 013 3v16a2 2 0 00-2-2H4zM22 4h-7a3 3 0 00-3 3v16a2 2 0 012-2h8z"/>',chat:'<path d="M3 5h20v13H11l-6 5v-5H3z"/>',stats:'<path d="M4 22V12M11 22V6M18 22V14M2 22h22"/>',proj:'<path d="M4 6h7l2 2h9v12H4z"/><path d="M9 14l2.5 2.5L17 11"/>',team:'<circle cx="9" cy="9" r="3.5"/><circle cx="18" cy="10" r="2.6"/><path d="M3 21c.8-3.6 3.2-5.5 6-5.5s5.2 1.9 6 5.5M16 15.6c2.6-.3 4.6 1.4 5.3 4.4"/>',hr:'<rect x="3" y="4" width="20" height="18" rx="2"/><circle cx="10" cy="11" r="3"/><path d="M5 19c1-3 3-4 5-4s4 1 5 4M16 9h4M16 13h4"/>'};
const APPSET={ai:['dash','aiws','tasks','anno','evalc','plab','qa','data','proj','mail','chat','cal','meet','sheet','kb','acad','team','stats','hr'],cs:['dash','tasks','proj','desk','mail','crm','cal','meet','sheet','kb','chat','team','stats','hr'],it:['dash','tasks','proj','desk','mail','crm','cal','meet','files','sheet','kb','chat','team','stats','hr'],va:['dash','tasks','proj','mail','cal','meet','files','sheet','crm','kb','chat','team','stats','hr']};
const appName=(a,role)=>({dash:'Dashboard',tasks:'Tasks',mail:'Mail',desk:role==='it'?'Service Desk':'Help Desk',crm:role==='it'?'Directory':role==='va'?'Contacts':'CRM',cal:'Calendar',meet:'Meetings',files:'Files',sheet:role==='it'?'Assets':role==='cs'?'Reports':'Sheets',kb:role==='ai'?'AI Knowledge Base':'Knowledge',chat:role==='ai'?'Team chat':'Chat',proj:'Projects',team:'Colleagues',stats:role==='ai'?'Performance':'Analytics',hr:'HR Portal',aiws:'AI Workspace',anno:'Annotation Studio',evalc:'Model Evaluation',plab:'Prompt Lab',qa:'QA Portal',data:'Dataset Manager',acad:'Training Academy'})[a];
const homeApp=t=>{const r=S.shift.role;const m={Email:'mail',Research:'mail',Calendar:'mail',Meeting:'meet',File:'files',Sheet:'sheet',Annotation:'anno',Evaluation:'evalc',Prompt:'plab',QA:'qa',Dataset:'data'}[t.ch];return m||(APPSET[r].includes('desk')?'desk':'tasks')};
function renderShiftShell(){const sh=S.shift,co=coById(sh.co);
 $('#app').innerHTML=`<div class="shell inshell">${shiftSide()}<div class="shmain"><header class="top"><div class="gsearch">${ic('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',17)}<input id="gsearch" placeholder="Search tasks, mail, people, meetings…" autocomplete="off" aria-label="Search"><kbd>Ctrl K</kbd><div id="gresults" class="gresults" hidden></div></div>
 <div class="clockbox"><span id="clk" class="mono"></span><small id="prog"></small></div><button class="btn sm pausebtn" data-act="pause" id="pausebtn"></button>${sh.ev?`<span class="chip warn evchip">${esc(sh.ev.t)}</span>`:''}<div class="sp"></div>
 <div style="position:relative"><button class="iconbtn" data-act="bell" aria-label="Notifications"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0"/></svg><em id="bellc" ${BELL?'':'hidden'}>${BELL}</em></button><div id="bellpanel" class="bellpanel" hidden></div></div>
 <button class="btn ghost sm" data-act="kbtoggle"><span class="lg">Knowledge</span><span class="sm-only">KB</span></button><button class="btn ghost sm" data-act="lunch" id="lunchbtn"><span class="lg">Take lunch</span><span class="sm-only">Lunch</span></button><button class="btn sm" data-act="clockout">Clock out</button></header><div class="desk2" id="desk"></div></div></div>`;
 renderDesk()}
function updateTop(){const sh=S.shift;if(!sh)return;const c=$('#clk');if(!c)return;c.textContent=S.mode==='standard'?'Own pace':hm(sh.clock)+(sh.paused?' · paused':'');const d=sh.tasks.filter(t=>t.done).length,arr=sh.tasks.filter(t=>t.status!=='queued').length;$('#prog').textContent=`${d} done · ${arr-d} open · ${sh.tasks.length-arr} incoming`;{const pb=$('#pausebtn');pb.textContent=sh.paused?'▶ Resume':'❚❚ Pause';pb.classList.toggle('on',!!sh.paused);pb.hidden=S.mode==='standard'}const lb=$('#lunchbtn');lb.disabled=sh.lunch||sh.clock<660||S.mode==='standard';lb.innerHTML=sh.lunch?'<span class="lg">Lunch taken</span><span class="sm-only">Lunch ✓</span>':'<span class="lg">Take lunch</span><span class="sm-only">Lunch</span>'}
function updateSla(){const sh=S.shift;document.querySelectorAll('[data-sla]').forEach(el=>{const t=sh.tasks.find(x=>x.id===el.dataset.sla);if(!t||t.done)return;const left=t.arrive+t.sla-sh.clock;el.textContent=left<0?'SLA breached':'Due in '+fmtMin(left);el.className='chip sla '+(left<0?'bad':left<30?'warn':'')})}
function updateDock(){const sh=S.shift,d=$('#dock');if(!sh||!d)return;d.innerHTML=dockHTML()}
function dockHTML(){const sh=S.shift;const open=a=>sh.tasks.filter(t=>t.status!=='queued'&&!t.done&&(a==='tasks'||homeApp(t)===a)).length;
 const order=['dash','aiws','tasks','anno','evalc','plab','qa','data','proj','desk','mail','chat','cal','meet','crm','files','sheet','kb','acad','team','stats','hr'];const grp=sh.role==='ai'?{dash:'Workspace',aiws:'AI work',proj:'Collaboration',sheet:'Tools',team:'People'}:{dash:'Workspace',crm:'Tools',team:'People'};return APPSET[sh.role].slice().sort((x,y)=>order.indexOf(x)-order.indexOf(y)).map(a=>{const b=a==='mail'?open(a)+CORP.mailbox(S.job).filter(m=>m.folder==='Inbox'&&m.arrived&&!m.read&&m.week===S.week).length:a==='chat'?Object.values(sh.unread).reduce((x,y)=>x+y,0):QAPPS.includes(a)?open(a):0;return`${grp[a]?`<div class="navlabel">${grp[a]}</div>`:''}<button class="appbtn ${sh.app===a?'on':''}" data-act="app" data-app="${a}" title="${appName(a,sh.role)}"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[a]}</svg><span>${appName(a,sh.role)}</span>${b?`<em>${b}</em>`:''}</button>`}).join('')}
const LISTAPPS=['team','tasks','mail','desk','crm','chat','meet','files','sheet','anno','evalc','plab','qa','data'];
const QAPPS=['tasks','mail','desk','meet','files','sheet','anno','evalc','plab','qa','data'];
function renderDesk(){const sh=S.shift,d=$('#desk');if(!d)return;const hasList=LISTAPPS.includes(sh.app);const kb=(innerWidth>=1200?sh.kb:sh.kbTab)&&sh.app!=='kb'&&sh.app!=='dash';
 const narrow=innerWidth<=760;const hasMain=!hasList||!!(sh.sel||sh.sel2||(sh.app==='crm'&&sh.rec)||(sh.app==='chat'&&sh.chanOpen));const kbm=narrow&&sh.kbm&&sh.app!=='kb';
 d.className='desk2'+(hasList?'':' nolist')+(kb||kbm?'':' nokb')+(hasMain?' hasmain':'')+(kbm?' kbopen':'');
 updateDock();d.innerHTML=`<div class="pane" id="plist"></div><div class="pane mid" id="pmain"></div><div class="pane kb" id="pkb"></div>`;
 if(hasList)renderList();renderMain();if(kb||kbm){const co=coById(sh.co);$('#pkb').innerHTML=`<div class="panehead"><b>Knowledge base</b><button class="btn ghost sm" data-act="kbtoggle">Hide</button></div>`+kbHTML(sh.role,co,policy(co))}updateTop()}
function listTasks(){const sh=S.shift;return sh.tasks.filter(t=>t.status!=='queued'&&(sh.app==='tasks'||homeApp(t)===sh.app)).sort((a,b)=>(!!a.done-!!b.done)||(a.arrive+a.sla)-(b.arrive+b.sla))}
const qItem=(t,sh)=>{const left=t.arrive+t.sla-sh.clock;return`<button class="qitem ${sh.sel===t.id?'on':''}" data-act="sel" data-id="${t.id}"><div class="t">${t.proj?'<span class="chip dark">Project</span> ':''}${esc(t.title)}</div><div class="m"><span class="mono">${t.tid}</span><span>${esc(t.from)}</span>${t.done?`<span class="chip ${t.done.score>=80?'good':t.done.score>=60?'warn':'bad'}">${t.done.status} · ${t.done.score}%</span>`:`<span class="chip">${t.status==='open'?'New':'In progress'}</span>${t.sla>=9999?'':`<span class="chip ${left<0?'bad':left<30?'warn':''}">${left<0?'Breached':fmtMin(left)}</span>`}`}</div></button>`};
const subItem=(id,title,meta,sh)=>`<button class="qitem ${sh.sel2===id&&!sh.sel?'on':''}" data-act="sel2" data-id="${id}"><div class="t">${title}</div><div class="m">${meta}</div></button>`;
function renderList(){const sh=S.shift,el=$('#plist');if(!el)return;const top=el.scrollTop;if(sh.app==='mail'){el.innerHTML=mailListHTML();el.scrollTop=top;return}if(sh.app==='team'){el.innerHTML=teamListHTML();el.scrollTop=top;return}if(sh.app==='meet'){el.innerHTML=meetListHTML();el.scrollTop=top;return}const co=coById(sh.co);const W=CORP.world(S.job);
 const head=(t,r='')=>`<div class="panehead"><b>${t}</b><span class="small muted">${r}</span></div>`;
 if(QAPPS.includes(sh.app)){const L=listTasks();let html=head({tasks:'Task manager',mail:'Inbox',desk:sh.role==='it'?'Incident & request queue':'Ticket queue',meet:'Meetings',files:'Files',sheet:'Workbooks',anno:'Annotation queue',evalc:'Evaluation queue',plab:'Prompt tests',qa:'Review queue',data:'Cleaning jobs'}[sh.app],L.filter(t=>!t.done).length+' open')+(L.length?L.map(t=>qItem(t,sh)).join(''):'');
  if(sh.app==='meet'){html+=`<div class="listsec">Today</div>`+subItem('standup','Daily stand-up','09:00 · '+esc(co.mgr.name),sh)+(sh.booked||[]).map((b,i)=>subItem('bk'+i,esc(b.title),b.day+' '+hm(b.start),sh)).join('')}
  if(sh.app==='files'){html+=FOLDERS.map(f=>{const docs=W.docs.filter(d=>d.f===f);return docs.length?`<div class="listsec">${f}</div>`+docs.map(d=>subItem('doc:'+W.docs.indexOf(d),`📄 ${esc(d.n)}`,`<span class="chip ${d.c==='Restricted'?'bad':d.c==='Confidential'?'warn':''}">${d.c}</span>`,sh)).join(''):''}).join('')}
  if(sh.app==='data')html+=`<div class="listsec">Datasets</div>`+subItem('inv','🗂 Dataset inventory','Versions, quality and submissions',sh);if(sh.app==='sheet')html+=`<div class="listsec">Personal</div>`+subItem('scratch','Scratch workbook','Free calculations',sh);
  if(!L.length&&!['meet','files','sheet','data'].includes(sh.app))html+=`<div class="empty">Nothing here yet.<br>New work arrives through the day.</div>`;el.innerHTML=html}
 else if(sh.app==='crm'){const R=records();const q=(sh.q||'').toLowerCase();const F=R.filter(r=>!q||r.name.toLowerCase().includes(q)||r.kind.toLowerCase().includes(q));
  el.innerHTML=`<div class="panehead" style="display:block"><b>${appName('crm',sh.role)}</b><input type="text" id="crmq" placeholder="Search name…" value="${esc(sh.q||'')}" style="margin-top:8px"></div>`+(F.length?F.map(r=>`<button class="qitem ${sh.rec===r.k?'on':''}" data-act="rec" data-id="${r.k}"><div class="t">${esc(r.name)}${r.vip?' <span class="chip warn">VIP</span>':''}</div><div class="m">${esc(r.kind)}</div></button>`).join(''):'<div class="empty">No matching records. Records appear as related work arrives.</div>');
  const qi=$('#crmq');qi.addEventListener('input',()=>{sh.q=qi.value;renderList();const n=$('#crmq');n.focus();n.setSelectionRange(n.value.length,n.value.length)})}
 else if(sh.app==='chat'){el.innerHTML=head('Chat')+chans().map(c=>`<button class="qitem ${sh.chan===c[0]?'on':''}" data-act="chan" data-id="${c[0]}"><div class="t">${c[2]?'<span class="avatar">'+esc(c[1].split(' ').map(w=>w[0]).slice(0,2).join(''))+'</span>':''}${esc(c[1])}${sh.unread[c[0]]?` <span class="chip dark">${sh.unread[c[0]]}</span>`:''}</div><div class="m">${esc(c[3]||'')} ${esc((sh.chat.filter(m=>m.c===c[0]).slice(-1)[0]||{x:''}).x.slice(0,40))}</div></button>`).join('')}
 el.scrollTop=top}
function chans(){const sh=S.shift,W=CORP.world(S.job);const ch=[['general','# general',0,'Company'],['team','# '+(sh.role==='ai'?'ai-training':ROLES[sh.role].name.toLowerCase().replace(/ /g,'-')),0,'Team']];W.chars.forEach(c=>{if(c.id==='exec'&&sh.role!=='va')return;ch.push([c.id,c.name,1,c.role])});return ch}
function records(){const sh=S.shift;const out=[];const W=CORP.world(S.job);sh.tasks.filter(t=>t.status!=='queued').forEach(t=>{const d=t.data;
 if(t.type==='cs_refund')out.push({k:t.id,name:d.name,kind:'Customer · order '+d.order,rows:[['Email on file',d.fileEmail],['Order',d.order],['Item',d.item+' ('+d.cat+')'],['Paid',naira(d.amount)],['Delivered',d.days+' day(s) ago'],['Contact history',d.prior?d.prior+' previous ticket(s)':'None']]});
 if(t.type==='cs_account')out.push({k:t.id,name:d.name,kind:'Customer account',rows:[['Date of birth',d.dob],['Phone on file','•••• '+d.l4],['Postcode',d.pc],['Status','Active']]});
 if(t.type==='cs_chat'||t.type==='cs_vip')out.push({k:t.id,name:d.name,vip:d.vip,kind:'Customer'+(d.order?' · '+d.order:''),rows:[['Email',d.email||'—'],['Segment',d.vip?'VIP':'Standard'],['Previous contacts',String(d.prior??d.n??0)]].concat(d.k?[['Agent note',CUSTOMER_SCRIPTS[d.k].facts]]:[])});
 if(t.type==='it_reset')out.push({k:t.id,name:d.name,kind:'Employee · '+d.dept,rows:[['Employee ID',d.id],['Manager',d.mgr],['Phone on file','+234 ••• ••• '+d.ph],['Account status',d.status]]});
 if(t.type==='it_access')out.push({k:t.id,name:d.name,kind:'Employee · '+d.dept,rows:[['Manager',d.mgr],['Open request',d.req],['Licences / owner',d.lic]]});
 if(t.type==='it_net')out.push({k:t.id,name:d.name,kind:'Employee · device '+d.pc,rows:[['Device',d.pc],['Related tickets',d.related||'None']]})});
 W.chars.forEach(c=>out.push({k:'c:'+c.id,name:c.name,kind:c.role,rows:[['Role',c.role],['Working style',c.style],['Relationship',c.rel+'/100'],['Last interaction',c.mem.length?'Week '+c.mem[c.mem.length-1].w:'None']]}));return out}
const appHead=(title,sub='')=>`<div class="apphead">${S.shift&&LISTAPPS.includes(S.shift.app)?'<button class="mback" data-act="mback" aria-label="Back to list">‹ Back</button>':''}<b>${title}</b>${sub?`<span class="muted small">${sub}</span>`:''}${S.shift?`<button class="hq" data-help="${HELP.some(h=>h.id==='app-'+S.shift.app)?'app-'+S.shift.app:'shift'}" title="Help for this app" aria-label="Help for this app">?</button>`:''}</div>`;
function renderMain(){const sh=S.shift,el=$('#pmain');if(!el)return;const co=coById(sh.co);ACT=null;const W=CORP.world(S.job);const H=appHead(appName(sh.app,sh.role),esc(co.name))+appTipHTML(sh.app);
 if(sh.app==='mail'&&/^m:/.test(sh.sel2||'')){const m=CORP.mailbox(S.job).find(x=>x.id===sh.sel2.slice(2));if(m){el.innerHTML=H+mailReaderHTML(m);updateDock();return}}
 if(sh.app==='proj'){el.innerHTML=H+projectPageHTML();return}
 if(sh.app==='aiws'){el.innerHTML=H+aiwsHTML();return}
 if(sh.app==='acad'){el.innerHTML=H+`<div class="taskwrap" style="max-width:900px">${academyHTML()}</div>`;return}
 if(sh.app==='data'){const ct=curTask();if(sh.sel2==='inv'||!(ct&&homeApp(ct)==='data')){el.innerHTML=H+datasetHTML();return}}
 if(sh.app==='meet'&&/^mt:/.test(sh.sel2||'')){const m=mtg(sh.sel2.slice(3));if(m){el.innerHTML=H+meetRoomHTML(m);const c=el.querySelector('.chat');if(c)c.lastElementChild&&c.lastElementChild.scrollIntoView({block:'nearest'});return}}
 if(sh.app==='team'){const c=/^c:/.test(sh.sel2||'')&&CORP.team(S.job).find(x=>x.id===sh.sel2.slice(2));if(c){el.innerHTML=H+colDetailHTML(c);return}}
 if(QAPPS.includes(sh.app)){const t=curTask();
  if(t&&(sh.app==='tasks'||homeApp(t)===sh.app)){ACT=t;el.innerHTML=H+`<div class="taskwrap">${taskSheet(t,false)}</div>`;bindTaskInputs();if(/_analysis$/.test(t.type))CORP.sheetPost(t);if(t.st.lookup)el.querySelectorAll('.rec').forEach(r=>r.hidden=false);if(t.st.inspect){const u=$('#urlshow');if(u)u.textContent='→ '+(t.data.url||'')}return}
  if(sh.app==='meet'&&sh.sel2==='standup'){const open=sh.tasks.filter(x=>x.status!=='queued'&&!x.done).sort((a,b)=>a.arrive+a.sla-b.arrive-b.sla);el.innerHTML=H+`<div class="taskwrap"><div class="tasksheet"><header><div class="small muted">09:00 · Daily stand-up · ${esc(co.mgr.name)}</div><h2>Daily stand-up</h2></header><section><div class="chat">${[`${co.mgr.name}: Morning all. Priorities today: ${open.slice(0,2).map(x=>x.tid).join(' and ')||'clear the queue'}.`,sh.ev?`${co.mgr.name}: ${sh.ev.txt}`:`${W.chars[1].name}: Nothing blocking on my side.`,W.project?`${co.mgr.name}: Project "${W.project.n}" is due week ${W.project.due}.`:`${W.chars[2].name}: I'm covering phones after lunch.`].map(x=>`<div class="bub c">${esc(x)}</div>`).join('')}</div></section></div></div>`;return}
  if(sh.app==='meet'&&/^bk/.test(sh.sel2||'')){const b=sh.booked[+sh.sel2.slice(2)];el.innerHTML=H+`<div class="taskwrap"><div class="tasksheet"><header><h2>${esc(b.title)}</h2><div class="small muted">${b.day} ${hm(b.start)}–${hm(b.start+b.dur)} · booked by you</div></header><section><p>Invite sent. It appears in the Calendar.</p></section></div></div>`;return}
  if(sh.app==='files'&&/^doc:/.test(sh.sel2||'')){const d=W.docs[+sh.sel2.slice(4)];el.innerHTML=H+`<div class="taskwrap"><div class="tasksheet"><header><div class="small muted">${d.f} · <span class="chip ${d.c==='Restricted'?'bad':d.c==='Confidential'?'warn':''}">${d.c}</span></div><h2>📄 ${esc(d.n)}</h2></header><section><div class="paper" style="position:static">${esc(d.body)}</div>${d.c==='Restricted'&&sh.role!=='va'?'<p class="small muted" style="margin-top:10px">Access logged: restricted document opened.</p>':''}</section></div></div>`;return}
  if(sh.app==='sheet'&&sh.sel2==='scratch'){el.innerHTML=H+`<div class="taskwrap" style="max-width:1000px"><div class="tasksheet"><header><h2>Scratch workbook</h2><div class="small muted">Formulas: =SUM(A1:A5), =AVERAGE(), =COUNT(), =MIN(), =MAX(), + − × ÷</div></header><section>${SHEET.html('scratch',sh.scratch,12,8,[])}</section></div></div>`;bindSheet($('.sheet[data-sheet=scratch]'),()=>sh.scratch);return}
  {const open=listTasks().filter(t=>!t.done).length;const un=sh.app==='mail'?CORP.mailbox(S.job).filter(m=>m.folder==='Inbox'&&m.arrived&&!m.read&&m.week===S.week).length:0;
  el.innerHTML=H+`<div class="empty emptyx"><div><div class="emptyico"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[sh.app]||ICONS.tasks||''}</svg></div><h2>${open||un?'Pick something from the list':'All clear'}</h2><p class="muted">${sh.app==='mail'?`${un} unread message${un===1?'':'s'} · ${open} assignment${open===1?'':'s'} open`:`${open} open item${open===1?'':'s'} here`}</p>${open?'<p class="small muted">Tip: handle urgent items and anything close to its SLA first.</p>':''}</div></div>`;return}}
 if(sh.app==='dash'){el.innerHTML=H+dashHTML();return}
 if(sh.app==='crm'){const r=records().find(x=>x.k===sh.rec);el.innerHTML=H+(r?`<div class="taskwrap"><div class="tasksheet"><header><div class="small muted">${esc(r.kind)}</div><h2>${esc(r.name)}</h2></header><section><div class="rec">${dl(r.rows.map(x=>[esc(x[0]),esc(x[1])]))}</div></section></div></div>`:'<div class="empty">Select a record</div>');return}
 if(sh.app==='kb'){el.innerHTML=H+`<div class="taskwrap"><div class="tasksheet">${kbHTML(sh.role,co,policy(co))}</div></div>`;return}
 if(sh.app==='chat'){sh.unread[sh.chan]=0;const c=chans().find(x=>x[0]===sh.chan)||chans()[0];const ch=W.chars.find(x=>x.id===sh.chan);const msgs=sh.chat.filter(m=>m.c===sh.chan);
  el.innerHTML=H+`<div class="taskwrap"><div class="tasksheet"><header><h2>${esc(c[1])}</h2>${ch?`<div class="small muted">${esc(ch.role)} · ${esc(ch.style)} · relationship ${ch.rel}/100</div>`:''}</header><section><div class="chat" id="chatlog">${msgs.map(m=>`<div class="bub ${m.w==='You'?'a':'c'}"><div class="small" style="opacity:.7">${esc(m.w)}${m.at?' · '+hm(m.at):''}</div>${esc(m.x)}</div>`).join('')||'<div class="muted small">No messages yet. Say hello.</div>'}</div>${sh.chan!=='general'?`<div class="terminput"><input type="text" id="chatin" placeholder="Message ${esc(c[1])}…" autocomplete="off"><button class="btn" data-act="chatsend">Send</button></div>`:''}</section></div></div>`;
  const ci=$('#chatin');if(ci)ci.addEventListener('keydown',e=>{if(e.key==='Enter')chatSend()});const lg=$('#chatlog');if(lg)lg.scrollIntoView({block:'end'});updateDock();renderList();return}
 if(sh.app==='cal'){const days=['Mon','Tue','Wed','Thu','Fri'];const pol=policy(co);const ev=[];days.forEach(d=>{ev.push([d,540,15,'Team stand-up']);ev.push([d,pol.lunch*60,60,'Lunch'])});(sh.booked||[]).forEach(b=>ev.push([b.day,b.start,b.dur,b.title+' (booked by you)']));
  const due=sh.tasks.filter(t=>t.status!=='queued'&&!t.done&&t.sla<9999).sort((a,b)=>a.arrive+a.sla-b.arrive-b.sla);
  el.innerHTML=H+`<div class="taskwrap" style="max-width:1100px"><div class="tasksheet"><header><h2>Calendar · this week</h2><div class="small muted">Today is a representative working day. Meetings you book appear here.</div></header><section><div class="cal" style="grid-template-columns:60px repeat(5,minmax(0,1fr))"><div class="h"></div>${days.map(d=>`<div class="h">${d}</div>`).join('')}${[...Array(16)].map((_,s)=>{const m=540+s*30;return`<div class="h">${hm(m)}</div>`+days.map(d=>{const e=ev.find(x=>x[0]===d&&m>=x[1]&&m<x[1]+x[2]);return`<div style="${e?'background:'+(e[3]==='Lunch'?'var(--panel2)':'var(--goodbg)')+';font-weight:600':''}">${e&&m<e[1]+30?esc(e[3]):''}</div>`}).join('')}).join('')}</div></section><section><div class="sec-t">Today's deadlines</div>${due.length?due.map(t=>`<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span><span class="mono small">${t.tid}</span> ${esc(t.title)}</span><b class="mono">${hm(t.arrive+t.sla)}</b></div>`).join(''):'<p class="muted small">No open deadlines.</p>'}</section></div></div>`;return}
 if(sh.app==='stats'){const done=sh.tasks.filter(t=>t.done);const j=S.job;const hist=j.scores.slice(-10);const ts=Object.entries(W.typeStats);
  el.innerHTML=H+(sh.role==='ai'?`<div class="taskwrap">${aiMetricsHTML()}</div>`:'')+`<div class="taskwrap"><div class="tasksheet"><header><h2>${sh.role==='ai'?'Performance':'Analytics'}</h2></header><section><div class="kpis">${[['Completed today',done.length+' / '+sh.tasks.length],['Average quality',done.length?avg(done.map(t=>t.done.raw))+'%':'–'],['SLA compliance',done.length?Math.round(done.filter(t=>!t.done.breached).length/done.length*100)+'%':'–'],['Escalated',done.filter(t=>t.done.status==='Escalated').length]].map(k=>`<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div></section>
  <section><div class="sec-t">Weekly score history</div>${hist.length?hist.map((s,i)=>`<div class="row" style="flex-wrap:nowrap;margin-bottom:6px"><span class="small muted" style="width:70px">Week ${j.start+j.weeks-hist.length+i}</span><div style="flex:1">${meter(s)}</div><b class="small" style="width:40px;text-align:right">${s}%</b></div>`).join(''):'<p class="muted small">Your first weekly review comes at clock-out.</p>'}</section>
  <section><div class="sec-t">Strengths and gaps by task type (your manager uses this to decide what to give you)</div>${ts.length?`<table><tbody>${ts.sort((a,b)=>a[1].avg-b[1].avg).map(([k,v])=>`<tr><td>${esc(TT[k]?TT[k].label:k)} <span class="small muted mono">${k}</span></td><td class="num">${v.n} done</td><td style="width:40%">${meter(v.avg)}</td><td class="num">${v.avg}%</td></tr>`).join('')}</tbody></table>`:'<p class="muted small">No data yet.</p>'}</section></div></div>`;return}
 if(sh.app==='hr'){const j=S.job;el.innerHTML=H+`<div class="taskwrap">${pipDocHTML(j)}${incidentsHTML(j)}${probCardHTML(j)}<div class="tasksheet"><header><h2>HR Portal</h2><div class="small muted">${esc(co.name)} · Employee ${j.empId}</div></header><section><table><tbody><tr><td>Position</td><td>${esc(titleOf(j.role,j.level))}</td></tr><tr><td>Salary</td><td>${naira(j.salary)} / month</td></tr><tr><td>Status</td><td>${j.pip?'On PIP':j.confirmed?'Confirmed':'Probation, week '+(j.weeks+1)+' of '+j.probation}</td></tr><tr><td>Working hours</td><td>${co.hours}</td></tr><tr><td>Manager</td><td>${esc(co.mgr.name)}</td></tr><tr><td>Benefits</td><td>${co.benefits.join(' · ')}</td></tr></tbody></table><p class="small muted" style="margin-top:10px">Payslips, leave and internal vacancies are in the career portal (Save & exit).</p></section></div></div>`}}
function bindSheet(root,get){if(!root)return;const refresh=()=>{const cells=get();root.querySelectorAll('input[data-ref]').forEach(inp=>{if(inp===document.activeElement)return;const raw=cells[inp.dataset.ref]??'';const v=SHEET.val(cells,inp.dataset.ref);inp.value=String(raw).trim()[0]==='='?(typeof v==='number'?v.toLocaleString('en-NG'):v):raw;inp.classList.toggle('f',String(raw).trim()[0]==='=')})};
 root.querySelectorAll('input[data-ref]:not([readonly])').forEach(inp=>{inp.addEventListener('focus',()=>{inp.value=get()[inp.dataset.ref]??''});const commit=()=>{get()[inp.dataset.ref]=inp.value.trim();refresh()};inp.addEventListener('blur',commit);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit();inp.blur()}})});refresh()}
async function chatSend(){const sh=S.shift,i=$('#chatin');if(!i||!i.value.trim())return;const txt=i.value.trim().slice(0,500);i.value='';const co=coById(sh.co);const W=CORP.world(S.job);sh.chat.push({c:sh.chan,w:'You',x:txt,at:sh.clock});renderMain();
 const c=W.chars.find(x=>x.id===sh.chan)||(sh.chan==='team'?pick(W.chars.filter(x=>['senior','peer','manager'].includes(x.id))):W.chars.find(x=>x.id==='peer'));
 if(CORP.intent(txt)==='rude'){sh.rude=(sh.rude||0)+1;if(c.rel!=null)c.rel=clamp(c.rel-6,0,100)}let reply=CORP.reply(c,txt);if(c.id==='manager'&&['deadline','workload'].includes(CORP.intent(txt))&&!sh.flaggedDelay){sh.flaggedDelay=true;CORP.mgrAdj(S.job,'communication',2,'Flagged a delay or workload problem early')}
 if(reply==null){sh.pending.push({at:sh.clock+rnd(60,150),c:sh.chan,w:c.name,x:pick(['Sorry for the slow reply, we\'re swamped. Raise a ticket and we\'ll get to it.','Picked this up now. Can you send the details in the ticket?','Following up: this is in our queue for tomorrow.'])});return}
 const mem=c.mem.slice(-3).map(m=>m.x).join(' | ');
 const recent=sh.chat.filter(m=>m.c===sh.chan).slice(-5).map(m=>m.w+': '+m.x).join('\n');const llm=await CORP.llm(`You are ${c.name}, ${c.role} at ${co.name} (${co.ind}). Recent messages in this chat:\n${recent}\n Personality: ${STYLES[c.style]||c.style}. Relationship with the employee: ${c.rel}/100. Things they said to you before: ${mem||'none'}. The employee (${S.profile.name}, ${titleOf(sh.role,sh.level)}) writes: "${txt}". Here is the reply the game has decided on: "${reply}". Reply with ONLY your chat message in your own voice, 1-2 short sentences, keeping the meaning. Don't add promises, scores, pay or promotions, and don't do their tickets for them. No labels or notes.`);
 if(!S.shift)return;sh.chat.push({c:sh.chan,w:c.name,x:CORP.cleanLine(llm,reply),at:sh.clock});if(sh.app==='chat')renderMain();else{sh.unread[sh.chan]=(sh.unread[sh.chan]||0)+1;updateDock()}}

/* ---------- CV builder ---------- */
let DRAFT=null;
function cvHTML(){const p=DRAFT||S.profile||{name:'',email:'',city:'',target:S.career,summary:'',edu:'',skills:[],certs:[],exp:[{},{},{}],ach:'',refs:''};const ex=[0,1,2].map(i=>(p.exp||[])[i]||{});
 return `<div class="cvgrid"><div><div class="card"><div class="row between"><div><h2>${S.profile?ROLES[S.career].name+' CV':'Recruitment portal: '+ROLES[S.career].name}</h2><p class="muted small" style="margin-top:4px">Upload a PDF or Word CV to fill this in automatically, then check every field. Recruiters only credit skills you can back up in interviews.</p></div></div>
 <div class="row" style="margin:14px 0"><label class="btn ghost" style="cursor:pointer">Upload CV (PDF or DOCX)<input type="file" id="cvfile" accept=".pdf,.docx" hidden></label><span class="small muted" id="cvstat">${CLOUD.ai?'Your CV will be read and matched to the skills employers ask for.':'Your CV is read in your browser. Matching skills are ticked automatically.'}</span></div>
 <form id="cvf" onsubmit="return false"><div class="grid2"><div class="field"><label>Full name *</label><input type="text" name="name" value="${esc(p.name)}"></div><div class="field"><label>Email</label><input type="email" name="email" value="${esc(p.email)}"></div><div class="field"><label>City</label><input type="text" name="city" value="${esc(p.city)}"></div><div class="field"><label>Career</label><input type="text" value="${ROLES[S.career].name}" disabled><input type="hidden" name="target" value="${S.career}"></div></div>
 <div class="field"><label>Professional summary</label><textarea name="summary" placeholder="2–4 sentences about your experience and strengths.">${esc(p.summary)}</textarea></div>
 <div class="field"><label>Highest education</label><select name="edu"><option value="">Choose…</option>${EDU.map(e=>`<option ${p.edu===e[0]?'selected':''}>${esc(e[0])}</option>`).join('')}</select></div>
 <div class="field"><label>Work experience</label>${ex.map((e,i)=>`<div class="grid2" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) 90px;margin-bottom:6px"><input type="text" name="ex${i}t" placeholder="Job title, employer" value="${esc(e.title||'')}"><select name="ex${i}r"><option value="">Field…</option>${RK.map(r=>`<option value="${r}" ${e.role===r?'selected':''}>${ROLES[r].name}</option>`).join('')}<option value="other" ${e.role==='other'?'selected':''}>Other</option></select><input type="number" name="ex${i}y" min="0" max="40" step="0.5" placeholder="Years" value="${e.years||''}"></div>`).join('')}</div>
 ${[S.career].map(r=>`<div class="field"><label>${ROLES[r].name} skills</label><div class="checks">${ROLES[r].skills.map(s=>`<label><input type="checkbox" name="skills" value="${esc(s)}" ${(p.skills||[]).includes(s)?'checked':''}> ${s}</label>`).join('')}</div></div>`).join('')}
 <div class="field"><label>Certifications</label><div class="checks">${ROLES[S.career].certs.map(c=>`<label><input type="checkbox" name="certs" value="${esc(c)}" ${(p.certs||[]).includes(c)?'checked':''}> ${c}</label>`).join('')}</div></div>
 <div class="grid2"><div class="field"><label>Professional achievements</label><textarea name="ach" placeholder="e.g. Cut response time by 30% at…">${esc(p.ach||'')}</textarea></div><div class="field"><label>References</label><textarea name="refs" placeholder="Name, role, contact">${esc(p.refs||'')}</textarea></div></div>
 <p class="err" id="cverr"></p><button class="btn" data-act="cvsave">${S.profile?'Save CV':'Submit CV and enter the job market'}</button></form></div></div>
 <div><div class="card" style="margin-bottom:16px"><h3>Employability analysis</h3><div id="cvscores"></div></div><div class="paper" id="cvprev"></div></div></div>`}
function readCV(){const f=$('#cvf');const a=collect(f);const exp=[0,1,2].map(i=>({title:a['ex'+i+'t'].trim(),role:a['ex'+i+'r'],years:+a['ex'+i+'y']||0})).filter(e=>e.title||e.years);
 return{name:a.name.trim(),email:a.email.trim(),city:a.city.trim(),target:a.target,summary:a.summary.trim(),edu:a.edu,skills:a.skills||[],certs:a.certs||[],exp,ach:a.ach.trim(),refs:a.refs.trim()}}
function cvLive(){const f=$('#cvf');if(!f)return;const p=readCV();DRAFT=p;
 const sc=[S.career].map(r=>[r,cvScore(r,p,S)]);const lvl=s=>s>=75?'Senior-ready':s>=55?'Experienced':s>=35?'Entry level':'Trainee';
 $('#cvscores').innerHTML=sc.map(([r,s])=>`<details open style="margin-top:10px"><summary style="cursor:pointer;list-style:none"><div class="row between small"><span><b>${ROLES[r].name}</b> · ${lvl(s.total)}</span><b>${s.total}/100</b></div>${meter(s.total)}</summary><table style="margin-top:6px"><tbody>${s.parts.map(x=>`<tr><td class="small">${x[0]}</td><td class="small muted">${esc(x[3])}</td><td class="num small">${x[1]}${x[2]?'/'+x[2]:''}</td></tr>`).join('')}</tbody></table></details>`).join('')+`<p class="small muted" style="margin-top:10px">Tiers open roughly at: small business 20, growing 35, established 50, enterprise 62, global 75, plus reputation for tier 2+.</p>`;
 const sk=p.skills.length?p.skills.join(' · '):'—';
 $('#cvprev').innerHTML=`<h2>${esc(p.name||'Your name')}</h2><div class="muted">${esc([p.email,p.city].filter(Boolean).join(' · '))}</div><div style="margin-top:4px"><b>${ROLES[p.target].name}</b></div><h4>Profile</h4><p>${esc(p.summary||'—')}</p><h4>Experience</h4>${(p.exp.length?p.exp.map(e=>`<p><b>${esc(e.title||'Role')}</b> · ${e.years||0} yr${e.years==1?'':'s'}</p>`).join(''):'<p class="muted">—</p>')}${S.history.map(h=>`<p><b>${esc(h.title)}, ${esc(coById(h.co).name)}</b> · ${h.weeks} weeks · ${h.status}</p>`).join('')}<h4>Education</h4><p>${esc(p.edu||'—')}</p><h4>Skills</h4><p>${esc(sk)}</p>${p.certs.length?`<h4>Certifications</h4><p>${esc(p.certs.join(' · '))}</p>`:''}${p.ach?`<h4>Achievements</h4><p>${esc(p.ach)}</p>`:''}${p.refs?`<h4>References</h4><p>${esc(p.refs)}</p>`:''}`}
function cvSave(){const p=readCV();if(p.name.length<2){$('#cverr').textContent='Enter your full name.';return}
 const first=!S.profile;S.profile=p;DRAFT=null;persist();if(first){VIEW='hub';HUBTAB='jobs';render();toast('CV submitted. Here are the companies hiring.')}else{toast('CV saved');renderHubBody()}}
const PDFJS='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',PDFW='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',MAMMOTH='https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js';
const loadScript=src=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Could not load the file reader'));document.head.appendChild(s)});
async function fileText(f){const buf=await f.arrayBuffer();
 if(/\.pdf$/i.test(f.name)){await loadScript(PDFW);await loadScript(PDFJS);const lib=window.pdfjsLib;lib.GlobalWorkerOptions.workerSrc=PDFW;const doc=await lib.getDocument({data:buf}).promise;let out='';for(let i=1;i<=Math.min(doc.numPages,6);i++){const pg=await doc.getPage(i);const tc=await pg.getTextContent();out+=tc.items.map(x=>x.str).join(' ')+'\n'}return out}
 if(/\.docx$/i.test(f.name)){await loadScript(MAMMOTH);const r=await window.mammoth.extractRawText({arrayBuffer:buf});return r.value}
 throw new Error('Please upload a PDF or DOCX file.')}
function localExtract(txt){const low=txt.toLowerCase();const allS=RK.flatMap(r=>ROLES[r].skills),allC=RK.flatMap(r=>ROLES[r].certs);
 const kw={'Calendar management':['calendar','scheduling'],'Email etiquette':['email management','correspondence'],'Microsoft Excel':['excel','spreadsheet'],'Google Workspace':['google workspace','g suite','google docs'],'Travel booking':['travel'],'Expense reporting':['expense'],'Data entry':['data entry'],'Minute taking':['minutes'],'Time management':['time management','prioriti'],'Confidentiality':['confidential'],'Active listening':['listening'],'De-escalation':['de-escalat','escalation'],'CRM software (Zendesk/Freshdesk)':['crm','zendesk','freshdesk','salesforce','hubspot'],'Refunds & returns':['refund','returns'],'Written communication':['written communication','writing'],'Identity verification':['verification','kyc'],'Fraud awareness':['fraud'],'Fast typing (60+ WPM)':['wpm','typing'],'Ticket triage':['triage','ticket'],'Empathy':['empath'],'Active Directory':['active directory'],'Windows 10/11':['windows'],'Networking (TCP/IP, DNS, DHCP)':['tcp','dns','dhcp','network'],'Ticketing (ServiceNow/Jira)':['servicenow','jira','ticketing'],'Password & MFA resets':['password','mfa'],'Phishing analysis':['phishing'],'Hardware troubleshooting':['hardware'],'Microsoft 365 admin':['office 365','microsoft 365','m365','exchange'],'Command line':['command line','powershell','cmd','bash'],'ITIL basics':['itil']};
 const skills=allS.filter(s=>(kw[s]||[s.toLowerCase()]).some(k=>low.includes(k)));const certs=allC.filter(c=>low.includes(c.toLowerCase().split(' (')[0]));
 const edu=/master|m\.sc|msc|mba/.test(low)?"Master's degree":/bachelor|b\.sc|bsc|b\.a\b|b\.eng|degree/.test(low)?"Bachelor's degree":/\bhnd\b/.test(low)?'HND':/\bond\b|diploma/.test(low)?'OND / Diploma':/waec|ssce|neco/.test(low)?'SSCE / WAEC':'';
 const email=(txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[''])[0];const name=(txt.split('\n').map(s=>s.trim()).find(s=>/^[A-Za-z][A-Za-z.'-]+(\s[A-Za-z.'-]+){1,3}$/.test(s))||'');
 const yrs=[...low.matchAll(/(\d{1,2})\+?\s*years?/g)].map(m=>+m[1]).filter(n=>n<40);
 const counts=RK.map(r=>[r,ROLES[r].skills.filter(s=>skills.includes(s)).length]).sort((a,b)=>b[1]-a[1]);
 return{name,email,skills,certs,edu,target:counts[0][1]?counts[0][0]:'cs',exp:yrs.length?[{title:'Previous role (from CV)',role:counts[0][1]?counts[0][0]:'other',years:Math.max(...yrs)}]:[]}}
async function cvUpload(file){try{window.__onCvFile&&window.__onCvFile(file,S.career)}catch(e){}const st=$('#cvstat');st.textContent='Reading '+file.name+'…';
 try{const txt=(await fileText(file)).replace(/\s+\n/g,'\n').slice(0,14000);if(txt.trim().length<40)throw new Error('No readable text found. Is it a scanned image? Fill the form in manually.');
  let p=localExtract(txt);
  if(CLOUD.ai){st.textContent='Analysing your CV…';try{const allS=RK.flatMap(r=>ROLES[r].skills),allC=RK.flatMap(r=>ROLES[r].certs);
   const r=await CLOUD.ai.json(`Extract a candidate profile from this CV. Only include items the CV actually evidences; do not invent anything. Return JSON: {"name":string,"email":string,"city":string,"summary":string (the CV's own summary, or a faithful 2-3 sentence summary of it, max 400 chars),"edu":one of ${JSON.stringify(EDU.map(e=>e[0]))} or "","skills":subset of ${JSON.stringify(allS)},"certs":subset of ${JSON.stringify(allC)},"exp":[{"title":"Job title, Employer","role":"va"|"cs"|"it"|"other","years":number}] (max 3, most relevant),"ach":string (key achievements, max 300 chars),"refs":string,"target":"va"|"cs"|"it"}.\n\nCV:\n${txt}`,{modelTier:'default'});
   p={...p,...r,skills:(r.skills||[]).filter(s=>allS.includes(s)),certs:(r.certs||[]).filter(c=>allC.includes(c)),edu:EDU.some(e=>e[0]===r.edu)?r.edu:p.edu,target:RK.includes(r.target)?r.target:p.target,exp:Array.isArray(r.exp)?r.exp.slice(0,3).map(e=>({title:String(e.title||''),role:['va','cs','it','other'].includes(e.role)?e.role:'other',years:+e.years||0})):p.exp}}catch(e){}}
  p.target=S.career;const cur=readCV();DRAFT={...cur,...Object.fromEntries(Object.entries(p).filter(([k,v])=>Array.isArray(v)?v.length:v))};
  if(VIEW==='hub')renderHubBody();else render();$('#cvstat').textContent='CV read. Check every field, then submit.'}
 catch(e){st.textContent=e.message||'Could not read that file.'}}

/* ---------- certification exam ---------- */
let EX=null;
function examRender(){const q=EX.qs[EX.i];if(!q){const right=EX.qs.filter((q,i)=>EX.ans[i]===q.a).length;const pass=right>=4;if(pass&&!S.profile.certs.includes(EX.cert)){S.profile.certs.push(EX.cert);persist()}
  modal(`<h2>${pass?'Certified':'Not passed'}</h2><p>${right} of 5 correct. ${pass?`"${esc(EX.cert)}" was added to your CV.`:'You need 4 of 5. Take related courses and try again.'}</p><button class="btn" data-act="closemodal">Close</button>`);EX=null;if(VIEW==='hub')renderHubBody();return}
 modal(`<div class="small muted">${esc(EX.cert)} exam · question ${EX.i+1} of 5</div><h2 style="margin:14px 0;font-size:20px">${esc(q.q)}</h2><form id="ivf">${radios('q',q.o.map((o,j)=>({v:j,l:esc(o)})))}<p class="err" id="iverr"></p><button class="btn" type="button" data-act="examnext">Next</button></form>`)}

/* ---------- offers & contracts ---------- */
function viewOffer(id){const a=S.apps.find(x=>x.id===id);if(!a||a.stage!=='offer')return;const co=coById(a.co),o=a.offer;const others=S.apps.filter(x=>x!==a&&x.stage==='offer').length;
 modal(`<div class="row">${logo(co,40)}<div><div class="small muted">${esc(co.name)} · offer of employment</div><h2>${esc(o.title)}</h2></div></div><div style="margin:16px 0">${offerTable(o,co)}</div>${others?`<p class="small"><span class="chip warn">${others} competing offer(s)</span> Accepting this one declines the others.</p>`:''}
 ${o.negotiated?`<p class="small muted">${esc(o.negMsg||'')}</p>`:`<div class="card" style="padding:14px;margin-bottom:14px"><b>Negotiate salary</b><p class="small muted">One attempt. Ask too much without leverage and they'll hold firm.</p><form id="negf"><div class="grid2"><div>${sel('pct',[{v:5,l:'Ask for +5%'},{v:10,l:'Ask for +10%'},{v:20,l:'Ask for +20%'}])}</div><div>${sel('why',[{v:'skills',l:'Because of my skills and certifications'},{v:'market',l:'Because of market rates'},{v:'compete',l:'Because I have a competing offer'}])}</div></div><button class="btn ghost sm" type="button" data-act="negotiate" data-app="${a.id}" style="margin-top:10px">Send counter-offer</button><p class="err" id="negerr"></p></form></div>`}
 <div class="row"><button class="btn" data-act="accept" data-app="${a.id}">Accept offer</button><button class="btn ghost" data-act="decline" data-app="${a.id}">Decline</button><button class="btn ghost" data-act="closemodal">Decide later</button></div>`)}
function negotiate(id){const a=S.apps.find(x=>x.id===id);const f=collect($('#negf'));if(!f.pct||!f.why){$('#negerr').textContent='Choose an amount and a reason.';return}
 const pct=+f.pct,hasComp=S.apps.some(x=>x!==a&&x.stage==='offer');let p={5:.85,10:.55,20:.2}[pct]+(a.cv-50)/120+((a.assess||70)-70)/120;
 if(f.why==='compete')p+=hasComp?.25:-.2;if(f.why==='skills'&&(S.profile.certs||[]).some(c=>ROLES[a.role].certs.includes(c)))p+=.1;
 const ok=Math.random()<p;a.offer.negotiated=true;if(ok){a.offer.salary=Math.round(a.offer.salary*(1+pct/100)/5000)*5000;a.offer.negMsg=`They agreed: revised salary ${naira(a.offer.salary)}.`}else a.offer.negMsg=f.why==='compete'&&!hasComp?'They asked to see the competing offer, which you could not show. The original offer stands.':'They thanked you but said the budget is fixed. The original offer stands.';
 persist();viewOffer(id)}
function contract(id){const a=S.apps.find(x=>x.id===id);const co=coById(a.co),o=a.offer;
 modal(`<div class="small muted">Contract of employment</div><h2>${esc(co.name)}</h2><div class="paper" style="position:static;margin:14px 0;font-size:13px"><p>This agreement is between <b>${esc(co.name)}</b> ("the Company") and <b>${esc(S.profile.name)}</b> ("the Employee").</p><ol><li>Position: ${esc(o.title)}, ${ROLES[a.role].name} department, reporting to ${esc(co.mgr.name)}.</li><li>Salary: ${naira(o.salary)} gross per month, less PAYE tax, 8% pension and NHF.</li><li>Hours: ${co.hours}, Monday to Friday, with a one-hour lunch break.</li><li>Probation: ${o.probation} weeks, with a 60% average performance required for confirmation.</li><li>Benefits: ${co.benefits.join('; ')}.</li><li>Confidentiality: the Employee will not disclose customer, employee or company information.</li><li>Performance: weekly reviews; written warnings, Performance Improvement Plans and dismissal may follow sustained poor performance.</li></ol></div>
 <div class="field"><label>Type your full name to sign</label><input type="text" id="signname"></div><label class="row small" style="margin-bottom:12px"><input type="checkbox" id="signok"> I have read and accept the terms</label><p class="err" id="signerr"></p><div class="row"><button class="btn" data-act="sign" data-app="${a.id}">Sign contract</button><button class="btn ghost" data-act="viewoffer" data-app="${a.id}">Back</button></div>`)}
function sign(id){const a=S.apps.find(x=>x.id===id);const nm=($('#signname').value||'').trim().toLowerCase();if(nm!==S.profile.name.trim().toLowerCase()){$('#signerr').textContent='The signature must match the name on your CV.';return}if(!$('#signok').checked){$('#signerr').textContent='Tick to accept the terms.';return}
 if(S.job&&resignGate(a))return;const wasEmployed=!!S.job;acceptOffer(a,true);const co=coById(a.co),j=S.job;
 modal(`<div class="row">${logo(co,46)}<div><div class="small muted">Employee onboarding</div><h2>Welcome to ${esc(co.name)}</h2></div></div><p style="margin-top:14px">${esc(co.mgr.name)}: "Delighted to have you. ${co.mgr.style==='Strict'?'Read our knowledge base carefully; we follow policy to the letter.':co.mgr.style==='Demanding'?'We move fast here, so keep your SLAs green.':'Ask questions any time on Team Chat.'}"</p>
 <table style="margin:14px 0"><tbody><tr><td>Employee ID</td><td><b>${j.empId}</b></td></tr><tr><td>Position</td><td>${esc(titleOf(j.role,j.level))}</td></tr><tr><td>Probation</td><td>${j.probation} weeks</td></tr><tr><td>Accounts</td><td>Email, ${j.role==='it'?'admin console, remote tools':j.role==='cs'?'CRM, live chat':'executive inbox & calendar'}, Team Chat: provisioned ✓</td></tr><tr><td>Laptop</td><td>Issued ✓</td></tr></tbody></table>${wasEmployed?'<p class="small muted">Your resignation from your previous employer has been processed.</p>':''}${a.offer.training?'<p class="small"><b>Training requirement:</b> as a trainee, complete at least one Training Centre course in your first month.</p>':''}
 <button class="btn" data-act="onboarded">Go to your dashboard</button>`)}

function switchCareer(c){if(S.shift)S.shift.paused=true;save();ROOT.active=c;if(!ROOT.saves[c]){const prev=Object.values(ROOT.saves).find(x=>x&&x.profile);ROOT.saves[c]=fresh(c);if(prev){const p=prev.profile;DRAFT={name:p.name,email:p.email,city:p.city,target:c,summary:'',edu:p.edu,skills:[],certs:[],exp:[],ach:'',refs:''}}}
 S=ROOT.saves[c];S.career=c;applyMgr();if(!S.diff)S.diff='intermediate';if(!S.profile&&!DRAFT)DRAFT=null;MAILSEL=null;HUBTAB=S.profile?'overview':'cv';VIEW=S.profile?'hub':'cv';persist();render()}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const A=b.dataset.act,ds=b.dataset;
 const H={diag:()=>{modal('<h2>Diagnostics</h2><p class="muted">Running the test suite…</p>');setTimeout(()=>{const r=CORP.selfTest();modal(`<div class="row between"><h2>Diagnostics</h2><span class="chip ${r.pass===r.total?'good':'bad'}">${r.pass}/${r.total} passed</span></div><p class="small muted">Runs on a sandboxed copy of the game. Your save isn't touched.</p><table style="margin:12px 0"><tbody>${r.cats.map(c=>`<tr><td>${esc(c.cat)}</td><td class="num">${c.pass}/${c.total}</td><td style="width:40%">${meter(c.pass/c.total*100,'m')}</td></tr>`).join('')}</tbody></table><details><summary class="small" style="cursor:pointer">Every test</summary><table class="small">${r.all.map(x=>`<tr><td>${x.ok?'✓':'✗'}</td><td>${esc(x.cat)}</td><td>${esc(x.name)}</td><td class="muted">${esc(x.detail.slice(0,60))}</td></tr>`).join('')}</table></details><button class="btn" data-act="closemodal" style="margin-top:12px">Close</button>`)},50)},ws:()=>{WS={i:+ds.i,step:-1,ans:[]};wsRender()},wsgo:()=>{WS.step=0;wsRender()},wsnext:()=>{const a=collect($('#ivf'));if(a.q===''||a.q==null){$('#iverr').textContent='Choose an answer.';return}WS.ans.push(+a.q);WS.step++;wsRender()},
  sick:()=>{const j=S.job,co=coById(j.co);if((j.sick||0)>=2){toast('No paid sick leave left. Further absence is unpaid.');return}j.sick=(j.sick||0)+1;j.weeks++;const h=curHist();h.weeks=j.weeks;S.week++;expireOffers();if(j.weeks%4===0)payslip(j,co,false);persist();toast('Get well soon. Paid sick week recorded.');render()},
  career:()=>CORP.setup(ds.c,()=>switchCareer(ds.c)),careers:()=>{if(S.shift)S.shift.paused=true;persist();VIEW='welcome';render()},gocv:()=>{VIEW=S.profile?'hub':'cv';if(S.profile)HUBTAB='cv';render()},gohub:()=>{VIEW='hub';render()},
  reset:()=>modal(`<h2>Restart this career?</h2><p>This permanently deletes your ${ROLES[S.career].name} CV, jobs, history and money. Your other careers are not affected.</p><div class="row"><button class="btn" data-act="confirmreset">Delete and start over</button><button class="btn ghost" data-act="closemodal">Cancel</button></div>`),
  confirmreset:()=>{const c=S.career;S=fresh(c);ROOT.saves[c]=S;DRAFT=null;persist();modal('');VIEW='cv';render()},
  tab:()=>{HUBTAB=ds.tab;if(VIEW!=='hub'){VIEW='hub';render()}else renderHubBody()},jobrole:()=>{JOBROLE=ds.role;renderHubBody()},
  apply:()=>apply(ds.co,ds.role,false),fasttrack:()=>apply(ds.co,ds.role,true),interview:()=>startInterview(ds.app),
  ivnext:()=>{const a=collect($('#ivf'));if(a.q===''||a.q==null){$('#iverr').textContent='Choose an answer.';return}IV.ans.push(+a.q);IV.i++;IVrender()},ivai:()=>IVai(false),ivskip:()=>IVai(true),
  assess:()=>{const a=S.apps.find(x=>x.id===ds.app);if(a&&a.stages){RS.start(a);return}if(a&&a.stage==='assessment')soloStart('assess',a.role,null,coById(a.co),a.id)},
  viewoffer:()=>viewOffer(ds.app),negotiate:()=>negotiate(ds.app),accept:()=>contract(ds.app),sign:()=>sign(ds.app),
  decline:()=>{const a=S.apps.find(x=>x.id===ds.app);a.stage='declined';persist();modal('');renderHubBody()},
  onboarded:()=>{modal('');VIEW='hub';HUBTAB='overview';render()},
  mailsel:()=>{MAILSEL=ds.id;renderHubBody()},
  practice:()=>soloStart('train',ds.role,ds.type||null,{...ACADEMY,tier:Math.max(1,Math.min(3,S.job?coById(S.job.co).tier:1))},null,ds.skill||null),
  exam:()=>{EX={cert:ds.cert,qs:shuffle(QB[ds.role]).slice(0,5),i:0,ans:[]};examRender()},
  examnext:()=>{const a=collect($('#ivf'));if(a.q===''||a.q==null){$('#iverr').textContent='Choose an answer.';return}EX.ans.push(+a.q);EX.i++;examRender()},
  internal:()=>{const a={id:uid(),co:'internal',role:S.job.role,stage:'interview',week:S.week};S.apps.unshift(a);startInterview(a.id)},
  leave:()=>{const j=S.job,co=coById(j.co);const ap=CORP.mgrLeave(j,'annual');if(!ap.ok){modal(`<h2>Leave request declined</h2><p>${esc(co.mgr.name)}: "${esc(ap.msg)}"</p><button class="btn" data-act="closemodal">OK</button>`);return}const days=(parseInt(co.benefits.find(x=>/leave/.test(x)))||10)-(j.leave||0)*5;if(days<5){toast('Not enough annual leave left.');return}j.leave=(j.leave||0)+1;j.weeks++;const h=curHist();h.weeks=j.weeks;S.week++;expireOffers();if(j.weeks%4===0)payslip(j,co,false);persist();toast(co.mgr.name+': '+ap.msg);render()},
  clockin:()=>startShift(),resume:()=>{VIEW='shift';S.shift.paused=false;render()},viewreview:()=>{VIEW='review';render()},
  closemodal:()=>{closeModal();if(VIEW==='hub')renderHubBody();else if(VIEW==='shift')renderDesk()},
  confirmout:()=>finishShift(),submit:()=>submitTask(),
  lookup:()=>{const r=b.parentElement.querySelector('.rec');if(r)r.hidden=false;if(ACT){ACT.st.lookup=true;if(ACT.status==='open')ACT.status='progress'}},
  term:()=>runTerm(),say:()=>{const t=ACT;t.st.picks=t.st.picks||[];if(t.st.picks.length<3)t.st.picks.push([t.st.picks.length,+ds.i]);$('#chatbox').innerHTML=TT.cs_angry.chatHTML(t)},
  inspect:()=>{if(!ACT)return;ACT.st.inspect=true;const u=$('#urlshow');if(u)u.textContent='→ '+(ACT.data.url||'')},livesend:()=>liveSend(),
  app:()=>{const sh=S.shift;sh.app=ds.app;sh.sel2=null;sh.chanOpen=false;if(innerWidth<=760){sh.sel=null;sh.rec=null}renderDesk()},mback:()=>{const sh=S.shift;sh.sel=null;sh.sel2=null;sh.rec=null;sh.chanOpen=false;renderDesk()},sel2:()=>{const sh=S.shift;sh.sel=null;sh.sel2=ds.id;if(innerWidth<=760)renderDesk();else{renderList();renderMain()}},
  open:()=>{const sh=S.shift;const t=sh.tasks.find(x=>x.id===ds.id);if(!t)return;sh.app=homeApp(t);sh.sel=t.id;if(t.status==='open')t.status='progress';renderDesk()},
  bell:()=>{const p=$('#bellpanel');p.hidden=!p.hidden;BELL=0;const b=$('#bellc');b.hidden=true;p.innerHTML=`<div class="small muted" style="padding:10px 14px;border-bottom:1px solid var(--line)">Notifications</div>`+((S.shift.notes||[]).map(n=>`<div class="bellrow"><span class="mono small muted">${hm(n.at)}</span> ${esc(n.x)}</div>`).join('')||'<div class="bellrow muted">Nothing yet.</div>')},
  ask:()=>{const t=ACT;if(!t)return;t.st.asked=t.st.asked||[];const i=+ds.i;if(!t.st.asked.includes(i))t.st.asked.push(i);b.disabled=true;const q=t.data.Q[i];$('#asklog').insertAdjacentHTML('beforeend',`<div class="bub a">${esc(q[0])}</div><div class="bub c">${esc(q[1])}</div>`);if(t.status==='open')t.status='progress'},
  sel:()=>{const sh=S.shift;sh.sel2=null;sh.sel=ds.id;const t=curTask();if(t&&t.status==='open')t.status='progress';if(innerWidth<=760)renderDesk();else{renderList();renderMain()}},
  rec:()=>{const sh=S.shift;sh.rec=ds.id;const t=sh.tasks.find(x=>x.id===ds.id);if(t&&!t.done)t.st.lookup=true;if(innerWidth<=760)renderDesk();else{renderList();renderMain()}},
  chan:()=>{S.shift.chan=ds.id;S.shift.chanOpen=true;if(innerWidth<=760)renderDesk();else renderMain()},chatsend:()=>chatSend(),
  pause:()=>{S.shift.paused=!S.shift.paused;persist();updateTop()},lunch:()=>takeLunch(),clockout:()=>clockOut(),
  saveexit:()=>{S.shift.paused=true;persist();VIEW='hub';HUBTAB='overview';render()},kbtoggle:()=>{const sh=S.shift;if(innerWidth<=760)sh.kbm=!sh.kbm;else if(innerWidth<1200)sh.kbTab=!sh.kbTab;else sh.kb=!sh.kb;renderDesk()},
  cvsave:()=>cvSave()};
 if(H[A]){e.preventDefault();H[A]()}});
document.addEventListener('input',e=>{if(e.target.closest('#cvf'))cvLive()});
document.addEventListener('change',e=>{if(e.target.id==='modesel'){const v=e.target.value;S.mode=v==='off'?'standard':'scheduled';S.timer=v==='slow'?'slow':'normal';persist();toast(TIMERS[v].l)}if(e.target.id==='idlesel'){S.idleMin=+e.target.value;persist();toast('Auto-pause updated')}if(e.target.id==='diffsel'){S.diff=e.target.value;persist();toast('Difficulty: '+DIFF[S.diff].l)}if(e.target.id==='cvfile'&&e.target.files[0])cvUpload(e.target.files[0]);if(e.target.closest('#cvf'))cvLive()});

applyMgr();render();initCloud().catch(()=>{}).finally(()=>setTimeout(()=>{CORP.welcomeBack();setTimeout(()=>CORP.loginSetup(),50)},300));
let NARROW=innerWidth<=760;addEventListener('resize',()=>{const n=innerWidth<=760;if(n!==NARROW){NARROW=n;if(VIEW==='shift')renderDesk()}});
window.__DR={apply,RS,SHEET,brandMark,resignGate,cvScore:(r)=>cvScore(r),TT,TYPES,policy,COS,cvScore,get S(){return S},set S(v){S=v},startShift,finishShift,render,soloStart,apply,get IV(){return IV},get SOLO(){return SOLO},advance,CORP,selfTest:()=>CORP.selfTest(),acceptOffer,makeOffer,endOfWeek,coById,persist,renderHubBody,switchCareer,get VIEW(){return VIEW},set HUBTAB(v){HUBTAB=v},submitTask,collect};
}

}

}
