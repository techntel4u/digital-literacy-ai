"use strict";
/* ================= LEVEL 3, YEAR 2 =================
   Getting ready for work or university. Each module takes a Level 3 Year 1 skill and adds judgement:
   whether a tool should be used at all, defending your work, judging evidence, choosing tools,
   a portfolio piece, running meetings and your online presence, and money, identity and wellbeing as you move on.
   Learners can start here without doing Year 1. The starting check, recap and catch-up screens cover the gap.
   House rules: an intro says why the module matters and never repeats the outcome; every wrong answer
   is something a learner might really pick; tasks ask learners to justify a choice. */
var STAGE_CONTENT = window.STAGE_CONTENT || {};

/* Sector examples for Level 3 Year 2. tool: an AI tool someone might bring into the sector. folio: a portfolio piece. */
var SECTOR_L3Y2 = {
 business:{tool:"an AI tool that sorts job applications and picks a shortlist",folio:"a marketing plan you wrote for a real local business, with the results",evalwork:"a report on how a local shop could sell more online"},
 digital:{tool:"an AI assistant that writes code for a small company's website",folio:"a small website or app, with notes on how you planned, built and tested it",evalwork:"a report recommending a backup system for a small office"},
 childcare:{tool:"an app that writes children's learning journal entries from staff notes",folio:"an activity plan you ran, with photos that show no children's faces, and what you learned",evalwork:"an essay on how children learn through play"},
 health:{tool:"an AI tool that writes care notes from a recording of a conversation",folio:"a health promotion resource, and how you tested it with real people",evalwork:"an essay on person-centred care"},
 construction:{tool:"an AI tool that works out material quantities from drawings",folio:"a costed plan and drawings for a small job, with photos of the finished work",evalwork:"a report comparing two ways to insulate an old house"},
 engineering:{tool:"an AI tool that predicts when a machine needs servicing",folio:"a design or maintenance project, with photos, measurements and results",evalwork:"a report on how electric vehicles are serviced differently"},
 hairbeauty:{tool:"an app that shows clients a new hairstyle on a photo of their face",folio:"a look book of your work, with before and after photos that clients agreed to",evalwork:"a report on how salons can cut their waste"},
 hospitality:{tool:"an AI tool that plans staff rotas from booking numbers",folio:"a menu you designed and costed, with photos of the dishes",evalwork:"a report on reducing food waste in a restaurant kitchen"},
 creative:{also:"For creative work, also ask: who owns the images it makes, and did it learn from artists' work without their permission?",tool:"an AI image generator used to make artwork for clients",folio:"a short showreel or a set of your best designs, each with its brief",evalwork:"an essay on how AI is changing illustration"},
 sport:{tool:"an app that writes training plans from people's fitness data",folio:"a training programme you ran, and the results it got",evalwork:"a report on how a gym could keep more members"},
 travel:{tool:"an AI chatbot that answers customers' booking questions",folio:"an itinerary you planned for a real group, and their feedback",evalwork:"a report on how a visitor attraction could attract more families"},
 uniformed:{tool:"facial recognition cameras in a shopping centre",folio:"a community safety campaign you planned or ran",evalwork:"an essay on how emergency services use social media in a crisis"},
 education:{tool:"an AI tool that marks students' writing",folio:"a set of learning resources you made, and feedback from the learners",evalwork:"an essay on supporting learners with dyslexia"},
 general:{tool:"an AI chatbot that answers people's questions about benefits and housing",folio:"a CV, a cover letter and one piece of work you are proud of",evalwork:"a short report on how the local library helps people find work"},
 science:{tool:"an AI tool that analyses lab results",folio:"a write-up of an investigation, with your own data and charts",evalwork:"a literature review on microplastics in drinking water"}
};
function s3y2(){ return SECTOR_L3Y2[state.sector] || SECTOR_L3Y2.business; }

/* Sector clips for Level 3 Year 2. Same shape as SECTOR_CLIPS in narration.js. */
var SECTOR_CLIPS_L3Y2 = {
 m1:{"In ":["sector-l3y2tool-@"]},
 m5:{"In ":["sector-l3y2folio-@"]}
};

var LAB_SUIT={yes:"Suitable",no:"Not suitable",yesNote:"That one's suitable.",noNote:"That one's not suitable.",item:"Situation"};
var LAB_GOOD={yes:"Good practice",no:"A problem",yesNote:"That's good practice.",noNote:"That's a problem.",item:"Example"};
var LAB_REASON={yes:"Good reason",no:"Weak reason",yesNote:"That's a good reason.",noNote:"That's a weak reason.",item:"Reason"};
var LAB_KEEP={yes:"Include it",no:"Leave it out",yesNote:"Include that one.",noNote:"Leave that one out.",item:"Item"};
var LAB_CHANCE={yes:"Helps",no:"Harms",yesNote:"That helps your chances.",noNote:"That could harm your chances.",item:"Example"};
var LAB_SAFE={yes:"Safe",no:"Scam",yesNote:"That's safe.",noNote:"That's a scam.",item:"Message"};

STAGE_CONTENT.l3y2 = {
 outcomes:[
  "judge whether an AI tool is right for a job, looking at how well it works, fairness, privacy, cost and who is responsible.",
  "explain and defend how you used AI in a longer piece of work, and reference to the standard a university expects.",
  "judge the evidence behind a study or a chart, including who was left out and what wasn't reported.",
  "choose the tools for a project from what it needs, and explain your choice to someone else.",
  "make a portfolio piece that shows an employer or a university what you can do, with your process and your reflection.",
  "plan and run an online meeting, write up the actions, and check what employers find when they search for you.",
  "understand your payslip or student finance, protect your identity and look after your wellbeing as you move on."
 ],
 keywords:{
  m1:[["Bias","When a tool treats some groups of people unfairly, often because of the data it learned from."],["Personal data","Information that can identify a living person, such as a name, photo or recording."],["UK GDPR","The law on how organisations collect, use and keep personal data."],["Total cost","Everything a tool costs: the price, staff time, training and checking."]],
  m2:[["Academic integrity","Being honest about how you made your work and whose ideas you used."],["Secondary referencing","Citing an author you read about in someone else's work, with 'cited in'."],["Viva","A conversation where an assessor asks you about your work."],["Paraphrasing tool","An app that rewrites text in different words."]],
  m3:[["Method","How a study was done: who took part, how they were chosen and what was measured."],["Sample bias","When the people studied don't represent everyone the claim is about."],["Median","The middle value when numbers are put in order. A few very big numbers don't pull it up."],["Relative risk","How much a risk changes compared with before, such as 'doubles'. It can hide how small the risk was."]],
  m4:[["Requirements","What a project needs a tool to do."],["Compatibility","Whether a tool works with the devices and files other people use."],["Licence","The permission to use software, and the rules that come with it."],["Data protection","Keeping personal data safe and using it only in fair, legal ways."]],
  m5:[["Portfolio","A collection of your best work, to show what you can do."],["Process","The steps you took to make something, including drafts and feedback."],["Reflection","What you learned, and what you'd do differently next time."],["Consent","Clear permission from a person to use their photo or details."]],
  m6:[["Agenda","A short list of what a meeting will cover, sent before it starts."],["Action points","Who will do what, and by when, agreed in a meeting."],["Digital footprint","Everything about you that can be found online."],["Privacy settings","Controls that decide who can see your posts and details."]],
  m7:[["Tax code","The code on your payslip that tells your employer how much tax to take."],["National Insurance","Money taken from your pay that builds up your right to some benefits and a state pension."],["Money mule","Someone who lets criminals move money through their bank account. It's a crime."],["Credit report","A record of how you've borrowed and paid back money, used by lenders and some landlords."]]
 },
 tasks:{
  m1:{title:"Judge an AI tool",time:"about 15 minutes",
   steps:function(){ return ["Pick an AI tool that someone might use in your sector. You could use the one suggested earlier in this module.","Look up what it does, what it costs and what its privacy policy says about your data.","Go through the five questions: does it do the job, is it fair, where does the data go, what does it really cost, and who checks it?"]; },
   record:"Would you recommend this tool to an employer in your sector? Give your decision and the two strongest reasons for it.",
   start:"'I would / wouldn't recommend ... The main reasons are ... and ...'"},
  m2:{title:"Write a full AI statement",time:"about 15 minutes",
   steps:function(){ return ["Choose a longer piece of work you've done or are doing now.","Find your course's or the university's AI policy, and check what it allows.","Write a statement that says which tools you used, what for, why, what you rejected and how you checked it."]; },
   record:"If an assessor questioned your AI use in this piece of work, which part of your statement would you point them to, and why?",
   start:"'I'd point them to ... because it shows ...'"},
  m3:{title:"Judge a study or a chart",time:"about 15 minutes",
   steps:function(){ return ["Find a study, survey or chart about your sector in the news or on a company website.","Find its method: who took part, how many, how they were chosen and what was compared.","Look for what's missing: people left out, a short time period, or results that weren't reported."]; },
   record:"What did it claim, what was missing from the evidence, and how much does that change what you'd believe? Explain your thinking.",
   start:"'It claimed ... The evidence left out ... So I'd believe ... because ...'"},
  m4:{title:"Choose tools for a project",time:"about 15 minutes",
   steps:function(){ return ["Pick a project you're doing or planning, alone or in a group.","List what it needs: sharing files, talking, planning, making the final piece.","Compare two possible sets of tools against those needs, including cost, access and data."]; },
   record:"Which tools did you choose, and why are they better for this project than the other option you looked at?",
   start:"'I chose ... because ... The other option was ... but ...'"},
  m5:{title:"Make a portfolio piece",time:"about 20 minutes",
   steps:function(){ return ["Choose one piece of work you're proud of. You could use the one suggested for your sector earlier in this module.","Write a short page with the brief, your process, the result and what you'd change.","Check every photo and name has permission, then save it somewhere you can share as one link."]; },
   record:"What does this piece show an employer or a university about you, and what would you improve before sending it?",
   start:"'It shows I can ... Before I send it, I'd ... because ...'"},
  m6:{title:"Check your online presence",time:"about 15 minutes",
   steps:function(){ return ["Search for your full name, and your name with your town, in a private browser window.","Check the first two pages of results and images, and any accounts that come up.","Change your privacy settings, remove anything you wouldn't want an employer to see, and update one professional profile."]; },
   record:"What did an employer find about you, what did you change, and what impression do you want them to get now?",
   start:"'They'd have found ... I changed ... I want them to see ...'"},
  m7:{title:"Plan your next step",time:"about 15 minutes",
   steps:function(){ return ["Pick your likely next step: a job, an apprenticeship or university.","Find out what money you'll get and when: a payslip, an apprenticeship wage or student finance.","List three things you'll do to protect your identity and one thing you'll do to look after your wellbeing."]; },
   record:"What's the biggest money or identity risk in your next step, and what will you do about it? Explain why that matters most.",
   start:"'The biggest risk is ... I'll ... because ...'"}
 },
 extras:{
  m1:"Look up a news story where an AI tool was found to treat some people unfairly. What went wrong, and who noticed?",
  m2:"Find the AI policy for a university or employer you might go to. How is it different from your college's?",
  m3:"Find one chart in the news this week. Rewrite its headline so it says only what the chart really shows.",
  m4:"Ask someone who works in your sector which tools their team uses every day, and why.",
  m5:"Look at three portfolios from people in your sector online. What do the best ones do that the others don't?",
  m6:"Run a ten-minute online meeting with your group, using an agenda, and send the action points afterwards.",
  m7:"Use the free GOV.UK tax calculator, or the student finance calculator, to work out what you'll really get."
 },
 pledges:[
  "I will ask who could be treated unfairly before I recommend an AI tool.",
  "I will check where my data goes before I sign up to a new tool.",
  "I will check the AI policy of every course or job I start.",
  "I will be ready to explain every part of my work.",
  "I will read the method before I trust a study.",
  "I will choose tools from what a project needs, not what's popular.",
  "I will keep my best work, with permission, in a portfolio.",
  "I will send an agenda and write up the actions for meetings I run.",
  "I will search my own name before I apply for jobs.",
  "I will check my tax code on my first payslip.",
  "I will never let anyone use my bank account to move money.",
  "I will switch off work notifications when I'm not working."
 ]
};

(function(){
var R = STAGE_CONTENT.l3y2.render = {};

/* ---- Module 1 ---- */
R.m1=function(){
  var s=sector(), t=s3y2();
  var warm=[
   {text:"If an AI tool is accurate, it's fair to everyone.",pro:false,why:"A tool can be right most of the time and still treat some groups worse than others."},
   {text:"A free AI tool can still cost a business money.",pro:true,why:"Staff time, training, checking its work and data risks all cost money."},
   {text:"An AI tool can learn unfair patterns from the data it was trained on.",pro:true,why:"If past decisions were unfair, a tool trained on them can copy that."},
   {text:"If an AI tool makes a decision, the company that made the tool is responsible for it.",pro:false,why:"The organisation that chose to use it is still responsible for what it does."},
   {text:"Recording people for an AI tool can need their permission.",pro:true,why:"A recording of someone is personal data, so the law on personal data applies."}
  ];
  var suit=[
   {text:"An AI tool drafts replies to customer emails, and staff check and edit each one before it's sent.",pro:true,why:"People check every reply, and no one's private details need to leave the business."},
   {text:"An AI tool decides on its own which job applicants get an interview, and nobody checks its choices.",pro:false,why:"It could reject good people unfairly, and nobody would notice. A person must check."},
   {text:"A free app records care team meetings and stores the recordings on its own servers abroad.",pro:false,why:"Care meetings include sensitive personal data. Find out where it goes and get the right permission first."},
   {text:"An AI tool suggests ideas for a social media post, which a member of staff chooses from and rewrites.",pro:true,why:"It's low risk, and a person makes the final choice."},
   {text:"An AI tool marks students' coursework, and its marks go straight to the awarding body.",pro:false,why:"Marks affect people's futures. A qualified person must check them."}
  ];
  var free=[
   {text:"Use it. It's free, and the notes it writes are accurate.",best:false,why:"Being accurate doesn't make it safe. Client meetings can include personal and confidential details."},
   {text:"Check where the recordings go and who can see them, and ask clients' permission first.",best:true,why:"Recordings of clients are personal data. You need to know where they're kept and have permission."},
   {text:"Use it only for internal team meetings, so clients aren't affected.",best:false,why:"Staff are people too, and their details are personal data. You still need to know where the recordings go."}
  ];
  moduleRequirements.m1=[{id:"m1warm",count:warm.length},{id:"m1suit",count:suit.length},{id:"m1free",count:1}];
  return {
   intro:"Testing an AI tool on a task is a good start. Deciding whether a team should rely on one is a bigger question, because a tool can give good answers and still be the wrong choice.",
   screens:[].concat(
    [classifyScreen("Warm-up: true or false?","m1warm","Five quick ones to start. It isn't marked.",warm,"m1",LAB_TF),
     one("Rate yourself","<p>Be honest. You'll do this again at the end to see what's changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     catchUp("m1"),
     one("More than one question",leadPic("assets/images/y2-five-questions.webp","A woman at a desk looks at an AI tool on her laptop, with five icons beside it: a tick, a balance, a padlock, a coin and a magnifying glass.")+para("When you tested an AI tool, you asked one question: does it get things right?","Before a business relies on a tool, there are five."))],
    points("Five questions",[
     ["Does it do the job?","Test it on real tasks, including the unusual ones."],
     ["Is it fair?","Could it treat some people worse than others, because of their age, sex, race, disability or where they're from?"],
     ["Where does the data go?","Is personal data stored safely, used to train the tool, or sent abroad?"],
     ["What does it really cost?","Add up the price, staff time, training and the time spent checking its work."],
     ["Who checks it?","Who looks at its work before it's used, and who is responsible if it goes wrong?"]]),
    [one("Bias in, bias out",leadPic("assets/images/y2-bias.webp","A set of scales weighs a tall pile of CVs against a short one, while a small robot looks on.")+para("AI tools learn from past data. If past decisions were unfair, a tool can learn to be unfair too.","One large company stopped using a tool that sorted CVs after it learned to mark down applications from women. It had been trained on years of CVs, mostly from men.")),
     one("Personal data and the law",para("Names, photos, recordings and health details are personal data. UK GDPR says organisations must use them fairly, keep them safe and only collect what they need.","Before using a tool with personal data, find out where it's stored, who can see it, and whether the tool learns from it.")),
     one(secT("In "),sectorBox("<p>Think about "+esc(t.tool)+". Go through the five questions. Would you recommend it?</p>"+(t.also?"<p>"+esc(t.also)+"</p>":""),true)),
     classifyScreen("Try it: suitable or not?","m1suit","Is this a suitable way to use AI?",suit,"m1",LAB_SUIT),
     scenarioScreen("Your call: the free note-taker","m1free","Your manager wants to use a free AI app that records client meetings and writes the notes. You tried it, and the notes are accurate. What do you do?",free,"m1"),
     one("Make a recommendation","<div class='email-card'><b>Tool:</b> AI rota planner.<br><b>Does the job:</b> yes, rotas took 10 minutes instead of 2 hours in a test.<br><b>Fair:</b> check it doesn't always give the worst shifts to part-time staff.<br><b>Data:</b> it needs staff names and availability only. Stored in the UK.<br><b>Cost:</b> £3 a person a month, plus a morning's training.<br><b>Checks:</b> the manager approves every rota.<br><b>Recommendation:</b> try it for one month, then review.</div>"),
     one("Who's responsible?",para("Using AI doesn't hand over responsibility. The organisation that chooses a tool is responsible for what it does to customers, staff and the public.","That's why someone must always be named to check it."))])
  };
};

/* ---- Module 2 ---- */
R.m2=function(){
  var good=[
   {text:"Checking the university's AI policy before you start an assignment.",pro:true,why:"Rules differ between universities and even between modules."},
   {text:"Using a paraphrasing tool to reword a source so it doesn't need a reference.",pro:false,why:"The ideas still come from someone else, so you still need to reference them. Many universities ban these tools."},
   {text:"Writing 'cited in' when you only read about an author in someone else's book.",pro:true,why:"It's honest about what you actually read."},
   {text:"Leaving AI out of your statement because you only used it to plan.",pro:false,why:"Planning counts. Say what you used it for, even if it was small."},
   {text:"Keeping notes of why you rejected some AI suggestions.",pro:true,why:"It shows your own judgement, which is what assessors want to see."}
  ];
  var viva=[
   {text:"Explain that most students use AI now, so it's normal.",best:false,why:"What others do doesn't answer the question. Explain your own use."},
   {text:"Explain what you asked, what you kept, what you changed and how you checked it against the sources.",best:true,why:"It shows your use was open, careful and yours."},
   {text:"Say you only used it a little, so it doesn't affect the mark.",best:false,why:"Even small use should be explained. Show how you used it and checked it."}
  ];
  moduleRequirements.m2=[{id:"m2good",count:good.length},{id:"m2viva",count:1}];
  return {
   intro:"Keeping a record of your AI use is a good start. At university, and in longer projects at work, you may need to explain and defend your choices to someone who doubts them.",
   screens:[].concat(
    [catchUp("m2"),
     one("Every place has its own rules",para("Universities, employers and even single modules can have different rules about AI. Some allow it for planning, some for editing, some not at all.","Find the policy before you start, not after you've finished.")),
     one("Defend, don't just declare",leadPic("assets/images/y2-viva.webp","A student talks a lecturer through his printed project across a table.")+para("A short statement such as 'I used AI for ideas' isn't enough at this level.","A full statement says which tool, what you asked, why, what you kept, what you rejected and how you checked it.")),
     one("A full AI statement","<div class='email-card'>'I used Copilot to suggest a structure for my literature review. I kept two of its five headings and wrote everything else myself. I asked it to summarise one article, but the summary missed the main finding, so I read the article in full instead. Every source in my reference list is one I read myself.'</div><p class='muted'>Notice how it shows judgement, not just use.</p>")],
    points("Referencing at university level",[
     ["Every borrowed idea","Cite it, whether you quote it, summarise it or put it in your own words."],
     ["Page numbers","Add the page number for every direct quote, for example (Patel, 2024, p. 12)."],
     ["Cited in","If you only read about an author in someone else's work, say so: (Smith, 2019, cited in Patel, 2024)."],
     ["One style","Use the style your course asks for, and use it the same way all the way through."]]),
    [one("Paraphrasing tools",leadPic("assets/images/y2-referencing.webp","A student writes at a desk, with glowing lines linking her work to an open book.")+para("Apps that reword text don't make someone else's ideas yours. You still need to reference the source.","Many universities treat using them on others' work as breaking the rules.")),
     classifyScreen("Try it: good practice or a problem?","m2good","Is this good practice?",good,"m2",LAB_GOOD),
     scenarioScreen("Your call: the viva question","m2viva","In a viva, your assessor asks why you used AI in your project, and whether the work is really yours. What do you say?",viva,"m2"),
     one("If you're accused",para("Stay calm and ask what the concern is. Show your drafts, version history, notes and AI log.","You can usually ask for someone to support you, such as a student union adviser or a tutor."))])
  };
};

/* ---- Module 3 ---- */
R.m3=function(){
  var survey=[
   {text:"Use it. Ninety per cent is a very high figure.",best:false,why:"A high figure means little if the people asked weren't typical."},
   {text:"Use it, but round it down to be safe.",best:false,why:"The problem isn't the size of the number. It's who was asked."},
   {text:"Don't use it as it is. Say who was asked, or find evidence from all customers.",best:true,why:"People who leave reviews are often the happiest or the angriest, so they don't represent everyone."}
  ];
  var strong=[
   {text:"A survey of 2,000 people chosen at random from the whole population.",pro:true,why:"A large, random sample is much more likely to represent everyone."},
   {text:"A study that only reports the one result out of ten that worked.",pro:false,why:"Leaving out results that didn't work makes the treatment look better than it is."},
   {text:"A chart showing house prices only from the year they were lowest to the year they were highest.",pro:false,why:"Choosing the start and end points can make any trend look bigger."},
   {text:"A study that says how people were chosen and what was compared.",pro:true,why:"You can see the method and judge it for yourself."},
   {text:"'Average pay at our company is £60,000', when the boss earns £2 million.",pro:false,why:"One very large number pulls the average up. The median would tell you more."}
  ];
  moduleRequirements.m3=[{id:"m3survey",count:1},{id:"m3strong",count:strong.length}];
  return {
   intro:"Tracing a claim back to its source is a good start. But the original can still mislead, through who it studied, what it measured and how it shows the results.",
   screens:[].concat(
    [catchUp("m3"),
     one("Read the method first",flowDiagram("Four questions","",[["Who?","Who took part, and how were they chosen?"],["How many?","Enough people to tell you something?"],["Compared with what?","Was there a group to compare with?"],["For how long?","Long enough to see what really happens?"]]))],
    points("What's missing?",[
     ["People left out","Did they study only one age group, one town or only people who replied?"],
     ["Time period","Did they choose dates that make the result look bigger?"],
     ["Results not reported","Did they measure other things and only mention the ones that worked?"],
     ["The real numbers","Do they give percentages without the numbers behind them?"]]),
    [one("Averages can hide things",leadPic("assets/images/y2-average.webp","Ten people stand by a bar chart. Nine bars are short and the same height. One is enormously tall.")+para("In a team of ten, nine people earn £25,000 and the manager earns £250,000. The mean is £47,500, but nobody earns anything like that.","The median, the middle value, is £25,000. It tells you much more about a typical person.")),
     one("Risk can sound bigger",para("'Doubles your risk' sounds frightening. But if the risk goes from 1 in 10,000 to 2 in 10,000, it's still very small.","Always ask: doubles from what, to what?")),
     scenarioScreen("Your call: the survey","m3survey","A company's website says 90% of customers are happy. You find out they only asked people who had left an online review. You're writing a report. What do you do?",survey,"m3"),
     classifyScreen("Try it: strong or weak evidence?","m3strong","Is this strong evidence, or weak?",strong,"m3",LAB_PROVE),
     one("Charts can choose what you see",leadPic("assets/images/y2-chart.webp","A man with a magnifying glass looks at a line chart where only one part of the line is lit up.")+para("A chart can be accurate and still mislead, by choosing the years, cutting the axis or showing totals when the population has grown.","Ask what the chart would look like with all the data."))])
  };
};

/* ---- Module 4 ---- */
R.m4=function(){
  var app=[
   {text:"Try it. A new app might be better than what you use now.",best:false,why:"It might be, but you'd be moving everyone's work without checking it meets the project's needs."},
   {text:"Check it against what the project needs, including cost, access and where data is stored, then decide as a group.",best:true,why:"Choosing from the project's needs, together, means everyone can use it and it's safe."},
   {text:"Stick with what you have. Changing tools mid-project always causes problems.",best:false,why:"Not always. Sometimes a change is worth it. Judge it against what the project needs."}
  ];
  var reason=[
   {text:"Everyone in the group can open it on their phone and on college computers.",pro:true,why:"If someone can't use it, the project stalls."},
   {text:"It's what a famous YouTuber uses.",pro:false,why:"Popularity doesn't tell you if it meets your project's needs."},
   {text:"It keeps files in the UK and lets you control who can see them.",pro:true,why:"That matters when your project includes people's details."},
   {text:"It has the most features of any app you looked at.",pro:false,why:"More features can mean more to learn. Choose what does the job."},
   {text:"Your client already uses it, so files will open straight away for them.",pro:true,why:"Compatibility with the people you work with saves time and problems."}
  ];
  moduleRequirements.m4=[{id:"m4app",count:1},{id:"m4reason",count:reason.length}];
  return {
   intro:"Running a shared project space is a good start. Choosing the tools in the first place matters too, because the wrong choice can cost time, money or people's data.",
   screens:[].concat(
    [catchUp("m4"),
     one("Start from the job, not the tool",leadPic("assets/images/y2-choose-tools.webp","Three students at a table compare two groups of app icons against a checklist.")+flowDiagram("Four steps","",[["List the needs","Sharing files, talking, planning, making the final piece."],["Check what you have","College accounts may already cover most of it."],["Compare options","Against the needs, cost, access and data."],["Decide and explain","Write down what you chose, and why."]]))],
    points("What to compare",[
     ["Does it do the job?","Against the needs you listed, not every feature it has."],
     ["Can everyone use it?","On the devices they have, with any accessibility needs."],
     ["What does it cost?","Now, and after any free trial ends."],
     ["Where does data go?","Especially if your project includes people's details."],
     ["Does it fit?","With the files and tools your client, tutor or employer use."]]),
    [one("An example comparison","<div class='mock-sheet' role='region' tabindex='0' aria-label='Table'><table><caption class='sr'>Two sets of tools compared for a group video project</caption><tr><th>Need</th><th>Google Drive and Docs</th><th>WhatsApp and email</th></tr><tr><td>Share large files</td><td>Yes</td><td>No, files too big</td></tr><tr><td>Everyone can use</td><td>Yes, college accounts</td><td>Yes</td></tr><tr><td>Tutor can see progress</td><td>Yes, shared folder</td><td>No</td></tr><tr><td>Cost</td><td>Free with college account</td><td>Free</td></tr></table></div><p class='muted'>Decision: Google Drive and Docs, because it meets every need.</p>"),
     classifyScreen("Try it: good reason or weak?","m4reason","Is this a good reason to choose a tool?",reason,"m4",LAB_REASON),
     scenarioScreen("Your call: the new app","m4app","Halfway through a group project, one of your group wants everyone to move to a new free project app they've found. What do you do?",app,"m4"),
     one("Explain your choice",leadPic("assets/images/y2-explain.webp","A young woman in a blazer explains a simple slide to a manager and a client on a video call.")+para("At work, you'll often have to explain a choice to a manager or a client.","Keep it short: what the project needs, what you chose, why it's better than the other option, and any risk."))])
  };
};

/* ---- Module 5 ---- */
R.m5=function(){
  var s=sector(), t=s3y2();
  var group=[
   {text:"Include it as your own work. You did a lot of it.",best:false,why:"Presenting group work as yours alone isn't honest, and it can be checked."},
   {text:"Leave it out, because it wasn't all yours.",best:false,why:"Group work is valuable to show. Just be clear about your part."},
   {text:"Include it, and say clearly what your part was and what the group did.",best:true,why:"Employers value teamwork. Being clear about your part is honest and shows what you can do."}
  ];
  var keep=[
   {text:"An early draft, with notes on what you changed after feedback.",pro:true,why:"It shows your process and that you act on feedback."},
   {text:"A client's full name and address on an invoice you made.",pro:false,why:"That's their personal data. Remove it or use a made-up example."},
   {text:"A photo from your placement that shows a child's face.",pro:false,why:"Never share photos of children without the setting's and parents' written permission. It's safest to leave them out."},
   {text:"A short note on what you'd do differently next time.",pro:true,why:"Reflection shows you can learn and improve."},
   {text:"An AI-made image, with a note saying it was made with AI.",pro:true,why:"Being open about AI is fine, as long as you say so."}
  ];
  moduleRequirements.m5=[{id:"m5group",count:1},{id:"m5keep",count:keep.length}];
  return {
   intro:"Making work for a real audience is a good start. A portfolio piece has a harder job: it has to show an employer or a university what you can do, often without you there to explain it.",
   screens:[].concat(
    [catchUp("m5")],
    points("What a good piece shows",[
     ["The brief","What was asked for, and who it was for."],
     ["Your process","How you planned it, your drafts and the feedback you used."],
     ["The result","The finished work, shown clearly."],
     ["Your reflection","What worked, and what you'd change next time."]]),
    [one(secT("In "),sectorBox("<p>A strong portfolio piece "+(state.sector==="general"?"for you":"in your sector")+" could be "+esc(t.folio)+".</p>",true)),
     one("Show how you got there",leadPic("assets/images/y2-process.webp","A student lays out his early sketches, a draft and the finished piece on a table, with arrows between them.")+para("Employers and universities want to see how you think, not just the finished piece.","A draft with notes on what you changed after feedback says more about you than a perfect final version alone.")),
     one("Permission and privacy",para("Before you include a photo of a person, get their permission, and write down that you have it.","Remove clients' names and details. Never include photos of children from a placement.")),
     one("Make it easy to see",leadPic("assets/images/y2-one-link.webp","A young woman in a headscarf holds up her phone showing her portfolio, which also shows on a laptop and a tablet.")+para("Put your portfolio in one place, with one link that works on a phone. A Google Site, a shared PDF or a professional profile all work.","Check the link in a private window, so you see what others will see.")),
     scenarioScreen("Your call: the group project","m5group","Your best piece of work was a group project. You did about half of it. Should it go in your portfolio?",group,"m5"),
     classifyScreen("Try it: include it or leave it out?","m5keep","Should this go in your portfolio?",keep,"m5",LAB_KEEP)])
  };
};

/* ---- Module 6 ---- */
R.m6=function(){
  var post=[
   {text:"Leave it. It was years ago, and you were young.",best:false,why:"An employer may not see it that way. It could still cost you a job."},
   {text:"Make the account private and keep everything.",best:false,why:"Private posts can still be screenshotted and shared. Deal with the post itself."},
   {text:"Delete it, then check the rest of the account for anything similar.",best:true,why:"Remove what you wouldn't stand by now, and check there's nothing else like it."}
  ];
  var chance=[
   {text:"A professional profile with a clear photo and your course.",pro:true,why:"It's often the first thing an employer finds. Make it count."},
   {text:"Public posts complaining about your placement manager.",pro:false,why:"Employers worry you'd do the same to them."},
   {text:"Volunteering or a project you've shared online.",pro:true,why:"It shows what you care about and can do."},
   {text:"An email address with a joke name on your applications.",pro:false,why:"Use a plain address with your name."},
   {text:"Tagged photos from a night out on a public account.",pro:false,why:"Check your tags and settings. You decide what's public."}
  ];
  moduleRequirements.m6=[{id:"m6post",count:1},{id:"m6chance",count:chance.length}];
  return {
   intro:"Writing professional emails is a good start. Running a meeting yourself, and knowing what an employer finds when they search your name, are the next steps into work.",
   screens:[].concat(
    [catchUp("m6"),
     one("Before the meeting",leadPic("assets/images/y2-meeting.webp","A laptop shows a video call with four young people, next to a short checklist with ticks.")+para("Send an agenda: what the meeting is for, what it will cover and how long it will take. Add the link and any papers.","People come ready, and the meeting is shorter."))],
    points("Running the meeting",[
     ["Start on time","Say who's there and what you'll cover."],
     ["Keep to the agenda","Note new topics for another time."],
     ["Give everyone a turn","Ask quieter people directly. Use the chat too."],
     ["Recording","Only record if everyone agrees, and say where the recording will be kept."]]),
    [one("After the meeting","<div class='email-card'><b>Project meeting, 4 March: actions</b><br>Amira: finish the survey questions by Friday.<br>Josh: book the room for filming by Wednesday.<br>Me: send the draft to our tutor by Monday.<br>Next meeting: 11 March, 2pm.</div><p class='muted'>Send action points the same day, so everyone knows who's doing what.</p>"),
     one("Search yourself",leadPic("assets/images/y2-search-yourself.webp","A young man looks at search results about himself and moves an old photo into the bin.")+para("Most employers look you up online before an interview.","Search your full name in a private window. Check the first two pages, images and any old accounts.")),
     classifyScreen("Try it: helps or harms?","m6chance","Would this help or harm your chances with an employer?",chance,"m6",LAB_CHANCE),
     scenarioScreen("Your call: the old post","m6post","Searching your name, you find a public post you shared at 14, making fun of a group of people. What do you do?",post,"m6"),
     one("A professional profile",para("A simple profile, such as on LinkedIn, helps employers find you. Use a clear photo, a one-line headline, your course and your skills.","Keep it honest and up to date."))])
  };
};

/* ---- Module 7 ---- */
R.m7=function(){
  var mule=[
   {text:"Do it once. It's easy money, and you're not stealing anything.",best:false,why:"Moving money for someone else is money laundering. It's a crime, even if you don't know where it came from."},
   {text:"Ask them more about where the money comes from before you decide.",best:false,why:"Whatever they say, the answer should be no. Anyone asking to use your account is a warning sign."},
   {text:"Refuse, block them and tell someone you trust, your bank or the police.",best:true,why:"You protect yourself, and you might stop them targeting someone else."}
  ];
  var safe=[
   {text:"An email from 'Student Finance' asking you to confirm your bank details through a link.",pro:false,why:"Log in through GOV.UK yourself. Never through a link in an email."},
   {text:"A job advert asking you to pay £50 for 'training' before you start.",pro:false,why:"Real employers don't charge you to start work."},
   {text:"A payslip from your employer through the company's HR system.",pro:true,why:"That's how payslips normally arrive."},
   {text:"A landlord asking for a deposit before you've seen the flat, because 'lots of people want it'.",pro:false,why:"Never pay before you've seen a property, or by bank transfer to someone you can't check."},
   {text:"A text from your bank asking you to call the number on the back of your card.",pro:true,why:"Calling the number on your card is the safe way to check."}
  ];
  moduleRequirements.m7=[{id:"m7mule",count:1},{id:"m7safe",count:safe.length}];
  return {
   intro:"Buying safely for work is a good start. Moving into work or university brings a payslip or student loan, new accounts and new pressures, all at the same time.",
   screens:[].concat(
    [catchUp("m7"),
     one("Your first payslip",leadPic("assets/images/y2-payslip.webp","A young woman reads her payslip at the kitchen table, with a calculator and her banking app.")+para("Gross pay is what you earn before anything is taken off. Net pay is what you get.","Check your tax code. A code ending in 'W1', 'M1' or 'X' can mean emergency tax, and you may pay too much until it's sorted.")),
     one("Student finance",para("You apply, and check your account, through GOV.UK. Scammers send emails and texts that look like Student Finance.","Never log in through a link in a message. Go to the website yourself."))],
    points("Protect your identity",[
     ["Strong, different passwords","With two-step verification on email and banking."],
     ["Don't post your documents","Never share photos of your passport, driving licence, offer letter or bank card."],
     ["Check your credit report","Free services let you see if anyone has borrowed in your name."],
     ["Renting","Never pay a deposit before you've seen the property and checked the landlord."]]),
    [one("Money mules",leadPic("assets/images/y2-mule.webp","A young person holds up a hand to say no to a message offering money, with a red warning sign beside it.")+para("Criminals sometimes offer young people money to let them use their bank account. They're moving stolen money.","It's a crime. You could lose your bank account, find it hard to get credit, or be prosecuted.")),
     scenarioScreen("Your call: easy money","m7mule","Someone you met online offers you £200 to let a payment go into your bank account and then send it on. They say it's to avoid fees. What do you do?",mule,"m7"),
     classifyScreen("Try it: safe or scam?","m7safe","Is this safe, or a scam?",safe,"m7",LAB_SAFE),
     one("Look after yourself",para("New jobs and courses can mean messages at all hours. Turn off work notifications when you're not working, and take proper breaks.","If you're struggling, talk to someone. Universities and employers have support services, and Student Space is free for students.")),
     one("If something upsets you",para("If someone threatens you, bullies you or sends you something harmful, don't reply and don't pass it on. Block them, report it in the app and tell your tutor or the college safeguarding team.")+"<div class='tip'><p style='margin:0'>If it's a sexual picture of someone under 18, don't save it or send it to anyone, even to show what happened. Tell the safeguarding team and they'll know what to do. If anyone is in danger now, call 999.</p></div>")])
  };
};
})();

/* ================= END-OF-MODULE REVIEW ================= */
STAGE_CONTENT.l3y2.summary=function(id,s){
 return {
  m1:["Before relying on an AI tool, ask five questions: does it do the job, is it fair, where does the data go, what does it really cost and who checks it?","Tools can learn unfair patterns from past data.","Personal data, including recordings, is covered by UK GDPR.","The organisation that uses a tool is responsible for it."],
  m2:["Check the AI policy for every course, module or job.","A full AI statement says what, why, what you kept, what you rejected and how you checked.","Cite every borrowed idea, add page numbers for quotes and use 'cited in' when you didn't read the original.","Paraphrasing tools don't make others' ideas yours."],
  m3:["Read the method: who, how many, compared with what, and for how long.","Look for people left out, chosen dates and results not reported.","The median can tell you more than the mean.","Ask what a risk doubles from, and to."],
  m4:["Choose tools from what the project needs, not what's popular.","Compare cost, access, data and how well they fit with others.","Decide together, and explain your choice in a few lines."],
  m5:["A portfolio piece shows the brief, your process, the result and your reflection.","Show drafts and what you changed after feedback.","Get permission for photos, remove clients' details and never include children's faces.","Be clear about your part in group work."],
  m6:["Send an agenda before a meeting, and action points after it.","Give everyone a turn, and only record with everyone's agreement.","Search your own name, and check your privacy settings and old posts.","Keep a simple, honest professional profile."],
  m7:["Check your tax code on your first payslip.","Log in to student finance through GOV.UK, never a link.","Never post photos of your documents, and check your credit report.","Never let anyone use your bank account to move money.","Turn off work notifications when you're not working, and ask for help if you need it."]
 }[id]||[];
};

/* ================= QUICK CHECKS: two per module ================= */
/* Every wrong option is something a learner might really do or believe. */
STAGE_CONTENT.l3y2.quickChecks=[
 [{q:"An AI tool gives accurate results in testing. What else should you check before a business relies on it?",options:["Whether it's the most popular tool for the job","Whether it's fair, where the data goes, the real cost and who checks it","Whether it's quicker than doing the job by hand"],answer:1,why:"Accuracy is only one of the five questions."},
  {q:"Why might an AI tool that sorts job applications be unfair?",options:["It reads applications too quickly to judge them","It may have learned from past decisions that were unfair","It can't read applications written in different fonts"],answer:1,why:"Tools learn patterns from past data, including unfair ones."}],
 [{q:"You only read about Smith's research in Patel's book. How do you cite it?",options:["(Smith, 2019)","(Patel, 2024)","(Smith, 2019, cited in Patel, 2024)"],answer:2,why:"'Cited in' shows honestly what you actually read."},
  {q:"Which AI statement best shows your own judgement?",options:["'I used Copilot to help with my research.'","'I used Copilot for a structure, kept two headings, and checked its summary against the article, which it got wrong.'","'I used Copilot a little, and all the final writing is mine.'"],answer:1,why:"It says what you used, what you rejected and how you checked."}],
 [{q:"Nine people earn £25,000 and one earns £250,000. Which figure best shows a typical person's pay?",options:["The mean, £47,500","The median, £25,000","The total, £475,000"],answer:1,why:"The median isn't pulled up by one very large number."},
  {q:"A survey only asked people who left online reviews. What's the problem?",options:["The sample may not represent all customers","The sample is too large to be accurate","Online surveys are always less reliable than paper ones"],answer:0,why:"People who leave reviews are often the happiest or the angriest."}],
 [{q:"What's the best first step when choosing tools for a project?",options:["Find the tool with the most features","List what the project needs","Ask which tool most people in the group already like"],answer:1,why:"Start from the job, then judge tools against it."},
  {q:"Your client uses Microsoft Word. Why does that matter when you choose tools?",options:["Compatibility: your files should open easily for them","It doesn't, as long as you send a link","Word files are always more secure"],answer:0,why:"Choosing tools that fit with the people you work with saves time and problems."}],
 [{q:"What makes a portfolio piece stand out to an employer?",options:["The finished piece, as polished as possible","The brief, your process, the result and what you'd change","As many pieces of work as you can fit in"],answer:1,why:"They want to see how you think, not just the end result."},
  {q:"You want to include a photo of a client in your portfolio. What do you need?",options:["Their permission, which you've recorded","Nothing, if their face is partly covered","Your tutor's permission"],answer:0,why:"It's their image, so you need their permission."}],
 [{q:"What should you send before an online meeting you're running?",options:["An agenda, the link and any papers","A reminder an hour before","The recording from the last meeting"],answer:0,why:"People come prepared, and the meeting is shorter."},
  {q:"What's the best way to see what an employer finds about you online?",options:["Look at your own profiles while logged in","Search your full name in a private browser window","Ask a friend to look at your accounts"],answer:1,why:"A private window shows what a stranger would see."}],
 [{q:"Your first payslip shows a tax code ending in 'W1'. What might that mean?",options:["You're on emergency tax and may pay too much","You've been paid for one week's holiday","You're exempt from National Insurance"],answer:0,why:"Emergency tax codes can mean you pay too much until it's sorted."},
  {q:"Someone offers to pay you to receive money into your account and send it on. What is this?",options:["A legal way to earn money from home","A common bank fee-saving trick","Money mule activity, which is a crime"],answer:2,why:"Moving money for others is money laundering."}]
];

/* ================= FINAL CHECK: two sets of 14, two per module ================= */
STAGE_CONTENT.l3y2.quiz=[
 [ /* Set A */
  {mod:0,q:"A free AI app records meetings. What should you find out first?",options:["How accurate its notes are","Where the recordings go and who can see them","Whether it works on phones"],answer:1,why:"Recordings of people are personal data (Module 1)."},
  {mod:0,q:"Who is responsible if an AI tool a business uses treats customers unfairly?",options:["The company that made the tool","The business that chose to use it","Nobody, because the tool made the decision"],answer:1,why:"Using a tool doesn't hand over responsibility (Module 1)."},
  {mod:1,q:"Where should you look first for the rules about AI in a university assignment?",options:["What other students did last year","The university's and the module's AI policy","General advice on AI from the internet"],answer:1,why:"Rules differ between universities and modules (Module 2)."},
  {mod:1,q:"You reword a source with a paraphrasing tool. Does it still need a reference?",options:["Yes, the ideas are still someone else's","No, because the words are now different","Only if you quote it word for word"],answer:0,why:"Rewording doesn't make the ideas yours (Module 2)."},
  {mod:2,q:"'This doubles your risk.' What should you ask?",options:["Doubles from what, to what?","Who said it?","Is that per year?"],answer:0,why:"A doubled small risk is still small (Module 3)."},
  {mod:2,q:"A study reports one result out of ten that worked. What's the problem?",options:["Ten results is too few to be useful","The results that didn't work have been left out","It should have used percentages"],answer:1,why:"Leaving out results makes things look better than they are (Module 3)."},
  {mod:3,q:"What should you compare tools against?",options:["What the project needs","How many features each one has","How highly they're rated online"],answer:0,why:"Start from the job (Module 4)."},
  {mod:3,q:"One person in your group can't use the tool you chose on their phone. What should you do?",options:["Keep it. They can use a college computer","Think again, because everyone needs to be able to use it","Let them work separately and send their part by email"],answer:1,why:"If someone can't use it, the project stalls (Module 4)."},
  {mod:4,q:"Which should go in your portfolio with a finished piece?",options:["A note of what you'd change next time","A list of every program you used","Your grade for the piece"],answer:0,why:"Reflection shows you can learn and improve (Module 5)."},
  {mod:4,q:"Your best work was a group project. How should you show it?",options:["As your own work, because you did most of it","Leave it out, because it wasn't all yours","Include it and say clearly what your part was"],answer:2,why:"Being clear about your part is honest and shows teamwork (Module 5)."},
  {mod:5,q:"When should you send action points after a meeting?",options:["The same day","Before the next meeting","Only if someone asks for them"],answer:0,why:"Everyone knows who's doing what while it's fresh (Module 6)."},
  {mod:5,q:"Can you record an online meeting?",options:["Yes, if you're the one running it","Yes, if everyone agrees and knows where it'll be kept","Yes, if it's only for your own notes"],answer:1,why:"Recordings are personal data (Module 6)."},
  {mod:6,q:"An email from 'Student Finance' asks you to confirm your bank details through a link. What do you do?",options:["Click the link, but check the web address first","Reply to ask if it's real","Go to GOV.UK yourself and log in there"],answer:2,why:"Never log in through a link in a message (Module 7)."},
  {mod:6,q:"A landlord wants a deposit before you've seen the flat. What do you do?",options:["Pay, as long as it's by bank transfer","Don't pay until you've seen it and checked the landlord","Pay half now and half when you see it"],answer:1,why:"Paying before seeing a property is a common scam (Module 7)."}
 ],
 [ /* Set B */
  {mod:0,q:"A tool that sorts CVs learned from years of mostly men's CVs. What's the risk?",options:["It may mark down women's applications","It will work more slowly","It can't read modern CVs"],answer:0,why:"Tools copy patterns in the data they learn from (Module 1)."},
  {mod:0,q:"Which costs should you count for an AI tool?",options:["Only the monthly price","The price, staff time, training and checking its work","Only the price after the free trial"],answer:1,why:"Free or cheap tools still cost time and money (Module 1)."},
  {mod:1,q:"Which shows the most judgement in an AI statement?",options:["Saying which tool you used","Saying what you rejected and why","Saying how long you used it for"],answer:1,why:"Rejecting suggestions shows your own thinking (Module 2)."},
  {mod:1,q:"How do you cite a direct quote at university level?",options:["(Patel, 2024)","(Patel, 2024, p. 12)","(Patel, p. 12)"],answer:1,why:"Add the page number for direct quotes (Module 2)."},
  {mod:2,q:"Which sample is most likely to represent everyone?",options:["1,000 people who replied to an online poll","2,000 people chosen at random from the whole population","500 people in one town"],answer:1,why:"A large, random sample is most likely to be typical (Module 3)."},
  {mod:2,q:"A chart starts at the lowest year and ends at the highest. What's the risk?",options:["The trend looks bigger than it is","It has too few years to show","It's hard to read"],answer:0,why:"Choosing start and end points changes the story (Module 3)."},
  {mod:3,q:"Which is the best reason to choose a tool?",options:["It has the most features","Everyone in the team can use it, and it meets the project's needs","It's the newest one available"],answer:1,why:"Choose from needs and access (Module 4)."},
  {mod:3,q:"Halfway through, someone wants to switch apps. What do you do?",options:["Switch straight away","Check it against the project's needs and decide as a group","Never switch mid-project"],answer:1,why:"Decide from needs, together (Module 4)."},
  {mod:4,q:"What should you do with a client's name and address in a portfolio piece?",options:["Remove them, or use made-up details","Leave them in to show it was real work","Leave them in, as long as you have a good reason"],answer:0,why:"It's their personal data (Module 5)."},
  {mod:4,q:"How should you share your portfolio?",options:["As lots of separate files by email","One link that works on a phone","A printed copy only"],answer:1,why:"Make it easy for people to see (Module 5)."},
  {mod:5,q:"Which would most likely harm your chances with an employer?",options:["A professional profile with your course","Public posts complaining about your placement manager","A project you've shared online"],answer:1,why:"Employers worry you'd do the same to them (Module 6)."},
  {mod:5,q:"You find an old public post you're not proud of. What's best?",options:["Make the account private and keep it","Delete it and check the rest of the account","Leave it, because it's old"],answer:1,why:"Deal with the post itself, and check for others (Module 6)."},
  {mod:6,q:"A job advert asks you to pay £50 for training before you start. What is it most likely to be?",options:["A normal cost of starting work","A scam","A deposit you'll get back"],answer:1,why:"Real employers don't charge you to start (Module 7)."},
  {mod:6,q:"Why check your credit report?",options:["To see if anyone has borrowed money in your name","To raise your credit score","Because employers always ask for it"],answer:0,why:"It can show signs of identity fraud (Module 7)."}
 ]
];

/* Spread the right answers across first, second and third place. */
(function(){
  var n=0;
  function place(q){ var want=n++%3, opts=q.options.slice(), right=opts.splice(q.answer,1)[0]; opts.splice(want,0,right); q.options=opts; q.answer=want; }
  STAGE_CONTENT.l3y2.quickChecks.forEach(function(pair){ pair.forEach(place); });
  n=1; STAGE_CONTENT.l3y2.quiz[0].forEach(place);
  n=2; STAGE_CONTENT.l3y2.quiz[1].forEach(place);
})();

/* ================= TUTOR NOTES AND LINKS ================= */
STAGE_CONTENT.l3y2.dfe={
 m1:["4 Finding and evaluating information","5 Digital literacy","15 Practical data privacy","21 Ethical use of technology"],
 m2:["6 Creating and editing content","21 Ethical use of technology"],
 m3:["4 Finding and evaluating information","9 Data handling and visualisation"],
 m4:["1 Using devices and software","3 Managing and storing information","12 Collaborating"],
 m5:["6 Creating and editing content","8 Information structuring","15 Practical data privacy"],
 m6:["11 Communicating","12 Collaborating","19 Privacy management","20 Digital identity"],
 m7:["13 Buying securely online","14 Financial management","18 Cybersecurity awareness","22 Digital wellbeing","23 Reporting and recovery"]
};
STAGE_CONTENT.l3y2.tutorNotes=[
 "Level 3 Year 2 opens with a five-question starting check on Level 3 Year 1. Learners who get one wrong or none go straight in, and the module they got wrong opens with a catch-up screen. Learners who get two or more wrong do a short recap first, then retake the check with new questions. Anyone who finished Year 1 on the same account skips it. For the task, help learners find the tool's privacy policy and pricing.",
 "If learners are applying to university, look at one university's AI policy together. Practise a short viva-style conversation about a piece of their work.",
 "Bring a study or chart from your sector's news. Work out the method together before learners try their own.",
 "If learners have a group project coming up, they can use this module to choose its tools for real.",
 "Help learners pick one strong piece of work. Check permissions for photos, especially from placements.",
 "Let learners run a short online meeting with an agenda and action points. Support them to check their online presence privately.",
 "Know your safeguarding route before you teach this one. Most money mules are recruited between the ages of 17 and 24, often at college or university, so allow time for questions."
];
STAGE_CONTENT.l3y2.links=[
 [{title:"Guide to UK GDPR",src:"ICO",url:"https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/"}],
 [{title:"Using AI tools in assessments",src:"QAA",url:"https://www.qaa.ac.uk/sector-resources/generative-artificial-intelligence"}],
 [{title:"Full Fact",src:"Full Fact",url:"https://fullfact.org/"}],
 [],
 [],
 [],
 [{title:"Check your Income Tax",src:"GOV.UK",url:"https://www.gov.uk/check-income-tax-current-year"},{title:"Money muling",src:"National Crime Agency",url:"https://nationalcrimeagency.gov.uk/what-we-do/crime-threats/fraud-and-economic-crime/money-muling"},{title:"Student Space",src:"Student Minds",url:"https://studentspace.org.uk/"}]
];
/* "My next step": each module ends with one step the learner chooses to take from now on, or writes themselves. */
STAGE_CONTENT.l3y2.nextSteps={
 "m1": [
  "I will ask who could be treated unfairly before I recommend an AI tool.",
  "I will check where my data goes before I sign up to a new tool.",
  "I will work out what a tool really costs before I choose it."
 ],
 "m2": [
  "I will check the AI policy of every course or job I start.",
  "I will be ready to explain every part of my work.",
  "I will write a full AI statement for every long piece of work."
 ],
 "m3": [
  "I will read the method before I trust a study.",
  "I will look for who was left out of the evidence.",
  "I will check that a chart compares like with like."
 ],
 "m4": [
  "I will choose tools from what a project needs, not what's popular.",
  "I will compare cost, access and data before I pick a tool.",
  "I will check everyone in my group can open the tools we choose."
 ],
 "m5": [
  "I will keep my best work, with permission, in a portfolio.",
  "I will explain my process as well as the result.",
  "I will ask permission before I use anyone's photo or name."
 ],
 "m6": [
  "I will search my own name before I apply for jobs.",
  "I will send an agenda and write up the actions for meetings I run.",
  "I will keep one professional profile up to date."
 ],
 "m7": [
  "I will check my tax code on my first payslip.",
  "I will never let anyone use my bank account to move money.",
  "I will switch off work notifications when I'm not working."
 ]
};
/* The five areas learners rate themselves on, at the start of Module 1 and at the end. */
STAGE_CONTENT.l3y2.selfAreas=[
 "AI: I can judge whether an AI tool is fair, safe and worth using",
 "Checking: I can judge the evidence behind a study or a chart",
 "Projects: I can choose the right tools for a project",
 "Presence: I can build a portfolio and a professional online presence",
 "Next steps: I can manage my pay, my identity and my time at work"
];
/* Level 3 learners read faster, so the minutes shown on each module are about 70% of the course default. */
STAGE_CONTENT.l3y2.pace=0.7;
STAGE_CONTENT.l3y2.activityNames={m1warm:"the warm-up",m1suit:"the 'suitable or not?' activity",m1free:"the free note-taker question",
 m2good:"the 'good practice or a problem?' activity",m2viva:"the viva question",
 m3survey:"the survey question",m3strong:"the 'strong or weak evidence?' activity",
 m4app:"the new app question",m4reason:"the 'good reason or weak?' activity",
 m5group:"the group project question",m5keep:"the 'include it or leave it out?' activity",
 m6post:"the old post question",m6chance:"the 'helps or harms?' activity",
 m7mule:"the easy money question",m7safe:"the 'safe or scam?' activity",
 qc:"the two 'check your learning' questions",task:"the 'My next step' choice"};
