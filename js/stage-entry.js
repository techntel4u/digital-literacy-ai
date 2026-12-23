"use strict";
/* ================= ENTRY =================
   First steps, with support. Written for learners who are new to digital skills, and for ESOL learners
   who are still learning English.
   House rules for Entry: short sentences in the present tense, one idea per screen, everyday words,
   no idioms and no contractions ("do not", never "don't"). Explain anything British before using it.
   Instructions use the same verbs every time: tap, choose, type, open, save.
   Entry is the first stage, so it has no starting check. Level 1 does not test Entry either. */
var STAGE_CONTENT = window.STAGE_CONTENT || {};

/* Sector examples for Entry, in simple words. work: what a computer or phone is used for. private: what to keep private at work. */
var SECTOR_ENTRY = {
 business:{work:"send emails and save letters for customers",private:"customers' names and phone numbers"},
 digital:{work:"fix computers and write down what you fixed",private:"passwords and customers' details"},
 childcare:{work:"write notes about what the children did today",private:"children's names and photos"},
 health:{work:"write notes about the people you help",private:"anything about the people you look after"},
 construction:{work:"take photos of your work and send them to your boss",private:"customers' addresses and door codes"},
 engineering:{work:"fill in a job sheet on a tablet",private:"customers' car numbers and addresses"},
 hairbeauty:{work:"book appointments and keep notes about clients",private:"clients' phone numbers and photos"},
 hospitality:{work:"check bookings and the list of allergies in each dish",private:"customers' names and bookings"},
 creative:{work:"save your designs and send them to customers",private:"customers' work before it is finished"},
 sport:{work:"keep a list of who comes to each class",private:"members' health details and photos"},
 travel:{work:"check customers' bookings on a computer",private:"passport numbers and travel dates"},
 uniformed:{work:"write a short report about what happened",private:"the names of people in a report"},
 education:{work:"make worksheets and keep records of learners",private:"learners' names and marks"},
 general:{work:"look for jobs, fill in forms and book appointments",private:"your National Insurance number and photos of your children"},
 science:{work:"type your results into a table",private:"other people's results and names"}
};
function sEntry(){ return SECTOR_ENTRY[state.sector] || SECTOR_ENTRY.business; }

/* Sector clips for Entry. Same shape as SECTOR_CLIPS in narration.js. */
var SECTOR_CLIPS_ENTRY = {
 m4:{"In ":["sector-entrywork-@"]},
 m7:{"At work in ":["sector-entryprivate-@"]}
};

var LAB_PRIV={yes:"OK to share",no:"Keep it private",yesNote:"That is OK to share.",noNote:"Keep that private.",item:"Information"};

STAGE_CONTENT.entry = {
 outcomes:[
  "see where AI is used, and check what it tells you.",
  "keep your college work your own, and ask before you use AI.",
  "spot a message that may not be true, and ask someone about it.",
  "log in, save a file with a good name and find it again.",
  "type, check and save a short document with a picture.",
  "send a clear message to the right person.",
  "keep private things private, and know who to tell when something goes wrong."
 ],
 keywords:{
  m1:[["AI","A computer program that can write, talk or make pictures."],["Chatbot","An AI tool. You type or say a question, and it writes an answer."],["App","A program on a phone or computer."],["Check","Look in another place to see if something is right."]],
  m2:[["Your own work","Work you do yourself, in your own words."],["Copy","Take someone else's words or work and use them."],["Tutor","Your teacher at college."],["Translator","A tool that changes words from one language into another."]],
  m3:[["True","Right. It really happened."],["Fake","Not real. Made to trick people."],["Share","Send something you saw to other people."],["Source","Where information comes from."]],
  m4:[["Log in","Type your email and password to open your account."],["Save","Keep your work, so you can open it again."],["File","One piece of work on a computer, like a letter or a photo."],["Folder","A place to keep files together."],["Cloud","Space on the internet for your files. You can open them on any computer or phone."]],
  m5:[["Type","Use the keyboard to write."],["Edit","Change your writing to make it better."],["Document","A page of writing on a computer, like a letter."],["Title","The name at the top of a page."]],
  m6:[["Message","Words you send to someone on a phone or computer."],["Email","A message you send to an email address."],["Subject","The short title of an email. It says what the email is about."],["Group chat","A chat with many people at the same time."]],
  m7:[["Private","Only for you, or for people you choose."],["Password","A secret word that opens your account."],["Scam","A trick to take your money or your details."],["Report","Tell someone who can help."],["Safeguarding team","People at college who keep you safe. Tell them if someone hurts or scares you."]]
 },
 tasks:{
  m1:{title:"Ask and check",time:"about 5 minutes",
   steps:function(){ return ["Ask a chatbot a simple question, like 'When does the library open on Saturday?'","No chatbot? Use a web search.","Find the answer on the library's own website.","Is the answer the same?"]; },
   record:"What did you ask? Was the answer right?",
   start:"'I asked ... The chatbot said ... The website said ... It was right / wrong.'"},
  m2:{title:"Find the rule",time:"about 5 minutes",
   steps:function(){ return ["Look at a task your tutor gave you.","Find what it says about AI.","If it says nothing, ask your tutor: 'Can I use AI for this task?'"]; },
   record:"What does your task or your tutor say about AI?",
   start:"'My task says ... My tutor says ...'"},
  m3:{title:"Check one message",time:"about 5 minutes",
   steps:function(){ return ["Find a message or post that surprised you.","Ask: who sent it? Can I find it on a website I trust?","Decide: would you share it?"]; },
   record:"What did the message say? Did you find it somewhere you trust?",
   start:"'The message said ... I checked ... I would / would not share it.'"},
  m4:{title:"Save it and find it",time:"about 8 minutes",
   steps:function(){ return ["Open "+P().drive+".","Make a new folder. Call it 'College'.","Make a new document. Give it a good name, like 'English_AboutMe' and the date.","Sign out. Log in again and find your document."]; },
   record:"What did you call your folder and your file?",
   start:"'My folder is called ... My file is called ...'"},
  m5:{title:"Write about you",time:"about 10 minutes",
   steps:function(){ return ["Open your document from Module 4, or make a new one.","Type a title at the top.","Write three or four sentences about yourself.","Add a photo you took. Then read it again and fix any mistakes."]; },
   record:"What did you write about? What did you fix?",
   start:"'I wrote about ... I fixed ...'"},
  m6:{title:"Send a clear email",time:"about 5 minutes",
   steps:function(){ return ["Write an email to your tutor. If you have nothing to ask, send a practice email to yourself.","Use a subject, then Hello and their name.","Write one or two short sentences.","End with Thank you and your name. Check it, then send it."]; },
   record:"Who did you send it to? What was the subject?",
   start:"'I sent it to ... The subject was ...'"},
  m7:{title:"Check one account",time:"about 8 minutes",
   steps:function(){ return ["Choose one account, like your email.","Open its settings and find Security.","Is your password hard to guess? If not, change it.","Turn on 2-step verification if you can. Ask for help if you need it."]; },
   record:"Which account did you check? What did you change? Do not write your password here.",
   start:"'I checked my ... account. I changed ...'"}
 },
 extras:{
  m1:"Ask a chatbot the same question two times. Are the answers the same?",
  m2:"Write two sentences for a friend. Say why your college work must be your own.",
  m3:"Find a photo online. Ask: who took it? Where did it come from?",
  m4:"Make three folders, one for each of your subjects. Put one file in each.",
  m5:"Use speak to type. Say three sentences and see what the computer writes. Fix any mistakes.",
  m6:"Write a short message to a friend and a short email to your tutor. How are they different?",
  m7:"Make a list of three people you can tell if something goes wrong online."
 },
 pledges:[
  "I will check an AI answer in another place.",
  "I will ask my tutor before I use AI for college work.",
  "I will hand in my own work, in my own words.",
  "I will stop and check before I share a message.",
  "I will ask someone when I am not sure.",
  "I will save my work in the cloud with a good name.",
  "I will sign out of college computers.",
  "I will read my work again before I send it.",
  "I will start emails with Hello and end with Thank you.",
  "I will keep my passwords and codes private.",
  "I will tell someone if something online scares me.",
  "I will put my phone away before bed."
 ]
};

(function(){
var R = STAGE_CONTENT.entry.render = {};

/* ---- Module 1 ---- */
R.m1=function(){
  var warm=[
   {text:"A phone can use AI.",pro:true,why:"Many phones use AI, for example to suggest the next word."},
   {text:"AI is always right.",pro:false,why:"AI can make mistakes. Always check."},
   {text:"You can type a question to a chatbot.",pro:true,why:"You can type a question, and some chatbots let you speak too."},
   {text:"A computer program cannot make a mistake.",pro:false,why:"Programs are made by people. They can be wrong."},
   {text:"A person should check what AI says.",pro:true,why:"You check, and you decide."}
  ];
  var bus=[
   {text:"Go to the bus stop at 8:15.",best:false,why:"The time could be wrong or old. You could miss the bus."},
   {text:"Check the time on the bus company's app or website.",best:true,why:"The bus company has the right time."},
   {text:"Ask the chatbot again.",best:false,why:"It can give the same wrong answer again. Check in another place."}
  ];
  var items=[
   {text:"Check an AI answer on a website you trust.",pro:true,why:"This is the best habit. Check before you use it."},
   {text:"Believe an AI answer because it sounds sure.",pro:false,why:"AI sounds sure even when it is wrong."},
   {text:"Ask AI to explain a hard word, then check it in a dictionary.",pro:true,why:"AI can help you learn. Checking makes it safe."},
   {text:"Type your bank card number into a chatbot.",pro:false,why:"Never type card numbers or passwords into AI."},
   {text:"Ask your tutor when you do not understand an answer.",pro:true,why:"Your tutor is there to help you."}
  ];
  moduleRequirements.m1=[{id:"m1warm",count:warm.length},{id:"m1bus",count:1},{id:"m1do",count:items.length}];
  return {
   intro:"You use AI more than you think. It is very useful, but it can be wrong. When you know where it is, you know what to check.",
   screens:[].concat(
    [classifyScreen("Warm-up: true or false?","m1warm","Five quick questions. It is not a test.",warm,"m1",LAB_TF),
     one("Rate yourself","<p>Be honest. You will do this again at the end, to see what has changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     one("AI is all around you",leadPic("assets/images/entry-ai-around.webp","A young man with Down's syndrome sits on a bus and looks at his phone. Small pictures around him show a map, a chat, a photo and suggested words.")+"<ul class='check-visual'><li>Your phone suggests the next word</li><li>A map app finds the quickest way</li><li>A chatbot answers questions</li><li>An app changes your photo</li></ul>"),
     one("How a chatbot answers",flowDiagram("Three steps","",[["You ask","You type or say a question."],["It guesses","It guesses the best words to answer."],["It answers","It sounds sure, even when it is wrong."]])),
     one("AI can be wrong",leadPic("assets/images/entry-ai-wrong.webp","A woman in a headscarf frowns at a chatbot answer on her laptop. She holds a paper timetable that shows a different time.")+para("AI can make mistakes. It can give a wrong time, a wrong number or a wrong name.","It does not say 'I am not sure'. So you need to check."))],
    points("How to check",[
     ["Look again","Find the answer in another place, like the college website."],
     ["Ask a person","Ask your tutor, or someone you trust."],
     ["Think","Does it make sense? If not, stop and check."]]),
    [scenarioScreen("Your call: the bus time","m1bus","You ask a chatbot: 'When is the next bus to college?' It says 8:15. What do you do?",bus,"m1"),
     classifyScreen("Try it: should you do this?","m1do","Tap your answer.",items,"m1"),
     one("You decide",para("AI can help you. But you make the choice.","If something goes wrong, 'the computer said so' is not a good reason."))])
  };
};

/* ---- Module 2 ---- */
R.m2=function(){
  var friend=[
   {text:"Copy it and change some words.",best:false,why:"It is still your friend's work. This breaks the rules, for you and for your friend."},
   {text:"Say no, and do your own work. Ask your tutor if you need help.",best:true,why:"Your work shows what you can do. Your tutor can help you."},
   {text:"Copy only the first half.",best:false,why:"Half copied is still copied. This breaks the rules."}
  ];
  var items=[
   {text:"Ask your tutor before you use AI.",pro:true,why:"Ask first. Then you know the rules."},
   {text:"Ask AI to write your answer, then hand it in.",pro:false,why:"It is not your work. This breaks the rules."},
   {text:"Use a dictionary to find the meaning of a word.",pro:true,why:"This helps you learn. Your sentences are still your own."},
   {text:"Copy a friend's work.",pro:false,why:"Your work must be your own."},
   {text:"Tell your tutor when you used AI, and how.",pro:true,why:"Being honest keeps you safe."}
  ];
  moduleRequirements.m2=[{id:"m2friend",count:1},{id:"m2do",count:items.length}];
  return {
   intro:"Your college work shows what you can do. Your tutor wants to see your ideas and your words, not a computer's.",
   screens:[
    one("Your own work",leadPic("assets/images/entry-own-work.webp","An older man with a grey beard writes in a notebook at a college desk and smiles. His tutor reads over his shoulder.")+para("When you hand in work, it must be yours. You do it. You use your own words.","Your English does not need to be perfect. Your tutor wants to see what you can do.")),
    one("Ask first",flowDiagram("Before you use AI for college work","",[["Read","Read the task."],["Ask","Ask your tutor: 'Can I use AI?'"],["Follow","Do what your tutor says."]])),
    one("Green, amber or red?",leadPic("assets/images/traffic-lights.webp","A traffic light shines green, amber and red over a laptop and some college work.")+"<div class='lights'><div class='light go'><b>Green: usually OK</b><p>AI explains a word. You write your own notes.</p></div><div class='light ask'><b>Amber: ask first</b><p>AI checks your spelling.</p></div><div class='light stop'><b>Red: do not do this</b><p>AI writes the work you hand in.</p></div></div>"),
    one("Can I use a translator?",para("A translator can help you understand a task or a new word.","But do not write your work in your language and change it into English with a tool. Then it is not your English. Ask your tutor what help you can have.")),
    one("Be honest",para("If you used AI, say so. Tell your tutor what you used and how.")+"<div class='email-card'>I used a chatbot to explain the word 'budget'. I wrote all of this work myself.</div>"),
    scenarioScreen("Your call: copy my work","m2friend","Your friend says: 'Copy my answers. Just change some words.' What do you do?",friend,"m2"),
    classifyScreen("Try it: should you do this?","m2do","Is this OK for your college work? Tap your answer.",items,"m2")
   ]
  };
};

/* ---- Module 3 ---- */
R.m3=function(){
  var msg=[
   {text:"Share it, so your friends know.",best:false,why:"If it is not true, many people will believe it."},
   {text:"Check the college website, or ask your tutor.",best:true,why:"The college puts real news on its website."},
   {text:"Reply and ask the sender if it is true.",best:false,why:"You do not know who they are. They may not tell the truth."}
  ];
  var items=[
   {text:"If many people share it, it must be true.",pro:false,why:"False stories are shared a lot too."},
   {text:"A website you know, like the NHS, is a good place to check.",pro:true,why:"The NHS is the health service in the UK. Its website checks its facts."},
   {text:"A photo made by AI can look real.",pro:true,why:"Ask where a photo came from."},
   {text:"It is OK to ask someone when you are not sure.",pro:true,why:"Asking is a good habit."},
   {text:"Big letters and '!!!' mean a message is important.",pro:false,why:"They are often used to rush you or scare you."}
  ];
  moduleRequirements.m3=[{id:"m3msg",count:1},{id:"m3do",count:items.length}];
  return {
   intro:"Not everything online is true. Some messages want to trick you or scare you. A few simple checks help you know what to believe.",
   screens:[].concat(
    [one("Does this look right?",leadPic("assets/images/scam-text.webp","A phone shows a strange message. Red warning signs point to the parts that are wrong.")+phoneMsg("Unknown number","BIG NEWS!!! College is closed tomorrow. Share with everyone NOW!")+"<ul class='check-visual warnlist'><li>You do not know who sent it</li><li>It says NOW</li><li>It uses big letters and !!!</li><li>The college website does not say it</li></ul>")],
    points("Before you share",[
     ["Who sent it?","Do you know this person? Is it the college's real account?"],
     ["How do you feel?","If you feel scared, angry or excited, wait. Do not share it yet."],
     ["Can you find it somewhere else?","Look on a website you trust, like the college website or GOV.UK, the government website."]]),
    [one("Ask someone",leadPic("assets/images/entry-ask-someone.webp","A young Black woman shows her phone to her tutor in a college corridor. They look at the message together.")+para("Not sure? Ask your tutor, a friend or someone in your family.","Asking is clever. It is not a problem.")),
     one("Photos can be fake",leadPic("assets/images/fake-photo.webp","A magnifying glass over a photo of a woman on a phone. Circles show the parts that look wrong.")+para("AI can make a photo or a video of something that never happened. It can look real.","Ask: who made it? Where did it come from?")),
     scenarioScreen("Your call: college is closed","m3msg","You get the message: 'College is closed tomorrow. Share NOW!' What do you do?",msg,"m3"),
     classifyScreen("Try it: true or false?","m3do","Tap your answer.",items,"m3",LAB_TF)])
  };
};

/* ---- Module 4 ---- */
R.m4=function(){
  var s=sector(), e=sEntry();
  var lost=[
   {text:"Start again.",best:false,why:"Wait. Your work is probably saved. Look for it first."},
   {text:"Open "+P().drive+" and type the name in the search box.",best:true,why:"Your work saves by itself in the cloud. Search finds it."},
   {text:"Turn off the computer.",best:false,why:"This does not help you find it."}
  ];
  var items=[
   {text:"Save your work often.",pro:true,why:"Then you do not lose it."},
   {text:"Tell a friend your password.",pro:false,why:"Your password is only for you."},
   {text:"Sign out of a college computer when you finish.",pro:true,why:"Then the next person cannot open your work."},
   {text:"Call your file 'aaa'.",pro:false,why:"Later, you will not know what it is. Use the subject and the date."},
   {text:"Keep your work in the cloud.",pro:true,why:"You can open it at college, at home or on your phone."}
  ];
  moduleRequirements.m4=[{id:"m4lost",count:1},{id:"m4do",count:items.length}];
  return {
   intro:"At college you need to log in, save your work and find it again. These are the first steps for everything else.",
   screens:[
    one("Log in",leadPic("assets/images/entry-log-in.webp","A young man in a wheelchair logs in on a college computer. A friendly helper points to the screen.")+"<ol class='big-list'><li>Type your college email address.</li><li>Type your password. Nobody else can see it.</li><li>Choose Next or Sign in.</li></ol><p class='muted'>If you forget your password, ask your tutor or IT.</p>"),
    one("Save your work",leadPic("assets/images/cloud-sync.webp","Files go up from a laptop into the cloud, and down to a phone.")+para("At college, keep your work in "+esc(P().drive)+". It is in the cloud.","You can open it at college, at home or on your phone. If your phone breaks, your work is safe.")),
    one("Give it a good name","<div class='mock-pair'>"+fileList("Hard to find",["Document1","aaa","new"],"bad")+fileList("Easy to find",["English_Letter_2027-01-14","Maths_Money_2027-01-20"],"good")+"</div><p class='point-text'>A good name says what it is, and the date.</p><p class='point-text'>Write the date as year, month, day: 2027-01-14. Then your files stay in date order.</p>"),
    one("Find it again",para("Open "+esc(P().drive)+".","Look in your folder, or type the name in the search box at the top.")),
    one("Sign out",para("On a college computer, always sign out when you finish.","Then nobody else can open your work or your email.")),
    one("When it stops working",leadPic("assets/images/frozen-laptop.webp","A young man calmly turns his laptop off and on again. A cup of tea is next to him.")+flowDiagram("Try these in order","",[["Check","Is it on? Is the Wi-Fi on?"],["Restart","Close the app and open it again."],["Ask","Ask your tutor or IT."]])),
    one(secT("In "),sectorBox("<p>"+(state.sector==="general"?"Every day":"At work")+" you might use a computer or a phone to "+esc(e.work)+".</p>",true)),
    scenarioScreen("Your call: the lost work","m4lost","You worked on a document for an hour. Now you cannot find it. What do you do first?",lost,"m4"),
    classifyScreen("Try it: good habit?","m4do","Should you do this? Tap your answer.",items,"m4")
   ]
  };
};

/* ---- Module 5 ---- */
R.m5=function(){
  var photo=[
   {text:"A photo of a cake that you took.",best:true,why:"It is yours, so you can use it."},
   {text:"Any photo of a cake from a web search.",best:false,why:"Most photos online belong to someone. You need to ask."},
   {text:"A photo with a name written across it.",best:false,why:"The name shows it belongs to someone else."}
  ];
  var items=[
   {text:"Put a title at the top.",pro:true,why:"People know what it is about straight away."},
   {text:"Write everything in BIG LETTERS.",pro:false,why:"Big letters are hard to read. Use them only for a title."},
   {text:"Read your work again before you send it.",pro:true,why:"You can find and fix mistakes."},
   {text:"Use short sentences.",pro:true,why:"Short sentences are easy to read."},
   {text:"Use a photo that belongs to someone else, without asking.",pro:false,why:"Ask first, or use your own photo."}
  ];
  moduleRequirements.m5=[{id:"m5photo",count:1},{id:"m5do",count:items.length}];
  return {
   intro:"At college you will type notes, letters and forms. A clear document is easy to read, and people understand what you mean.",
   screens:[
    one("Make a document",leadPic("assets/images/entry-typing.webp","A middle-aged Chinese woman types on a laptop at a kitchen table. A short document with a title and a photo is on the screen.")+"<ol class='big-list'><li>Open a new "+esc(P().doc)+".</li><li>Type a title at the top.</li><li>Type your words.</li><li>It saves by itself in "+esc(P().drive)+".</li></ol>"),
    one("Which is easier to read?","<div class='mock-pair'><div class='mock-doc bad'><p>PARTY ON FRIDAY IN ROOM 12 AT 3PM BRING FOOD IF YOU CAN ALL WELCOME</p></div><div class='mock-doc good'><h3 class='mock-h'>Class party</h3><ul><li>Friday at 3pm</li><li>Room 12</li><li>Bring food if you can</li></ul></div></div><p class='point-text'>A title and short lines are easier to read.</p>"),
    one("Fix mistakes",para("A red line under a word means it may be spelled wrong. Right-click or tap the word to see ideas.","Read your work again before you send it.")),
    one("Add a picture","<ol class='big-list'><li>Choose Insert, then Image.</li><li>Choose a photo you took.</li><li>Drag a corner to make it smaller.</li></ol><p class='muted'>Use your own photos. Most photos online belong to someone else.</p>"),
    one("Tools that help you write",para("Speak to type: you talk, and the computer writes your words.","Read aloud: the computer reads your words to you. These tools are good for practising English.")),
    scenarioScreen("Your call: the poster photo","m5photo","You are making a poster for a cake sale. You need a photo of a cake. What do you use?",photo,"m5"),
    classifyScreen("Try it: easy to read?","m5do","Should you do this? Tap your answer.",items,"m5")
   ]
  };
};

/* ---- Module 6 ---- */
R.m6=function(){
  var late=[
   {text:"Send a message to your tutor before class starts.",best:true,why:"Your tutor knows you are coming, and does not worry."},
   {text:"Say nothing and come in late.",best:false,why:"Your tutor does not know where you are."},
   {text:"Post it in the class group chat.",best:false,why:"Your tutor may not see the group chat. Tell them."}
  ];
  var items=[
   {text:"Start an email with Hello and the person's name.",pro:true,why:"It is polite and friendly."},
   {text:"Send a photo of a friend to a group without asking.",pro:false,why:"It is their photo. Ask first."},
   {text:"Write a clear subject, like 'Late today'.",pro:true,why:"The person knows what it is about before they open it."},
   {text:"Write an angry message when you are upset.",pro:false,why:"Wait until you are calm. You cannot take it back."},
   {text:"Check who the message is for before you send it.",pro:true,why:"Then it goes to the right person."}
  ];
  moduleRequirements.m6=[{id:"m6late",count:1},{id:"m6do",count:items.length}];
  return {
   intro:"You send messages to friends, family and your tutor. A clear message to the right person gets a quick answer.",
   screens:[].concat(
    [one("Friend or tutor?",leadPic("assets/images/entry-email.webp","A young Sikh man in a turban writes an email on his phone at a bus stop. He smiles.")+"<div class='mock-pair'><div class='mock-doc'><p><b>To a friend</b></p><p>hi! you coming today?</p></div><div class='mock-doc good'><p><b>To your tutor</b></p><p>Hello Ms Khan,<br>I am ill today. I cannot come to college.<br>Thank you,<br>Amina</p></div></div><p class='point-text'>Write to your tutor in full words and full sentences.</p>")],
    points("A good email",[
     ["Subject","Say what it is about, like 'Absent today'."],
     ["Hello","Start with Hello and their name."],
     ["Short and clear","Say what you need in one or two sentences."],
     ["Thank you","End with Thank you and your name."]]),
    [one("Check before you send","<ul class='check-visual'><li>Is it the right person?</li><li>Is it clear?</li><li>Is it kind?</li></ul>"),
     one("Group chats",leadPic("assets/images/entry-group-chat.webp","Four learners of different ages laugh together at a group chat on a phone.")+para("Everyone in the group can see your message.","Keep private things private. Be kind.")),
     one("Use your college email",para("Use your college email for college. Your tutor can find your messages there.")),
     scenarioScreen("Your call: the late bus","m6late","Your bus is late. You will be 20 minutes late for class. What do you do?",late,"m6"),
     classifyScreen("Try it: kind and clear?","m6do","Should you do this? Tap your answer.",items,"m6")])
  };
};

/* ---- Module 7 ---- */
R.m7=function(){
  var s=sector(), e=sEntry();
  var call=[
   {text:"Give them the code, because they are from the bank.",best:false,why:"Banks never ask for this code. They are not from the bank."},
   {text:"Say no. Hang up. Call your bank on the number on your card.",best:true,why:"Now you know you are talking to your real bank."},
   {text:"Ask their name, then give them the code.",best:false,why:"A scammer can give any name. Never give the code."}
  ];
  var items=[
   {text:"Your first name, in class.",pro:true,why:"It is fine to tell people your first name."},
   {text:"Your password.",pro:false,why:"Your password is only for you."},
   {text:"The code sent to your phone.",pro:false,why:"Nobody needs this code. Not even the bank."},
   {text:"Your favourite food.",pro:true,why:"This is fine to share."},
   {text:"A photo of your passport.",pro:false,why:"Criminals can use it to pretend to be you."}
  ];
  moduleRequirements.m7=[{id:"m7call",count:1},{id:"m7do",count:items.length}];
  return {
   intro:"Some things must stay private. When you know what to keep private, and who to tell, you stay safe online.",
   screens:[
    one("Keep it private",leadPic("assets/images/entry-private.webp","A young white woman with short red hair covers her phone screen with her hand as she types her password.")+"<ul class='check-visual'><li>Passwords and codes</li><li>Bank card numbers</li><li>Your home address</li><li>Photos of your passport or ID card</li></ul>"),
    one("A code is like a key",para("Sometimes a website sends a code to your phone. It is like a key to your account.","Never give this code to anyone. Banks and the college never ask for it.")),
    one("Is it a scam?",phoneMsg("Unknown number","Congratulations! You won £500. Send your bank details to get your money.")+"<ul class='check-visual warnlist'><li>You did not enter a competition</li><li>It asks for your bank details</li><li>It is too good to be true</li></ul>"),
    one("What to do","<ol class='big-list'><li>Do not reply.</li><li>Do not tap the link.</li><li>Forward a scam text to 7726. It is free.</li><li>Delete it, and tell someone you trust.</li></ol>"),
    scenarioScreen("Your call: the phone call","m7call","Someone phones you. They say they are from your bank. They ask for the code on your phone. What do you do?",call,"m7"),
    one("Who to tell","<dl class='chan'><div><dt>Your tutor</dt><dd>For anything at college or online that worries you.</dd></div><div><dt>The safeguarding team</dt><dd>If someone hurts you, scares you or threatens you. Your tutor can take you to them.</dd></div><div><dt>Your bank</dt><dd>If someone takes your money. Call the number on your card, or call 159.</dd></div><div><dt>999</dt><dd>If someone is in danger now.</dd></div></dl>"),
    one(secT("At work in "),sectorBox("<p>"+(state.sector==="general"?"Keep":"At work, keep")+" this private too: "+esc(e.private)+".</p>",true)),
    one("Look after yourself",leadPic("assets/images/phone-down.webp","A young woman relaxes on a sofa with a hot drink. Her phone is face down on the table.")+para("Take breaks from your phone. Put it away before bed.","If you feel bad after you go online, talk to someone.")),
    one("If something upsets you",para("If someone online scares you, bullies you or sends you something bad: do not reply. Block them. Tell your tutor or the safeguarding team.")+"<div class='tip'><p style='margin:0'>Someone may send you a sexual photo of a person under 18. Do not save it. Do not send it to anyone. Tell the safeguarding team. If anyone is in danger now, call 999.</p></div>"),
    classifyScreen("Try it: share or keep private?","m7do","Tap your answer.",items,"m7",LAB_PRIV)
   ]
  };
};
})();

/* ================= END-OF-MODULE REVIEW ================= */
STAGE_CONTENT.entry.summary=function(id,s){
 return {
  m1:["AI is in many apps, like maps and chatbots.","AI can be wrong, even when it sounds sure.","Check the answer in another place, or ask a person.","You decide what to do."],
  m2:["Your college work must be your own, in your own words.","Ask your tutor before you use AI.","Do not use a translator to write your work for you.","If you used AI, say so."],
  m3:["Not everything online is true.","Before you share: who sent it, how do you feel, can you find it somewhere else?","AI can make fake photos.","If you are not sure, ask someone."],
  m4:["Log in with your college email and password.","Keep your work in "+P().drive+".","Give files a good name: what it is, and the date.","Sign out of college computers."],
  m5:["Put a title at the top.","Use short sentences.","Read your work again and fix mistakes.","Use your own photos."],
  m6:["Use full words and sentences when you write to your tutor.","A good email has a subject, Hello, a short message and Thank you.","Check who the message is for before you send it.","Be kind in group chats."],
  m7:["Keep passwords, codes and card numbers private.","Never give the code from your phone to anyone.","Forward scam texts to 7726.","Tell your tutor or the safeguarding team if something worries you."]
 }[id]||[];
};

/* ================= QUICK CHECKS (two per module) ================= */
STAGE_CONTENT.entry.quickChecks=[
 [{q:"An AI answer sounds very sure. Is it always right?",options:["No. It can be wrong, so check it.","Yes. If it sounds sure, it is right.","Yes, if the answer is long."],answer:0,why:"AI sounds sure even when it is wrong."},
  {q:"A chatbot says the college opens at 7am. What do you do?",options:["Go at 7am.","Ask the chatbot again.","Check on the college website."],answer:2,why:"The college website has the right time."}],
 [{q:"Can you use AI for your college work?",options:["Yes, always.","Ask your tutor first.","Yes, if nobody sees."],answer:1,why:"The rules change from task to task. Ask first."},
  {q:"Your college work must be:",options:["in perfect English.","the same as your friend's.","your own, in your own words."],answer:2,why:"Your tutor wants to see what you can do."}],
 [{q:"A message says 'Share NOW!' What do you do first?",options:["Stop and check it.","Share it with your family.","Reply to the sender."],answer:0,why:"Messages that rush you are often not true."},
  {q:"Where can you check if a health story is true?",options:["The comments under the post.","The NHS website.","The person who sent it."],answer:1,why:"The NHS website checks its facts."}],
 [{q:"You finish on a college computer. What do you do?",options:["Leave it on for the next person.","Turn off the screen.","Sign out."],answer:2,why:"Then nobody else can open your work."},
  {q:"Which file name is best?",options:["English_Letter_2027-01-14","Document1","aaa"],answer:0,why:"It says what it is, and the date."}],
 [{q:"A red line is under a word. What does it mean?",options:["It is a link.","It may be spelled wrong.","The word is important."],answer:1,why:"Tap or right-click the word to see ideas."},
  {q:"Which photo can you use on your poster?",options:["Any photo from a web search.","A photo with someone's name on it.","A photo you took."],answer:2,why:"Your own photo is yours to use."}],
 [{q:"Which is the best start for an email to your tutor?",options:["Hello Ms Khan,","hey","To whom it may concern,"],answer:0,why:"Hello and their name is polite and friendly."},
  {q:"You are ill and cannot go to college. Who do you tell?",options:["Only your friends.","Your tutor.","Nobody."],answer:1,why:"Your tutor needs to know where you are."}],
 [{q:"Someone asks for the code sent to your phone. What do you do?",options:["Give it if they are polite.","Give it if they say they are from the bank.","Do not give it to anyone."],answer:2,why:"Nobody needs this code. Not even your bank."},
  {q:"Someone online scares you. Who can you tell?",options:["Your tutor or the safeguarding team.","Nobody. Just delete the app.","Only the person who scared you."],answer:0,why:"They can help you. It is not your fault."}]
];

/* ================= FINAL CHECK: two sets of 14, two per module ================= */
STAGE_CONTENT.entry.quiz=[
 [ /* Set A */
  {mod:0,q:"Which of these can use AI?",options:["A map app on your phone","A paper map","A pencil"],answer:0,why:"Map apps use AI to find the quickest way (Module 1)."},
  {mod:0,q:"AI gives you a phone number. What do you do?",options:["Call it straight away.","Check it on the real website.","Ask AI if it is sure."],answer:1,why:"AI can give wrong numbers. Check them (Module 1)."},
  {mod:1,q:"Your friend says: 'Copy my work and change some words.' What do you do?",options:["Copy it.","Copy half of it.","Say no, and do your own work."],answer:2,why:"Changing some words does not make it yours (Module 2)."},
  {mod:1,q:"You do not know if you can use AI for a task. What do you do?",options:["Ask your tutor.","Use it and say nothing.","Use it a little."],answer:0,why:"Ask first. Then you know (Module 2)."},
  {mod:2,q:"A post makes you very angry. What do you do?",options:["Share it quickly.","Wait, and check it first.","Write an angry comment."],answer:1,why:"Strong feelings make us share too fast (Module 3)."},
  {mod:2,q:"Can a photo made by AI look real?",options:["No, never.","Only if it is black and white.","Yes, it can."],answer:2,why:"Ask where a photo came from (Module 3)."},
  {mod:3,q:"Where do you keep your college work?",options:["In "+P().drive,"On a piece of paper only","On a friend's phone"],answer:0,why:"You can open it anywhere, and it is safe (Module 4)."},
  {mod:3,q:"An app stops working. What do you try first?",options:["Buy a new computer.","Close the app and open it again.","Delete all your files."],answer:1,why:"Start with the quick, simple fixes (Module 4)."},
  {mod:4,q:"What helps people read your document?",options:["Everything in big letters","Very long sentences","A title and short sentences"],answer:2,why:"Short and clear is easy to read (Module 5)."},
  {mod:4,q:"What do you do before you send your work?",options:["Read it again and fix mistakes.","Make the letters smaller.","Add more pictures."],answer:0,why:"Reading it again helps you find mistakes (Module 5)."},
  {mod:5,q:"What does the subject of an email say?",options:["Your password","What the email is about","Your home address"],answer:1,why:"The person knows what it is about before they open it (Module 6)."},
  {mod:5,q:"You are angry with a friend. What do you do before you send a message?",options:["Send it fast.","Send it to the whole group.","Wait until you are calm."],answer:2,why:"You cannot take a message back (Module 6)."},
  {mod:6,q:"Which of these do you keep private?",options:["Your password","Your favourite colour","Your first name in class"],answer:0,why:"Your password is only for you (Module 7)."},
  {mod:6,q:"You get a scam text. What can you do?",options:["Reply to it.","Forward it to 7726.","Tap the link to check."],answer:1,why:"7726 is free, and it helps stop scams (Module 7)."}
 ],
 [ /* Set B */
  {mod:0,q:"What does a chatbot do?",options:["It answers questions you type or say.","It charges your phone.","It takes photos."],answer:0,why:"You ask, and it answers. But it can be wrong (Module 1)."},
  {mod:0,q:"An AI answer sounds sure. What do you do?",options:["Believe it.","Share it.","Check it in another place."],answer:2,why:"Sounding sure does not mean it is right (Module 1)."},
  {mod:1,q:"Is it OK to write your work in your language and use a tool to change it into English?",options:["Yes, always.","No. Ask your tutor what help you can have.","Yes, if the tool is free."],answer:1,why:"Then it is not your English. Your tutor can help (Module 2)."},
  {mod:1,q:"You used AI to explain a word. What do you do?",options:["Say nothing.","Delete your work.","Tell your tutor."],answer:2,why:"Being honest keeps you safe (Module 2)."},
  {mod:2,q:"A message has big letters and '!!!'. What does this often mean?",options:["Someone wants to rush you.","It is very important.","It is from the college."],answer:0,why:"Messages that rush you are often tricks (Module 3)."},
  {mod:2,q:"You are not sure if a message is true. What do you do?",options:["Share it to be safe.","Ask someone you trust.","Believe it."],answer:1,why:"Asking is a good habit (Module 3)."},
  {mod:3,q:"What is a good name for a file?",options:["new","Maths_Money_2027-01-20","1234"],answer:1,why:"It says what it is, and the date (Module 4)."},
  {mod:3,q:"You cannot find your work. What do you do?",options:["Start again.","Turn off the computer.","Search for its name in "+P().drive+"."],answer:2,why:"Search finds your files fast (Module 4)."},
  {mod:4,q:"How do you add a picture to a document?",options:["Choose Insert, then Image.","Press Delete.","Close the document."],answer:0,why:"Insert, then Image (Module 5)."},
  {mod:4,q:"What does speak to type do?",options:["It reads your email to you.","It writes the words you say.","It sends your work."],answer:1,why:"It is a good tool for practising English (Module 5)."},
  {mod:5,q:"How do you end an email to your tutor?",options:["With nothing","With 'bye!!!'","With Thank you and your name"],answer:2,why:"It is polite and clear (Module 6)."},
  {mod:5,q:"Your bus is late. What do you do?",options:["Message your tutor before class.","Say nothing.","Go home."],answer:0,why:"Your tutor knows you are coming (Module 6)."},
  {mod:6,q:"Someone says they are from your bank and asks for a code. What do you do?",options:["Give the code.","Say no, hang up and call your bank.","Give half the code."],answer:1,why:"Banks never ask for this code (Module 7)."},
  {mod:6,q:"Someone is in danger now. What number do you call?",options:["111","7726","999"],answer:2,why:"999 is for emergencies (Module 7)."}
 ]
];

/* Spread the right answers across first, second and third place. */
(function(){
  var n=0;
  function place(q){ var want=n++%3, opts=q.options.slice(), right=opts.splice(q.answer,1)[0]; opts.splice(want,0,right); q.options=opts; q.answer=want; }
  STAGE_CONTENT.entry.quickChecks.forEach(function(pair){ pair.forEach(place); });
  n=1; STAGE_CONTENT.entry.quiz[0].forEach(place);
  n=2; STAGE_CONTENT.entry.quiz[1].forEach(place);
})();

/* ================= TUTOR NOTES AND LINKS ================= */
STAGE_CONTENT.entry.dfe={
 m1:["4 Finding and evaluating information","5 Digital literacy"],
 m2:["6 Creating and editing content","21 Ethical use of technology"],
 m3:["4 Finding and evaluating information"],
 m4:["1 Using devices","2 Identifying and solving technical problems","3 Managing and storing information"],
 m5:["6 Creating and editing content","7 Multimedia integration"],
 m6:["11 Communicating"],
 m7:["17 Protecting personal information","18 Cybersecurity awareness","22 Digital wellbeing","23 Reporting and recovery"]
};
STAGE_CONTENT.entry.tutorNotes=[
 "Entry is written for learners who are new to digital skills and for ESOL learners. Sentences are short and there are no contractions. Encourage learners to use Listen on every screen, and show them 'Read this in your language' in the menu. Go through the key words together before each module.",
 "Have a real task brief to hand so learners can find what it says about AI. Talk about translators: what help is allowed on your course.",
 "Use a real message or post that went round college, if you have one, and check it together.",
 "This module needs a computer and a college login. Check every learner can log in before the lesson.",
 "Learners can use the document they made in Module 4. Show speak to type and read aloud on the computers you use.",
 "Practise writing an email to you. Learners who also do Professionalism will see more about this there.",
 "Know your safeguarding route before you teach this one. Some learners may tell you about something that has happened to them."
];
STAGE_CONTENT.entry.links=[
 [{title:"Essential digital skills standards",src:"Department for Education",url:"https://www.gov.uk/government/publications/essential-digital-skills-standards-2026"}],
 [{title:"AI use in assessments",src:"JCQ",url:"https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/"}],
 [],
 [],
 [],
 [],
 [{title:"How to report a scam",src:"GOV.UK",url:"https://www.gov.uk/report-suspicious-emails-websites-phishing"}]
];
/* "My next step": Entry learners take the course at induction, so in place of a real-world task each module
   ends with one step they choose to take from now on, or one they write themselves. */
STAGE_CONTENT.entry.nextSteps={
 m1:["I will check AI answers in another place.","I will ask a person when an AI answer looks wrong.","I will use AI to help me learn new words."],
 m2:["I will ask my tutor before I use AI for college work.","I will do my own work, in my own words.","I will say so if I used AI."],
 m3:["I will stop and check before I share a message.","I will look for news on a website I trust.","I will ask someone when I am not sure if something is true."],
 m4:["I will give my files a good name.","I will save my work in the cloud.","I will sign out of college computers."],
 m5:["I will read my work again and fix mistakes.","I will put a title at the top of my work.","I will use short, clear sentences."],
 m6:["I will read my message again before I send it.","I will start emails with Hello and end with Thank you.","I will check who a message is for before I send it."],
 m7:["I will keep my passwords and codes private.","I will tell someone if something online worries me.","I will send scam texts to 7726."]
};
/* Entry rates itself on these five areas, at the start of Module 1 and at the end. */
STAGE_CONTENT.entry.selfAreas=["AI: I can check what AI tells me","Files: I can log in, save my work and find it again",
 "Writing: I can type, check and save a short document","Messages: I can send a clear message to the right person",
 "Staying safe: I can keep private things private and spot a trick"];
STAGE_CONTENT.entry.activityNames={m1warm:"the warm-up",m1bus:"the bus time question",m1do:"the 'should you do this?' activity",
 m2friend:"the 'copy my work' question",m2do:"the 'should you do this?' activity",
 m3msg:"the 'college is closed' question",m3do:"the 'true or false?' activity",
 m4lost:"the lost work question",m4do:"the 'good habit?' activity",
 m5photo:"the poster photo question",m5do:"the 'easy to read?' activity",
 m6late:"the late bus question",m6do:"the 'kind and clear?' activity",
 m7call:"the phone call question",m7do:"the 'share or keep private?' activity",
 qc:"the two 'check your learning' questions",task:"the 'My next step' choice"};
