"use strict";
/* ================= LEVEL 2 =================
   Builds on Level 1. Learners already know: AI can be wrong, the rules on AI in assessed work, SIFT,
   file naming, version history, heading styles, alt text, SUM, sharing permissions, scam signs and passkeys.
   Level 2 asks them to compare, decide and solve problems for themselves, and to work across Google and Microsoft. */
var STAGE_CONTENT = window.STAGE_CONTENT || {};

/* Sector examples for Level 2, kept apart from Level 1's so learners meet new ones.
   ask: a question to put to two AI tools. dispute: a topic where sources disagree, and where to look.
   tools: files they'll meet at work. sheet: something they might track in a spreadsheet. */
var SECTOR_L2 = {
 business:{ask:"What should a small business keep on file about each customer, and for how long?",dispute:"whether a four-day working week makes staff more productive",look:"the original study, so you can see who took part and what was measured",tools:"invoices and statements from accounts software, often as PDFs or Excel files",sheet:"sales each month, or what each client has paid"},
 digital:{ask:"What's the safest way to store users' passwords in a database?",dispute:"whether a new phone feature is a security risk",look:"the company's own security notes and the National Cyber Security Centre",tools:"logs, CSV files and code files that open in different programs",sheet:"faults reported each week and how long each one took to fix"},
 childcare:{ask:"What should an early years setting do if a child has an allergic reaction?",dispute:"how much screen time is all right for children under five",look:"NHS advice and your setting's own policy",tools:"observation records, menus and policies as Word files or PDFs",sheet:"attendance each day, or the cost of resources for activities"},
 health:{ask:"What are the signs of dehydration in an older adult?",dispute:"whether a popular supplement helps with joint pain",look:"the NHS website and the research it points to",tools:"care plans and forms as PDFs, and rotas in Excel",sheet:"how much someone drinks through a shift, or the hours on a rota"},
 construction:{ask:"What PPE do I need for cutting concrete blocks?",dispute:"whether a cheaper insulation material works just as well",look:"the manufacturer's data sheet and the Building Regulations guidance",tools:"drawings as PDFs, quotes in Excel and photos from site",sheet:"materials and costs for a job"},
 engineering:{ask:"How often should brake fluid be changed on a car?",dispute:"whether a fuel additive really saves money",look:"the vehicle maker's handbook and independent tests",tools:"service schedules, wiring diagrams as PDFs and parts lists in Excel",sheet:"parts used on each job and what they cost"},
 hairbeauty:{ask:"How long before a colour treatment should a client have a patch test?",dispute:"whether a hair product that's gone viral is safe to use",look:"the manufacturer's instructions and guidance from the trade body",tools:"consultation forms, price lists and reports from booking systems",sheet:"bookings each day, or products used and what they cost"},
 hospitality:{ask:"How should cooked rice be cooled and stored safely?",dispute:"whether you should wash raw chicken before cooking it",look:"the Food Standards Agency",tools:"menus, allergen charts and stock orders in Word, PDF and Excel",sheet:"stock levels and costs for a week's menu"},
 creative:{ask:"Can I use a song in the background of a video I post online?",dispute:"who owns a picture made with an AI tool",look:"the Intellectual Property Office and the tool's own terms",tools:"image, video and design files that need the right program to open them",sheet:"a project budget, or the hours spent on each job"},
 sport:{ask:"How should I warm up a group of 12-year-olds before a football session?",dispute:"whether stretching before exercise prevents injury",look:"guidance from the sport's governing body and the research it uses",tools:"session plans, fitness test results and timetables in Docs, Sheets or Excel",sheet:"fitness test results over a term"},
 travel:{ask:"What passport rules apply to a UK holidaymaker going to Spain?",dispute:"what you need to travel to Europe this year",look:"the GOV.UK foreign travel advice for that country",tools:"booking confirmations, itineraries and price lists as PDFs and spreadsheets",sheet:"the cost of a trip for each person"},
 uniformed:{ask:"What should a first aider do if someone faints?",dispute:"what really happened at an incident shown on social media",look:"the police or fire service's own statement",tools:"incident logs, rotas and reports in Word and PDF",sheet:"fitness scores, or hours on duty"},
 education:{ask:"How can I help a learner who finds reading hard?",dispute:"whether teaching to someone's 'learning style' helps them learn",look:"research summaries from the Education Endowment Foundation",tools:"lesson plans, worksheets and marks in Docs, Word and Sheets",sheet:"quiz marks for a group"},
 general:{ask:"What documents do I need to open a bank account in the UK?",dispute:"whether using your phone in bed stops you sleeping well",look:"the NHS website and the research it points to",tools:"payslips and forms as PDFs, and rotas as spreadsheets",sheet:"what you spend each week, or your bills each month"},
 science:{ask:"What safety steps do I need when heating a liquid in a test tube?",dispute:"whether a new study proves that a food causes cancer",look:"the original study and what other scientists say about it",tools:"data from equipment as CSV files, and write-ups in Word",sheet:"readings from an experiment"}
};
function s2(){ return SECTOR_L2[state.sector] || SECTOR_L2.business; }

/* Sector clips for Level 2. Same shape as SECTOR_CLIPS in narration.js. */
var SECTOR_CLIPS_L2 = {
 m1:{"In ":["sector-l2ask-@"]},
 m2:{"Make it anonymous":["m2-make-it-anonymous-a","sector-data-@","m2-make-it-anonymous-b"]},
 m3:{"Your call: two sources disagree":["sector-l2dispute-@"]},
 m4:{"In ":["sector-l2tools-@"]},
 m5:{"In ":["sector-l2sheet-@"]}
};

var LAB_PROMPT={yes:"Clear",no:"Needs more",yesNote:"Clear.",noNote:"Needs more.",item:"Prompt"};
var LAB_BRIEF={yes:"Allowed",no:"Not allowed",yesNote:"Allowed.",noNote:"Not allowed.",item:"Situation"};
var LAB_EV={yes:"Stronger",no:"Weaker",yesNote:"Stronger evidence.",noNote:"Weaker evidence.",item:"Evidence"};
function aiHub(text){ return COURSE_CONFIG.aiPolicyUrl ? "<a href='"+esc(COURSE_CONFIG.aiPolicyUrl)+"' target='_blank' rel='noopener noreferrer'>"+text+"</a>" : text; }
function equivTable(rows){ return "<div class='mock-sheet' role='region' tabindex='0' aria-label='Table'><table><caption class='sr'>Google and Microsoft apps that do the same job</caption><tr><th>Job</th><th>Google</th><th>Microsoft</th></tr>"+rows.map(function(r){ return "<tr><td><b>"+r[0]+"</b></td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>"; }).join("")+"</table></div>"; }

STAGE_CONTENT.l2 = {
 outcomes:[
  "compare answers from two AI tools, ask clearer questions and decide which answer to trust.",
  "follow different AI rules in different briefs, reference sources in Harvard style and write a full AI statement.",
  "weigh up sources that disagree and spot numbers and charts that mislead.",
  "work with Google and Microsoft files, choose the right file type and describe a problem clearly.",
  "use spreadsheet functions, sorting and honest charts, and make slides and documents that do their job.",
  "give useful feedback on shared work, use CC and BCC properly and share your screen safely.",
  "spot scams that use AI, recover a hacked account, manage your passwords and plan your money."
 ],
 keywords:{
  m1:[["Prompt","What you type or say to an AI tool. A clearer prompt gets a more useful answer."],["Training data","The writing and pictures an AI tool learned from."],["Lateral reading","Checking a claim by opening other sources, not by reading the first one more closely."],["Data privacy","Who can see and use the information you share."]],
  m2:[["Citation","A short note in your writing, such as (NHS, 2026), that shows where an idea came from."],["Reference list","The full details of every source you cited, in A to Z order at the end."],["Harvard","A way of referencing that uses the author and the year."],["Collusion","Working with someone else on work that should be yours alone."]],
  m3:[["Primary source","The original: the study, the law, the official figures."],["Secondary source","Someone else reporting or explaining the original."],["Fact-checker","An organisation that checks claims and shows its evidence."],["Deepfake","A fake video, picture or voice made with AI."]],
  m4:[["File type","The kind of file, shown by the letters at the end, such as .docx or .pdf."],["PDF","A file that looks the same on every device. Good for final versions."],["Export","Save a copy in a different file type."],["Storage","The space your files take up."]],
  m5:[["Function","A ready-made formula, such as SUM or AVERAGE."],["Sort","Put rows in order, such as largest to smallest."],["Filter","Show only the rows you need and hide the rest for now."],["Template","A ready-made layout you fill in."]],
  m6:[["Suggesting mode","In Google Docs, changes show as suggestions the owner can accept or reject."],["Track changes","Word's version of suggesting mode."],["CC","Copy someone in. Everyone can see who was copied."],["BCC","Blind copy. Nobody can see who else got the email."]],
  m7:[["Voice cloning","Using AI to copy someone's voice from a short recording."],["Password manager","A safe place that remembers your passwords for you."],["Data breach","When information is stolen from a company."],["Budget","A plan for what comes in and what goes out."]]
 },
 tasks:{
  m1:{title:"Compare two AI answers",time:"about 8 minutes",
   steps:function(){ return ["Ask two AI tools the college allows the same question about your course. You could use the one suggested for your sector earlier in this module.","Write down one thing they agree on and one thing they don't.","Check the difference in a source you trust, and decide which answer you'd use."]; },
   record:"What did you ask, where did the tools disagree, and which answer was closer to your trusted source?",
   start:"'I asked ... Both said ... They disagreed about ... I checked ... and found ...'"},
  m2:{title:"Reference three sources",time:"about 10 minutes",
   steps:function(){ return ["Pick a piece of work you're doing now.","Write a Harvard reference for a web page and for a book or article you've used.","Write one for an AI chat, if you used one, or make up an example. Add a citation for each in a sentence."]; },
   record:"Paste your three references and one sentence with a citation in it.",
   start:"'NHS (2026) ... Available at: ... (Accessed: ...)'"},
  m3:{title:"Settle a disagreement",time:"about 8 minutes",
   steps:function(){ return ["Find two sources that disagree about something on your course or in the news.","For each, check who wrote it, when, what evidence it shows and whether others agree.","Decide which is stronger, or say that you can't tell yet and why."]; },
   record:"What did the two sources say, and which is stronger?",
   start:"'Source 1 said ... Source 2 said ... Source ... is stronger because ...'"},
  m4:{title:"Work across Google and Microsoft",time:"about 8 minutes",
   steps:function(){ return ["Open a Google Doc you've made. Choose File, Download, Microsoft Word (.docx).","Download it again as a PDF.","Open the Word file, either in Word or by uploading it to Drive. Look for anything that has moved or changed."]; },
   record:"Which files did you make, and did anything change when you opened the Word version?",
   start:"'I downloaded ... as ... When I opened it ... looked different / the same.'"},
  m5:{title:"Make a small data sheet",time:"about 10 minutes",
   steps:function(){ return ["Make a sheet of five to eight rows about something real. You could use the idea suggested for your sector earlier in this module.","Add SUM, AVERAGE and MAX in the cells underneath.","Sort the rows, then make a chart with a title that says what it shows."]; },
   record:"What did you track, what did the functions tell you, and what does your chart's title say?",
   start:"'I tracked ... The average was ... The highest was ... My chart is called ...'"},
  m6:{title:"Give and take feedback",time:"about 10 minutes",
   steps:function(){ return ["Swap a document with someone on your course. Give each other permission to comment.","Leave two comments on theirs. Each one should say what works or what to change, and how.","Read the comments on yours, and accept, change or reply to each one."]; },
   record:"What feedback did you give, and what did you change after reading theirs?",
   start:"'I suggested ... They suggested ... I changed ...'"},
  m7:{title:"Check your accounts",time:"about 8 minutes",
   steps:function(){ return ["Put your personal email into haveibeenpwned.com to see if it's been in a data breach.","Check that your main email account has an up-to-date recovery phone number or email.","Open your phone's settings and look at which apps can use your location, camera and microphone. Turn off any that don't need them."]; },
   record:"What did you find and change? Don't write any passwords here.",
   start:"'My email was / wasn't in a breach. I updated ... I turned off ... for ...'"}
 },
 extras:{
  m1:"Ask an AI tool 'What would someone who disagrees with this answer say?' Does that change what you think?",
  m2:"Find the referencing guide your course uses. Compare it with what you've learned here. Is anything different?",
  m3:"Look up a claim on Full Fact or BBC Verify. What evidence did they use to check it?",
  m4:"Learn three keyboard shortcuts you didn't know, and use them all week.",
  m5:"Make the same chart in Google Sheets and in Excel. Which was easier, and why?",
  m6:"Write a short guide for your group: where you'll talk, where files go and how you'll share out the work.",
  m7:"Make a budget for one month. List what comes in, what goes out and one thing you could cut."
 },
 pledges:[
  "I will ask two sources before I trust an AI answer on something important.",
  "I will give AI tools clear questions and check what comes back.",
  "I will reference my sources, including any AI I use.",
  "I will check what each brief says about AI before I start.",
  "I will look at who wrote something, when and what evidence they show.",
  "I will send final versions as PDFs.",
  "I will describe a problem clearly when I ask for help.",
  "I will check my charts start at zero and have a clear title.",
  "I will give feedback that is specific and kind.",
  "I will use BCC when I email lots of people who don't know each other.",
  "I will agree a safe word with my family for calls asking for money.",
  "I will use a password manager and a different password for every account."
 ]
};

(function(){
var R = STAGE_CONTENT.l2.render = {};

/* ---- Module 1 ---- */
R.m1=function(){
  var s=sector(), t=s2();
  var warm=[
   {text:"If two AI tools give the same answer, it must be right.",pro:false,why:"They can learn the same mistake from the same places. Check somewhere else."},
   {text:"Some AI tools can show you where their information came from.",pro:true,why:"If you see links, open them. Don't just trust that they say what the AI says."},
   {text:"The way you ask a question changes the answer you get.",pro:true,why:"A clearer question usually gets a more useful answer."},
   {text:"What you type into a free AI tool always stays private.",pro:false,why:"Some tools keep your chats and use them to improve. Check the settings."},
   {text:"An AI tool can be wrong and still sound completely sure.",pro:true,why:"That's true of every AI tool, however good it seems."}
  ];
  var two=[
   {text:"Go with the one that sounds more sure.",best:false,why:"How sure it sounds tells you nothing about whether it's right."},
   {text:"Take the number halfway between the two.",best:false,why:"That could be wrong too. You need a source that knows."},
   {text:"Check GOV.UK, which explains the rules for each age.",best:true,why:"GOV.UK says under-18s who have left school can work up to 40 hours a week. The 12 hours is a limit for younger children in term time, so one tool mixed up the rules."}
  ];
  var prompts=[
   {text:"'Tell me about health and safety.'",pro:false,why:"It's too wide. Say who you are, what you need and how you want it."},
   {text:"'I'm a Level 2 learner. Explain the three most important rules for using a ladder, in plain English, with a source for each.'",pro:true,why:"It says who it's for, what to cover, how to write it and what to show."},
   {text:"'Write my assignment on customer service.'",pro:false,why:"This asks the AI to do assessed work for you, which breaks the rules."},
   {text:"'Give me five practice questions on percentages, with the answers at the end.'",pro:true,why:"It's clear what you want, and practice questions are usually fine."},
   {text:"'Is this right?' with nothing else.",pro:false,why:"The AI doesn't know what 'this' is or what right means to you. Paste the text and say what to check."}
  ];
  moduleRequirements.m1=[{id:"m1warm",count:warm.length},{id:"m1two",count:1},{id:"m1prompt",count:prompts.length}];
  return {
   intro:"You probably know that AI can get things wrong. Different tools also give different answers, and the way you ask makes a big difference to what you get back.",
   screens:[].concat(
    [classifyScreen("Warm-up: true or false?","m1warm","Five quick ones to start. It isn't marked.",warm,"m1",LAB_TF),
     one("Rate yourself","<p>Be honest. You'll do this again at the end to see what's changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     catchUp("m1"),
     one("Not all AI tools are the same","<ul class='check-visual'><li>Chatbots, such as Gemini, Copilot and ChatGPT</li><li>AI answers at the top of a search</li><li>AI built into apps, such as Google Docs and Word</li><li>Tools that make pictures, music or video</li></ul><p class='muted'>Use the tools the college allows for college work. "+aiHub("The college's AI hub")+" has the details.</p>"),
     one("Why answers differ",para("Each tool learned from different material, at different times. Some search the web as they answer and some don't.","Even the same tool can give a different answer if you ask twice, because it writes a new answer each time."))],
    points("Ask a better question",[
     ["Say who you are","'I'm a Level 2 learner on a business course.'"],
     ["Say what you need","'Explain the three main rules for...' works better than 'Tell me about...'"],
     ["Say how you want it","'In plain English, in five bullet points.'"],
     ["Ask for sources","'Give me a link for each point.' Then open the links and check them."]]),
    [classifyScreen("Try it: clear or needs more?","m1prompt","Would this prompt get a useful answer?",prompts,"m1",LAB_PROMPT),
     one("Compare two answers",leadPic("assets/images/compare-answers.webp","A student at a desk looks thoughtfully between a laptop and a phone, each showing a different chat answer, with a question mark between them.")+flowDiagram("Four steps","",[["Ask both","Ask two tools the same question, in the same words."],["Spot it","Find where they agree and where they don't."],["Check it","Look up the differences in a source you trust."],["Decide","Choose what you'll use, and be able to say why."]])),
     one(secT("In "),sectorBox("<p>Try asking two tools: '"+esc(t.ask)+"' Then look for where they disagree.</p>",true)),
     scenarioScreen("Your call: two answers","m1two","You ask two AI tools how many hours a 17-year-old can work in a week. One says 12 hours. The other says 40. What do you do?",two,"m1"),
     one("What happens to what you type?",leadPic("assets/images/chat-privacy.webp","A student in a hijab types to a chatbot. Her messages float up to a cloud marked with an eye and a padlock.")+para("Some free tools keep your chats and use them to improve the AI. Someone at the company may read them.","Check the settings for chat history. For college work, use the tools the college gives you, and still keep personal details out.")),
     one("AI in the apps you already use",para("Google and Microsoft both put AI into their apps. Google Docs can help you write and Word has Copilot.","The same rules apply wherever the AI is: check what it gives you, and say if you used it in assessed work.")),
     one("You decide",para("AI can suggest, explain and summarise. You decide what's true, what's fair and what goes in your work."))])
  };
};

/* ---- Module 2 ---- */
R.m2=function(){
  var s=sector();
  var brief=[
   {text:"Your brief allows AI for research only. You ask it to explain a topic, then make notes in your own words.",pro:true,why:"That's research. Keep a record of what you asked."},
   {text:"Your brief allows AI for research only. You ask it to improve your conclusion.",pro:false,why:"That's changing your assessed writing, which this brief doesn't allow."},
   {text:"Your brief says no AI. You ask Gemini to check your spelling and grammar.",pro:false,why:"No AI means none, including for spelling and grammar. Ask your tutor what help you can use."},
   {text:"Your brief allows AI to check spelling if you say so. You use it and add a statement.",pro:true,why:"You followed the brief and you were open about it."},
   {text:"Your brief says nothing about AI. You use it to plan, because nobody said you couldn't.",pro:false,why:"If the brief doesn't say, ask your tutor before you start."}
  ];
  var ref=[
   {text:"NHS website, sleep page.",best:false,why:"It's missing the year, the full title, the web address and the date you looked at it."},
   {text:"NHS (2026) Sleep and tiredness. Available at: https://www.nhs.uk/live-well/sleep-and-tiredness/ (Accessed: 14 January 2027).",best:true,why:"It has the author, the year, the title, the web address and the date you looked at it."},
   {text:"https://www.nhs.uk/live-well/sleep-and-tiredness/",best:false,why:"A web address on its own isn't a reference. Readers need to know who wrote it and when."}
  ];
  var friend=[
   {text:"Say no thanks, and use your notes and the course materials.",best:true,why:"Your work has to show what you know. You can talk about ideas, but don't share or copy work."},
   {text:"Take it, and just use the structure.",best:false,why:"Copying someone's plan or structure is still collusion, even if you change the words."},
   {text:"Take it, and reference your friend at the end.",best:false,why:"A reference doesn't make copying a friend's assessed work all right."}
  ];
  var items=[
   {text:"Putting a citation in your sentence when you use an idea from a website.",pro:true,why:"It shows where the idea came from, even when it's in your own words."},
   {text:"Copying a paragraph from a website and adding the link at the end.",pro:false,why:"If you use someone's exact words, they need quotation marks and a citation. Most of your work should be your own words."},
   {text:"Keeping a copy of every AI chat you used for a piece of work.",pro:true,why:"You may need to show it, and you need it for your reference."},
   {text:"Sharing your finished assignment with a friend 'just to look at'.",pro:false,why:"If they copy it, you can both be accused of malpractice."},
   {text:"Asking your tutor which referencing style your course uses.",pro:true,why:"Most courses use Harvard, but some ask for small changes."}
  ];
  moduleRequirements.m2=[{id:"m2brief",count:brief.length},{id:"m2ref",count:1},{id:"m2friend",count:1},{id:"m2do",count:items.length}];
  return {
   intro:"The main rule is simple: your work has to be your own. But each brief can have its own AI rules, and every idea you use needs to say where it came from.",
   screens:[].concat(
    [catchUp("m2"),
     one("Different briefs, different rules",leadPic("assets/images/three-briefs.webp","A student reads three assignment briefs on a desk, each with a different badge: red, amber and green.")+"<dl class='chan'><div><dt>Brief A</dt><dd>No AI at all.</dd></div><div><dt>Brief B</dt><dd>AI for research only. Don't use it on anything you hand in.</dd></div><div><dt>Brief C</dt><dd>AI to check spelling and grammar, as long as you say so.</dd></div></dl><p class='muted'>Read each brief, even for the same subject. The rules can change from one task to the next. "+aiHub("The college's AI hub")+" has the college rules.</p>"),
     classifyScreen("Try it: allowed or not?","m2brief","Is this allowed under the brief?",brief,"m2",LAB_BRIEF),
     one("Why reference?",leadPic("assets/images/referencing.webp","A student writes on a laptop. Glowing lines link parts of her writing to a pile of books, a web page and a printed report.")+para("A reference tells your reader where an idea came from, so they can check it. It also shows the work you've done, and it protects you from being accused of copying.")),
     one("Harvard in two parts",flowDiagram("Two parts","",[["In your writing","Put the author and year in brackets: (NHS, 2026)."],["At the end","List every source in full, in A to Z order by author."]]))],
    points("Harvard examples",[
     ["A web page","NHS (2026) <i>Sleep and tiredness</i>. Available at: https://www.nhs.uk/live-well/sleep-and-tiredness/ (Accessed: 14 January 2027)."],
     ["A book","Surname, Initial. (Year) <i>Title</i>. Edition, if it isn't the first. Publisher."],
     ["An AI chat","Google Gemini (2027) <i>Gemini response to Priya Patel</i>, 14 January. Keep a copy of the chat, because nobody else can see it."]]),
    [scenarioScreen("Your call: which reference?","m2ref","You used the NHS page on sleep. Which is the best reference?",ref,"m2"),
     one("Quote or paraphrase?","<dl class='chan'><div><dt>Quote</dt><dd>The exact words, in quotation marks, with a citation. Use this rarely, for words that matter.</dd></div><div><dt>Paraphrase</dt><dd>The idea in your own words, still with a citation.</dd></div></dl><p class='muted'>Even in your own words, someone else's idea needs a citation.</p>"),
     one("A fuller AI statement","<div class='email-card'>I used Gemini on 14 January 2027 to explain the stages of the fire triangle, because my brief allowed AI for research. I asked: 'Explain the fire triangle for a Level 2 learner.' I checked the answer against my course handbook. I wrote all my notes and my answer myself. A copy of the chat is attached.</div><p class='muted'>A fuller statement also says what you asked and how you checked it.</p>"),
     one("Make it anonymous",sectorBox("<p>Before you ask AI about a real case from placement, change it so nobody could be identified. "+(state.sector==="general"?"For you":"In your sector")+", that means "+esc(s.data)+".</p>")+"<p class='point-text'>Change names, places and dates, and leave out anything that points to one person.</p>"),
     scenarioScreen("Your call: last year's essay","m2friend","A friend offers you their essay from last year 'to get ideas'. What do you do?",friend,"m2"),
     classifyScreen("Try it: honest or not?","m2do","Should you do this? Tap your answer.",items,"m2")])
  };
};

/* ---- Module 3 ---- */
R.m3=function(){
  var s=sector(), t=s2();
  var ev=[
   {kind:"Government report",text:"Shows the data tables and how the figures were collected.",pro:true,why:"You can see the evidence and how it was gathered."},
   {kind:"Video",text:"Someone says 'studies show' but doesn't name a study.",pro:false,why:"If they can't say which study, you can't check it."},
   {kind:"News article",text:"Links to the study it describes and quotes another expert.",pro:true,why:"You can open the study and see what other people think."},
   {kind:"Screenshot",text:"A post with no name, no date and no link.",pro:false,why:"Screenshots are easy to fake, and you can't trace them."},
   {kind:"Charity page",text:"Named author, a date and a list of sources.",pro:true,why:"It's open about who wrote it and where the facts came from."}
  ];
  var dispute=[
   {text:"Go with the one you saw first.",best:false,why:"Seeing it first doesn't make it right."},
   {text:"Go with the one most of your friends agree with.",best:false,why:"Popularity isn't evidence."},
   {text:"Check "+t.look+", and see what evidence each side shows.",best:true,why:"Go to the source that knows most, and compare the evidence, not the confidence."}
  ];
  var items=[
   {text:"Opening the study a news story is about.",pro:true,why:"The headline may say more than the study does."},
   {text:"Trusting a chart because it looks professional.",pro:false,why:"Check where the numbers came from and whether the axis starts at zero."},
   {text:"Checking the date on an article before you use it.",pro:true,why:"Rules and figures change. Old information can be wrong now."},
   {text:"Believing a video of a famous person because it's their voice.",pro:false,why:"AI can copy voices and faces. Check whether trusted news is reporting it."},
   {text:"Asking AI to give you the other side of an argument.",pro:true,why:"It can help you think. Check anything it says before you use it."}
  ];
  moduleRequirements.m3=[{id:"m3ev",count:ev.length},{id:"m3disp",count:1},{id:"m3do",count:items.length}];
  return {
   intro:"Checking a single post is a good start. Sometimes good sources disagree, and numbers and charts can mislead without telling a lie.",
   screens:[].concat(
    [catchUp("m3"),
     one("When sources disagree",leadPic("assets/images/weigh-sources.webp","A student stands between two web pages, one calm with charts and one full of loud claims, weighing a report against a crumpled page on a pair of scales.")+para("You'll often find two sources that say different things. Your job is to work out which has the stronger evidence, or to say that you can't tell yet."))],
    points("Weigh it up",[
     ["Who and why","Who wrote it? Are they an expert? Are they selling something?"],
     ["When","When was it written? Has anything changed since?"],
     ["Evidence","Do they show where their facts and figures came from?"],
     ["Agreement","Do other good sources say the same thing?"]]),
    [one("Go to the original","<dl class='chan'><div><dt>Primary source</dt><dd>The original: the study, the law, the official figures.</dd></div><div><dt>Secondary source</dt><dd>Someone reporting or explaining the original, such as a news story.</dd></div></dl><p class='point-text'>When you can, read the original. Headlines often say more than the study found.</p>"),
     classifyScreen("Try it: stronger or weaker?","m3ev","How strong is this evidence?",ev,"m3",LAB_EV),
     one("Numbers can mislead",para("'Crime up 100%' could mean one crime became two. Always look for the real numbers behind a percentage.","Small groups give odd results. A survey of ten people tells you much less than a survey of ten thousand.")),
     one("Charts can mislead",leadPic("assets/images/chart-axis.webp","Two bar charts of the same figures. On the left the axis is cut, so the bars look very different. On the right it starts at zero and they look almost the same.")+"<div class='mock-pair'><div class='mock-doc bad'><h3 class='mock-h'>Axis starts at 90</h3><p>A small difference looks huge.</p></div><div class='mock-doc good'><h3 class='mock-h'>Axis starts at 0</h3><p>You see the real size of the difference.</p></div></div><p class='point-text'>Check where the axis starts, what the labels say and where the numbers came from.</p>"),
     one("Fake voices and videos",para("AI can copy a voice from a short clip and make videos of people saying things they never said.","If a clip seems shocking, check whether trusted news is reporting it, and look for the original.")),
     one("Fact-checkers can help","<p class='point-text'>These organisations check claims and show their evidence:</p><ul class='check-visual'><li><a href='https://fullfact.org/' target='_blank' rel='noopener noreferrer'>Full Fact</a></li><li><a href='https://www.bbc.co.uk/news/bbcverify' target='_blank' rel='noopener noreferrer'>BBC Verify</a></li></ul>"),
     scenarioScreen("Your call: two sources disagree","m3disp","Two websites disagree about "+esc(t.dispute)+". What do you do?",dispute,"m3"),
     one("Using AI to check",para("AI can help you find sources and see other points of view. Ask it 'What would someone who disagrees say?'","Then open the sources yourself. AI can't decide for you which evidence is stronger.")),
     classifyScreen("Try it: good habit?","m3do","Would you do this? Tap your answer.",items,"m3")])
  };
};

/* ---- Module 4 ---- */
R.m4=function(){
  var s=sector(), t=s2();
  var cant=[
   {text:"Check the sharing, then send it as a Word file or a PDF too.",best:true,why:"Their account may not have access, or they may use Microsoft. Two formats solve both."},
   {text:"Send it again, the same way.",best:false,why:"If they couldn't open it the first time, they won't now."},
   {text:"Tell them to set up a Google account.",best:false,why:"Make it easy for the person you're sending it to."}
  ];
  var items=[
   {text:"Sending your CV to an employer as a PDF.",pro:true,why:"It looks the same on every device, and it can't be changed by accident."},
   {text:"Sending a link to a Google Doc to someone outside college without checking who can open it.",pro:false,why:"They may not be able to open it, or the wrong people might."},
   {text:"Downloading a Google Doc as a Word file for someone who uses Word.",pro:true,why:"They can open and edit it in the program they know."},
   {text:"Sending a photo of your screen in place of the file.",pro:false,why:"Nobody can edit or search a photo of a screen. Send the file."},
   {text:"Emptying the Bin when your Drive is full.",pro:true,why:"Deleted files still take up space until the Bin is emptied. Check first that you don't need them."}
  ];
  moduleRequirements.m4=[{id:"m4cant",count:1},{id:"m4do",count:items.length}];
  return {
   intro:"Most students use Google at college. Most workplaces use Microsoft. This module helps you work in both, choose the right file type and get help when something goes wrong.",
   screens:[
    catchUp("m4"),
    one("Two big families",leadPic("assets/images/two-families.webp","A student at a laptop between two columns of app icons, with matching pairs joined by dotted lines: documents, spreadsheets, slides and email.")+para("Google Workspace and Microsoft 365 do the same jobs. You'll use Google at college. Many employers use Microsoft, so it's worth knowing both.")),
    one("Same job, different name",equivTable([["Store files","Drive","OneDrive"],["Write documents","Docs","Word"],["Spreadsheets","Sheets","Excel"],["Presentations","Slides","PowerPoint"],["Email","Gmail","Outlook"],["Video calls","Meet","Teams"]])),
    one("File types","<dl class='chan'><div><dt>.docx</dt><dd>A Word document. Opens in Word and Google Docs.</dd></div><div><dt>.xlsx</dt><dd>An Excel spreadsheet. Opens in Excel and Google Sheets.</dd></div><div><dt>.pptx</dt><dd>A PowerPoint presentation.</dd></div><div><dt>.pdf</dt><dd>Looks the same everywhere. Use it for final versions.</dd></div><div><dt>.jpg and .png</dt><dd>Pictures.</dd></div></dl>"),
    one("Moving between them","<div class='tip'><p style='margin:0 0 8px'><b>Google to Microsoft:</b> in Docs, Sheets or Slides, choose File, Download, then pick the Microsoft format.</p><p style='margin:0 0 8px'><b>Microsoft to Google:</b> upload the file to Drive and open it. You can keep it as a Word file or save it as a Google Doc.</p><p style='margin:0'><b>To PDF:</b> in Google, choose File, Download, PDF. In Word, choose File, Save As, then PDF.</p></div><p class='muted'>Check the layout afterwards. Fonts and spacing sometimes move.</p>"),
    one(secT("In "),sectorBox("<p>At work you'll get "+esc(t.tools)+".</p>",true)),
    scenarioScreen("Your call: they can't open it","m4cant","Your placement supervisor says they can't open the document you sent. What do you do?",cant,"m4"),
    one("When your storage is full",para("Find the biggest files first. In Drive, open Storage and sort by size. Videos are usually the biggest.","Delete what you don't need, move old work somewhere else, then empty the Bin.")),
    one("Keep two copies",para("Anything you can't afford to lose should be in two places: your cloud storage and one other, such as a second account or a USB stick kept at home.")),
    one("Describe the problem clearly",leadPic("assets/images/it-helpdesk.webp","A student in a wheelchair points to a warning on his laptop at the IT help desk while a member of staff takes notes.")+"<p class='point-text'>When you ask IT for help, tell them:</p><ol class='big-list'><li>What you were trying to do</li><li>What happened, with the exact error message</li><li>What you've already tried</li></ol><div class='email-card'>I was trying to open my Sheets file 'Maths_Budget_2027-01-20'. I get the error 'You need access'. I've signed out and in again and tried another browser. A screenshot is attached.</div>"),
    one("Shortcuts that save time","<ul class='check-visual'><li>Ctrl+Z: undo</li><li>Ctrl+F: find a word on the page</li><li>Ctrl+C and Ctrl+V: copy and paste</li><li>Ctrl+S: save, in apps that don't save by themselves</li></ul><p class='muted'>On a Mac, use Cmd in place of Ctrl.</p>"),
    classifyScreen("Try it: good habit?","m4do","Should you do this? Tap your answer.",items,"m4")
   ]
  };
};

/* ---- Module 5 ---- */
R.m5=function(){
  var s=sector(), t=s2();
  var avg=[
   {text:"=AVERAGE(B2:B6)",best:true,why:"It adds up B2 to B6 and divides by how many there are."},
   {text:"=SUM(B2:B6)",best:false,why:"That gives the total, not the average."},
   {text:"=MAX(B2:B6)",best:false,why:"That gives the highest number."}
  ];
  var chart=[
   {text:"A pie chart",best:false,why:"Pie charts show parts of a whole, and only work with a few parts."},
   {text:"A line chart",best:true,why:"Line charts show how something changes over time."},
   {text:"A table with no chart",best:false,why:"A table works, but a line chart shows the change at a glance."}
  ];
  var items=[
   {text:"Starting a bar chart's axis at zero.",pro:true,why:"It shows the real size of the differences."},
   {text:"Using six fonts and four colours on one slide.",pro:false,why:"It's hard to read. Pick one or two fonts and a few colours."},
   {text:"Running the accessibility checker in Word before you send a document.",pro:true,why:"It finds missing alt text, headings and contrast problems."},
   {text:"Pasting an AI-written slide script and reading it out word for word.",pro:false,why:"It may be wrong, and it isn't yours. Use AI for ideas if you're allowed, and write it yourself."},
   {text:"Starting a CV from a template.",pro:true,why:"It saves time and gives you a clear layout. Make the words your own."}
  ];
  moduleRequirements.m5=[{id:"m5avg",count:1},{id:"m5chart",count:1},{id:"m5do",count:items.length}];
  return {
   intro:"Making a clear document and adding up figures is a good start. The next step is work that helps people understand something quickly, whether it's a spreadsheet, a chart or a slide.",
   screens:[
    catchUp("m5"),
    one("Spreadsheet functions","<div class='mock-sheet' role='region' tabindex='0' aria-label='Table'><table><caption class='sr'>Spreadsheet functions and what they do</caption><tr><th>Function</th><th>What it does</th></tr><tr><td><b>=SUM()</b></td><td>Adds everything up</td></tr><tr><td><b>=AVERAGE()</b></td><td>Finds the average</td></tr><tr><td><b>=MAX()</b></td><td>Finds the highest</td></tr><tr><td><b>=MIN()</b></td><td>Finds the lowest</td></tr><tr><td><b>=COUNT()</b></td><td>Counts how many numbers there are</td></tr></table></div><p>They work the same way in Google Sheets and Excel.</p>"),
    one("A week of costs","<div class='mock-sheet' role='region' tabindex='0' aria-label='Table'><table><caption class='sr'>Five days of travel costs</caption><tr><th><span class='sr'>Row</span></th><th>A</th><th>B</th></tr><tr><th>1</th><td><b>Day</b></td><td><b>Travel (£)</b></td></tr><tr><th>2</th><td>Monday</td><td>4.50</td></tr><tr><th>3</th><td>Tuesday</td><td>4.50</td></tr><tr><th>4</th><td>Wednesday</td><td>9.00</td></tr><tr><th>5</th><td>Thursday</td><td>4.50</td></tr><tr><th>6</th><td>Friday</td><td>6.00</td></tr><tr><th>7</th><td>Average</td><td class='hl'>?</td></tr></table></div>"),
    scenarioScreen("Your call: the average","m5avg","What do you type in B7 to find the average cost of a day's travel?",avg,"m5"),
    one("Sort and filter",para("Sort puts your rows in order, such as largest to smallest. Filter hides the rows you don't need for now, without deleting them.","In both Sheets and Excel, click in your data first, then look in the Data menu.")),
    scenarioScreen("Your call: which chart?","m5chart","You want to show how your savings changed each month this year. Which is best?",chart,"m5"),
    one("Charts that tell the truth","<ul class='check-visual'><li>Start bar charts at zero</li><li>Label both axes</li><li>Give it a title that says what it shows</li><li>Say where the numbers came from</li></ul>"),
    one(secT("In "),sectorBox("<p>A spreadsheet could help you track "+esc(t.sheet)+".</p>",true)),
    one("Start from a template",leadPic("assets/images/templates.webp","A student points to one of several ready-made layouts on his laptop screen.")+para("Docs, Word, Slides and PowerPoint all have templates for CVs, letters, posters and reports. They give you a clear layout to start with. Change the words so they're yours.")),
    one("Slides that work",leadPic("assets/images/presenting.webp","A student presents to three classmates in front of a slide with one simple picture of a light bulb.")+"<ul class='check-visual'><li>One idea on each slide</li><li>A few words, in large text</li><li>A picture that helps explain it</li><li>Dark text on a light background, or the other way round</li></ul><p class='muted'>Say most of it out loud. The slides are there to help, not to read from.</p>"),
    one("Check it for everyone",para("Word and PowerPoint have an accessibility checker. Choose Review, then Check Accessibility, and fix what it finds.","Google Docs doesn't have one built in, so check your headings, alt text and colours yourself.")),
    one("AI to start, you to finish",para("If your brief allows it, AI can suggest a layout or a first draft for things like a poster. You then check the facts, rewrite it in your words and make the choices.","Your name goes on it, so make sure you'd be happy to explain every part.")),
    classifyScreen("Try it: good idea?","m5do","Should you do this? Tap your answer.",items,"m5")
   ]
  };
};

/* ---- Module 6 ---- */
R.m6=function(){
  var s=sector();
  var bcc=[
   {text:"Put them all in the To box.",best:false,why:"Everyone would see everyone else's address. That shares their details without asking."},
   {text:"Put them in CC.",best:false,why:"CC shows every address to everyone, just like To."},
   {text:"Put them in BCC, and your own address in To.",best:true,why:"Each employer gets the email, and nobody sees who else got it."}
  ];
  var group=[
   {text:"Do their part yourself and say nothing.",best:false,why:"You'll be overloaded, and your tutor won't know who did what."},
   {text:"Post in the group chat about how lazy they are.",best:false,why:"It may feel good, but it's unkind and it won't get the work done."},
   {text:"Message them privately, and tell your tutor if nothing changes.",best:true,why:"They may have a reason. If they don't reply, your tutor needs to know in good time."}
  ];
  var items=[
   {text:"Writing 'This paragraph would be clearer with an example from placement' as a comment.",pro:true,why:"It's specific and it says how to improve."},
   {text:"Writing 'This is rubbish' as a comment.",pro:false,why:"It doesn't help them fix anything, and it hurts."},
   {text:"Using Reply all to say 'Thanks!' to an email sent to 40 people.",pro:false,why:"Thirty-nine people get an email they don't need. Reply only to the sender."},
   {text:"Sharing one window, not your whole screen, in a video call.",pro:true,why:"Nobody sees your other tabs, messages or notifications."},
   {text:"Naming a version before you make big changes to a shared document.",pro:true,why:"You can find it easily if you need to go back."}
  ];
  moduleRequirements.m6=[{id:"m6bcc",count:1},{id:"m6group",count:1},{id:"m6do",count:items.length}];
  return {
   intro:"Sharing files safely is a good start. Working on the same document as other people, and emailing groups, brings its own problems.",
   screens:[].concat(
    [catchUp("m6"),
     one("Suggest, don't overwrite",leadPic("assets/images/suggesting.webp","Two students at their own laptops work on the same document, with coloured suggestions and comment bubbles beside it.")+"<dl class='chan'><div><dt>Google Docs</dt><dd>Switch to Suggesting, using the pencil at the top right. Your changes show in colour for the owner to accept or reject.</dd></div><div><dt>Word</dt><dd>Turn on Track Changes on the Review tab.</dd></div></dl><p class='muted'>The owner of the document stays in charge of what changes.</p>"),
     one("Comments that help",para("Say what works, then what to change and how. 'The steps are clear. Step 3 needs the temperature' helps more than 'good' or 'wrong'.","In Google Docs, type @ and a name in a comment to tell that person, or to give them the task."))],
    points("Reply, CC and BCC",[
     ["Reply","Goes back to the person who sent it. Use this most of the time."],
     ["Reply all","Goes to everyone on the email. Only use it if they all need your answer."],
     ["CC","Copies someone in so they know. Everyone sees their address."],
     ["BCC","Sends a copy that nobody else can see. Use it to email lots of people who don't know each other."]]),
    [scenarioScreen("Your call: 30 employers","m6bcc","You're emailing 30 local employers to ask about work experience. Where do their addresses go?",bcc,"m6"),
     one("Sharing your screen",para("Before you share, close tabs and messages you don't want people to see, and turn on 'do not disturb'.","Share one window or tab, not your whole screen.")),
     one("Name your versions",para("Before big changes to a shared document, give the current version a name. In Google Docs, choose File, Version history, Name current version.","In Word, the version history is on the File menu when the file is saved in OneDrive.")),
     one("Group work online",leadPic("assets/images/group-call.webp","A laptop shows four students on a video call, next to a checklist with ticks, a calendar and a shared folder.")+"<ul class='check-visual'><li>Agree one place to talk</li><li>Keep all files in one shared folder</li><li>Write down who does what, and by when</li><li>Check in before the deadline, not on it</li></ul>"),
     scenarioScreen("Your call: the quiet one","m6group","One person in your group hasn't done any of their part and the deadline is in three days. What do you do?",group,"m6"),
     classifyScreen("Try it: would you do this?","m6do","Should you do this? Tap your answer.",items,"m6")])
  };
};

/* ---- Module 7 ---- */
R.m7=function(){
  var s=sector();
  var mum=[
   {text:"Pay it, because they're family and it's urgent.",best:false,why:"Scammers pretend to be family and make it urgent so you don't check."},
   {text:"Call them on the number you already have for them.",best:true,why:"If it's really them, they'll answer or call you back. If it's a scam, you've stopped it."},
   {text:"Reply asking a question only they would know.",best:false,why:"Scammers can find a lot online. Call the number you already have."}
  ];
  var sell=[
   {text:"Don't send it, and stop talking to them.",best:true,why:"No genuine buyer needs a code from your phone. Report the account on the site."},
   {text:"Send it. They're just checking you're real.",best:false,why:"That code lets them take over your account."},
   {text:"Send half of it.",best:false,why:"Any part of the code can help them. Never share it."}
  ];
  var items=[
   {text:"Using your browser's or phone's password manager to make and remember strong passwords.",pro:true,why:"Every account gets a different strong password, and you only have to remember one."},
   {text:"Agreeing a safe word with your family for calls asking for money.",pro:true,why:"A cloned voice won't know it."},
   {text:"Using buy now, pay later for something you can't afford this month.",pro:false,why:"It's borrowing. Missed payments can cost you extra and make it harder to borrow later."},
   {text:"Letting a torch app use your contacts and location.",pro:false,why:"A torch doesn't need them. Check what each app can use."},
   {text:"Signing out of all devices after your account is hacked.",pro:true,why:"It throws out anyone who has got in. Then change your password."}
  ];
  moduleRequirements.m7=[{id:"m7mum",count:1},{id:"m7sell",count:1},{id:"m7do",count:items.length}];
  return {
   intro:"Spotting a scam and locking down an account are a good start. Scams now use AI to sound more real, and money problems often start with small decisions.",
   screens:[
    catchUp("m7"),
    one("Scams that use AI",leadPic("assets/images/voice-clone.webp","A worried woman holds her ringing phone away from her. The sound comes from a robot with a voice wave, under a warning sign.")+para("Scammers can use AI to copy a voice, write a perfect message or make a fake video of someone famous selling an investment.","The checks are the same as before: if it rushes you, scares you or asks for money or codes, stop and check another way.")),
    one("A message from 'Mum'",phoneMsg("+44 7700 900456","Hi Mum, I've broken my phone so this is my new number. Can you pay a bill for me today? I'll pay you back tomorrow x")),
    scenarioScreen("Your call: the new number","m7mum","A message like this comes to your phone, apparently from a family member. What do you do?",mum,"m7"),
    one("Agree a safe word",para("Choose a word or phrase with your family that only you know. If someone calls asking for money in a voice you recognise, ask for the safe word.")),
    one("Selling online",para("Only talk and take payment through the site or app. Don't send items before you're paid, and don't accept more money than you asked for.","No real buyer needs a code from your phone.")),
    scenarioScreen("Your call: the code","m7sell","You're selling a jacket online. The buyer says 'I'll send you a code to prove you're real. Just send it back to me.' What do you do?",sell,"m7"),
    one("Let a password manager help",para("Google, Microsoft and Apple all have password managers built in. They make a strong password for each account and fill it in for you.","Protect the password manager with a passkey or a strong password and 2-step verification.")),
    one("If your account is hacked","<ol class='big-list'><li>Change the password from a device you trust</li><li>Sign out of all devices</li><li>Check the recovery email and phone number are yours</li><li>Turn on 2-step verification or a passkey</li><li>Warn your contacts not to trust strange messages from you</li></ol>"),
    one("Has your email been in a breach?",para("Companies sometimes have their data stolen. The free site haveibeenpwned.com tells you if your email address was in a breach.","If it was, change the password for that account and anywhere you used the same one.")),
    one("What can your apps see?",para("Open your phone's settings and look at app permissions. Check which apps can use your location, camera, microphone and contacts.","Turn off anything an app doesn't need.")),
    one("Buy now, pay later",para("Buy now, pay later is borrowing money. If you miss a payment, it can cost you extra and make it harder to borrow later.","Before you use it, ask yourself whether you could pay for it in full today.")),
    one("Make a budget",leadPic("assets/images/budget.webp","A man plans his money on a tablet, with a jar of coins, a calculator and a bank card on the table.")+"<div class='mock-sheet' role='region' tabindex='0' aria-label='Table'><table><caption class='sr'>A simple monthly budget</caption><tr><th>In</th><th>£</th><th>Out</th><th>£</th></tr><tr><td>Part-time job</td><td>320</td><td>Phone</td><td>15</td></tr><tr><td>Bursary</td><td>60</td><td>Travel</td><td>80</td></tr><tr><td></td><td></td><td>Subscriptions</td><td>24</td></tr><tr><td></td><td></td><td>Food and going out</td><td>150</td></tr></table></div><p>List what comes in and what goes out each month. A spreadsheet can add it up for you.</p>"),
    one("Your feed and you",para("Apps show you more of whatever you stop to look at. If your feed makes you feel worse, use 'Not interested', unfollow accounts or take a break.")),
    one("If something upsets you",para("If someone threatens you, bullies you or sends you something harmful, don't reply and don't pass it on. Block them, report it in the app and tell your tutor or the college safeguarding team.")+"<div class='tip'><p style='margin:0'>If it's a sexual picture of someone under 18, don't save it or send it to anyone, even to show what happened. Tell the safeguarding team and they'll know what to do. If anyone is in danger now, call 999.</p></div>"),
    classifyScreen("Try it: safe or not?","m7do","Should you do this? Tap your answer.",items,"m7")
   ]
  };
};
})();

/* ================= END-OF-MODULE REVIEW ================= */
STAGE_CONTENT.l2.summary=function(id,s){
 return {
  m1:["Different AI tools learned different things, so their answers can differ.","Say who you are, what you need, how you want it, and ask for sources.","When two tools disagree, check a trusted source and decide.","Free tools may keep what you type. Use college tools and keep personal details out."],
  m2:["Each brief can have its own AI rules. Read every one.","Harvard uses (Author, Year) in your writing and a full list at the end.","Reference AI chats too, and keep a copy of the chat.","Make real cases anonymous before you ask AI about them.","Sharing or copying work is collusion, even with a friend."],
  m3:["When sources disagree, look at who, when, evidence and agreement.","Go to the primary source when you can.","Check the real numbers behind a percentage, and where a chart's axis starts.","Fact-checkers such as Full Fact show their evidence."],
  m4:["Google and Microsoft do the same jobs with different names.","Use PDF for final versions, and Word or Excel files for people who use Microsoft.","When your storage is full, find the biggest files and empty the Bin.","Ask for help with what you did, the exact error and what you've tried."],
  m5:["SUM, AVERAGE, MAX, MIN and COUNT work in Sheets and Excel.","Sort puts rows in order. Filter hides rows for now.","Start bar charts at zero, label the axes and give a clear title.","Use the accessibility checker, and make AI drafts your own."],
  m6:["Use Suggesting or Track Changes so the owner decides.","Good comments say what works, what to change and how.","Use BCC to email lots of people who don't know each other.","Share one window, and name versions before big changes."],
  m7:["If a call or message asks for money or codes, check another way.","Agree a safe word with your family.","Use a password manager, and know what to do if you're hacked.","Buy now, pay later is borrowing. Plan your money with a budget.","If something online upsets you, tell your tutor or the safeguarding team."]
 }[id]||[];
};

/* ================= QUICK CHECKS (two per module) ================= */
STAGE_CONTENT.l2.quickChecks=[
 [{q:"Two AI tools give you different answers. What should you do?",options:["Check a source you trust","Use the longer answer","Ask a third tool and go with the majority"],answer:0,why:"Neither tool checks facts. A trusted source settles it."},
  {q:"Which prompt is most likely to get a useful answer?",options:["'Help me with English'","'Do apostrophes'","'Explain how to use apostrophes, for a Level 2 learner, with three examples'"],answer:2,why:"It says what you need, who it's for and how you want it."}],
 [{q:"What goes in brackets in your writing in Harvard style?",options:["The full web address","The author and the year","The title of the book"],answer:1,why:"The full details go in the reference list at the end."},
  {q:"Your brief allows AI for research only. Which is allowed?",options:["Asking AI to rewrite your introduction","Asking AI to explain a topic, then making your own notes","Asking AI to check your final draft"],answer:1,why:"Research is fine. Anything you hand in has to be your own."}],
 [{q:"A headline says 'Accidents up 200%'. What should you check first?",options:["The real numbers behind the percentage","How many people shared it","Whether the picture looks real"],answer:0,why:"Two accidents becoming six is 200% too."},
  {q:"Which is a primary source?",options:["A news story about a study","A post sharing the news story","The study itself"],answer:2,why:"The study is the original. The others report it."}],
 [{q:"Which file type is best for sending a final version of your CV?",options:["A Google Doc link","A photo of the screen","PDF"],answer:2,why:"It looks the same on every device."},
  {q:"What should you tell IT when you ask for help?",options:["Just that it's broken","What you were doing, the exact error and what you've tried","Which teacher you have"],answer:1,why:"It helps them fix it quickly."}],
 [{q:"Which function finds the highest number?",options:["=MAX()","=MIN()","=COUNT()"],answer:0,why:"MAX finds the highest and MIN the lowest."},
  {q:"Why should a bar chart's axis start at zero?",options:["It shows the real size of the differences","It looks neater","Spreadsheets need it"],answer:0,why:"Starting higher makes small differences look big."}],
 [{q:"You want to suggest changes to a classmate's Google Doc without overwriting it. What do you use?",options:["Can view","Reply all","Suggesting mode"],answer:2,why:"They can see your changes and choose to accept or reject them."},
  {q:"You're emailing lots of people who don't know each other. Where do their addresses go?",options:["To","BCC","CC"],answer:1,why:"Nobody can see who else got it."}],
 [{q:"A voice that sounds like your cousin calls asking for money urgently. What do you do?",options:["Pay, because you know the voice","Ask for your family's safe word, or call them back on their usual number","Keep them talking"],answer:1,why:"AI can copy voices. Check another way."},
  {q:"Your account has been hacked. What should you do after changing your password?",options:["Sign out of all devices","Delete the account","Wait and see"],answer:0,why:"It throws out anyone who still has access."}]
];

/* ================= FINAL CHECK: two sets of 14, two per module ================= */
STAGE_CONTENT.l2.quiz=[
 [ /* Set A */
  {mod:0,q:"Why can two AI tools give different answers to the same question?",options:["One of them is always broken","They copy each other","They learned from different material at different times"],answer:2,why:"Each tool learned from different sources (Module 1)."},
  {mod:0,q:"Which part of a prompt helps you check the answer?",options:["Saying please","Writing in capital letters","Asking for a source for each point"],answer:2,why:"Then you can open the sources and check them (Module 1)."},
  {mod:1,q:"Which is a correct Harvard citation in your writing?",options:["(https://www.nhs.uk)","(NHS, 2026)","(Sleep page)"],answer:1,why:"Author and year in brackets (Module 2)."},
  {mod:1,q:"A friend shares last year's assignment with you 'for ideas'. If you use its structure, what is it?",options:["Collusion","Research","Paraphrasing"],answer:0,why:"Using someone else's assessed work is collusion (Module 2)."},
  {mod:2,q:"Two sources disagree. Which question helps most?",options:["Which one shows its evidence?","Which one has more likes?","Which one did I see first?"],answer:0,why:"Evidence matters more than popularity (Module 3)."},
  {mod:2,q:"A chart's bars look very different, but the axis starts at 95. What's the problem?",options:["The colours are wrong","Nothing","The difference looks bigger than it is"],answer:2,why:"Starting above zero makes small differences look big (Module 3)."},
  {mod:3,q:"What is the Microsoft version of Google Sheets?",options:["Word","Excel","PowerPoint"],answer:1,why:"Sheets and Excel both make spreadsheets (Module 4)."},
  {mod:3,q:"Your Drive is full. Where do you start?",options:["Delete your newest work","Find the biggest files and empty the Bin","Make a new account"],answer:1,why:"Big files, usually videos, free up the most space (Module 4)."},
  {mod:4,q:"Which formula finds the average of B2 to B9?",options:["=AVERAGE(B2:B9)","=SUM(B2:B9)","=COUNT(B2:B9)"],answer:0,why:"AVERAGE adds them up and divides by how many there are (Module 5)."},
  {mod:4,q:"Which chart shows how something changes over time?",options:["Pie chart","Table","Line chart"],answer:2,why:"Line charts show change over time (Module 5)."},
  {mod:5,q:"What does BCC do?",options:["Copies someone in so everyone can see","Sends it later","Sends a copy nobody else can see"],answer:2,why:"Use it for lots of people who don't know each other (Module 6)."},
  {mod:5,q:"Which comment is most useful?",options:["'Good'","'Step 2 needs the time it takes'","'Wrong'"],answer:1,why:"It's specific and says how to improve (Module 6)."},
  {mod:6,q:"A buyer online asks you to send them a code from your phone. What is it?",options:["A scam to take over your account","A normal check","A delivery code"],answer:0,why:"No real buyer needs it (Module 7)."},
  {mod:6,q:"What is buy now, pay later?",options:["Borrowing money","A discount","A free trial"],answer:0,why:"Missed payments can cost you (Module 7)."}
 ],
 [ /* Set B */
  {mod:0,q:"What might happen to what you type into a free AI tool?",options:["It's always deleted straight away","It's sent to your tutor","It may be kept and used to improve the tool"],answer:2,why:"Check the settings, and keep personal details out (Module 1)."},
  {mod:0,q:"Two AI tools agree on a fact. What does that tell you?",options:["It's definitely true","It might be true, so still check it","It's definitely false"],answer:1,why:"They can learn the same mistake (Module 1)."},
  {mod:1,q:"What goes at the end of your work in Harvard style?",options:["A list of websites in the order you used them","A reference list in A to Z order","Nothing"],answer:1,why:"Every source you cited, in full, by author (Module 2)."},
  {mod:1,q:"Your brief says nothing about AI. What should you do?",options:["Ask your tutor before you start","Use it, because it's not banned","Use it only for the plan"],answer:0,why:"If the brief doesn't say, ask (Module 2)."},
  {mod:2,q:"Which is a fact-checking organisation?",options:["A shopping site","A meme account","Full Fact"],answer:2,why:"Full Fact checks claims and shows its evidence (Module 3)."},
  {mod:2,q:"A survey of eight people says 'most students hate homework'. What's the problem?",options:["It used percentages","It's about students","The group is very small"],answer:2,why:"Small groups give unreliable results (Module 3)."},
  {mod:3,q:"Your supervisor uses Word. How do you send your Google Doc?",options:["Send a photo of it","Download it as a .docx and send that","Tell them to use Google"],answer:1,why:"File, Download, Microsoft Word (Module 4)."},
  {mod:3,q:"What does Ctrl+F do?",options:["Finds a word on the page","Closes the window","Makes text bold"],answer:0,why:"It's quick for long documents and web pages (Module 4)."},
  {mod:4,q:"What does filtering a spreadsheet do?",options:["Hides rows for now so you see only what you need","Deletes rows you don't need","Adds up the rows"],answer:0,why:"The rows come back when you clear the filter (Module 5)."},
  {mod:4,q:"Where is Word's accessibility checker?",options:["File, Print","Insert, Picture","Review, Check Accessibility"],answer:2,why:"It finds missing alt text and other problems (Module 5)."},
  {mod:5,q:"You want to change a classmate's document but let them decide. What do you turn on in Word?",options:["Read mode","Track Changes","Full screen"],answer:1,why:"They can accept or reject each change (Module 6)."},
  {mod:5,q:"Before sharing your screen in a video call, what should you do?",options:["Turn your camera off","Close private tabs and turn on 'do not disturb'","Make your text smaller"],answer:1,why:"Then nobody sees what you didn't mean to share (Module 6)."},
  {mod:6,q:"Your email was in a data breach. What should you do?",options:["Change the password for that account and anywhere you reused it","Delete your email","Nothing, it's old"],answer:0,why:"Stolen passwords get tried on other sites (Module 7)."},
  {mod:6,q:"A torch app asks to use your contacts. What do you do?",options:["Allow it","Allow it once","Say no, because a torch doesn't need them"],answer:2,why:"Only give apps what they need (Module 7)."}
 ]
];

/* ================= TUTOR NOTES AND LINKS ================= */
STAGE_CONTENT.l2.dfe={
 m1:["4 Finding and evaluating information","5 Digital literacy","19 Privacy management"],
 m2:["6 Creating and editing content","21 Ethical use of technology"],
 m3:["4 Finding and evaluating information","9 Data handling and visualisation"],
 m4:["1 Using devices","2 Identifying and solving technical problems","3 Managing and storing information"],
 m5:["6 Creating and editing content","8 Information structuring","9 Data handling and visualisation"],
 m6:["11 Communicating","12 Collaborating"],
 m7:["13 Buying securely online","14 Financial management","15 Practical data privacy","18 Cybersecurity awareness","19 Privacy management","22 Digital wellbeing","23 Reporting and recovery"]
};
STAGE_CONTENT.l2.tutorNotes=[
 "Level 2 opens with a five-question starting check on Level 1. Learners who get one wrong or none go straight in, and the module they got wrong opens with a catch-up screen. Learners who get two or more wrong do a short recap of Level 1 (main points and one question per module, about 15 minutes), then retake the check with new questions. Anyone who finished Level 1 on the same account skips the check. Every module's first screen also has a 'Need a reminder of Level 1?' link.",
 "Bring a real brief and your course's referencing guide. If your course changes Harvard in any way, tell learners before the task.",
 "Pick a current news story with two sides and weigh up the evidence together.",
 "Learners need to download a Google Doc as Word and PDF, so a computer is better than a phone for this one.",
 "Give learners a small set of real data from your sector to sort, average and chart.",
 "Pair learners up for the feedback task. Model a good comment first.",
 "Know your safeguarding route before you teach this one. Some learners may tell you about scams or online harm that has happened to them or their family."
];
STAGE_CONTENT.l2.links=[
 [{title:"Maximum weekly working hours: young people",src:"GOV.UK",url:"https://www.gov.uk/maximum-weekly-working-hours/young-people"}],
 [{title:"AI use in assessments",src:"JCQ",url:"https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/"}],
 [{title:"Full Fact",src:"Full Fact",url:"https://fullfact.org/"},{title:"BBC Verify",src:"BBC",url:"https://www.bbc.co.uk/news/bbcverify"}],
 [],
 [],
 [],
 [{title:"Have I Been Pwned",src:"haveibeenpwned.com",url:"https://haveibeenpwned.com/"},{title:"How to report a scam",src:"GOV.UK",url:"https://www.gov.uk/report-suspicious-emails-websites-phishing"}]
];
/* "My next step": each module ends with one step the learner chooses to take from now on, or writes themselves. */
STAGE_CONTENT.l2.nextSteps={
 "m1": [
  "I will check two sources before I trust an AI answer on something important.",
  "I will give AI tools clear questions and check what comes back.",
  "I will notice when an AI answer sounds sure but gives no source."
 ],
 "m2": [
  "I will reference my sources, including any AI I use.",
  "I will check what each brief says about AI before I start.",
  "I will write my references as I go, not at the end."
 ],
 "m3": [
  "I will look at who wrote something, when and what evidence they show.",
  "I will check whether other sources agree before I decide.",
  "I will say when I can't tell yet, instead of guessing."
 ],
 "m4": [
  "I will send final versions as PDFs.",
  "I will describe a problem clearly when I ask for help.",
  "I will check my files open properly in both Word and Google Docs."
 ],
 "m5": [
  "I will check my charts start at zero and have a clear title.",
  "I will use functions like SUM and AVERAGE instead of working things out by hand.",
  "I will sort and check my data before I make a chart."
 ],
 "m6": [
  "I will give feedback that is specific and kind.",
  "I will use BCC when I email lots of people who don't know each other.",
  "I will reply to every comment on my work."
 ],
 "m7": [
  "I will use a password manager and a different password for every account.",
  "I will agree a safe word with my family for calls asking for money.",
  "I will check which apps can use my location, camera and microphone."
 ]
};
/* The five areas learners rate themselves on, at the start of Module 1 and at the end. */
STAGE_CONTENT.l2.selfAreas=[
 "AI: I can compare AI answers and reference any AI I use",
 "Checking: I can weigh up sources that disagree",
 "Files: I can work across Google and Microsoft and get help with problems",
 "Creating and sharing: I can use spreadsheets and charts, and give useful feedback",
 "Staying safe: I can protect my accounts and my money"
];
STAGE_CONTENT.l2.activityNames={m1warm:"the warm-up",m1two:"the two answers question",m1prompt:"the 'clear or needs more?' activity",m2brief:"the 'allowed or not?' activity",m2ref:"the reference question",m2friend:"the 'last year's essay' question",m2do:"the 'honest or not?' activity",
 m3ev:"the 'stronger or weaker?' activity",m3disp:"the sources question",m3do:"the 'good habit?' activity",m4cant:"the 'can't open it' question",m4do:"the 'good habit?' activity",m5avg:"the average question",m5chart:"the chart question",m5do:"the 'good idea?' activity",
 m6bcc:"the 30 employers question",m6group:"the group work question",m6do:"the 'would you do this?' activity",m7mum:"the new number question",m7sell:"the selling question",m7do:"the 'safe or not?' activity",
 qc:"the two 'check your learning' questions",task:"the 'My next step' choice"};
