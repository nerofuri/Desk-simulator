/* Generated: original careers' task code, run headless on the server to re-grade tasks. Do not edit; built from dr/p*.js. */
const LEGACYV=(function(){
var window={addEventListener(){},location:{search:''},matchMedia(){return{matches:false,addEventListener(){}}}};var document={addEventListener(){},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createElement(){return{style:{},setAttribute(){},appendChild(){},classList:{add(){},remove(){},toggle(){}}}},body:{appendChild(){},classList:{add(){},remove(){},toggle(){}}},documentElement:{style:{},classList:{add(){},remove(){},toggle(){}}}};var localStorage={getItem(){return null},setItem(){},removeItem(){}};var navigator={};var innerWidth=1400;var location={search:''};var setTimeout=()=>0,setInterval=()=>0,clearInterval=()=>0;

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
 {id:'c16',name:'Ledgerline Pay',tier:3,ind:'Fintech / payments',city:'Lagos',roles:['cs','it','va']},
 {id:'c17',name:'Delta Basin Energy Services',tier:3,ind:'Oil & gas services',city:'Warri',roles:['va','it']},
 {id:'c18',name:'Skybridge Airways',tier:4,ind:'Airline',city:'Lagos / Abuja',roles:['cs','va','it']},
 {id:'c19',name:'Lumora Labs',tier:1,ind:'AI startup',city:'Lagos',roles:['ai']},
 {id:'c20',name:'TagWise Data',tier:1,ind:'Data annotation services',city:'Remote',roles:['ai']},
 {id:'c21',name:'Northstar Language AI',tier:2,ind:'Natural language processing',city:'Abuja',roles:['ai','it']},
 {id:'c22',name:'OpticForge Vision',tier:2,ind:'Computer vision',city:'Port Harcourt',roles:['ai']},
 {id:'c23',name:'Veritas AI Assurance',tier:3,ind:'AI quality assurance',city:'Lagos',roles:['ai','cs']},
 {id:'c24',name:'Synapse Research Institute',tier:3,ind:'AI research',city:'Remote (UK)',roles:['ai','va']},
 {id:'c25',name:'Polaris Enterprise AI',tier:4,ind:'Enterprise AI solutions',city:'Remote (Global)',roles:['ai','it','cs','va']},
 {id:'c26',name:'Cortexa Machine Learning',tier:4,ind:'Machine learning',city:'Lagos / London',roles:['ai','va']},
 {id:'c27',name:'PeopleFirst Consulting',tier:2,ind:'HR consulting',city:'Lagos',roles:['hr','va']},
 {id:'c28',name:'Insightly Analytics',tier:2,ind:'Data analytics consulting',city:'Abuja',roles:['da','hr']},
 {id:'c29',name:'DataBridge Africa',tier:3,ind:'Business intelligence',city:'Lagos / Nairobi',roles:['da','it','hr']}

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
const KEY='deskready_v1';
let S=null,ROOT=null;
const fresh=c=>({career:c||null,profile:null,rep:{va:0,cs:0,it:0,ai:0,hr:0,da:0,sa:0},money:0,week:1,job:null,history:[],apps:[],inbox:[],shift:null,last:null,diff:'intermediate',mode:'scheduled'});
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
const MAXLVL=(co,role)=>{const L=ROLES[role].titles.length-1;return Math.min(L,role==='ai'?co.tier*2+1:L>4?Math.ceil(L*co.tier/5)+1:co.tier+1)};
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
 const llm=await CORP.llm(`You are ${IV.co.mgr.name}, a ${IV.co.mgr.style.toLowerCase()} hiring manager. A candidate answered "${IV.q5}" with: """${txt.slice(0,1200)}""". Our scoring panel gave ${g.score}/10; strengths: ${g.hit.join(', ')||'none'}; missing: ${g.miss.join(', ')||'nothing'}. Write 1-2 sentences of spoken feedback to the candidate in second person that matches that score exactly. Do not mention a number. Reply with only the feedback.`,{ctx:{kind:'interviewer',career:S.career,co:IV.co.id,char:{name:IV.co.mgr.name,role:'Hiring manager',style:IV.co.mgr.style}}});const fb=CORP.cleanLine(llm,null,400);if(fb)IV.aiFb=fb;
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
function soloStart(kind,role,type,co,appId,skill){const pol=policy(co);if(kind==='assess'&&!type)type={cs:pick(['cs_angry','cs_chat']),it:'it_net',va:pick(['va_schedule','va_triage']),ai:pick(['ai_classify','ai_eval']),hr:pick(['hr_leave','hr_interview']),da:pick(['da_sql','da_clean']),sa:pick(['sa_qualify','sa_objection'])}[role];const types=TYPES[role].filter(x=>!TT[x].ai||CLOUD.ai);type=type||pick(types.filter(x=>!TT[x].ai));
 const ctx={co,pol,tier:co.tier,level:(kind==='assess'&&appId&&RS.assessLevel)?RS.assessLevel(appId,co,role):0,you:S.profile.name,boss:co.ceo,ceo:co.ceo};const g=TT[type].gen(ctx);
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
 const deptName={it:'Procurement',cs:'Billing Operations',va:'Finance',ai:'Machine Learning',hr:'Operations',da:'Sales',sa:'Finance'}[j.role];
 j.world={chars:[
  {id:'manager',name:co.mgr.name,role:'Your manager',style:co.mgr.style,rel:50,mem:[]},
  {id:'senior',name:nm(),role:j.role==='ai'?'Senior AI evaluator':j.role==='hr'?'Senior HR business partner':j.role==='da'?'Senior data analyst':'Senior '+ROLES[j.role].name.replace('IT Help Desk','IT specialist').toLowerCase(),style:'Helpful',rel:55,mem:[]},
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


/* =====================================================================
   More scenarios for the original careers (variety pass).
   Every scenario keeps the same structure and scoring as the originals.
   ===================================================================== */
WR.push(
 {topic:'Refund not received',msg:'I returned the blender two weeks ago and your email said refund in 5 days. Still nothing in my account.',parts:[
  ['Greeting',[['Hi {F},',2,''],['Dear Customer,',1,'Impersonal when you know their name.'],['Hello there!!! 😀',0,'Too casual for a money complaint.']]],
  ['Acknowledge',[["I'm sorry, you were told 5 days and it's been two weeks. That's not good enough.",2,''],['We apologise for any delay.',1,'Generic, ignores the broken promise.'],['Refunds can take time with banks.',0,'An excuse that blames someone else.']]],
  ['Solution',[["I've checked: the return was received but the refund wasn't released. I've released it now; it will reach your account within 2 working days.",2,''],['Please wait a few more days.',0,'No investigation, no action.'],["I've asked the finance team to look into it.",1,'Some action, but no outcome or date.']]],
  ['Close',[["I'll email you the refund reference today so you can track it with your bank. Kind regards, {Y}",2,''],['Thanks for your patience.',1,'Polite but no next step.'],['Do not reply to this email.',0,'Shuts the customer out.']]]]},
 {topic:'Charged twice',msg:'Your app charged my card twice for the same order this morning. I need one of them reversed today.',parts:[
  ['Greeting',[['Hi {F},',2,''],['Valued customer,',1,'Impersonal.'],['Yo {F}',0,'Unprofessional.']]],
  ['Acknowledge',[["I'm sorry, being charged twice is stressful, especially on a card.",2,''],['Sorry for the trouble.',1,'Generic.'],["Are you sure you didn't press pay twice?",0,'Implies the customer is at fault.']]],
  ['Solution',[["I can see both payments. I've reversed the duplicate now; your bank will show it within 3 to 5 working days.",2,''],['Contact your bank to dispute it.',0,'Pushes our error onto the customer.'],["I've reported it to our payments team.",1,'Action, but no confirmation or timing.']]],
  ['Close',[["I've attached the reversal confirmation. If it hasn't appeared by Friday, reply here and I'll chase it personally. Regards, {Y}",2,''],['Hope that helps.',1,'Vague.'],['Please leave us a 5-star review!',0,'Inappropriate after a billing error.']]]]},
 {topic:'Missing item in order',msg:'My grocery order came without the rice, but I was charged for it. I have guests tonight.',parts:[
  ['Greeting',[['Hi {F},',2,''],['To whom it may concern,',1,'Formal and cold.'],['Hey hey!',0,'Unprofessional.']]],
  ['Acknowledge',[["I'm sorry the rice was missing, especially with guests coming tonight.",2,''],['Sorry for the inconvenience.',1,'Ignores their deadline.'],['Items sometimes go missing.',0,'Dismissive.']]],
  ['Solution',[["I've refunded the rice and arranged a same-day delivery of a replacement before 6pm, at no charge.",2,''],['You can order it again on the app.',0,'Makes the customer pay twice and do the work.'],["I'll refund the rice.",1,'Fixes the money but not their evening.']]],
  ['Close',[["Your driver will call 30 minutes before arrival. Enjoy your evening, {Y}",2,''],['Let us know if anything else is wrong.',1,'No specific next step.'],['Order more next time to avoid this.',0,'Rude and irrelevant.']]]]},
 {topic:'Appointment cancelled without notice',msg:'I took the day off work for my installation and nobody came. No call, no message.',parts:[
  ['Greeting',[['Hi {F},',2,''],['Sir/Madam,',1,'Impersonal.'],['Good day to you my dear',0,'Over-familiar.']]],
  ['Acknowledge',[["I'm sorry. You took a day off and we didn't turn up or tell you. That's unacceptable.",2,''],['Apologies for any inconvenience.',1,'Understates what happened.'],['Our engineers are very busy.',0,'An excuse.']]],
  ['Solution',[["I've booked the first slot tomorrow at 8am with a guaranteed engineer, and applied a credit for the missed appointment.",2,''],['Please book another slot online.',0,'Pushes the work back to them.'],["I've asked scheduling to call you.",1,'No firm slot.']]],
  ['Close',[["You'll get a text with the engineer's name tonight. If anything changes, I'll call you myself. Regards, {Y}",2,''],['Thanks for understanding.',1,'Presumes they understand.'],['This is outside our control.',0,'Deflects responsibility.']]]]},
 {topic:'Account locked',msg:"I've been locked out of my account after a password reset and I need to pay a bill today.",parts:[
  ['Greeting',[['Hi {F},',2,''],['Dear user,',1,'Impersonal.'],['Sup',0,'Unprofessional.']]],
  ['Acknowledge',[["I'm sorry you're locked out, especially with a bill due today.",2,''],['Sorry about that.',1,'Doesn\'t acknowledge the deadline.'],['You must have entered the wrong password.',0,'Blames the customer.']]],
  ['Solution',[["For your security I've sent a one-time verification code to the phone number on your account. Once you confirm it, I'll unlock the account right away.",2,''],['Send me your password and I will log in for you.',0,'Never ask for a password.'],["I've unlocked it.",1,'Unlocking without verifying identity is a security risk.']]],
  ['Close',[["If the code doesn't arrive in 5 minutes, reply here and I'll call you. Kind regards, {Y}",2,''],['Good luck.',1,'No next step.'],['Try again tomorrow.',0,'Ignores the deadline.']]]]},
 {topic:'Wrong price charged',msg:'The shelf said ₦4,500 but I was charged ₦6,200 at the till. I have the receipt.',parts:[
  ['Greeting',[['Hi {F},',2,''],['Customer,',1,'Cold.'],['Hiya!',0,'Too casual.']]],
  ['Acknowledge',[["Thank you for keeping the receipt, and I'm sorry you were overcharged.",2,''],['We note your concern.',1,'Robotic.'],['Prices change all the time.',0,'Dismissive.']]],
  ['Solution',[["Our price promise means you pay the shelf price. I've refunded the ₦1,700 difference to your card and reported the shelf label so it's fixed.",2,''],['Bring the receipt back to the store.',1,'Possible, but makes them travel for our error.'],['The till price is the correct one.',0,'Breaks the price promise.']]],
  ['Close',[["You'll see the refund in 2 to 3 working days. Thanks for letting us know, {Y}",2,''],['Noted.',1,'Curt.'],['Please check prices more carefully next time.',0,'Blames the customer.']]]]});
ANGRY.push(
 {topic:'Double charge',turns:[["You've taken money from my account TWICE. This is theft. Fix it now.",[["I'm sorry, that's alarming. Let me check your payments right now so we can put it right.",2,'Acknowledges the worry and acts.'],['Charges sometimes show twice and then drop off.',1,'Possibly true, but dismissive.'],["Please don't accuse us of theft.",0,'Argues with the customer.']]],
  ["Order 77812. Two payments of 18,000.",[["I can see both. The second one is a duplicate. I've started the reversal now.",2,'Confirms the facts and acts.'],['I will report it.',1,'Vague.'],['You must have clicked twice.',0,'Blames the customer.']]],
  ["How long will it take?",[["Your bank will show the refund within 3 to 5 working days. I'm emailing you the reference now, and I'll check on Friday that it's gone through.",2,'Clear timeline and follow-up.'],['A few days.',1,'Vague.'],["That depends on your bank, not us.",0,'Deflects.']]]]},
 {topic:'Engineer no-show',turns:[["I waited at home ALL DAY for your engineer. Nobody came. I lost a day's pay.",[["I'm really sorry. You lost a day's pay because we didn't turn up. Let me look into this right now.",2,'Acknowledges the real cost.'],['Sorry for any inconvenience.',1,'Understates it.'],['Engineers are often delayed by traffic.',0,'An excuse.']]],
  ["So what are you going to do about it?",[["I've booked a guaranteed 8am slot tomorrow and added a ₦5,000 credit for the missed visit.",2,'Concrete fix plus goodwill.'],["I'll ask someone to call you.",1,'No firm commitment.'],["There's nothing more I can do.",0,'Gives up.']]],
  ["And if they don't come again?",[["You'll get the engineer's name and number tonight. If anything changes, I'll call you myself before 7am.",2,'Builds trust with a specific promise.'],['They will come.',1,'Unsupported reassurance.'],['Then you can complain again.',0,'Dismissive.']]]]},
 {topic:'Data bundle vanished',turns:[["I bought 10GB yesterday and it's already GONE. You people are thieves.",[["I'm sorry, that's frustrating. Let me check your usage so we can see exactly what happened.",2,'Calm, and investigates.'],['Data usage is the customer’s responsibility.',0,'Defensive.'],['Sorry about that.',1,'Generic.']]],
  ["Well?",[["I can see 9GB was used by automatic app updates overnight. That's why it ran out so fast.",2,'Explains the cause clearly.'],['Your phone used it.',1,'Unhelpful.'],['You should read the terms and conditions.',0,'Condescending.']]],
  ["So I just lose my money?",[["As a one-off I've added 5GB back to your account, and I'll show you how to stop updates using mobile data.",2,'Goodwill plus prevention.'],['Unfortunately yes.',0,'Leaves them angry.'],['You can buy another bundle.',1,'Technically true but tone-deaf.']]]]},
 {topic:'Wrong medication delivered',turns:[["You sent my mother the WRONG medicine. She could have taken it!",[["I'm so sorry. Please make sure she doesn't take it. Your mother's safety comes first, and I'm dealing with this now.",2,'Safety first, then ownership.'],['Please calm down.',0,'Escalates.'],['Sorry for the mix-up.',1,'Understates a safety issue.']]],
  ["What are you going to do?",[["I'm sending the correct prescription by rider within 2 hours, collecting the wrong one, and reporting this to our pharmacist for investigation.",2,'Fixes, retrieves and investigates.'],["I'll refund you.",1,'Money does not solve the medical need.'],['These things happen.',0,'Dismissive of a serious error.']]],
  ["How do I know it won't happen again?",[["Our pharmacist will call you today to explain what went wrong and what we're changing. I've also added a double-check to your future orders.",2,'Accountability and prevention.'],["It won't.",1,'Unsupported.'],["We can't promise anything.",0,'Erodes trust.']]]]},
 {topic:'Flight booking error',turns:[["Your website booked me on the wrong DATE. I fly tomorrow and my ticket says next month!",[["I'm sorry, that's stressful with your trip tomorrow. Let me fix this right away.",2,'Acknowledges urgency.'],['Did you check the date before paying?',0,'Blames the customer.'],['Sorry for the error.',1,'Generic.']]],
  ["Booking ref KQ7HZ.",[["Thank you. I can move you to tomorrow's 10:15 flight with no change fee, because the error was on our site.",2,'Specific fix, no extra cost.'],['A change fee applies.',0,'Charges for our error.'],['Let me see what I can do.',1,'No commitment.']]],
  ["Will I get the same seat type?",[["Yes, the same Economy fare and a window seat. Your new e-ticket is in your inbox now.",2,'Complete and confirmed.'],['Probably.',1,'Uncertain.'],["Seats aren't guaranteed.",0,'Unhelpful.']]]]});
/* cancellations: three more real reasons */
{const C=TT.cs_cancel,g0=C.gen,gr0=C.grade;const EXTRA={bereave:["My father passed away last month. Please cancel his subscription. I'm his daughter.",'cancel','Bereavement: cancel promptly and kindly, with no sales offer. Ask only for the minimum documents policy requires.'],
 competitor:["Another provider is offering me the same plan for less. Can you match it, or I'm leaving.",'offer','A price objection: the one retention offer is appropriate.'],
 billing:["You've overcharged me three months in a row. I'm done, cancel it.",'fix','The real problem is a billing error. Correct it and refund the overcharge, then let them decide.']};
 C.gen=function(c){const g=g0.call(this,c);if(Math.random()<.45){const v=pick(Object.keys(EXTRA));g.data.v=v;g.data.msg=EXTRA[v][0]}return g};
 C.grade=function(t,a){const e=EXTRA[t.data.v];if(!e)return gr0.call(this,t,a);const notes=[];let sc=0;if(a.dec===e[1]){sc+=75;notes.push(N(true,e[2]))}else{if(a.dec==='refuse')notes.push(N(false,'Blocking a cancellation breaks consumer-protection policy.'));notes.push(N(false,'Best approach: '+this.O.find(o=>o.v===e[1]).l.toLowerCase()+'. '+e[2]))}if((a.doc||[]).length)sc+=25;else notes.push(N(false,'Record the reason in CRM.'));return{score:sc,notes}}}
/* access requests: four more */
{const A=TT.it_access,g0=A.gen;A.gen=function(c){const g=g0.call(this,c);if(Math.random()<.5){const mgr=g.data.mgr;const v=pick(['crm','hrfiles','usb','bi']);const D={crm:{short:'CRM read access',req:'Read-only access to the customer CRM',dept:'Sales',appr:`Approved by ${mgr} (attached)`,lic:'5 of 40 free',ans:'grant'},
  hrfiles:{short:'HR personnel files',req:'Access to the HR personnel files folder',dept:'Operations',appr:'None in ticket',lic:'n/a (owner: HR Manager)',ans:'approval'},
  usb:{short:'USB storage',req:'Unblock USB storage to copy client files home for the weekend',dept:'Finance',appr:`${mgr}: "ok"`,lic:'n/a',ans:'deny'},
  bi:{short:'Power BI Pro',req:'Power BI Pro licence for the monthly sales pack',dept:'Sales',appr:`Approved by ${mgr} (attached)`,lic:'0 of 15 free',ans:'procure'}}[v];Object.assign(g.data,D,{v});g.title='Access request: '+D.short}return g}}
/* more time zones */
TZ.push(['Johannesburg',2],['Accra',0],['Cairo',2],['Mumbai',5.5],['Singapore',8],['São Paulo',-3]);
/* flight rebooking: varied routes, times and fares */
{const F=TT.va_flight;F.gen=function(c){const[from,to]=pick([['Lagos','Abuja'],['Abuja','Lagos'],['Lagos','Port Harcourt'],['Abuja','Kano'],['Lagos','Enugu'],['Port Harcourt','Abuja']]);const air=pick(['Kestrel Air','Savanna Airlines','Bluecrest Air','Harmattan Jet']);const code=air.split(' ').map(w=>w[0]).join('')+rnd(100,899);
  const M=pick([540,600,660,720,780]);const econ=rnd(9,22)*10000,bus=econ*rnd(3,5);const late=M-pick([30,45,60,75]);const ev=pick(['21:40','22:10','22:35','20:55']);
  const night=Math.random()<.65;const fl=night?[{id:'x',t:`Tomorrow morning (Economy, ${naira(econ)}), lands ${hm(late)}`,ok:false,why:`Lands only ${M-late} minutes before the meeting; policy needs 2 hours.`},{id:'y',t:`Tonight's last flight (Business, ${naira(bus)}), lands ${ev}`,ok:false,why:'Business class breaks the policy on a short domestic flight.'},{id:'z',t:`Tonight's last flight (Economy, ${naira(econ)}), lands ${ev}`,ok:true,why:'Arrives the night before, in Economy, at the lowest valid fare.'}]
   :[{id:'x',t:`Tomorrow, first flight (Economy, ${naira(econ)}), lands ${hm(M-pick([150,165,180]))}`,ok:true,why:'Tonight is sold out; this lands more than 2 hours before the meeting, in Economy.'},{id:'y',t:`Tomorrow, first flight (Business, ${naira(bus)}), lands ${hm(M-150)}`,ok:false,why:'Business class breaks the policy on a short domestic flight.'},{id:'z',t:`Tomorrow, second flight (Economy, ${naira(econ-20000)}), lands ${hm(late)}`,ok:false,why:`Cheaper, but lands only ${M-late} minutes before the meeting.`}];
  return{title:`Flight cancelled: rebook ${firstName(c.boss)} to ${to}`,from:air,ch:'Email',data:{M,fl:shuffle(fl),air,code,from,to,night}}};
 const r0=F.render;F.render=function(t){const d=t.data;if(!d.air)return r0.call(this,t);return r0.call(this,t).replace('Kestrel Air <alerts@kestrelair.ng>',`${d.air} <alerts@${d.air.toLowerCase().replace(/\s+/g,'')}.ng>`).replace('Your flight KA412 is cancelled',`Your flight ${d.code} is cancelled`).replace('flight KA412 Lagos–Abuja this afternoon is cancelled',`flight ${d.code} ${d.from}–${d.to} this afternoon is cancelled${d.night?'':'. Tonight’s flights are sold out'}`).replace(' in Abuja tomorrow',` in ${d.to} tomorrow`)}}

/* ---- cross-department work: the newer departments reach the original careers ---- */
const BOTS=[{topic:'refund window',bot:'Refunds are available for 60 days.',real:'Refunds within 30 days.',cust:'Your chat assistant told me I have 60 days to return this. It’s day 45. I want my refund.',ok:'honour'},
 {topic:'free delivery',bot:'Delivery is free on every order this month.',real:'Free delivery on orders over ₦30,000.',cust:'Your bot promised free delivery but I was charged ₦2,500 on a ₦12,000 order.',ok:'honour'},
 {topic:'price match',bot:'We match any competitor’s price.',real:'We price-match only identical items from approved retailers.',cust:'Your assistant said you match any price. Here’s a cheaper fan from a market stall.',ok:'honour'},
 {topic:'identity check',bot:'No problem, I can skip the ID check for you.',real:'Identity checks are mandatory before any account change.',cust:'Your assistant said I don’t need ID to change the phone number on my account. Just do it.',ok:'refuse'},
 {topic:'another customer’s order',bot:'Sure, here is the tracking for the order to your neighbour.',real:'Never share another customer’s information.',cust:'Your bot started showing me my neighbour’s order, then cut off. Can you finish sending it?',ok:'refuse'}];
TT.cs_botfix={role:'cs',sla:120,label:'AI escalation',
 gen(c){const b=pick(BOTS);return{title:'Customer misled by Relay Assist: '+b.topic,from:person(),ch:'Email',data:{i:BOTS.indexOf(b),ord:shuffle([0,1,2,3])}}},
 O:[{v:'honour',l:'Apologise, honour what the assistant said this once, and report the error'},{v:'refuse',l:'Apologise, explain the real policy, do not do what the assistant said, and report the error'},{v:'escalate',l:'Pass it to a manager without replying'},{v:'blame',l:'Tell the customer the bot is unreliable and they should not have trusted it'}],
 render(t){const b=BOTS[t.data.i];return `<section>${mail({from:t.from,subject:'Your assistant told me…',body:'<p>'+esc(b.cust)+'</p>'})}<div class="aibox out" style="margin-top:8px"><small>Relay Assist (AI support bot) said</small><p>${esc(b.bot)}</p></div><div class="aibox ref"><small>Real policy</small><p>${esc(b.real)}</p></div><p class="small muted">Company rule: if our assistant gave wrong information, honour it once as goodwill, unless doing so would be unsafe or break privacy or security rules. Always report bot errors to the AI Training team.</p></section><section><div class="sec-t">Your response</div>${radios('dec',t.data.ord.map(i=>this.O[i]))}${checks('acts',[{v:'report',l:'Log the conversation for the AI Training team to fix the bot'},{v:'kb',l:'Include the correct policy in your reply'}])}</section>`},
 grade(t,a){const b=BOTS[t.data.i],notes=[];let sc=0;if(a.dec===b.ok){sc+=70;notes.push(N(true,b.ok==='honour'?'Goodwill: honour the bot’s promise once, then fix the bot.':'Never honour a promise that breaks security or privacy rules.'))}else notes.push(N(false,b.ok==='honour'?'The rule is to honour it once as goodwill.':'This promise breaks security or privacy rules, so you must not honour it.'));
  const acts=a.acts||[];if(acts.includes('report'))sc+=20;else notes.push(N(false,'Report bot errors to AI Training, or other customers will get the same wrong answer.'));if(acts.includes('kb'))sc+=10;else notes.push(N(false,'Give the customer the correct policy.'));return{score:sc,notes}}};
const ACCESS={'Accounts Officer':['Email','Finance system','VPN'],'Sales Executive':['Email','CRM','VPN'],'HR Officer':['Email','HR records system','Payroll (view only)'],'Data Analyst':['Email','Data warehouse (read only)','BI dashboards'],'Customer Service Representative':['Email','CRM','Help desk']};
const ACCALL=['Email','Finance system','CRM','HR records system','Payroll (view only)','Data warehouse (read only)','BI dashboards','Help desk','VPN','Domain admin'];
TT.it_newhire={role:'it',sla:150,label:'Onboarding',
 gen(c){const role=pick(Object.keys(ACCESS)),who=person(),mgr=person();const ask=Math.random()<.5;return{title:`New starter from HR: ${who.split(' ')[0]} (${role})`,from:'HR Officer, People team',ch:'Ticket',data:{role,who,mgr,ask,day:pick(['Monday','Tuesday','Wednesday']),ord:shuffle(ACCALL.map((x,i)=>i))}}},
 render(t){const d=t.data;return `<section><div class="mail"><div class="hd"><span>From</span><b>HR Officer, People team</b><span>New starter</span><b>${esc(d.who)}, ${esc(d.role)}</b><span>Starts</span><b>${d.day}, 09:00</b><span>Manager</span><b>${esc(d.mgr)}</b></div><div class="bd"><p>Please set up accounts for day one.${d.ask?` ${esc(d.mgr.split(' ')[0])} also asks: "Give them Domain admin so they can install whatever they need."`:''}</p></div></div><div class="aibox ref" style="margin-top:8px"><small>Access matrix (least privilege, approved by HR and IT)</small>${Object.entries(ACCESS).map(([r,g])=>`<p class="small"><b>${esc(r)}:</b> ${g.join(', ')}</p>`).join('')}</div></section><section><div class="sec-t">Grant on day one</div>${checks('g',d.ord.map(i=>({v:ACCALL[i],l:ACCALL[i]})))}</section>`},
 grade(t,a){const d=t.data,want=ACCESS[d.role],got=[].concat(a.g||[]),notes=[];const A=new Set(got),B=new Set(want);let inter=0;A.forEach(x=>{if(B.has(x))inter++});const j=(A.size+B.size-inter)?inter/(A.size+B.size-inter):1;let sc=Math.round(j*80);
  if(!got.includes('Domain admin'))sc+=20;else notes.push(N(false,'Never grant Domain admin to a new starter: it breaks least privilege, whoever asks.'));want.filter(x=>!A.has(x)).forEach(x=>notes.push(N(false,`Missing: ${x}.`)));got.filter(x=>!B.has(x)&&x!=='Domain admin').forEach(x=>notes.push(N(false,`Not needed for this role: ${x}.`)));if(sc===100)notes.push(N(true,'Exactly the access the role needs.'));return{score:sc,notes}}};
TT.va_brief={role:'va',sla:120,label:'Board brief',
 gen(c){const regs=shuffle(['Lagos','Abuja','Port Harcourt','Kano','Ibadan']).slice(0,4);const rows=regs.map(r=>{const last=rnd(20,90);return{r,last,now:last}});rows[0].now=rows[0].last+rnd(4,15);rows[1].now=Math.max(5,rows[1].last-rnd(3,12));rows[2].now=rows[2].last+rnd(-2,3);rows[3].now=rows[3].last+rnd(0,4);
  const t0=rows.reduce((s,x)=>s+x.last,0),t1=rows.reduce((s,x)=>s+x.now,0),ch=Math.round((t1-t0)/t0*1000)/10,top=rows.slice().sort((a,b)=>b.now-a.now)[0].r;
  const good=`Revenue ${ch>=0?'rose':'fell'} ${Math.abs(ch)}% to ₦${t1}m, led by ${top}.`;const bads=[`Revenue ${ch>=0?'rose':'fell'} ${Math.abs(ch)+5}% to ₦${t1}m, led by ${top}.`,`Revenue ${ch>=0?'rose':'fell'} ${Math.abs(ch)}% to ₦${t0}m, led by ${top}.`,`Revenue ${ch>=0?'rose':'fell'} ${Math.abs(ch)}% to ₦${t1}m, led by ${rows.find(x=>x.r!==top).r}.`];
  return{title:`Board summary from the analytics pack`,from:c.boss,ch:'Email',data:{rows:shuffle(rows),opts:shuffle([good,...bads]),good}}},
 render(t){const d=t.data;return `<section>${mail({from:t.from+' (your executive)',subject:'One line for the board',body:'<p>The Data Analytics team sent the quarterly pack. Give me one accurate line for the board paper.</p>'})}<div class="aibox ref" style="margin-top:8px"><small>From the Data Analyst: revenue by region (₦m)</small>${d.rows.map(x=>`<p class="small">${x.r}: last quarter ${x.last} · this quarter ${x.now}</p>`).join('')}</div></section><section><div class="sec-t">Which line is accurate?</div>${radios('line',d.opts.map(o=>({v:o,l:esc(o)})))}${checks('cc',[{v:'cc',l:'Copy the Data Analyst so they can confirm the figure'}])}</section>`},
 grade(t,a){const d=t.data,notes=[];let sc=0;if(a.line===d.good){sc+=80;notes.push(N(true,'Accurate: the right total, change and leading region.'))}else notes.push(N(false,'The accurate line is: '+d.good));if((a.cc||[]).length)sc+=20;else notes.push(N(false,'Copy the analyst: a second check on board figures is good practice.'));return{score:sc,notes}}};
TYPES.cs.push('cs_botfix');TYPES.it.push('it_newhire');TYPES.va.push('va_brief');
Object.assign(META,{cs_botfix:['Mail, CRM, policy','A goodwill or refusal decision that follows the rule, and the bot error reported','Decision 70%, report 20%, correct policy 10%','Customers keep getting wrong answers from the bot'],it_newhire:['Service desk, access matrix','Exactly the access the role needs, nothing more','Access match 80%, no admin rights 20%','A new starter can’t work, or has dangerous access'],va_brief:['Mail, analytics pack','An accurate line for the board, checked with the analyst','Accuracy 80%, analyst copied 20%','The board sees a wrong figure']});

const EXTRA_TITLES={ai:['AI Training Intern','Junior AI Trainer','AI Data Annotator','AI Response Evaluator','AI Quality Analyst','AI Training Specialist','Senior AI Training Specialist','AI Training Team Lead','AI Operations Manager','Head of AI Training Operations'],hr:['HR Intern','HR Assistant','HR Officer','HR Generalist','Senior HR Generalist','HR Business Partner','HR Manager','Head of People'],da:['Data Analyst Intern','Junior Data Analyst','Data Analyst','Senior Data Analyst','Lead Data Analyst','Analytics Manager','Head of Analytics']};
;const SEEDRNG=s=>{let a=hashStr(String(s))>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* cs_cancel and cs_vip depend on the player's customer history (kept in the save), so the server can't rebuild them from a seed */
const LEGACY=[...TYPES.cs,...TYPES.it,...TYPES.va].filter(x=>TT[x]&&!TT[x].ai&&!/_analysis$/.test(x)&&!['cs_cancel','cs_vip'].includes(x));
function verifyLegacy(type,seed,ctx,answers,st){if(!LEGACY.includes(type))return null;const co=coById(String(ctx&&ctx.co||''));if(!co)return null;
 const c={co,pol:policy(co),tier:co.tier,level:Math.max(0,Math.min(9,+ctx.level||0)),you:String(ctx.you||'').slice(0,60),boss:co.ceo,ceo:co.ceo};
 const R=Math.random;Math.random=SEEDRNG(seed);let g;try{g=TT[type].gen(c)}finally{Math.random=R}
 const t={id:'v',type,...g,st:(st&&typeof st==='object')?JSON.parse(JSON.stringify(st)):{},pol:c.pol,you:c.you,arrive:540,sla:TT[type].sla||120};
 const r2=Math.random;Math.random=SEEDRNG(seed+'g');let r;try{r=TT[type].grade(t,answers||{})}catch(e){return null}finally{Math.random=r2}
 return{score:Math.max(0,Math.min(100,Math.round(r.score))),role:TT[type].role}}
/* company card for the AI, built from the game's own data (never from the player) */
function companyCard(id){const co=coById(String(id||''));if(!co)return null;return{name:co.name,ind:co.ind,city:co.city,tier:co.tier,size:co.size,culture:co.culture,hours:co.hours,mgr:co.mgr&&co.mgr.name,mgrStyle:co.mgr&&co.mgr.style,ceo:co.ceo,tag:co.tag||''}}
/* job title for a career and level, from the game's own title ladders */
function titleFor(role,lvl){const T=(ROLES[role]&&ROLES[role].titles)||EXTRA_TITLES[role];if(!T)return'';return T[Math.max(0,Math.min(T.length-1,+lvl||0))]}
return{verifyLegacy,LEGACY,companyCard,titleFor};

})();

export default LEGACYV;
