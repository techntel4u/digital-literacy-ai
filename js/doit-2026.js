"use strict";
/* ================= DO IT NOW TASKS (December 2026) =================
   One practical task in every module, at every level. Learners can always finish them alone, using what the module
   has just taught: nothing needs a tutor, a real email or a real account. Each one starts from an example for the
   learner's own sector, and what they write goes on their certificate as evidence.
   Narration: <prefix><module>-doit (the task), sector-doit-<key>-<sector> (the sector example), <prefix><module>-doit-fill
   (the boxes and checks). Tasks that share a sector example share its key. */
function sx(){ return SECTORS.filter(function(s){ return s.id===state.sector; })[0] || SECTORS[0]; }
function lead(t){ return t.charAt(0).toUpperCase()+t.slice(1); }
function full(t){ t=String(t).trim(); return /[.?!'"’)]$/.test(t)?t:t+"."; }
var DOITS={
 entry:{
  m1:{title:"Ask and check", key:"entry-work", scen:function(){ return "At work, you "+sEntry().work+"."; },
    intro:"Think of a question you could ask a chatbot about your work. Then plan how you will check the answer.",
    fields:[F("q","A question you could ask a chatbot",8,true),F("check","Where could you check the answer?",3,false,"For example, a website I trust"),F("person","Who could you ask?",3,false,"For example, my boss or my tutor")],
    check:["My question has no names or private details","I will check the answer before I use it"]},
  m2:{title:"Be honest about AI", key:"entry-honest", scen:function(){ var e=eDo(); return "You write about "+e.task+". The hard word was '"+e.word+"'."; },
    intro:"Your tutor asks you to write about your work. A chatbot explained one hard word for you.",
    fields:[F("first","What must you do before you use AI for college work?",5,true),F("stmt","What will you tell your tutor about the chatbot?",20,true,"I used a chatbot to…","aiNamed")],
    check:["I said what the chatbot did","I said I wrote the work myself"]},
  m3:{title:"Check a message", key:"entry-msg", scen:function(){ return ENTRY_MSG[state.sector]||ENTRY_MSG.general; },
    intro:"This message comes to your phone.",
    fields:[F("wrong","What looks wrong? Write two things.",10,true),F("do","What will you do?",5,true)],
    check:["I will not tap the link or reply","I will check on a website I trust, or ask someone"]},
  m4:{title:"Fix a problem", key:"entry-file", scen:function(){ return "At work, the app stops working while you are writing "+eDo().doc+"."; },
    intro:"Plan what you will do when something stops working at work.",
    fields:[F("first","What will you try first?",10,true),F("ask","It still does not work. Who will you ask?",3),F("end","What do you do when you finish on a shared computer?",5)],
    check:["I will try the easy things first","I will ask for help if it still does not work","I will sign out when I finish"]},
  m5:{title:"Make a notice", key:"entry-notice", scen:function(){ return "Your notice tells people "+eDo().notice+"."; },
    intro:"Write a short notice for the people you work with.",
    fields:[F("title","Your title",3),F("text","Your notice, in short lines",25,true)],
    check:["I used a title","I used short lines","I did not use all big letters","I read it again"]},
  m6:{title:"Reply to your boss", key:"entry-boss", scen:function(){ return "Your boss is "+eDo().boss+"."; },
    intro:"Your boss asks you to work an extra shift on Saturday. You cannot do it. Write a short, polite reply.",
    fields:[F("reply","Your reply",30,true,"Hello…","email")],
    check:["It starts with Hello and their name","I said no politely, and said sorry","It ends with Thank you and my name"]},
  m7:{title:"Keep it private", key:"entry-private", scen:function(){ return "At work, you must keep this private: "+sEntry().private+"."; },
    intro:"Think about the private information at your work.",
    fields:[F("two","Write two things you must keep private at work",8,true),F("phone","Someone you do not know phones and asks for them. What do you do?",8,true),F("tell","Who can you tell if something worries you?",3)],
    check:["I will never give private things to someone I do not know","I know who to tell"]}
 },
 l1:{
  m1:{title:"Check an AI answer", key:"l1-m1", scen:function(){ return sx().aiSlip; },
    intro:"Here's a mistake an AI tool could make in your sector.",
    fields:[F("why","Why could the tool make this mistake?",15,true),F("check","Where would you check the right answer?",8,true),F("who","Who is responsible if the mistake gets through?",5)],
    check:["I explained that AI can make things up or be out of date","I named a source I'd trust","I said a person is responsible, not the AI"]},
  m2:{title:"Write an AI statement", key:"data", scen:function(){ return "In your sector, personal details include "+sx().data+"."; },
    intro:"Never put personal details into an AI tool. You used Gemini on 14 January to make practice questions for a topic in your sector. Your brief allows it, and you checked the answers in your handbook.",
    fields:[F("stmt","Your AI statement",40,true,"I used…","statement"),F("ask","A question you could ask the AI with no personal details in it",15,true)],
    check:["My statement names the tool and the date","It says what I used it for and how I checked it","My question has no personal details"]},
  m3:{title:"SIFT a claim", key:"l1-m3", scen:function(){ return "A post says: '"+sx().claim+"'"; },
    intro:"Use SIFT on this post from your sector.",
    fields:[F("stop","Stop: what makes you want to check it?",10,true),F("inv","Investigate: what would you find out about who posted it?",10,true),
      F("find","Find better coverage: where would you look?",8,true),F("trace","Trace it back: what's the original you'd look for?",8,true),F("verdict","Would you share it now? Why?",10,true)],
    check:["I didn't decide from the post alone","I named somewhere better to look","I'd wait until I'd checked before sharing"]},
  m4:{title:"Organise your files", key:"l1-m4", scen:function(){ return "A good file name in your sector: "+sx().file+"."; },
    intro:"Plan how you'd keep your course work tidy and safe.",
    fields:[F("folders","The folders you'd make",15,true,"For example, one for each subject"),F("name","A file name of your own, in the same style",10,false,"","filename"),
      F("copy","Where you'd keep a second copy",5)],
    check:["My file name has the subject, the task and the date","Anything I can't lose has a second copy","My folders match how I'll look for things later"]},
  m5:{title:"Plan an easy-to-read guide", key:"l1-m5", scen:function(){ var g=sx().l1guide; return "Your one-page guide: "+g.charAt(0).toUpperCase()+g.slice(1)+"."; },
    intro:"Plan a one-page guide for your sector.",
    fields:[F("reader","Who will read it, and what do they need to do?",15,true),F("heads","Your headings, in order",10,true),F("access","Two things you'll do so everyone can use it",15,true)],
    check:["I started with the reader","I used headings and a list for steps","I thought about contrast, alt text and link text"]},
  m6:{title:"Share it safely", key:"data", scen:function(){ return "In your sector, personal details include "+sx().data+"."; },
    intro:"Your group is working on a document for a placement in your sector. It includes some of these details.",
    fields:[F("out","What would you take out before you share it in the class chat?",10,true),F("post","One post about your work that would help your digital footprint",10,true)],
    check:["Personal details stay out of chats","My post shows my work without anyone's private details"]},
  m7:{title:"Spot and report a scam", key:"data", scen:function(){ return "In your sector, personal details include "+sx().data+"."; },
    intro:"A message arrives at your placement. It asks you to send a list of these details to a new email address, 'for an urgent audit'.",
    fields:[F("signs","The warning signs",15,true),F("do","What you'd do",10,true),F("report","How you'd report it",8,true)],
    check:["I spotted the rush and the strange request","I wouldn't send anything or click a link","I'd tell someone straight away"]}
 },
 l2:{
  m1:{title:"Plan how you'd ask AI", key:"l2-ask", scen:function(){ return "Your question: "+SECTOR_L2_GET().ask; },
    intro:"You want to ask AI a question for your sector.",
    fields:[F("prompt","Rewrite it as a clear prompt: who you are, what you need, how you want it",40,true,"","prompt"),F("settle","Two tools disagree about the answer. How would you settle it?",20,true),
      F("source","A source you'd trust for this",5),F("leave","What must you leave out of the prompt?",8,true)],
    check:["My prompt says who I am, what I need and how I want it","I'd check differences in a trusted source","My prompt has no personal details"]},
  m2:{title:"Reference and declare", key:"l2-ask", scen:function(){ return "Your question: "+SECTOR_L2_GET().ask; },
    intro:"You're writing an assignment about this question from your sector. Your brief allows AI for research.",
    fields:[F("ref","A Harvard reference for a web page you'd use. You can make up the date you accessed it.",30,true,"","harvard"),F("cite","A sentence from your work with an in-text citation",20,true,"","cite"),
      F("stmt","An AI statement, if AI explained the topic to you",40,true,"","statement")],
    check:["My reference has the author, year, title, link and date accessed","My citation matches my reference","My AI statement says what I asked and how I checked it"]},
  m3:{title:"Settle a disagreement", key:"l2-m3", scen:function(){ return "Two sources disagree about "+SECTOR_L2_GET().dispute+"."; },
    intro:"Plan how you'd work out which source to trust.",
    fields:[F("ask","The questions you'd ask about each source",30,true),F("orig","Where you'd find the original evidence",10,true),
      F("nums","What you'd check in any numbers or charts",15,true),F("write","What you'd write if you still can't tell",15,true)],
    check:["I'd look at who wrote it, when, and their evidence","I'd go to the original","I'd say so if I can't tell yet"]},
  m4:{title:"Work across apps", key:"l2-m4", scen:function(){ return "At work, you'll get "+SECTOR_L2_GET().tools+"."; },
    intro:"Plan how you'd work with these files.",
    fields:[F("open","How you'd open and edit them in Google and in Microsoft",20,true),F("final","What format you'd send a final version in, and why",15,true),
      F("copies","Where your two copies would be",8,true),F("it","Write a message to IT about a file that won't open",40,true)],
    check:["I know which formats open where","My IT message says what I tried to do, the exact error and what I've tried"]},
  m5:{title:"Plan a data sheet", key:"l2-m5", scen:function(){ return "A spreadsheet could track "+SECTOR_L2_GET().sheet+"."; },
    intro:"Plan the spreadsheet for your sector.",
    fields:[F("cols","Your columns",10,true),F("formulas","Two formulas you'd use, and what each finds",20,true,"","formula"),
      F("chart","The chart you'd make, and its title",15,true),F("truth","How you'd make sure your chart doesn't mislead",15,true)],
    check:["Each row is one thing and each column one kind of information","My formulas start with an equals sign","My chart title says what it shows"]},
  m6:{title:"Give useful feedback", key:"data", scen:function(){ return "In your sector, personal details include "+sx().data+"."; },
    intro:"Your group is making a guide for a placement in your sector. A classmate's draft includes some of these details.",
    fields:[F("comment","Your comment: what works, what to change, and how",50,true),F("out","What must come out of the draft, and why",15,true),
      F("version","Before you make big changes to the shared guide, what do you do first?",10,true)],
    check:["I said what works first","I said what to change and how","I'd keep personal details out of the guide"]},
  m7:{title:"Protect your accounts", key:"data", scen:function(){ return "In your sector, personal details include "+sx().data+"."; },
    intro:"At work, your accounts will hold details like these. Plan how you'd keep them safe.",
    fields:[F("hacked","Your account has been hacked. What do you do, in order?",30,true),F("scam","Two signs a message might be an AI scam",15,true),F("first","The account you'd protect first with 2-step verification or a passkey, and why",10,true)],
    check:["I'd lock them out first, then warn people","I'd check before I trust a voice or message","I'd protect my most important accounts first"]}
 },
 l3y1:{
  m1:{title:"Plan a test of an AI tool", key:"l3y1-m1", scen:function(){ return "The task: "+s3().test; },
    intro:"Your manager wants to know if an AI tool can do this task for your sector.",
    fields:[F("plan","How you'd test the tool, step by step",40,true),F("check","Where you'd check its answer",8,true,"Hint: an official or expert source"),
      F("odd","An unusual case you'd include in the test",15,true),F("verdict","What your verdict would need to say",20,true),F("never","What you'd never type into the tool",8,true)],
    check:["I'd check against an official or expert source","I'd test unusual cases, not just easy ones","My verdict would say what it is and isn't fit for"]},
  m2:{title:"Write an AI log entry", key:"l3y1-m2", scen:function(){ return s3m().ai; },
    intro:"Write the log entry for this use of AI in your sector. You can make up the details.",
    fields:[F("date","Date and tool",5),F("asked","What you asked",15,true),F("used","What you used, and what you changed",15,true),F("checked","How you checked it, and who approved it",15,true)],
    check:["It says what I asked, used and changed","It says how I checked it","Someone else could follow what AI did"]},
  m3:{title:"Plan how to trace a claim", key:"l3y1-m3", scen:function(){ return "The claim: '"+full(s3().claim)+"'"; },
    intro:"This claim about your sector is going round online.",
    fields:[F("steps","How you'd trace it back, step by step",40,true),F("change","How a claim like this can change as it's passed on",20,true),F("diff","What you'd do if the original says something different",20,true)],
    check:["I'd note the exact words and where I saw them","I'd follow each source back to the original","I wouldn't rely on an AI tool to say if it's true"]},
  m4:{title:"Plan a project space", key:"l3y1-m4", scen:function(){ return "Your project: "+s3().project+"."; },
    intro:"Plan the shared space for this group project.",
    fields:[F("where","Where it will live",5),F("folders","Your folders, in order",15,true,"01 Plan, 02 Research…"),F("access","Who has access, and at what level",15,true),F("names","How you'll name files",8)],
    check:["It's in one shared place, not someone's own drive","Each person has only the access they need","Everyone knows the naming rule"]},
  m5:{title:"Make it for a real audience", key:"l3y1-m5", scen:function(){ return "You're making "+s3().audience+"."; },
    intro:"Plan this for the people in your sector who'll use it.",
    fields:[F("who","Who it's for, and what they need",15,true),F("open","Write the first two sentences in plain English",40,true),
      F("access","Three accessibility checks you'll make",20,true),F("test","How you'd test it with a real person",15,true)],
    check:["I used short, everyday words","I covered headings, contrast and alt text","I'd test it with someone from the audience"]},
  m6:{title:"Follow up and set an automatic reply", key:"l3y1-m6", scen:function(){ var e=s3m().em; return "Three working days ago, you emailed "+e[0]+" to confirm your work experience on 12 March, and asked: 'Could you tell me "+e[4]+"?' You haven't had a reply."; },
    intro:"Write a short follow-up for this placement in your sector. Then write the automatic reply you'd set for a week when you're away from college.",
    fields:[F("follow","Your follow-up email",40,true,"Dear…","email"),F("auto","Your automatic reply",30,true,"Thank you for your email. I'm away until…","autoreply")],
    check:["My follow-up is short and polite, and asks the question again","It goes in the same email thread","My automatic reply says when I'm back and who to contact"]},
  m7:{title:"Plan a safe work purchase", key:"l3y1-m7", scen:function(){ return s3m().buy; },
    intro:"Plan a purchase for a workplace in your sector.",
    fields:[F("what","What you'd buy, and why",10,true),F("ok","Who you'd ask for permission, and the budget",8,true),F("checks","How you'd check the supplier",15,true),
      F("pay","How you'd pay",5),F("records","Where the records would go",5)],
    check:["I'd get permission before I buy","I'd check the supplier is real","I'd never pay a changed bank account without phoning to check"]}
 },
 l3y2:{
  m1:{title:"Judge an AI tool", key:"l3y2-m1", scen:function(){ var t=s32(); return "The tool: "+t.tool+"."+(t.also?" "+t.also:""); },
    intro:"A business in your sector is thinking about this tool. Use the five questions.",
    fields:[F("job","Does it do the job? How you'd test it",15,true),F("fair","Is it fair? Who could it treat worse?",15,true),F("data","What data it uses, and where it goes",10,true),
      F("cost","What it would really cost",10,true),F("rec","Your recommendation, and who checks it",20,true)],
    check:["I'd test it on real and unusual cases","I thought about fairness and personal data","I named who's responsible for checking it"]},
  m2:{title:"Write a full AI statement", key:"l3y2-m2b", scen:function(){ return "Your work: "+s32().evalwork+"."; },
    intro:"You used AI to suggest a structure for this piece of work. You kept some of it and rejected the rest. You can make up the details.",
    fields:[F("policy","Where you'd find the rules for this piece of work",10,true),F("stmt","Your full AI statement",80,true,"I used… to… I asked… I kept… I rejected… I checked…","statement")],
    check:["It says which tool, what I asked and why","It says what I kept and what I rejected","It says how I checked it","I could explain it in a viva"]},
  m3:{title:"Judge a claim and its evidence", key:"l3y1-m3", scen:function(){ return DOITS.l3y1.m3.scen(); },
    intro:"Before you use this claim about your sector in your work, plan how you'd judge the evidence behind the original.",
    fields:[F("method","What you'd ask about the method: who, how many, compared with what, for how long",30,true),F("missing","What could be missing or misleading",15,true),
      F("nums","What you'd check about averages or risks",15,true),F("verdict","How you'd write it up in your work",20,true)],
    check:["I'd find the original, not just a report of it","I'd check the sample and the comparison","I'd ask: from what, to what?"]},
  m4:{title:"Choose tools for a project", key:"l3y1-m4", scen:function(){ return DOITS.l3y1.m4.scen(); },
    intro:"Choose the tools for this project in your sector.",
    fields:[F("needs","What the project needs",15,true),F("opts","Two options you'd compare",10,true),F("choice","Your choice, and why it's better",20,true),F("risk","One risk, and what you'll do about it",10,true)],
    check:["I started from the needs, not the tool","I checked cost after any free trial","I checked everyone can use it, and where the data goes"]},
  m5:{title:"Plan a portfolio piece", key:"l3y2-m2", scen:function(){ return "Your work: "+s32().folio+"."; },
    intro:"Plan how you'd show this piece in your portfolio.",
    fields:[F("brief","The brief, and who it was for",10,true),F("process","The drafts and feedback you'd show",15,true),F("privacy","What you'd remove or get permission for",10,true),F("refl","What you'd say worked, and what you'd change",15,true)],
    check:["I'd show how I got there, not just the result","I'd remove names and get permission for photos","I'd check the link in a private window"]},
  m6:{title:"Write your professional profile", key:"l3y2-m2", scen:function(){ return "Your work: "+s32().folio+"."; },
    intro:"Write a short profile that shows employers in your sector this work.",
    fields:[F("head","Your headline",10,false,"For example, Level 3 learner looking for…"),F("about","Your summary",60,true),F("search","Three things you'd check when you search your own name",20,true)],
    check:["It's honest and up to date","It shows what I can do, with evidence","I'd search my name in a private window, including images"]},
  m7:{title:"Protect your identity", key:"l3y2-m7", scen:function(){ return s3m().acct; },
    intro:"Plan how you'd protect yourself and your employer.",
    fields:[F("twofa","Where you'd turn on 2-step verification",8,true),F("never","Documents you'd never post, and why",15,true),F("mule","What you'd say if someone offered you money to use your bank account",15,true)],
    check:["My email, banking and work accounts would have 2-step verification","I'd go to websites myself, not through links","I know money muling is a crime, and who I'd tell"]}
 }
};
var ENTRY_MSG={
 business:"From 'Your Boss': I am in a meeting. Buy five gift cards for a customer now and send me the codes.",
 digital:"Your work computer has a virus! Call this number now and tell us your password.",
 childcare:"Parents! The nursery is closed tomorrow. Share this with everyone NOW!!!",
 health:"All care workers get a £500 bonus! Tap the link and type your bank details today.",
 construction:"Free work boots for all builders! Tap the link and pay £2 for delivery.",
 engineering:"Your van has failed its MOT online. Pay £35 now or you will get a fine!",
 hairbeauty:"You won a free salon chair! Send your bank details to get it today.",
 hospitality:"Your food hygiene card has ended. Pay £20 now or you cannot work!",
 creative:"A famous company wants your design! Pay £50 today to sign up.",
 sport:"Free gym membership for one year! Tap the link and type your card number.",
 travel:"Cheap flights for everyone! Pay by bank transfer today only!!!",
 uniformed:"Police: you have a fine. Pay £100 now with this link or we will come to your house.",
 education:"The college exam is cancelled! Share this NOW with your class!",
 science:"Scientists say: drink this tea and you will never get ill! Share with everyone!",
 general:"Jobcentre: you can get £300. Tap the link and type your National Insurance number."
};
var ENTRY_DOIT={
"business": {
"task": "answering phone calls from customers",
"word": "invoice",
"doc": "a letter to a customer",
"notice": "that the printer is broken",
"boss": "Ms Ahmed",
"why": "She needs to know, so someone else can answer the phones."
},
"digital": {
"task": "fixing a laptop",
"word": "update",
"doc": "notes about a broken laptop",
"notice": "to restart their computers on Friday",
"boss": "Mr Lee",
"why": "He needs to know, so someone else can fix the computers today."
},
"childcare": {
"task": "a day at the nursery",
"word": "routine",
"doc": "a plan for a painting activity",
"notice": "to wash their hands before lunch",
"boss": "Mrs Patel",
"why": "She needs to know early, so there are enough staff for the children."
},
"health": {
"task": "helping someone at a care home",
"word": "dignity",
"doc": "notes about a visit",
"notice": "to clean their hands",
"boss": "Mr Okoro",
"why": "He needs to know early, so someone can visit the people you look after."
},
"construction": {
"task": "building a wall",
"word": "foundation",
"doc": "a list of tools for a job",
"notice": "to wear a hard hat on site",
"boss": "Mr Kowalski",
"why": "He needs to know early, so the job can still start on time."
},
"engineering": {
"task": "checking a car's tyres",
"word": "tread",
"doc": "a job sheet for a car",
"notice": "that the car lift is broken",
"boss": "Ms Singh",
"why": "She needs to know, so someone else can do your jobs."
},
"hairbeauty": {
"task": "a hair colour",
"word": "patch test",
"doc": "notes about a client's colour",
"notice": "that the salon opens late on Monday",
"boss": "Ms Johnson",
"why": "She needs to know early, so she can call your clients."
},
"hospitality": {
"task": "making a safe meal",
"word": "allergen",
"doc": "a list of the allergens in a dish",
"notice": "to label all food in the fridge",
"boss": "Mr Rossi",
"why": "He needs to know early, so the kitchen has enough cooks."
},
"creative": {
"task": "making a poster",
"word": "layout",
"doc": "a draft of a poster",
"notice": "that the studio is closed on Friday",
"boss": "Ms Adeyemi",
"why": "She needs to know, so the client gets their work on time."
},
"sport": {
"task": "running a fitness class",
"word": "warm-up",
"doc": "a plan for a fitness class",
"notice": "that the gym closes early on Sunday",
"boss": "Mr Hughes",
"why": "He needs to know early, so someone else can run your class."
},
"travel": {
"task": "helping a customer book a trip",
"word": "itinerary",
"doc": "a plan for a city trip",
"notice": "that the office is closed on Monday",
"boss": "Ms Novak",
"why": "She needs to know, so someone can help your customers."
},
"uniformed": {
"task": "a fire drill",
"word": "evacuate",
"doc": "a short report about a fire drill",
"notice": "where to meet in a fire drill",
"boss": "Sergeant Clarke",
"why": "She needs to know early, so the team has enough people."
},
"education": {
"task": "helping in a classroom",
"word": "assessment",
"doc": "a worksheet for a lesson",
"notice": "that the library is closed on Wednesday",
"boss": "Mr Hassan",
"why": "He needs to know early, so the class still has support."
},
"science": {
"task": "a science experiment",
"word": "hypothesis",
"doc": "a table of results",
"notice": "to wear goggles in the lab",
"boss": "Dr Evans, the lab manager",
"why": "She needs to know, so your experiment can be moved."
},
"general": {
"task": "looking for a job",
"word": "CV",
"doc": "your CV",
"notice": "that the community centre is closed on Friday",
"boss": "Ms Brown, your manager at the shop",
"why": "She needs to know early, so someone else can work your shift."
}
};
function eDo(){ return ENTRY_DOIT[state.sector]||ENTRY_DOIT.business; }
function SECTOR_L2_GET(){ return SECTOR_L2[state.sector] || SECTOR_L2.business; }
function s3m(){ return SECTOR_L3_MORE[state.sector] || SECTOR_L3_MORE.business; }
function s32(){ return SECTOR_L3Y2[state.sector] || SECTOR_L3Y2.business; }
function doItFor(lv, m){
  var d=DOITS[lv][m], pre=lv==="l1"?"":lv+"-";
  var sc=doItScreen("Do it now: "+(/^[A-Z]{2}/.test(d.title)?d.title:d.title.charAt(0).toLowerCase()+d.title.slice(1)), lv+"-"+m, d.intro, d.fields, d.check, null, {scen:d.scen()});
  sc.clips=function(){ return [pre+m+"-doit", "sector-doit-"+d.key+"-"+state.sector, pre+m+"-doit-fill"]; };
  return sc;
}
Object.keys(DOITS).forEach(function(lv){ Object.keys(DOITS[lv]).forEach(function(m){ registerDoIt(lv+"-"+m, DOITS[lv][m].title, DOITS[lv][m].fields); }); });
