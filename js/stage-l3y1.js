"use strict";
/* ================= LEVEL 3, YEAR 1 =================
   Using digital skills in your sector. Each module takes a skill from Level 2 and puts it to work on a
   real task from the learner's course or placement: testing AI, keeping records, tracing claims,
   running a shared project, making work for a real audience, talking to clients and buying for work.
   Learners can start here without doing Level 2. The starting check, recap and catch-up screens cover the gap. */
var STAGE_CONTENT = window.STAGE_CONTENT || {};

/* Sector examples for Level 3 Year 1.
   test: a task to give an AI tool. check: where to check its answer. claim: a claim to trace. origin: where it started.
   project: a group project. audience: something to make for a real audience. */
var SECTOR_L3 = {
 business:{test:"Write a short guide to the rules on returns for an online shop.",check:"the GOV.UK guidance on consumer rights",claim:"Most small businesses fail in their first year.",origin:"the official business figures from the Office for National Statistics",project:"a market research report for a local business",audience:"a price list or a short guide for new customers"},
 digital:{test:"Write the steps to set up two-step verification for a new member of staff.",check:"the provider's own help pages",claim:"Most cyber attacks on small firms start with a phishing email.",origin:"the government's Cyber Security Breaches Survey",project:"a small website or app built by a team",audience:"a help page for people who aren't confident with technology"},
 childcare:{test:"Write an activity plan for a group of three-year-olds that's safe for a child with a nut allergy.",check:"the EYFS framework and your setting's allergy policy",claim:"Children who are read to every day start school with a much bigger vocabulary.",origin:"the original research it came from",project:"a play activity pack for a nursery",audience:"a newsletter for parents"},
 health:{test:"List what a care worker should do if a resident has a fall.",check:"your placement's falls policy and NHS guidance",claim:"Everyone needs to drink eight glasses of water a day.",origin:"NHS guidance and the research it points to",project:"a health promotion display",audience:"a leaflet for patients or residents"},
 construction:{test:"List the checks needed before working on a scaffold.",check:"guidance from the Health and Safety Executive",claim:"Most accidents on building sites happen in a worker's first week.",origin:"the Health and Safety Executive's own figures",project:"a costed plan for a small building job",audience:"a site safety notice"},
 engineering:{test:"Explain the safe steps to isolate a machine before maintenance.",check:"Health and Safety Executive guidance and the maker's manual",claim:"Electric cars need far less maintenance than petrol cars.",origin:"independent tests and the makers' service schedules",project:"a maintenance log for workshop equipment",audience:"a step-by-step guide for a workshop task"},
 hairbeauty:{test:"Write a skin test procedure for a new client before a lash tint.",check:"the product maker's instructions and your salon's policy",claim:"This serum makes hair grow twice as fast.",origin:"the study the company says it ran",project:"a social media plan for a salon",audience:"an aftercare card for clients"},
 hospitality:{test:"Write the allergen information for a dish of your choice.",check:"the Food Standards Agency's guidance on the 14 allergens",claim:"Most food poisoning comes from eating out.",origin:"the Food Standards Agency's research",project:"a menu and costing for an event",audience:"a menu with clear allergen information"},
 creative:{test:"Write a short brief for a logo for a local café.",check:"your course's brief template and what the client needs",claim:"Posts with faces in them get far more likes.",origin:"the original study, and how many posts it looked at",project:"a short film or design project for a client",audience:"a poster or social media post for a local event"},
 sport:{test:"Plan a 30-minute circuit session for beginners aged 16 to 18.",check:"guidance from your sport's governing body",claim:"Sports drinks help everyone perform better.",origin:"the research behind it, and who paid for it",project:"a training programme for a team",audience:"a session plan or poster for new members"},
 travel:{test:"Write the entry rules for a UK citizen visiting the USA.",check:"the GOV.UK foreign travel advice",claim:"Flights are always cheapest if you book on a Tuesday.",origin:"the data the claim came from",project:"an itinerary for a group trip",audience:"a travel information sheet for customers"},
 uniformed:{test:"List what to do at the scene of a minor road traffic collision.",check:"the Highway Code and official police guidance",claim:"Crime in the city has doubled.",origin:"the police's published crime figures",project:"a community safety campaign",audience:"a safety leaflet for the public"},
 education:{test:"Write a five-minute starter activity on fractions for 11-year-olds.",check:"the National Curriculum and your placement teacher",claim:"People only use 10% of their brains.",origin:"the original research, if there is any",project:"a set of learning resources for a class",audience:"a worksheet or a guide for learners"},
 general:{test:"Explain how to apply for a National Insurance number.",check:"the GOV.UK page on National Insurance numbers",claim:"Most people in the UK change jobs every two years.",origin:"the official figures from the Office for National Statistics",project:"a guide to local services for people new to the area",audience:"a short welcome guide for new learners at college"},
 science:{test:"Write a risk assessment for an experiment using a Bunsen burner.",check:"CLEAPSS guidance and your lab's own rules",claim:"This food is proven to boost your immune system.",origin:"the original study and what it actually measured",project:"a group investigation with shared data",audience:"a lab safety poster or a summary of results"}
};
function s3(){ return SECTOR_L3[state.sector] || SECTOR_L3.business; }

/* More sector examples for Level 3 Year 1, added December 2026 after a learner walkthrough.
   wr: a write-up of the Module 1 test task (right, wrong, missing). ai: an AI log example for Module 2.
   em: a placement email for Module 6 (who, where, arrive, bring, ask, course). buy: a work purchase for Module 7.
   acct: keeping work accounts safe in this sector, for Module 7. */
var SECTOR_L3_MORE = {
 business:{wr:["you can return most online orders within 14 days","it said shops never have to refund sale items","how long the shop has to pay the refund"],
  ai:"You use AI to suggest questions for a customer survey. Log which questions you kept, how you changed them and who approved the survey.",
  em:["Mr Patel","in your office","9am","my ID","who I should ask for at reception","Business"],
  buy:"You might order printer ink or stationery for the office. Watch for invoices for 'directory listings' or 'domain renewals' that nobody ordered.",
  acct:"At work you may use a finance or customer system. Never share your login, and lock your screen when you leave your desk."},
 digital:{wr:["install an authenticator app and scan the code","it said to text the backup codes to the new starter","what to do if they lose their phone"],
  ai:"You use AI to explain an error in your code. Log what you asked, what you changed in your code and how you tested it.",
  em:["Ms Begum","with your IT support team","9am","my ID","whether I'll need to bring my own laptop","Computing"],
  buy:"You might buy software licences or a cloud subscription. Watch for fake renewal emails that ask you to pay by bank transfer.",
  acct:"In IT you may be given admin access. Use it only for the job it was given for, never share it, and use a normal account for everyday work."},
 childcare:{wr:["short activities with plenty of movement","it suggested peanut butter biscuits for snack time","checking the child's allergy plan with the room leader"],
  ai:"You use AI for ideas for a sensory play activity. Log the ideas you used, how you adapted them and who checked they were safe.",
  em:["Mrs Clarke","at your nursery","8am","my DBS certificate","what I should wear","Early Years"],
  buy:"You might buy craft materials or toys for the setting. Check toys have a UKCA or CE mark, and buy from suppliers you can check.",
  acct:"Settings use apps such as Tapestry to record children's learning. Never share your login, and only take photos on the setting's own devices."},
 health:{wr:["don't move them, check for injuries and call for help","it said to help them straight back up off the floor","recording the fall and telling the senior on shift"],
  ai:"You use AI to suggest questions for a survey of residents about activities. Log which questions you kept, how you reworded them and who checked them.",
  em:["Ms Ahmed","at Oakfield Care Home","7:45am for the morning handover","my DBS certificate","who I should ask for when I arrive","Health and Social Care"],
  buy:"You might order gloves, aprons or activity supplies for residents. Use the home's approved suppliers, and ignore 'cheap PPE' offers from sellers you can't check.",
  acct:"On placement you may use a care records system. Never share your login, lock the screen when you step away, and only open the records you need for your job."},
 construction:{wr:["check the scaffold tag and the guard rails","it said anyone on site can change the scaffold","checking it again after bad weather"],
  ai:"You use AI to draft a materials list for a job. Log what you asked, what you corrected and who checked the quantities.",
  em:["Mr Hughes","on your site","7:30am","my boots, hi-vis and hard hat","where I should report when I arrive","Construction"],
  buy:"You might buy materials from a builders' merchant. Watch for emails saying a merchant's bank details have changed, and keep every delivery note.",
  acct:"Sites use apps for permits, timesheets and safety checks. Use your own login, so the record shows who really did each check."},
 engineering:{wr:["switch off and lock off at the isolator","it said a warning sign on the switch is enough","testing that the machine is dead before you start"],
  ai:"You use AI to explain a fault code. Log what it said, how you checked it in the maker's manual and what you did.",
  em:["Mr Kowalski","in your workshop","8am","my safety boots and overalls","which entrance I should use","Engineering"],
  buy:"You might order parts or tools for a job. Check the parts are genuine and the seller is real, and keep the invoice with the job record.",
  acct:"Workshops use systems for job cards and maintenance records. Use your own login, so every sign-off shows who did the work."},
 hairbeauty:{wr:["put a small amount behind the ear or in the elbow","it said you can go ahead after 10 minutes, when the maker says 48 hours","recording the test on the client's record card"],
  ai:"You use AI to write captions for the salon's social media. Log which captions you used, what you changed and who approved them.",
  em:["Ms Grant","at your salon","9am","my own scissors and combs","whether I should wear a uniform","Hair and Beauty"],
  buy:"You might order products for the salon. Buy from the brand's approved stockists, because fake products can harm clients.",
  acct:"Salons keep client details in a booking system. Never share your login, and never copy client details onto your own phone."},
 hospitality:{wr:["it listed the gluten in the flour","it said the dish was nut-free without checking the sauce","the mustard in the dressing"],
  ai:"You use AI to write menu descriptions for an event. Log what you kept, what you changed and how you checked every allergen.",
  em:["Mr Okafor","in your kitchen","2pm","my whites and my knives","which shift I'll be working","Hospitality and Catering"],
  buy:"You might order food or drink for an event. Use approved suppliers, check delivery times and keep the records for food safety.",
  acct:"Tills and booking systems use your own code or login. Never let anyone use yours, because it records every sale and refund."},
 creative:{wr:["the café's name, colours and customers","it made up a budget the client never gave","the deadline and where the logo will be used"],
  ai:"You use AI for mood board ideas. Log which ideas you used, how you made them your own and which parts are all your work.",
  em:["Ms Lewis","at your studio","10am","my portfolio","which software you use, so I can practise first","Creative Media"],
  buy:"You might buy stock images, fonts or software for a client. Check the licence lets you use them for that client's work.",
  acct:"You may be given access to a client's social media or website. Use only what you need, never change their password, and hand access back when you finish."},
 sport:{wr:["a warm-up, six stations and a cool-down","it set two minutes a station with no rest for beginners","checking for injuries or health conditions first"],
  ai:"You use AI to suggest drills for a training session. Log which drills you used, how you adapted them and who checked the session.",
  em:["Mr Reid","at your leisure centre","8am","my kit","which sessions I'll be helping with","Sport"],
  buy:"You might buy equipment or book a venue for a session. Check the equipment meets safety standards, and keep the booking confirmation.",
  acct:"Leisure centres keep members' details in a booking system. Never share your login, and never take members' details home."},
 travel:{wr:["you need a valid passport","it said UK citizens need a full visa for a holiday","applying for an ESTA before you travel"],
  ai:"You use AI to draft an itinerary. Log what you kept, what you checked on official websites and what you changed.",
  em:["Ms Novak","at your travel agency","9am","my ID","what the dress code is","Travel and Tourism"],
  buy:"You might book transport or tickets for a group. Book through official websites, and keep every confirmation.",
  acct:"Booking systems hold customers' passport and payment details. Never share your login, and lock your screen when you step away."},
 uniformed:{wr:["make the scene safe and check for injuries","it said you never have to give your details to the other driver","calling 999 if anyone is hurt or the road is blocked"],
  ai:"You use AI to summarise a public safety campaign. Log what you asked, how you checked the facts and what you wrote yourself.",
  em:["Sergeant Hall","at your community safety day","9am","my ID","where I should report when I arrive","Public Services"],
  buy:"You might buy kit or book a venue for a campaign. Use approved suppliers and keep the paperwork, because public money must be accounted for.",
  acct:"Services use systems that hold sensitive information. Only look at what you need for your job, because every search can be checked."},
 education:{wr:["a quick picture task with slices of pizza","its questions were far too hard for 11-year-olds","how you'll check who has understood"],
  ai:"You use AI for ideas for a worksheet. Log which questions you kept, how you changed them and who checked them.",
  em:["Mrs Singh","at your school","8:15am","my DBS certificate","which class I'll be working with","Education"],
  buy:"You might buy resources for a class. Use the school's approved suppliers, and keep the receipt for the school's records.",
  acct:"Schools use registers and learning platforms. Never share your login, and lock the screen before pupils can see it."},
 general:{wr:["you can apply online through GOV.UK","it said you have to pay a fee","the documents you'll need to prove who you are"],
  ai:"You use AI to explain a hard word in a reading task. Log what you asked, what it said and how you checked it.",
  em:["Mr Evans","at the community centre","10am","my ID","who I should ask for when I arrive","Level 3"],
  buy:"You might buy supplies for a college event. Ask before you spend, pay the approved way and keep the receipt.",
  acct:"Your college account opens your email, files and grades. Never share your password, and sign out of shared computers."},
 science:{wr:["tie back long hair and wear eye protection","it said to use the yellow flame for heating","what to do if someone gets burnt"],
  ai:"You use AI to explain the method for an experiment. Log what it said, how you checked it against your lab's guidance and what you changed.",
  em:["Dr Shah","in your lab","9am","my lab coat and goggles","whether I need any safety training first","Applied Science"],
  buy:"You might order chemicals or lab equipment. Only approved staff can order chemicals, and every order must be recorded.",
  acct:"Labs keep records of experiments and chemicals. Use your own login, so every record shows who did the work."}
};
Object.keys(SECTOR_L3_MORE).forEach(function(k){ var a=SECTOR_L3[k], b=SECTOR_L3_MORE[k]; Object.keys(b).forEach(function(f){ a[f]=b[f]; }); });
/* A placement email for the learner's sector. */
function sectorEmail(){
  var e=s3().em;
  return "<div class='email-card'><b>Subject:</b> Work experience on 12 March<br><br>Dear "+esc(e[0])+",<br><br>Thank you for offering me work experience "+esc(e[1])+" on 12 March. I'll arrive at "+esc(e[2])+" and bring "+esc(e[3])+".<br><br>Could you tell me "+esc(e[4])+"?<br><br>Kind regards,<br>Jordan Lee<br>Level 3 "+esc(e[5])+" student, City of Wolverhampton College</div>";
}


/* Sector clips for Level 3 Year 1. Same shape as SECTOR_CLIPS in narration.js. */
var SECTOR_CLIPS_L3Y1 = {
 m1:{"In ":["sector-l3test-@"],"Write up what you found":["sector-l3writeup-@"]},
 m2:{"In ":["sector-l3ailog-@"]},
 m3:{"Your call: a claim in your sector":["sector-l3claim-@"]},
 m4:{"In ":["sector-l3project-@"]},
 m5:{"In ":["sector-l3audience-@"]},
 m6:{"A good example":["sector-l3email-@"]},
 m7:{"In ":["sector-l3buy-@"],"Your work accounts":["sector-l3acct-@"]}
};

var LAB_RELY={yes:"Use and check",no:"Keep it human",yesNote:"You can use AI for this, then check it.",noNote:"Keep this one human.",item:"Job"};
var LAB_LOG={yes:"Good record",no:"Not enough",yesNote:"That's a good record.",noNote:"That's not enough.",item:"Record"};
var LAB_PROVE={yes:"Good evidence",no:"Weak evidence",yesNote:"That's good evidence.",noNote:"That's weak evidence.",item:"Evidence"};
var LAB_WORKS={yes:"Works",no:"Needs fixing",yesNote:"That works for everyone.",noNote:"That needs fixing.",item:"Example"};
var LAB_PRO={yes:"Professional",no:"Not yet",yesNote:"That's professional.",noNote:"That's not professional yet.",item:"Message"};

STAGE_CONTENT.l3y1 = {
 outcomes:[
  "test an AI tool on a task from your sector, record what it gets wrong and decide what it's fit for.",
  "keep a full record of how you use AI in a project, with prompts, screenshots and drafts, and explain it if asked.",
  "trace a claim from your sector back to its original source, and judge what the evidence really shows.",
  "set up and run a shared project space, with clear folders, the right access and a copy of the final work.",
  "make a piece of work for a real audience in your sector, test it with someone and check that everyone can use it.",
  "write professional emails to clients and employers, follow up politely and handle a difficult reply.",
  "buy or book safely for a work task, spot invoice scams, and keep your work accounts and your time safe."
 ],
 keywords:{
  m1:[["Test case","A task you give a tool to see how well it does."],["Edge case","An unusual example that's more likely to trip a tool up."],["Human check","A person with the right knowledge checking the work before it's used."],["Accountable","Responsible for what happens, and expected to explain it."]],
  m2:[["AI log","A running record of when and how you used AI."],["Version history","The saved versions of your work, showing how it grew."],["Authenticity","Showing that your work is really yours."],["Malpractice","Breaking the assessment rules, on purpose or by mistake."]],
  m3:[["Original source","Where a claim first came from, such as a study or official figures."],["Sample size","How many people or things were studied."],["Correlation","Two things happening together. It doesn't prove one causes the other."],["Conflict of interest","When the people behind a claim gain from you believing it."]],
  m4:[["Shared drive","A space that belongs to a team, not to one person."],["Folder structure","How the folders in a project are set out."],["Permissions","Who can view, comment on or edit a file."],["Owner","The person or team who controls a file and who can see it."]],
  m5:[["Audience","The people your work is for."],["Brief","What the person asking for the work needs."],["Plain English","Short, clear words that most people understand first time."],["Colour contrast","How much text stands out from its background."]],
  m6:[["Professional tone","Polite, clear and brief, the way you'd speak at work."],["Signature","The block at the end of an email with your name, role and contact details."],["Follow-up","A short, polite message when someone hasn't replied."],["Automatic reply","A message that goes out by itself when you're away."]],
  m7:[["Invoice","A bill from a business saying what you owe and how to pay."],["Receipt","Proof that you've paid."],["Purchase order","An official request from a business to buy something."],["Invoice fraud","When criminals send fake bills or change a supplier's bank details."]]
 },
 tasks:{
  m1:{title:"Test an AI tool",time:"about 15 minutes",
   steps:function(){ return ["Pick a real task from your course or placement. You could use the one suggested for your sector earlier in this module.","Give it to an AI tool the college allows. Use made-up details, not real people.","Check the answer against an expert source, and note what was right, what was wrong and what was missing."]; },
   record:"What task did you set, what did the tool get right and wrong, and would you recommend it to your placement for this job? Give two reasons.",
   start:"'I asked it to ... It got ... right and ... wrong. I would / wouldn't recommend it because ... and ...'"},
  m2:{title:"Start an AI log",time:"about 10 minutes",
   steps:function(){ return ["Make a new document or sheet called 'AI log' for a project you're doing now.","Add columns for the date, the tool, what you asked, what you used and how you checked it.","Fill in one entry, even if it's from a practice task, and add a screenshot of the chat."]; },
   record:"Where is your log kept, what does your first entry say, and how would it help if your assessor asked how you made your work?",
   start:"'My log is in ... My first entry: on ... I used ... to ... It would help because ...'"},
  m3:{title:"Trace a claim",time:"about 15 minutes",
   steps:function(){ return ["Find a claim about your sector in the news, on social media or from an AI tool.","Follow it back, source by source, until you reach the original.","Read what the original really says, and note anything that changed along the way."]; },
   record:"What was the claim, where did it start, and how far would you trust it now? Explain why.",
   start:"'The claim was ... It started with ... I would trust it ... because ...'"},
  m4:{title:"Set up a project space",time:"about 15 minutes",
   steps:function(){ return ["Make a shared folder for a group project, real or practice.","Add numbered folders for planning, research, drafts, final versions and records.","Share it with your group as editors and your tutor as a commenter, and write down your naming pattern."]; },
   record:"How is your space set up, who has which access, and why did you give each person that access?",
   start:"'My folders are ... I shared it with ... as ... because ...'"},
  m5:{title:"Make it for a real audience",time:"about 20 minutes",
   steps:function(){ return ["Choose a real audience from your sector and one thing they need to know or do.","Make a short leaflet, poster, slide or page for them. Use headings, plain English and good contrast.","Show it to one person like your audience, and change one thing because of what they say."]; },
   record:"Who was it for, what did you change after testing it, and why will that change help your audience?",
   start:"'I made a ... for ... I changed ... because ...'"},
  m6:{title:"Write a professional email",time:"about 10 minutes",
   steps:function(){ return ["Pick a real reason to email someone outside college, such as asking about work experience.","Write the email with a clear subject, the right greeting, one main point and a signature.","Ask your tutor or a friend to read it before you send it, or save it as a draft."]; },
   record:"Who was it to, what did you change after it was checked, and why does that make it more professional?",
   start:"'I wrote to ... about ... I changed ... because ...'"},
  m7:{title:"Plan a safe work purchase",time:"about 10 minutes",
   steps:function(){ return ["Pick something you might need to buy or book for a task on your course or placement.","Find two suppliers. For each, check the address, company number, reviews and ways to pay.","Choose one, and list the records you'd keep and where you'd keep them."]; },
   record:"What would you buy, which supplier did you choose, and what made you trust them more than the other one?",
   start:"'I'd buy ... from ... I trusted them more because ...'"}
 },
 extras:{
  m1:"Try the same task in a second AI tool. Which did better, and how could you tell?",
  m2:"Open the version history of a long piece of work. Could you use it to show someone how your work grew?",
  m3:"Find a news story about a study, then read the study's own summary. Did the headline match it?",
  m4:"Write a one-page guide called 'How we use this folder' and put it at the top of your project space.",
  m5:"Run the accessibility checker in Word or PowerPoint on your work, or check your colours with a contrast checker. What did it find?",
  m6:"Set up an email signature in Gmail or Outlook with your name, course and college.",
  m7:"Look up a business you use on Companies House. What can you find out about it?"
 },
 pledges:[
  "I will test AI on real tasks before I rely on it.",
  "I will keep real people's details out of AI tools.",
  "I will keep an AI log for every project.",
  "I will keep my drafts so I can show how my work grew.",
  "I will trace important claims back to where they started.",
  "I will keep group projects in one shared space from the start.",
  "I will give each person only the access they need.",
  "I will test my work with someone from its real audience.",
  "I will check my colours, headings and alt text before I share my work.",
  "I will write every work message as if my manager might read it.",
  "I will phone a supplier before I change any bank details.",
  "I will keep receipts and records for anything I buy for work."
 ]
};

(function(){
var R = STAGE_CONTENT.l3y1.render = {};

/* ---- Module 1 ---- */
R.m1=function(){
  var s=sector(), t=s3();
  var warm=[
   {text:"If an AI tool gets one task right, it'll get similar tasks right.",pro:false,why:"It can get the next one wrong. Test it more than once."},
   {text:"AI tools can be weaker on local rules and recent changes.",pro:true,why:"They may not know about a local policy or a change made last month."},
   {text:"Asking AI to explain how it got an answer can help you spot mistakes.",pro:true,why:"Its reasons can show where it went wrong. Still check the answer itself."},
   {text:"A workplace that uses AI doesn't need anyone to check its work.",pro:false,why:"Someone still has to check, and someone is still responsible."},
   {text:"AI can make up a source that looks completely real.",pro:true,why:"Always open the source and check it says what the AI says."}
  ];
  var rely=[
   {text:"Drafting a first version of a polite reply to a customer, which you then edit.",pro:true,why:"It saves time, and you check and change it before it goes."},
   {text:"Deciding whether a customer has a legal right to a refund.",pro:false,why:"Legal decisions need someone who knows the rules and can be held responsible."},
   {text:"Turning your rough notes into a tidy list.",pro:true,why:"It's quick, and you can easily check nothing has been changed or lost."},
   {text:"Working out a medicine dose for someone in your care.",pro:false,why:"Never. Use the label, the care plan or a qualified person."},
   {text:"Suggesting ideas for a display or a social media post.",pro:true,why:"Ideas are a good use. You choose, check and make it your own."}
  ];
  var fake=[
   {text:"Use it, but delete the broken link.",best:false,why:"If one source is made up, other parts of the answer may be too."},
   {text:"Check the rules yourself in the official source, and note what the tool got wrong.",best:true,why:"The official source settles it, and your note helps you judge the tool next time."},
   {text:"Ask the tool to fix the link.",best:false,why:"It may invent another one. Go to the official source yourself."}
  ];
  moduleRequirements.m1=[{id:"m1warm",count:warm.length},{id:"m1rely",count:rely.length},{id:"m1fake",count:1}];
  return {
   intro:"Comparing answers from AI tools is a good start. At work, the real question is which jobs you can trust a tool with, and which you can't. The only way to know is to test it.",
   screens:[].concat(
    [classifyScreen("Warm-up: true or false?","m1warm","Five quick ones to start. It isn't marked.",warm,"m1",LAB_TF),
     one("Rate yourself","<p>Be honest. You'll do this again at the end to see what's changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     catchUp("m1"),
     one("Test it like a professional",leadPic("assets/images/test-ai-tool.webp","A student in a college workshop checks an answer on his laptop against a printed guidance booklet, making notes as he goes.")+flowDiagram("Four steps","",[["Pick a real task","Use something you'd really do on placement or at work."],["Ask it","Give the tool the task, with made-up details."],["Check it","Compare the answer with an expert source."],["Record it","Note what was right, wrong and missing."]]))],
    points("What to look for",[
     ["Facts","Is every fact right? Check names, numbers, dates and rules."],
     ["Missing","What has it left out that matters?"],
     ["Out of date","Is it using old rules, prices or advice?"],
     ["Unfair","Does it treat some people differently, or assume things about them?"],
     ["Made up","Are the sources real, and do they say what it says?"]]),
    [one(secT("In "),sectorBox("<p>Try giving it this task: '"+esc(t.test)+"' Then check what comes back against "+esc(t.check)+".</p>",true)),
     one("Try the hard cases",para("Tools often do well on the usual case and slip on the unusual one.","Try a harder version: an unusual customer, a local rule or a recent change. That's where mistakes show.")),
     classifyScreen("Try it: use and check, or keep it human?","m1rely","Could you use AI for this job, as long as you check it?",rely,"m1",LAB_RELY),
     scenarioScreen("Your call: the made-up source","m1fake","You ask an AI tool to sum up the rules for a task at work. It gives a neat answer with two sources. One link goes to a page that doesn't exist. What do you do?",fake,"m1"),
     one("Write up what you found","<div class='email-card'><b>Task:</b> "+esc(t.test.replace(/\.$/,""))+"<br><b>Tool:</b> Gemini, 3 February 2027.<br><b>Right:</b> "+esc(t.wr[0])+".<br><b>Wrong:</b> "+esc(t.wr[1])+".<br><b>Missing:</b> "+esc(t.wr[2])+".<br><b>Verdict:</b> fine as a first draft. Someone who knows the rules must check it.</div><p class='muted'>A short write-up like this helps you and your team decide what a tool is good for.</p>"),
     one("Who's accountable?",leadPic("assets/images/accountable.webp","A supervisor and a young trainee look over a printed report together at a desk.")+para("If AI helps with your work and something goes wrong, you're still responsible. At work, so is your employer.","That's why workplaces have rules about which tools you can use and what you must check.")),
     one("Keep real people out",para("Never put customer, patient or client details into a tool your employer hasn't approved.","When you test a tool, use made-up names and details."))])
  };
};

/* ---- Module 2 ---- */
R.m2=function(){
  var log=[
   {text:"A screenshot of the chat with the date showing.",pro:true,why:"It shows exactly what you asked and what came back."},
   {text:"Writing 'used AI a bit' at the end of the project.",pro:false,why:"Say which tool, when, what for and how you checked it."},
   {text:"Keeping all your drafts in one document so the version history shows how it grew.",pro:true,why:"It shows your work developing over time, in your own hand."},
   {text:"Deleting the chat once you've finished, to keep things tidy.",pro:false,why:"You may need it later. Keep it until your work is marked."},
   {text:"A log entry saying what you asked, what you kept and what you changed.",pro:true,why:"That's the detail an assessor needs."}
  ];
  var asked=[
   {text:"Show your drafts, version history and AI log, and talk them through how you wrote it.",best:true,why:"Evidence of how the work grew is the best way to show it's yours."},
   {text:"Point out that AI detectors often get it wrong, and ask them to mark it as it is.",best:false,why:"Detectors do get it wrong, but that alone won't settle it. Your evidence will."},
   {text:"Offer to write a new version under supervision.",best:false,why:"That may not be needed. Showing how you made the original is fairer and quicker."}
  ];
  moduleRequirements.m2=[{id:"m2log",count:log.length},{id:"m2asked",count:1}];
  return {
   intro:"Writing an AI statement is a good start. On a longer project you might use AI many times over several weeks, and you need to be able to show how your work was made.",
   screens:[].concat(
    [catchUp("m2"),
     one("Why keep a record?",para("In a longer project, you might use AI many times over several weeks.","If your assessor asks how you made your work, a record lets you show them. It protects you.")),
     one("What goes in an AI log",leadPic("assets/images/ai-log.webp","A student in a headscarf keeps a log on her laptop, with her notes and sticky notes beside her.")+"<div class='mock-sheet stack'><table><caption class='sr'>Two entries from an AI log</caption><tr><th>Date</th><th>Tool</th><th>What I asked</th><th>What I used</th><th>How I checked</th></tr><tr><td data-label='Date'>3 Feb</td><td data-label='Tool'>Gemini</td><td data-label='What I asked'>Ideas for survey questions</td><td data-label='What I used'>2 of 8 ideas, reworded</td><td data-label='How I checked'>Tutor approved the survey</td></tr><tr><td data-label='Date'>10 Feb</td><td data-label='Tool'>Copilot</td><td data-label='What I asked'>Explain what a median is</td><td data-label='What I used'>Nothing copied. Used it to understand</td><td data-label='How I checked'>Checked in my maths notes</td></tr></table></div><p class='muted'>Keep it in the same folder as the project.</p>"),
     one(secT("In "),sectorBox("<p>"+esc(s3().ai)+"</p>",true))],
    points("Evidence you can keep",[
     ["Screenshots","Of each chat, with the date showing."],
     ["Version history","Docs and Word save every version, so you can show how your work grew."],
     ["Notes and plans","Your own rough notes, mind maps and plans."],
     ["References","Your reference list, including any AI chats you used."]]),
    [classifyScreen("Try it: good record or not enough?","m2log","Would this be a good record of your AI use?",log,"m2",LAB_LOG),
     scenarioScreen("Your call: 'Did you write this?'","m2asked","Your assessor says part of your project reads as if AI wrote it, and asks you to explain. You did write it yourself. What do you do?",asked,"m2"),
     one("AI detectors get it wrong",leadPic("assets/images/detector.webp","A worried student looks at a red warning on her screen. A tall stack of her own drafts and notebooks sits beside the keyboard.")+para("Tools that claim to spot AI writing often make mistakes, both ways. They can flag work a person wrote, and miss work AI wrote.","That's why your own evidence matters more than any detector.")),
     one("At work too",para("More and more employers ask staff to record when AI helped with a report or a client document, and who checked it.","It's the same habit, so it's worth building now.")),
     one("If you've broken the rules",para("If you realise you used AI in a way the brief didn't allow, tell your tutor straight away.","Owning up early is treated far better than being found out later."))])
  };
};

/* ---- Module 3 ---- */
R.m3=function(){
  var s=sector(), t=s3();
  var claim=[
   {text:"Search for it to see if lots of other sites say the same.",best:false,why:"Lots of sites repeating it doesn't make it true. They may all be copying each other."},
   {text:"Ask an AI tool whether it's true.",best:false,why:"AI may repeat the same claim, or invent a source. Go to the original yourself."},
   {text:"Find who they're quoting, and keep going back until you reach the original.",best:true,why:"The original shows what was really found, and whether the claim changed on the way."}
  ];
  var prove=[
   {text:"A large trial that compared people who had the treatment with people who didn't.",pro:true,why:"A comparison group shows whether the treatment made the difference."},
   {text:"Ten customers left five-star reviews.",pro:false,why:"Ten reviews can't show how well it works for most people."},
   {text:"Towns with more cafés have more dentists.",pro:false,why:"They happen together because bigger towns have more of both. One doesn't cause the other."},
   {text:"Official figures that explain how they were collected.",pro:true,why:"You can see the method and check how reliable they are."},
   {text:"A celebrity says it worked for them.",pro:false,why:"One person's story isn't evidence, especially if they're paid to say it."}
  ];
  moduleRequirements.m3=[{id:"m3claim",count:1},{id:"m3prove",count:prove.length}];
  return {
   intro:"Weighing up sources that disagree is a good start. Claims about your sector get passed on and changed until nobody remembers where they came from, or what was really found.",
   screens:[].concat(
    [catchUp("m3"),
     one("Follow the trail",leadPic("assets/images/claim-trail.webp","A student with a magnifying glass follows a trail of screens, from a post on a phone back to a full report.")+flowDiagram("Four steps","",[["Find the claim","Note exactly what it says, and where you saw it."],["Find who they cite","Look for a link, a name or a report."],["Keep going back","Each source should point to the one before."],["Read the original","See what it really says."]])),
     one("What gets lost on the way",para("By the time a claim reaches social media, it has often changed. 'May reduce' becomes 'cures'. A small study becomes 'science proves'.","Reading the original shows you what was really found."))],
    points("Questions for the original",[
     ["Who did it?","And who paid for it? Do they gain if you believe it?"],
     ["How many?","A study of 20 people tells you much less than one of 20,000."],
     ["Compared with what?","Was there a group that didn't get the treatment, for comparison?"],
     ["Does it say that?","Does the original really say what people say it says?"]]),
    [one("Together isn't the same as cause",leadPic("assets/images/ice-cream.webp","A sunny beach with a queue at an ice cream van on one side, and a man with sunburnt shoulders on the other.")+para("Ice cream sales and sunburn both go up in summer. Ice cream doesn't cause sunburn. Sunny weather causes both.","When two things happen together, look for another reason before you say one causes the other.")),
     scenarioScreen("Your call: a claim in your sector","m3claim","You see this: '"+esc(t.claim)+"' To check it, you'd need "+esc(t.origin)+". What's the best way to check it?",claim,"m3"),
     classifyScreen("Try it: good evidence or weak?","m3prove","Does this give good evidence that something works, or causes something?",prove,"m3",LAB_PROVE),
     one("Use AI carefully here",para("AI can help you find where a claim came from, but it can also invent a source.","Open every link, and check the original says what the AI says it does."))])
  };
};

/* ---- Module 4 ---- */
R.m4=function(){
  var s=sector(), t=s3();
  var missing=[
   {text:"Everyone keeping their own copy.",best:false,why:"Then nobody knows which copy is the latest."},
   {text:"Saving everything in the shared folder from the start.",best:true,why:"Everyone can find the latest version, even when someone's away."},
   {text:"Emailing the file round each night.",best:false,why:"Emails pile up, and versions get mixed up."}
  ];
  var items=[
   {text:"Giving your client 'Can comment' on the drafts folder.",pro:true,why:"They can give feedback without changing your work."},
   {text:"Letting anyone with the link edit, so nobody gets locked out.",pro:false,why:"Anyone who gets the link could change or delete your work. Share with named people."},
   {text:"Agreeing a file naming pattern in your first meeting.",pro:true,why:"Everyone names files the same way, so they're easy to find."},
   {text:"Keeping the only copy of the final version on a USB stick.",pro:false,why:"USB sticks get lost and break. Keep it in the shared space, with a second copy."},
   {text:"Checking the sharing settings when someone leaves the group.",pro:true,why:"People who leave shouldn't still have access."}
  ];
  moduleRequirements.m4=[{id:"m4missing",count:1},{id:"m4do",count:items.length}];
  return {
   intro:"Working with Google and Microsoft files is a good start. Most group projects that go wrong don't fail on the work. They fail because nobody can find the latest version.",
   screens:[].concat(
    [catchUp("m4"),
     one("One place for everything",para("Group projects go wrong when files are spread across emails, chats and different people's drives.","Set up one shared space at the start, and agree that everything goes there.")),
     one("Google or Microsoft?",para("In Google, use a shared drive or a shared folder in Drive. In Microsoft, use the Files tab in a Team, or a shared folder in OneDrive.","The habits are the same in both.")),
     one("A folder structure that works",leadPic("assets/images/project-folders.webp","Four students sit round a table looking at a laptop that shows a neat column of numbered folders.")+fileList("Project folder",["01 Plan","02 Research","03 Drafts","04 Final","05 Records"],"good")+"<p class='point-text'>Numbers keep the folders in order, so everyone knows where things go.</p>"),
     one(secT("In "),sectorBox("<p>A project "+(state.sector==="general"?"for you":"in your sector")+" could be "+esc(t.project)+".</p>",true))],
    points("Set it up",[
     ["Who owns it","A shared drive, or a folder owned by your course, so it doesn't vanish if one person leaves."],
     ["Who can do what","Editors for the team. Commenter or viewer for your tutor or client."],
     ["Naming","Agree one pattern, such as subject, task, date and initials."],
     ["At the end","Save the final versions as PDFs and keep a copy before the project closes."]]),
    [scenarioScreen("Your call: the missing file","m4missing","The day before the deadline, the final draft is missing. One of your group saved it in their own Drive, and they're off sick. What would have stopped this?",missing,"m4"),
     one("Keep it running",leadPic("assets/images/tidy-folders.webp","A student moves old files into an archive box on her screen. A calendar on the wall has the weeks ticked off.")+para("Once a week, spend five minutes tidying. Move old drafts into the right folder, delete copies nobody needs and check who has access.")),
     classifyScreen("Try it: good practice?","m4do","Should you do this? Tap your answer.",items,"m4")])
  };
};

/* ---- Module 5 ---- */
R.m5=function(){
  var s=sector(), t=s3();
  var feedback=[
   {text:"Ask what confused them, change it and test it again.",best:true,why:"Their confusion shows you exactly what to fix."},
   {text:"Make the text bigger and add a picture so it stands out.",best:false,why:"That might help it get noticed, but it won't fix a point people don't understand."},
   {text:"Add more information so it's clearer.",best:false,why:"More words often make it harder. Find out what confused them first."}
  ];
  var works=[
   {text:"Red text meaning 'urgent', with no other sign.",pro:false,why:"People who can't see red won't know. Add a word or a symbol too."},
   {text:"A poster with the date, time and place in large text near the top.",pro:true,why:"The most important facts are easy to find and read."},
   {text:"A link that says 'click here'.",pro:false,why:"Say where it goes, such as 'Book your place'."},
   {text:"A picture with alt text that says what it shows.",pro:true,why:"People using screen readers get the same information."},
   {text:"Pale yellow text on a white background.",pro:false,why:"Most people will struggle to read it. Use dark text on a light background."}
  ];
  moduleRequirements.m5=[{id:"m5feedback",count:1},{id:"m5works",count:works.length}];
  return {
   intro:"Making clear documents and honest charts is a good start. Work for a real audience is different: if they can't read it or don't understand it, it hasn't done its job.",
   screens:[].concat(
    [catchUp("m5"),
     one("Start with the brief",leadPic("assets/images/real-audience.webp","A student shows a leaflet to an older woman at a community centre. They smile as they look through it together.")+flowDiagram("Four questions","",[["Who is it for?","Think about their age, needs and what they already know."],["What should they do?","What must they know or do after seeing it?"],["Where will they see it?","On a phone, a wall, a screen or paper?"],["What does it need?","Size, length, colours and any house style."]])),
     one(secT("In "),sectorBox("<p>"+(state.sector==="general"?"You":"In your sector, you")+" might make "+esc(t.audience)+".</p>",true)),
     one("Say it plainly","<div class='mock-pair'><div class='mock-doc bad'><h4>Hard to follow</h4><p>Patrons are advised that the facility will be inaccessible for the duration of essential maintenance works.</p></div><div class='mock-doc good'><h4>Plain English</h4><p>The gym is closed while we carry out repairs.</p></div></div>"),
     one("Accessibility basics","<ul class='check-visual'><li>Headings made with heading styles</li><li>Text big enough to read easily</li><li>Strong colour contrast</li><li>Alt text on pictures</li><li>Links that say where they go</li><li>Colour never the only way of showing meaning</li></ul>"),
     one("Check the contrast",leadPic("assets/images/contrast.webp","Two posters side by side. One is pale and hard to see, with a red cross. The other is bold and dark and stands out clearly, with a green tick.")+para("Light grey on white is hard to read. Use dark text on a light background.","Free contrast checkers tell you whether your colours are easy enough to read. Search for 'WebAIM contrast checker'.")),
     one("Test it with a real person",para("Before you finish, show it to someone like your audience. Watch them use it.","Where they hesitate is where it needs work.")),
     scenarioScreen("Your call: the feedback","m5feedback","You show your leaflet to someone from your audience. They say they didn't understand the main point. What do you do?",feedback,"m5"),
     classifyScreen("Try it: works for everyone?","m5works","Does this work for everyone, or does it need fixing?",works,"m5",LAB_WORKS)])
  };
};

/* ---- Module 6 ---- */
R.m6=function(){
  var unhappy=[
   {text:"Reply straight away and defend yourself.",best:false,why:"A quick, defensive reply usually makes things worse."},
   {text:"Forward it to your tutor or manager and let them reply for you.",best:false,why:"Tell them, but the client is yours to answer. A calm reply from you, in good time, is what's needed."},
   {text:"Read it calmly, check what was agreed, then reply politely with what you'll do and by when.",best:true,why:"Facts and a clear plan calm things down and show you're professional."}
  ];
  var pro=[
   {text:"'Hiya, just wondering if u got my CV?'",pro:false,why:"Use full words and a proper greeting."},
   {text:"Replying within one working day, even if it's just to say when you'll answer properly.",pro:true,why:"People know you've seen it and when to expect more."},
   {text:"Messaging an employer late at night on WhatsApp.",pro:false,why:"Use the way of contacting them that they gave you, in working hours."},
   {text:"Using an email address like partyking99 to apply for a placement.",pro:false,why:"Use your college email, or a plain one with your name."},
   {text:"Thanking an employer by email after an interview.",pro:true,why:"It's polite and it helps them remember you."}
  ];
  moduleRequirements.m6=[{id:"m6unhappy",count:1},{id:"m6pro",count:pro.length}];
  return {
   intro:"Working well on shared documents is a good start. Messages to clients and employers matter more, because they shape what people think of you before they meet you.",
   screens:[].concat(
    [catchUp("m6"),
     one("Know who you're talking to",leadPic("assets/images/pro-email.webp","A young man in a smart shirt writes an email at a tidy desk, with an open notebook beside him.")+para("A message to a friend, a tutor and a client all sound different.","With clients and employers, be polite, clear and brief. Use their name, say why you're writing and say what happens next.")),
     one("A good example",sectorEmail())],
    points("A good professional email",[
     ["Clear subject","Say what it's about, such as 'Work experience on 12 March'."],
     ["The right greeting","'Dear' and their name. 'Hello' if you already know them."],
     ["One main point","Keep it short. Say what you need, and by when."],
     ["A signature","Your name, course or role, and how to contact you."]]),
    [one("When they don't reply",leadPic("assets/images/follow-up.webp","A student checks messages on her phone. A desk calendar beside her has three days crossed off.")+para("Wait two or three working days. Then send a short, polite follow-up in the same email thread.","For example: 'I'm just following up on my email below. Is there any news?'")),
     scenarioScreen("Your call: the unhappy client","m6unhappy","A client emails to say the work you sent is late and isn't what they asked for. What do you do first?",unhappy,"m6"),
     classifyScreen("Try it: professional or not yet?","m6pro","Is this professional?",pro,"m6",LAB_PRO),
     one("Messages last",para("Anything you write at work can be forwarded, kept and read later.","Write every message as if your manager might read it.")),
     one("When you're away",para("If you'll be away, set an automatic reply. Say when you're back and who to contact in the meantime."))])
  };
};

/* ---- Module 7 ---- */
R.m7=function(){
  var bank=[
   {text:"Pay the new account, because the email is from their usual address.",best:false,why:"Email accounts get hacked. The address alone doesn't prove anything."},
   {text:"Reply to the email to check it's real.",best:false,why:"If their account has been hacked, the scammer will be the one who answers."},
   {text:"Phone the supplier on a number you already have, and tell your manager.",best:true,why:"A call to a number you trust is the only safe check. Your manager needs to know too."}
  ];
  var items=[
   {text:"Using the company card only when your manager has said yes.",pro:true,why:"You need permission to spend the business's money."},
   {text:"Paying a new supplier by bank transfer because they asked nicely.",pro:false,why:"Bank transfers are hard to get back. Use an approved way to pay, and check the supplier first."},
   {text:"Saving the receipt in the project's records folder.",pro:true,why:"Businesses must keep records, and you'll be able to find it later."},
   {text:"Booking through a link in an unexpected text about a 'special trade price'.",pro:false,why:"It may be a scam. Go to the supplier's real website yourself."},
   {text:"Checking a supplier's company number on GOV.UK.",pro:true,why:"Companies House shows whether it's a real registered business."}
  ];
  moduleRequirements.m7=[{id:"m7bank",count:1},{id:"m7do",count:items.length}];
  return {
   intro:"Spotting scams and planning your own money are a good start. When you spend money for work, it isn't yours, and a mistake can cost a business far more.",
   screens:[].concat(
    [catchUp("m7"),
     one("Buying for work is different",leadPic("assets/images/work-purchase.webp","A trainee and a manager look at an online order on a tablet, with a company card and a folder of receipts on the desk.")+para("When you buy for work, you're spending someone else's money.","You need permission first, you must pay in an approved way and you need to keep records.")),
     one("Before you buy",flowDiagram("Four steps","",[["Get permission","Ask the right person, and check the budget."],["Check the supplier","Make sure they're real and reliable."],["Pay the approved way","Use the company card or account, never a stranger's bank account."],["Keep the records","Save the order, invoice and receipt."]]))],
    points("Check the supplier",[
     ["A real business","Look for a full address and a company number."],
     ["Reviews","On other websites, not just their own."],
     ["Safe payment","Card or the company's account. Never a bank transfer to someone you can't check."],
     ["The terms","Check delivery times, returns and cancellation."]]),
    [one(secT("In "),sectorBox("<p>"+esc(s3().buy)+"</p>",true)),
     one("Keep the records",para("Save the order confirmation, the invoice and the receipt in the right folder, with clear names.","Businesses must keep financial records, usually for several years.")),
     one("Bank details changed?",leadPic("assets/images/bank-scam.webp","An office worker makes a phone call while looking at an email about a bank, with a red warning sign beside it.")+para("A common scam on businesses is an email saying a supplier's bank details have changed. It can come from a real-looking address, or from the supplier's own account after it's been hacked.")+"<div class='tip'><p style='margin:0'>Always phone the supplier on a number you already have before you change any payment details.</p></div>"),
     scenarioScreen("Your call: new bank details","m7bank","An email from a supplier you use says their bank details have changed. It asks you to pay this month's invoice to the new account. What do you do?",bank,"m7"),
     classifyScreen("Try it: safe or not?","m7do","Should you do this? Tap your answer.",items,"m7"),
     one("Your work accounts",para("Work systems record who did what, using your login. If someone else uses it, their mistakes are recorded as yours.")+sectorBox("<p>"+esc(s3().acct)+"</p>")),
     one("Your time",para("Work messages can arrive at any time. Outside your hours, switch off work notifications unless you're on call.","Take your breaks, and tell your manager or placement supervisor if your workload is too much.")),
     one("If something upsets you",para("If someone threatens you, bullies you or sends you something harmful, don't reply and don't pass it on. Block them, report it in the app and tell your tutor or the college safeguarding team.")+"<div class='tip'><p style='margin:0'>If it's a sexual picture of someone under 18, don't save it or send it to anyone, even to show what happened. Tell the safeguarding team and they'll know what to do. If anyone is in danger now, call 999.</p></div>")])
  };
};
})();

/* ================= END-OF-MODULE REVIEW ================= */
STAGE_CONTENT.l3y1.summary=function(id,s){
 return {
  m1:["Test AI on real tasks, and check its answers against an expert source.","Look for wrong facts, missing points, old information, unfair answers and made-up sources.","Tools often slip on unusual cases, so test those too.","You're still responsible for what you use. Keep real people's details out."],
  m2:["Keep an AI log: the date, the tool, what you asked, what you used and how you checked it.","Keep screenshots, notes and drafts until your work is marked.","Version history shows how your work grew.","If someone asks whether your work is yours, your evidence answers it.","If you've broken the rules by mistake, tell your tutor straight away."],
  m3:["Follow a claim back, source by source, to where it started.","Ask who did it, how many, compared with what, and whether it really says that.","Things happening together doesn't prove one causes the other.","Open every link AI gives you, and check the original."],
  m4:["Keep a group project in one shared space from the start.","Use numbered folders and one naming pattern.","Give each person the access they need: edit, comment or view.","Tidy once a week, and keep a copy of the final version."],
  m5:["Start with the brief: who it's for, what they need and where they'll see it.","Use plain English, headings, good contrast and alt text.","Don't use colour alone to show meaning.","Test it with someone like your audience, then improve it."],
  m6:["With clients and employers, be polite, clear and brief.","Use a clear subject, the right greeting, one main point and a signature.","Follow up after two or three working days, politely.","Stay calm with a difficult message, check the facts and say what you'll do.","Write every message as if your manager might read it."],
  m7:["When you buy for work, get permission and pay in an approved way.","Check a supplier is real: address, company number, reviews and safe payment.","Keep order confirmations, invoices and receipts, with clear names.","If a supplier's bank details change, phone them on a number you already have.","Use only your own login at work, and switch off work notifications outside your hours.","If something online upsets you, tell your tutor or the safeguarding team."]
 }[id]||[];
};

/* ================= QUICK CHECKS: two per module ================= */
/* Every wrong option is something a learner might really do or believe, so the questions test knowledge, not common sense. */
STAGE_CONTENT.l3y1.quickChecks=[
 [{q:"An AI tool gets your test task right. What does that tell you?",options:["It got this one right. Test it on harder cases too","It's safe to use for that kind of task from now on","It's accurate, so you only need to check the sources it gives"],answer:0,why:"One right answer doesn't mean the next will be right."},
  {q:"Which is the best way to check an AI answer about the rules at work?",options:["Ask a second AI tool and see if it agrees","Check the official guidance or your workplace policy","Ask the tool to show its sources, and check one of them"],answer:1,why:"The official source settles it. Two tools can share the same mistake."}],
 [{q:"Which AI log entry would help most if your assessor asked about your work?",options:["'Used Gemini for research, February'","'3 Feb, Gemini: asked for survey ideas, used two, reworded them, tutor approved'","'Used AI a few times, mostly for ideas, all checked'"],answer:1,why:"It says when, which tool, what you asked, what you used and how you checked."},
  {q:"Your assessor asks whether you wrote your work. What helps most?",options:["A screenshot of an AI detector saying it's human","Your drafts, version history and AI log","A statement from a classmate who saw you write it"],answer:1,why:"Evidence of how your work grew shows it's yours."}],
 [{q:"Places with more ice cream sales have more sunburn. What's the best explanation?",options:["Sunny weather causes both","People eat ice cream after getting sunburnt","It's a coincidence, so the link can be ignored"],answer:0,why:"Happening together doesn't prove one causes the other. Look for something behind both."},
  {q:"Which study tells you most about whether a treatment works?",options:["A survey of 5,000 people who chose to use it","A trial with 2,000 people, half given the treatment and half not","Detailed case studies of 50 people who used it"],answer:1,why:"Only the trial compares people who did and didn't have the treatment."}],
 [{q:"Who should own a group project's files?",options:["The group leader, so one person is in charge","A shared drive or the course, not one person","Whoever made each file, so they can control it"],answer:1,why:"Then the files don't vanish if someone leaves or is off sick."},
  {q:"Your client should give feedback but not change your work. Which access do they need?",options:["Can edit, as long as they promise not to change anything","Can view, and they email their comments","Can comment"],answer:2,why:"They can add comments on the work itself without changing anything."}],
 [{q:"What's the best way to show something is urgent on a poster?",options:["Make the text red and bold","A clear word such as 'Urgent', as well as colour","A red border round the whole poster"],answer:1,why:"Not everyone sees colour the same way, so use a word too."},
  {q:"Who should test your work before you finish it?",options:["Someone like the people it's for","Your tutor, because they know the brief","A friend on your course, because they'll be honest"],answer:0,why:"Your real audience shows you what's unclear to them."}],
 [{q:"An employer hasn't replied to your email. When should you follow up?",options:["The next morning, so they know it's important","After two or three working days","After two weeks, so you don't seem pushy"],answer:1,why:"Give them time, then send a short, polite follow-up."},
  {q:"Which is the best email subject?",options:["'Work experience'","'Question from a Level 3 student'","'Work experience on 12 March'"],answer:2,why:"It says exactly what the email is about."}],
 [{q:"An email from a supplier says their bank details have changed. What do you do?",options:["Reply to the email and ask them to confirm","Check the email address matches their usual one","Phone the supplier on a number you already have"],answer:2,why:"If their email has been hacked, the scammer answers emails. They can't answer your phone call."},
  {q:"Why keep receipts for work purchases?",options:["Businesses must keep financial records","So you can return the item if it breaks","So your manager can see you didn't overspend"],answer:0,why:"Businesses must keep them, usually for several years. The other reasons help too, but this one is the law."}]
];
/* ================= FINAL CHECK: two sets of 14, two per module ================= */
STAGE_CONTENT.l3y1.quiz=[
 [ /* Set A */
  {mod:0,q:"You want to test an AI tool on a real customer complaint. What should you do with the customer's details?",options:["Use them, as long as the tool is a well-known one","Use only their first name","Replace them with made-up details"],answer:2,why:"Keep real people's details out of AI tools (Module 1)."},
  {mod:0,q:"An AI answer uses your sector's rules from three years ago. What kind of mistake is this?",options:["Out of date","Made up","Unfair"],answer:0,why:"Rules change, and tools may not know (Module 1)."},
  {mod:1,q:"When can you delete the AI chats you used for a project?",options:["Once you've written your AI statement","Once your work has been marked","Once you've copied the useful parts into your notes"],answer:1,why:"You may need them as evidence until then (Module 2)."},
  {mod:1,q:"You realise you used AI in a way your brief didn't allow. What should you do?",options:["Rewrite that part yourself before you hand it in","Tell your tutor straight away","Mention it in your AI statement and carry on"],answer:1,why:"Owning up early is treated far better (Module 2)."},
  {mod:2,q:"What's the first step in tracing a claim?",options:["Search for the claim to see who else is saying it","Note exactly what it says and where you saw it","Ask an AI tool to find the original"],answer:1,why:"Then you know exactly what you're checking (Module 3)."},
  {mod:2,q:"A company paid for a study that praises its own product. What's this called?",options:["A conflict of interest","A small sample size","A secondary source"],answer:0,why:"They gain if you believe it (Module 3)."},
  {mod:3,q:"Why number your project folders, such as '01 Plan'?",options:["It keeps them in a clear order","It stops people deleting them by mistake","It makes them easier to search for"],answer:0,why:"Everyone knows where things go (Module 4)."},
  {mod:3,q:"Someone leaves your project group. What should you check?",options:["That their files have been moved into the right folders","The sharing settings","That they've saved a copy of their work"],answer:1,why:"People who leave shouldn't still have access (Module 4)."},
  {mod:4,q:"Which is the best plain English version of 'Patrons are advised the facility will be inaccessible for essential maintenance'?",options:["'The gym is closed for repairs.'","'Please note the gym will not be accessible.'","'Members are advised the gym is temporarily closed.'"],answer:0,why:"Short, everyday words, and it adds nothing the original didn't say (Module 5)."},
  {mod:4,q:"What should a link say?",options:["'Click here to book'","Where it goes, such as 'Book your place'","The full web address, so people can see where it goes"],answer:1,why:"Screen reader users often hear links on their own, so the words must make sense alone (Module 5)."},
  {mod:5,q:"Which is the best greeting for an employer you haven't met?",options:["'Hi there'","'Dear Ms Ahmed'","'To whom it may concern'"],answer:1,why:"'Dear' and their name, if you know it (Module 6)."},
  {mod:5,q:"A client emails to complain. What do you do first?",options:["Reply straight away to apologise","Read it calmly and check what was agreed","Forward it to your manager to deal with"],answer:1,why:"Facts first, then a calm reply that says what you'll do (Module 6)."},
  {mod:6,q:"Where can you check a UK company is really registered?",options:["Companies House","Its reviews on Trustpilot","The 'About us' page on its website"],answer:0,why:"Companies House is the official register (Module 7)."},
  {mod:6,q:"What do you need before buying something for work?",options:["Three quotes from different suppliers","Permission from the right person","A receipt from the supplier"],answer:1,why:"You're spending someone else's money (Module 7)."}
 ],
 [ /* Set B */
  {mod:0,q:"Where are AI tools more likely to slip up?",options:["On long tasks with lots of steps","On unusual cases and local rules","On tasks that need a creative answer"],answer:1,why:"Test the hard cases too (Module 1)."},
  {mod:0,q:"AI helped with a report that turns out to be wrong. Who is responsible?",options:["The company that makes the AI tool","You, and your employer at work","Whoever checked the report last"],answer:1,why:"You're still accountable for what you use (Module 1)."},
  {mod:1,q:"What does version history show?",options:["Who has opened the file","How your work grew over time","Which AI tools you used"],answer:1,why:"It saves every version as you work (Module 2)."},
  {mod:1,q:"How reliable are tools that claim to spot AI writing?",options:["Reliable for long essays, less so for short answers","Often wrong, both ways","Reliable if you use more than one"],answer:1,why:"That's why your own evidence matters more (Module 2)."},
  {mod:2,q:"A study looked at 15 people. What should you think?",options:["It tells you much less than a large study","It's fine if they were studied for a long time","It's fine if it was published in a journal"],answer:0,why:"Sample size matters (Module 3)."},
  {mod:2,q:"An AI tool gives you a source for a claim. What should you do?",options:["Check the source is a well-known website","Open it and check it says what the AI says","Ask the tool whether the source is reliable"],answer:1,why:"AI can invent sources, or get them wrong (Module 3)."},
  {mod:3,q:"Where should a group project's latest draft be saved?",options:["In the shared project space","In the group leader's Drive","Attached to the group chat"],answer:0,why:"Everyone can find it, even if someone's off (Module 4)."},
  {mod:3,q:"Which is the safest way to share a project folder?",options:["A link that anyone at the college can open","With named people, with the access each needs","A link shared only in your group chat"],answer:1,why:"Only the right people get in (Module 4)."},
  {mod:4,q:"Which text is hardest to read?",options:["Pale yellow on white","Dark blue on pale yellow","White on dark blue"],answer:0,why:"Weak contrast (Module 5)."},
  {mod:4,q:"Someone from your audience doesn't understand your leaflet. What do you do?",options:["Add a picture to explain the main point","Ask what confused them, change it and test again","Add a short explanation at the bottom"],answer:1,why:"Their confusion shows you exactly what to fix (Module 5)."},
  {mod:5,q:"What should an automatic reply say?",options:["That you'll reply as soon as you can","When you're back and who to contact","That you're away, with no other details"],answer:1,why:"People know what to do in the meantime (Module 6)."},
  {mod:5,q:"What goes in an email signature?",options:["Your name, role and contact details","Your name and a link to your social media","Your name and your college ID number"],answer:0,why:"People know who you are and how to reach you (Module 6)."},
  {mod:6,q:"Which way of paying a new supplier is riskiest?",options:["The company card","A bank transfer to an account you haven't checked","An invoice paid through the company's accounts team"],answer:1,why:"Bank transfers are hard to get back (Module 7)."},
  {mod:6,q:"A text offers a 'special trade price' with a link. What do you do?",options:["Go to the supplier's real website yourself","Use the link, but check the web address first","Reply to the text to ask if it's genuine"],answer:0,why:"It may be a scam, and the link may go to a fake site (Module 7)."}
 ]
];

/* ================= TUTOR NOTES AND LINKS ================= */
STAGE_CONTENT.l3y1.dfe={
 m1:["4 Finding and evaluating information","5 Digital literacy","21 Ethical use of technology"],
 m2:["6 Creating and editing content","21 Ethical use of technology"],
 m3:["4 Finding and evaluating information","9 Data handling and visualisation"],
 m4:["3 Managing and storing information","12 Collaborating","15 Practical data privacy"],
 m5:["6 Creating and editing content","8 Information structuring"],
 m6:["11 Communicating","19 Privacy management"],
 m7:["13 Buying securely online","14 Financial management","18 Cybersecurity awareness","22 Digital wellbeing","23 Reporting and recovery"]
};
STAGE_CONTENT.l3y1.tutorNotes=[
 "Level 3 Year 1 opens with a five-question starting check on Level 2. Learners who get one wrong or none go straight in, and the module they got wrong opens with a catch-up screen. Learners who get two or more wrong do a short recap of Level 2 (main points and one question per module, about 15 minutes), then retake the check with new questions. Anyone who finished Level 2 on the same account skips the check. Every module's first screen also has a 'Need a reminder of Level 2?' link. For the task, agree with learners which AI tools the college allows, and remind them to use made-up details.",
 "Ask learners to start their AI log for a real project on your course. Check it at a review point, not just at the end.",
 "Bring one claim about your sector that has been shared widely, and trace it back together before learners try their own.",
 "If learners are already in project groups, they can set up the real shared space for that project in this module.",
 "Help learners find a real person from their audience to test their work with, such as another group, a placement contact or a family member.",
 "Check learners' emails before they're sent to real employers. Model a good follow-up email.",
 "Know your safeguarding route before you teach this one. If your course buys materials, show learners your real ordering process."
];
STAGE_CONTENT.l3y1.links=[
 [],
 [{title:"AI use in assessments",src:"JCQ",url:"https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/"}],
 [{title:"Full Fact",src:"Full Fact",url:"https://fullfact.org/"}],
 [],
 [{title:"Contrast checker",src:"WebAIM",url:"https://webaim.org/resources/contrastchecker/"}],
 [],
 [{title:"Search the register of companies",src:"Companies House",url:"https://find-and-update.company-information.service.gov.uk/"},{title:"Report fraud",src:"Action Fraud",url:"https://www.actionfraud.police.uk/"}]
];
/* "My next step": each module ends with one step the learner chooses to take from now on, or writes themselves. */
STAGE_CONTENT.l3y1.nextSteps={
 "m1": [
  "I will test AI on real tasks before I rely on it.",
  "I will keep real people's details out of AI tools.",
  "I will check AI answers against an expert source in my sector."
 ],
 "m2": [
  "I will keep an AI log for every project.",
  "I will keep my drafts so I can show how my work grew.",
  "I will take a screenshot of any AI chat I use for my work."
 ],
 "m3": [
  "I will trace important claims back to where they started.",
  "I will read the original source, not just the headline.",
  "I will note what changed as a claim was passed on."
 ],
 "m4": [
  "I will keep group projects in one shared space from the start.",
  "I will give each person only the access they need.",
  "I will agree a naming pattern for files with my group."
 ],
 "m5": [
  "I will test my work with someone from its real audience.",
  "I will check my colours, headings and alt text before I share my work.",
  "I will write in plain English for the people who will use it."
 ],
 "m6": [
  "I will write every work message as if my manager might read it.",
  "I will ask someone to read important emails before I send them.",
  "I will use a clear subject, one main point and a signature."
 ],
 "m7": [
  "I will phone a supplier before I change any bank details.",
  "I will keep receipts and records for anything I buy for work.",
  "I will check a company's address and number before I pay them."
 ]
};
/* The five areas learners rate themselves on, at the start of Module 1 and at the end. */
STAGE_CONTENT.l3y1.selfAreas=[
 "AI: I can test an AI tool and keep a record of how I use it",
 "Checking: I can trace a claim back to its original source",
 "Projects: I can set up and run a shared project space",
 "Audiences: I can make work and write messages for clients and employers",
 "Staying safe: I can buy for work safely and keep work accounts secure"
];
/* Level 3 learners read faster, so the minutes shown on each module are about 70% of the course default. */
STAGE_CONTENT.l3y1.pace=0.7;
STAGE_CONTENT.l3y1.activityNames={m1warm:"the warm-up",m1rely:"the 'use and check, or keep it human?' activity",m1fake:"the made-up source question",
 m2log:"the 'good record or not enough?' activity",m2asked:"the 'did you write this?' question",
 m3claim:"the claim question",m3prove:"the 'good evidence or weak?' activity",
 m4missing:"the missing file question",m4do:"the 'good practice?' activity",
 m5feedback:"the feedback question",m5works:"the 'works for everyone?' activity",
 m6unhappy:"the unhappy client question",m6pro:"the 'professional or not yet?' activity",
 m7bank:"the bank details question",m7do:"the 'safe or not?' activity",
 qc:"the two 'check your learning' questions",task:"the 'My next step' choice"};

/* Spread the right answers across first, second and third place, so guessing the middle one doesn't work. */
(function(){
  var n=0;
  function place(q){
    var want=n++%3, opts=q.options.slice(), right=opts.splice(q.answer,1)[0];
    opts.splice(want,0,right); q.options=opts; q.answer=want;
  }
  STAGE_CONTENT.l3y1.quickChecks.forEach(function(pair){ pair.forEach(place); });
  n=1; STAGE_CONTENT.l3y1.quiz[0].forEach(place);
  n=2; STAGE_CONTENT.l3y1.quiz[1].forEach(place);
})();

/* ================= LEVEL 3, YEAR 1: MORE TO DO, LESS TO PREDICT =================
   Added December 2026 after a learner walkthrough found two screens in three were reading only, every module
   followed the same pattern, and learners never actually did what the modules teach.
   Each module now mixes different activities (activities.js) in a different order, places its quick checks in
   different spots, opens with a question from the module before, and has a "Do it now" practical task whose
   answers go on the certificate. The original screens are kept; this adds to them and moves some. */
STAGE_CONTENT.l3y1.recall=true;
STAGE_CONTENT.l3y1.doIt=true;
(function(){
  var R0=STAGE_CONTENT.l3y1.render;
  function at(list, title){ for(var i=0;i<list.length;i++){ var s=list[i]; if(s && s.t && (s.t===title || (title.slice(-1)===" " && s.t.indexOf(title)===0))) return i; } return -1; }
  function before(list,title,add){ var i=at(list,title); if(i<0) i=list.length; list.splice.apply(list,[i,0].concat(add)); }
  function after(list,title,add){ var i=at(list,title); i=(i<0)?list.length:i+1; list.splice.apply(list,[i,0].concat(add)); }
  function wrap(m, fn){ var orig=R0[m]; R0[m]=function(){ var r=orig(); r.screens=r.screens.filter(Boolean); fn(r.screens); return r; }; }

  /* ---- Do it now tasks ---- */
  var D={
    m1:["Test an AI tool",[{k:"task",label:"The task you gave it",ph:"For example, the task suggested for your sector",min:10,long:true},
        {k:"tool",label:"Which tool, and the date",ph:"For example, Gemini, 3 February",min:5},
        {k:"right",label:"What it got right",ph:"",min:10,long:true},{k:"wrong",label:"What it got wrong",ph:"Write 'Nothing I could find' if so, and how you checked",min:10,long:true},
        {k:"missing",label:"What it missed",ph:"",min:5,long:true},{k:"verdict",label:"Your verdict: what is it fit for?",ph:"For example, fine for a first draft, but someone must check the rules",min:15,long:true}],
      ["I checked it against an official or expert source for my sector","I didn't put any real person's details into the tool","My verdict says what the tool is and isn't fit for"],
      "Use the task for your sector from earlier in this module, or one your tutor gives you."],
    m2:["Start your AI log",[{k:"date",label:"Date",ph:"For example, 3 February",min:3},{k:"tool",label:"Tool",ph:"For example, Copilot",min:3},
        {k:"asked",label:"What I asked",ph:"",min:10,long:true},{k:"used",label:"What I used, and what I changed",ph:"Or 'nothing copied, I used it to understand'",min:10,long:true},
        {k:"checked",label:"How I checked it",ph:"",min:10,long:true}],
      ["I've saved my log in my project folder","I'll add an entry every time I use AI for this project","I know what my brief says about AI"],
      "Use a real time you've used AI for college work. If you haven't yet, use AI now to explain a word from your course, and log that."],
    m3:["Trace a claim",[{k:"claim",label:"The claim, word for word",ph:"",min:10,long:true},{k:"where",label:"Where you saw it, and when",ph:"",min:5},
        {k:"cites",label:"Who or what it quotes",ph:"",min:5,long:true},{k:"original",label:"The original source you reached",ph:"Or what stopped you reaching it",min:5,long:true},
        {k:"changed",label:"What changed on the way",ph:"For example, 'some people' became 'everyone'",min:5,long:true},{k:"verdict",label:"Your verdict",ph:"True, misleading, false, or can't tell yet",min:5}],
      ["I went back to the original, or said why I couldn't","I didn't rely on an AI tool to tell me if it was true","I noted the date of the original"],
      "Pick a claim about your sector you've seen online this month, or the one from earlier in this module."],
    m4:["Set up your project space",[{k:"where",label:"Where it lives",ph:"For example, a shared drive called 'Care project 2027'",min:5},
        {k:"folders",label:"Your folders, in order",ph:"01 Plan, 02 Research…",min:10,long:true},{k:"access",label:"Who has access, and at what level",ph:"For example, group can edit, tutor can comment",min:10,long:true},
        {k:"names",label:"How you'll name files",ph:"For example, Project_Topic_Date",min:5}],
      ["It's in one shared place, not someone's own drive","Each person has only the access they need","Everyone in the group knows the naming rule"],
      "Set it up for real for a project you're doing now, or a practice one. Then fill this in."],
    m5:["Make it for a real audience",[{k:"what",label:"What you made",ph:"For example, a leaflet, a poster, a slide",min:5},
        {k:"who",label:"Who it's for, and what they need",ph:"",min:10,long:true},{k:"tested",label:"Who tested it, and what they said",ph:"",min:10,long:true},
        {k:"changed",label:"What you changed because of it",ph:"",min:10,long:true}],
      ["I used plain English","I checked the headings, colour contrast and alt text","A real person from the audience, or someone like them, tried it"],
      "Use something you're making for your course, or make a one-page notice for your sector."],
    m6:["Write a professional email",[{k:"to",label:"Who it's to, and why",ph:"For example, my placement supervisor, to confirm my start date",min:10},
        {k:"subject",label:"Subject line",ph:"",min:5},{k:"email",label:"Your email",ph:"Dear…",min:80,long:true}],
      ["The subject says exactly what it's about","It has a greeting with their name, one main point and a polite close","It has my name and course in the signature","I read it again before I'd send it"],
      "Write a real email you need to send, such as to a placement, an employer or a tutor. You don't have to send it from here."],
    m7:["Plan a safe work purchase",[{k:"what",label:"What you'll buy, and why",ph:"",min:10,long:true},{k:"permission",label:"Who gives permission, and the budget",ph:"",min:5},
        {k:"checks",label:"How you checked the supplier",ph:"Address, company number, reviews…",min:10,long:true},{k:"pay",label:"How you'll pay",ph:"For example, the company card",min:5},
        {k:"records",label:"Where the records will go",ph:"",min:5}],
      ["I'd get permission before I buy","I've checked the supplier is real","I'd pay the approved way, never to a stranger's bank account","I know where the receipt and invoice go"],
      "Plan something your course, placement or a business might really need."]
  };
  Object.keys(D).forEach(function(m){ registerDoIt("l3y1-"+m, D[m][0], D[m][1]); });
  function doIt(m){ var d=D[m]; return doItScreen("Do it now: "+d[0].charAt(0).toLowerCase()+d[0].slice(1), "l3y1-"+m, d[3], d[1], d[2]); }

  wrap("m1",function(L){
    before(L,"Test it like a professional",[revealScreen("Would you trust it?",para("An AI tool gives you a confident, well-written answer about the rules for a task in your sector."),
      "How would you know whether it's right?","<p class='point-text'>You can't tell from how confident it sounds. Check it against the official source for your sector, such as the law, your workplace's policy or a professional body. That's what testing a tool means.</p>")]);
    after(L,"In ",[spotScreen("Spot the mistakes","m1spot","An AI tool wrote this about lifting at work. Find what's wrong.","post",[
      "To lift safely at work:",
      "plan the lift and check your route first.",
      {text:"Never lift more than 10 kg, because that's the legal limit.",bad:true,why:"There's no single legal weight limit. The rules say to assess each lift. The tool made up a rule that sounds official."},
      {text:"Bend your back and keep your legs straight.",bad:true,why:"It's the other way round: bend your knees and keep your back straight. A confident, dangerous mistake."},
      "Ask for help, or use equipment, for heavy or awkward loads.",
      {text:"Source: HSE, 'Lifting Safely 2009', hse.gov.uk/lift2009",bad:true,why:"That page and guide don't exist. Tools can invent sources that look real, so always open the link."}])]);
    after(L,"Try it: use and check, or keep it human?",[{qcAt:0}]);
    after(L,"Write up what you found",[doIt("m1")]);
  });
  wrap("m2",function(L){
    after(L,"Why keep a record?",[compareScreen("Which log entry is better?","m2cmp","Two learners logged the same use of AI.",
      "<p>Used AI for my project.</p>","<p>3 Feb, Gemini. Asked for ideas for survey questions. Used 2 of the 8, reworded. My tutor approved the survey.</p>","B",
      [{text:"It says what was asked, what was used and how it was checked",right:true,why:"That's what lets you prove your work is yours, and shows your tutor exactly what AI did."},
       {text:"It's longer",right:false,why:"Length isn't the point. A long entry that doesn't say what you used or how you checked wouldn't help."},
       {text:"It names a better AI tool",right:false,why:"Any tool is fine if your brief allows it. What matters is the record."}])]);
    after(L,"Try it: good record or not enough?",[writeScreen("Write your AI statement","m2write",
      "You used AI to suggest survey questions, and Word's spell checker to check spelling. Write two or three sentences for the start of your project saying how you used AI.",
      "I used…",60,"<p>I used Gemini on 3 February to suggest ideas for survey questions. I chose two of the eight ideas and reworded them, and my tutor approved the final survey. I used Word's spell checker to check my spelling. Everything else is my own work.</p>",
      ["I named the tool","I said what I used it for","I said what I kept or changed","I said how it was checked","I said the rest is my own work"])]);
    before(L,"At work too",[{qcAt:0}]);
    before(L,"If you've broken the rules",[orderScreen("If it goes wrong","m2order","You realise part of your project broke the brief's AI rules. Put these in the best order.",
      ["Stop using the AI part","Tell your tutor straight away","Show your drafts and AI log","Redo that part in your own work"],
      "Stopping first means it doesn't get worse. Telling your tutor early, with your evidence, is treated far better than being found out.")]);
    after(L,"If you've broken the rules",[doIt("m2")]);
  });
  wrap("m3",function(L){
    before(L,"Follow the trail",[orderScreen("Before you start: put it in order","m3order","Before you see the steps, put these in the order you'd trace a claim.",
      ["Note exactly what it says, and where you saw it","Find who or what it quotes","Keep going back, source by source","Read the original"],
      "You start with the exact words, because claims change as they're passed on. Then you follow each source back until you reach the original.")]);
    after(L,"What gets lost on the way",[spotScreen("Spot the problems","m3spot","A post you've been sent. What should make you check before you share it?","post",[
      {text:"Scientists say",bad:true,why:"Which scientists? A claim with no names or link can't be checked."},
      "teens who use their phones after 10pm get lower grades,",
      {text:"so phones cause bad grades.",bad:true,why:"Two things happening together doesn't prove one causes the other. Tired students might use phones more, for example."},
      {text:"A study of 12 students proved it.",bad:true,why:"Twelve people is far too few to prove anything, and one study rarely 'proves' something."},
      {text:"Share before it gets deleted!",bad:true,why:"Pressure to share fast is a warning sign. Real research doesn't disappear."}])]);
    after(L,"Together isn't the same as cause",[{qcAt:0}]);
    after(L,"Try it: good evidence or weak?",[doIt("m3")]);
  });
  wrap("m4",function(L){
    after(L,"One place for everything",[revealScreen("What could go wrong?",para("Your group keeps its project files in four people's own drives and emails them round."),
      "One of you is off sick for two weeks. What goes wrong?","<p class='point-text'>Nobody can open their files, others work on old copies, and you lose track of which version is the latest. One shared space with clear folders fixes all three.</p>")]);
    before(L,"A folder structure that works",[orderScreen("Put the folders in order","m4order","Put these project folders in the order you'd use them.",
      ["Plan","Research","Drafts","Final","Records"],"Number them in this order, such as '01 Plan', so everyone sees them the same way and knows where things go.")]);
    after(L,"Set it up",[compareScreen("Which sharing is safer?","m4cmp","Two groups set up sharing for the same project.",
      "<p><b>Group:</b> can edit<br><b>Tutor:</b> can edit<br><b>Anyone with the link:</b> can view</p>","<p><b>Group:</b> can edit<br><b>Tutor:</b> can comment<br><b>Link sharing:</b> off</p>","B",
      [{text:"Each person has only the access they need, and strangers can't open it",right:true,why:"Your tutor can comment without changing your work, and the link can't be passed on to anyone."},
       {text:"Fewer people can see it",right:false,why:"Both include the same people. The difference is what they can do, and the open link in A."},
       {text:"It looks tidier",right:false,why:"It's about who can see and change the work, not how it looks."}])]);
    after(L,"Your call: the missing file",[{qcAt:0}]);
    after(L,"Try it: good practice?",[doIt("m4")]);
  });
  wrap("m5",function(L){
    after(L,"Say it plainly",[writeScreen("Your turn: say it plainly","m5write",
      "Rewrite this notice so anyone can understand it: 'Attendees are requested to ensure that all personal belongings are removed from the premises prior to departure.'",
      "Please…",20,"<p>Please take all your things with you when you leave.</p>",
      ["I used short, everyday words","It says the same thing as the original","I didn't add anything the original didn't say"])]);
    after(L,"Accessibility basics",[spotScreen("Spot the problems","m5spot","This is a description of a poster for a college open day. Find what makes it hard for some people to use.","post",[
      "Title: College Open Day, Saturday 14 March.",
      {text:"Pale yellow text on a white background.",bad:true,why:"Low contrast is hard to read, especially for people with low vision. Use dark text on a light background."},
      {text:"A photo of the building with no description.",bad:true,why:"Screen reader users miss it. Add alt text, such as 'The college's main entrance on Paget Road'."},
      "10am to 2pm. Free parking.",
      {text:"TO BOOK YOUR PLACE PLEASE CLICK HERE.",bad:true,why:"Capitals are harder to read, and 'click here' doesn't say where the link goes. Try 'Book your place'."}])]);
    after(L,"Test it with a real person",[{qcAt:0}]);
    after(L,"Try it: works for everyone?",[doIt("m5")]);
  });
  wrap("m6",function(L){
    after(L,"Know who you're talking to",[spotScreen("Spot the problems","m6spot","A learner sent this to their placement supervisor. Find what's not professional.","email",[
      {text:"hey",bad:true,why:"Too casual for someone you work for. Use 'Dear' or 'Hello' and their name."},
      {text:"i cant come tmrw coz my bus is late lol",bad:true,why:"Text speak and no capitals look careless. Say clearly what's happening."},
      "I'm sorry for the short notice.",
      {text:"can u tell whoever",bad:true,why:"Vague. Say who needs to know, or ask who you should tell."},
      {text:"(no subject, no name at the end)",bad:true,why:"They need to know who it's from and what it's about before they open it."}])]);
    before(L,"A good example",[orderScreen("Build the email","m6order","Put the parts of a professional email in order.",
      ["Subject line","Greeting with their name","Why you're writing","What you need from them","Thank you and sign-off","Your name and course"],
      "That order lets the reader see what it's about, why it matters and what to do, in the first few lines.")]);
    after(L,"When they don't reply",[{qcAt:0}]);
    after(L,"Try it: professional or not yet?",[doIt("m6")]);
  });
  wrap("m7",function(L){
    before(L,"Before you buy",[orderScreen("Before you see it: put it in order","m7order","Put these steps for buying something for work in the right order.",
      ["Get permission and check the budget","Check the supplier is real","Pay the approved way","Keep the order, invoice and receipt"],
      "Permission comes first, so you don't spend money you don't have. Then check who you're paying before any money moves.")]);
    after(L,"Bank details changed?",[spotScreen("Spot the scam signs","m7spot","This email arrives at the business where you're on placement. Find the warning signs.","email",[
      {text:"Subject: URGENT – invoice overdue",bad:true,why:"Pressure to act fast is a classic scam sign."},
      {text:"Dear Customer,",bad:true,why:"A real supplier who knows you usually uses your name."},
      {text:"Our bank details have changed.",bad:true,why:"The most common scam on businesses. Phone the supplier on a number you already have."},
      "Please pay invoice INV-2231 for £2,450",
      {text:"today, or your service will stop.",bad:true,why:"Threats and deadlines are there to stop you checking."},
      "Kind regards, Accounts Team"])]);
    after(L,"Try it: safe or not?",[{qcAt:0}]);
    after(L,"Your work accounts",[revealScreen("Would you lend it?",para("A colleague's login isn't working. They ask to use yours for ten minutes to finish a job."),
      "What's the risk?","<p class='point-text'>Everything they do is recorded as you. If they make a mistake, or look at records they shouldn't, it's on your name. Help them get their own login fixed instead.</p>")]);
    after(L,"If something upsets you",[doIt("m7")]);
  });
})();
