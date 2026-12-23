"use strict";
/* ================= LEVEL 1 =================
   One idea per screen. render.mX returns { intro, screens }.
   Screen fields: t (title), html, wire (optional), gate (optional: Next stays hidden until it returns true),
   act (optional: activity id). The player adds the introduction, key words, the review, two quick-check
   questions, the 'Do it for real' task, an optional extra and 'Module complete'. */
var STAGE_CONTENT = window.STAGE_CONTENT || {};
STAGE_CONTENT.l1 = {
 outcomes:[
  "explain in simple words how AI works, say why it gets things wrong and check one of its answers.",
  "follow the rules on AI in assessed work and say honestly how you used it.",
  "use SIFT to check a post, a picture or an AI answer before you trust it.",
  "name and organise your files, get back an old version and work through a simple fault.",
  "make a clear document that everyone can read, use pictures legally and add up figures in a spreadsheet.",
  "choose the right way to contact someone, share a document safely and look after your online presence.",
  "spot a scam, secure an account, check a purchase before you pay and get help if something goes wrong."
 ],
 keywords:{
  m1:[["Generative AI","A tool that makes new text, pictures, sound or video when you ask it to."],["Hallucination","When AI makes something up and presents it as a fact."],["Bias","Being unfair to some people or groups."],["Prompt","What you type or say to an AI tool."]],
  m2:[["Assessed work","Work that counts towards your qualification."],["Malpractice","Breaking the assessment rules."],["Acknowledge","Say openly what you used and how."],["Paraphrase","Put someone else's words into different words."]],
  m3:[["Claim","Something a person says is true."],["Source","Where information comes from."],["Misinformation","False information shared by mistake."],["Disinformation","False information shared on purpose."]],
  m4:[["Cloud storage","Online space for your files, so you can open them on any device."],["Back up","Keep a second copy somewhere else."],["Version history","A list of older copies of a document."],["Update","New software that fixes problems and closes security gaps."]],
  m5:[["Heading style","A setting that marks a line as a heading, so people and screen readers can find it."],["Alt text","A short description of a picture for people who can't see it."],["Copyright","The law that says who can use a picture, song or piece of writing."],["Formula","An instruction in a spreadsheet that does the maths for you."]],
  m6:[["Permission","What someone can do with your file: view, comment or edit."],["Digital footprint","Everything about you that people can find online."],["Channel","The way you send a message, such as email or a phone call."]],
  m7:[["Phishing","A fake message that tries to get your details or money."],["Passkey","A way to log in with your face, fingerprint or phone PIN in place of a password."],["2-step verification","A second check when you log in, like a code on your phone."],["Subscription","A payment that repeats, often every month."]]
 },
 /* The practical task that ends each module. Learners tick it and write a short record as evidence. */
 tasks:{
  m1:{title:"Check an AI answer",time:"about 5 minutes",
   steps:function(){ return ["Pick a topic you're learning about on your course.","Ask an AI tool the college allows to explain it in simple words. If you don't have one, search the web and read the AI summary at the top.","Choose one fact from the answer and check it in your notes, a textbook or a website you trust."]; },
   record:"What did you ask, what did you check, and was the AI right?",
   start:"'I asked about ... The AI said ... I checked it in ... It was right / partly right / wrong because ...'"},
  m2:{title:"Find your rules and write a statement",time:"about 6 minutes",
   steps:function(){ return ["Look at the brief for a piece of assessed work. Find what it says about AI. If it says nothing, ask your tutor.","Imagine you were allowed to use AI to make practice questions for it.","Write the statement you would hand in, using the four parts from this module."]; },
   record:"What does your brief say about AI? Then write your statement.",
   start:"'My brief says ... I used (tool) on (date) to ... I checked ... My screenshots are attached.'"},
  m3:{title:"SIFT something real",time:"about 6 minutes",
   steps:function(){ return ["Find a post, video or message that makes a surprising claim.","Go through Stop, Investigate, Find and Trace.","Decide whether you'd share it."]; },
   record:"What was the claim, what did you find out, and would you share it?",
   start:"'The claim was ... It came from ... Another source said ... I would / wouldn't share it because ...'"},
  m4:{title:"Tidy one folder",time:"about 8 minutes",
   steps:function(){ return ["Open "+P().drive+" and make a folder for one of your subjects.","Move your files into it, and rename one so it has a clear name. "+P().rename,"Find out how to get back an older version. "+P().versions]; },
   record:"What did you name your folder and file, and where did you find the version history?",
   start:"'I made a folder called ... I renamed ... to ... I found version history in ...'"},
  m5:{title:"Make one document easier to read",time:"about 8 minutes",
   steps:function(){ return ["Open a "+P().doc+" you've made for college.","Use a heading style. "+P().heading,"Add alt text. "+P().alt,"Check that any links say where they go, so 'NHS advice on sleep' and never 'click here'."]; },
   record:"What did you change, and who will it help?",
   start:"'I changed ... My alt text says ... This helps people who ...'"},
  m6:{title:"Check who can see your work",time:"about 5 minutes",
   steps:function(){ return ["Choose a document you've shared, or make a test one. "+P().share,P().restrict,"Then search your own name online, with 'Wolverhampton' after it. See what comes up."]; },
   record:"Who could open your document, what did you change, and did you find anything about you online?",
   start:"'My document could be opened by ... I changed ... When I searched my name I found ...'"},
  m7:{title:"Make one account safer",time:"about 8 minutes",
   steps:function(){ return ["Pick an important account. Your personal email is a good one, because it can reset your other passwords.","Open its security settings. Turn on a passkey if there is one. If there isn't, turn on 2-step verification.","If both are already on, check a social media account, or find one subscription you no longer use."]; },
   record:"What did you turn on or change? Don't write any passwords or codes here.",
   start:"'I checked my ... account. I turned on ... Next I will check ...'"}
 },
 /* Optional extra for learners who want more. */
 extras:{
  m1:"Ask the same question in two different ways. Did the AI give the same answer? What does that tell you?",
  m2:"A friend says using AI for the plan doesn't count. Explain to them, in two or three sentences, why it does.",
  m3:"Find a false claim about your sector. How would you put it right without spreading it further?",
  m4:"Find one accessibility setting on your phone or computer that you've never used. Try it for a day. Was it useful?",
  m5:"Make a small spreadsheet of what you spend in a week. Use a formula for the total and add a chart.",
  m6:"Write three rules for a group chat on your course. Think about who gets upset, and what should stay out of it.",
  m7:"Ask an AI tool to summarise the terms of an app you use, then read the part about your data yourself. What did the summary miss?"
 },
 pledges:[
  "I will check an AI answer before I use it.",
  "I will ask my tutor before I use AI in assessed work.",
  "I will say when I've used AI, and keep my screenshots.",
  "I will stop and check before I share a post.",
  "I will give my files clear names and keep them in the cloud.",
  "I will install updates when my device asks me to.",
  "I will use headings and alt text in my documents.",
  "I will check who can open a file before I share it.",
  "I will keep other people's details out of AI tools and posts.",
  "I will turn on a passkey or 2-step verification for my main accounts.",
  "I will go to the real website or app and never use the link in a message.",
  "I will have some time away from my screen every day."
 ]
};

/* ---------- small picture-like examples used on the screens ---------- */
/* A set of short points, all on one screen. Each point keeps its own audio clip, and they play in order. */
function points(kicker, list){
  return [{t:kicker, points:list.map(function(p){ return p[0]; }),
    html:"<div class='points'>"+list.map(function(p,i){
      return "<div class='point'><span class='point-k'>"+(i+1)+"</span><div><h3 class='point-h'>"+esc(p[0])+"</h3>"
        +"<p class='point-text'>"+p[1]+"</p></div></div>"; }).join("")+"</div>",
    clips:function(){
      var m=MODULES[state.current].id, pre=STAGE_CLIP_PREFIX(), out=[];
      list.forEach(function(p){ var c=pre+m+"-"+slug(p[0]); out.push(c); if(NARRATION_FILES.indexOf(c+"-picture")>=0) out.push(c+"-picture"); });
      return out;
    }}];
}
function one(t, html, extra){ var s={t:t, html:html}; if(extra) Object.keys(extra).forEach(function(k){ s[k]=extra[k]; }); return s; }
function para(){ return Array.prototype.map.call(arguments,function(x){ return "<p class='point-text'>"+x+"</p>"; }).join(""); }
function classifyScreen(t, id, intro, items, moduleId, labels){
  items=mixItems(items);
  return {t:t, act:id, html:classifyActivity(id,intro,items),
    wire:function(){ wireClassify(id,items,moduleId,labels); },
    gate:function(){ return Object.keys(state.picks[id]||{}).length>=items.length; }};
}
function scenarioScreen(t, id, situation, options, moduleId){
  options=orderScenario(id, options);
  return {t:t, act:id, html:scenarioActivity(id,situation,options),
    wire:function(){ wireScenario(id,options,moduleId); },
    gate:function(){ return typeof state.picks[id]==="number"; }};
}
function phoneMsg(from, text){ return "<div class='mock-phone'><div class='mock-from'>"+from+"</div><div class='mock-bubble'>"+text+"</div></div>"; }
function fileList(title, files, cls){ return "<div class='mock-files "+cls+"'><b>"+title+"</b><ul>"+files.map(function(f){ return "<li>"+esc(f)+"</li>"; }).join("")+"</ul></div>"; }
var LAB_TF={yes:"True",no:"False",yesNote:"True.",noNote:"False.",item:"Statement"};
var LAB_SRC={yes:"Good place to start",no:"Check it first",yesNote:"A good place to start.",noNote:"Check it first.",item:"Source"};

(function(){
var R = STAGE_CONTENT.l1.render = {};

/* ---- Module 1 ---- */
R.m1=function(){
  var s=sector();
  var warm=[
   {text:"Everything you see online has been checked by someone.",pro:false,why:"Anyone can post almost anything. It's up to you to check."},
   {text:"You should keep your passwords private, even from friends.",pro:true,why:"Anything done with your login looks like it was done by you."},
   {text:"If a message says 'act now or lose your account', it's safest to be quick.",pro:false,why:"Scammers rush you so you don't stop to think."},
   {text:"A file saved only on one laptop is gone if the laptop breaks.",pro:true,why:"That's why this course shows you how to use cloud storage."},
   {text:"Your phone may already use AI, even if you've never opened a chatbot.",pro:true,why:"Suggested words, photo search and face unlock can all use it."}
  ];
  var ref=[
   {text:"Use it anyway. It has a name, a year and a page number.",best:false,why:"AI can make up references that look real. If nobody can find it, you can't use it."},
   {text:"Ask the AI if it's sure, and use it if it says yes.",best:false,why:"It may say yes and still be wrong. You need to check somewhere else."},
   {text:"Leave it out, and find a real source you can open and read.",best:true,why:"If you can't find it, don't use it."}
  ];
  var uses=[
   {text:"Asking AI to explain a hard topic in simpler words, then checking it in your notes.",pro:true,why:"You're using it to understand, and you're checking it."},
   {text:"Following AI advice on a medicine without asking anyone.",pro:false,why:"If it's wrong, someone could be hurt. Ask a pharmacist or call 111."},
   {text:"Asking AI to make ten practice questions before a test.",pro:true,why:"It's good practice. Check the answers it gives you, too."},
   {text:"Typing a customer's name and address into a free chatbot.",pro:false,why:"You don't know where that information goes. Keep people's details out."},
   {text:"Reading what AI suggests, then deciding for yourself.",pro:true,why:"That's the habit to build. You make the decision."}
  ];
  moduleRequirements.m1=[{id:"m1warm",count:warm.length},{id:"m1ref",count:1},{id:"m1uses",count:uses.length}];
  return {
   intro:"You probably use AI most days, even if you've never opened a chatbot. When you know how it works, it's easier to spot when it's wrong.",
   screens:[].concat(
    [classifyScreen("Warm-up: true or false?","m1warm","Five quick ones to see what you already know. It isn't marked.",warm,"m1",LAB_TF),
     one("Rate yourself","<p>Be honest. You'll do this again at the end to see what's changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     one("Where you meet AI","<ul class='check-visual'><li>Summaries at the top of a web search</li><li>Suggested words when you type</li><li>Videos picked for you</li><li>Photo filters and edits</li><li>Chatbots and help windows</li></ul>"),
     one("How a chatbot answers you",flowDiagram("Three steps","",[["It learns","It's trained on a huge amount of writing and pictures."],["It predicts","It works out which words are likely to come next."],["It sounds sure","The answer reads well, whether it's right or wrong."]])),
     one("Sounding right is easy",figure("assets/images/ai-robot.webp","A robot head whose speech bubble breaks up into question marks","AI doesn't check facts the way a person would. A smooth answer can still be wrong."))],
    points("What goes wrong",[
     ["It makes things up","AI can invent a fact, a quote or a book that doesn't exist. This is called a hallucination."],
     ["It can be out of date","Rules, prices and phone numbers change. The AI may have learned the old ones."],
     ["It can be unfair","AI learns from things people have written, so it can repeat unfair ideas about some groups of people. This is called bias."]]),
    [one(secT("In "),sectorBox("<p>"+esc(s.aiSlip)+"</p>",true)),
     scenarioScreen("Your call: the missing book","m1ref","AI gives you a perfect quote for your work: 'Smith, 2024, page 12'. You search for the book and can't find it anywhere. What do you do?",ref,"m1"),
     classifyScreen("Try it: good use of AI?","m1uses","Would you do this? Tap your answer.",uses,"m1"),
     one("Who's responsible?",leadPic("assets/images/who-decides.webp","A learner at a laptop with a pen in her hand, thinking carefully about a suggestion that has popped up from the AI")+para("AI can help you, but whatever you hand in, send or act on is your responsibility.","'The AI told me' won't be accepted as a reason at college or at work."))])
  };
};

/* ---- Module 2 ---- */
R.m2=function(){
  var s=sector();
  var items=[
   {text:"Asking your tutor if AI is allowed before you start.",pro:true,why:"Ask first and you'll never have to worry about it afterwards."},
   {text:"Getting AI to write a paragraph, then changing some of the words.",pro:false,why:"The ideas still aren't yours. The rules count this as misuse."},
   {text:"Keeping your notes and early drafts.",pro:true,why:"They show how your work grew, so they help prove it's yours."},
   {text:"Using a grammar tool on assessed work and not mentioning it.",pro:false,why:"You need to say when you've used AI for spelling and grammar."},
   {text:"Taking a screenshot of what you asked and what the AI said.",pro:true,why:"You may need to hand these in with your work."},
   {text:"Writing in your first language and using a translator to turn it into English to hand in.",pro:false,why:"This is on the list of misuse. If English isn't your first language, ask your tutor what help you can have."}
  ];
  var plan=[
   {text:"They're right. A plan isn't part of the finished work.",best:false,why:"The rules say you must mention AI used for planning or structure."},
   {text:"They should say they used it, and check that the brief allows it.",best:true,why:"Planning counts. They need permission first, and then they need to say so."},
   {text:"They should delete the plan so nobody knows.",best:false,why:"Hiding it makes things worse. Being open protects them."}
  ];
  moduleRequirements.m2=[{id:"m2do",count:items.length},{id:"m2plan",count:1}];
  return {
   intro:"AI can help you learn. In work that counts towards your qualification there are strict rules, and breaking them can cost you the qualification.",
   screens:[
    one("The main rule",para("Assessed work has to be your own, in your own words, showing what you know and can do.")),
    one("Check before you use it","<p class='point-text'>AI might be fine for one task and banned in the next. Look in this order:</p><ol class='big-list'><li>The brief for the task</li><li>Your tutor</li><li>"+(COURSE_CONFIG.aiPolicyUrl?"<a href='"+esc(COURSE_CONFIG.aiPolicyUrl)+"' target='_blank' rel='noopener noreferrer'>The college's AI rules</a>":"The college's AI rules")+"</li></ol><p class='muted'>If they don't match, follow the stricter one and ask your tutor.</p>"),
    one("Green, amber or red?",leadPic("assets/images/traffic-lights.webp","A traffic light with green, amber and red lights shining on a pile of coursework and a laptop")+"<div class='lights'><div class='light go'><b>Green: usually fine</b><p>AI explains a topic or makes practice questions, and you write your own notes.</p></div><div class='light ask'><b>Amber: ask first</b><p>AI helps you plan, or improves words you've written.</p></div><div class='light stop'><b>Red: don't</b><p>AI writes work you hand in as yours.</p></div></div>"),
    one("Listen: Maya's deadline",audioCard("Listen","Is Maya breaking the rules?","About 50 seconds. Decide before you hear the answer.","assets/audio/mayas-deadline.mp3","Audio: Maya rewrites coursework that AI wrote for her",
     "<p>Listen and decide. Maya has a coursework deadline tomorrow. She asks an AI tool to write her analysis section, then rewrites every sentence in her own words and submits it. She does not mention the AI. A friend says this is fine, because no sentences match the original. Pause and decide: is this acceptable, risky, or unacceptable?</p><p>Here is the answer. It is unacceptable. Under JCQ guidance, copying or paraphrasing AI content is AI misuse, because the work is not Maya's own independent work. Changing the words does not create her own analysis. If Maya was unsure, the safe move was to ask her tutor before using AI at all.</p>")),
    one("Who makes these rules?",para("JCQ is the group that sets rules for many exams and coursework in the UK. Your awarding body may have rules of its own as well.")+"<p class='source'>Your tutor should give you JCQ's 'Information for Candidates: AI' before you start coursework. <a href='https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/' target='_blank' rel='noopener noreferrer'>Read the JCQ guidance</a>, revised November 2026.</p>"),
    one("What can happen",para("Misusing AI is called malpractice. You could lose marks or be disqualified, and you could be stopped from taking qualifications for years.","If you've already done something you're worried about, tell your tutor before you hand it in.")),
    one("If AI is allowed, say so",flowDiagram("Four things to include","",[["Name it","Which tool you used."],["Date it","The day you used it."],["Explain it","What you used it for."],["Prove it","Screenshots of what you asked and what it said."]])+"<p class='muted'>If AI changed something you wrote, keep your original too.</p>"),
    one("What it looks like",leadPic("assets/images/drafts-path.webp","A learner walking past his notes, his first draft, his second draft and his finished work, showing how the work grew")+"<div class='email-card'>I used Gemini on 14 January 2027 to make practice questions about health and safety. I checked the answers in my course handbook. None of the AI's words are in this work. My screenshots are attached.</div><p class='muted'>Saying you used AI doesn't earn marks for the AI's words. You're only marked on what you did.</p>"),
    one("Keep people out of it",sectorBox("<p>Never put this into an AI tool: "+esc(s.data)+".</p>")+"<p class='point-text'>You can ask your question without it. Leave out names and anything that shows who the person is.</p>"),
    scenarioScreen("Your call: 'it was only the plan'","m2plan","A friend used AI to plan their coursework. They say they don't need to mention it because they wrote every word. What do you tell them?",plan,"m2"),
    classifyScreen("Try it: honest or not?","m2do","Should you do this in assessed work? Tap your answer.",items,"m2")
   ]
  };
};

/* ---- Module 3 ---- */
R.m3=function(){
  var s=sector();
  var src=[
   {kind:"NHS website",text:"Named team, date it was last reviewed, links to more advice.",pro:true,why:"It's official, dated and easy to check."},
   {kind:"AI summary at the top of a search",text:"Three neat sentences and no author.",pro:false,why:"It could be right. Open the websites it used and read them yourself."},
   {kind:"Shared post",text:"'My cousin works there and says it's true. Share before they delete it!' No name, no date.",pro:false,why:"There's no source, and it's rushing you to share."},
   {kind:"Company's own page",text:"'Voted the UK's best!' It doesn't say who voted.",pro:false,why:"They're selling something. Look for reviews somewhere else."},
   {kind:"Local news report",text:"Reporter's name, today's date, a quote from the council.",pro:true,why:"You can see who wrote it and when, and check it with the council."}
  ];
  var claim=[
   {text:"Share it and ask if anyone knows whether it's true.",best:false,why:"Now more people have seen it, and some will believe it."},
   {text:"Leave the post and see what "+s.source+" can tell you.",best:true,why:"Going to a better source is quicker than arguing about the first one."},
   {text:"Read the comments to see if people agree.",best:false,why:"Lots of people agreeing doesn't make something true."}
  ];
  moduleRequirements.m3=[{id:"m3src",count:src.length},{id:"m3claim",count:1}];
  return {
   intro:"False stories spread fast because they surprise us or make us angry. Four quick checks will catch most of them.",
   screens:[].concat(
    [one("Before you believe it",figure("assets/images/compare-sources.webp","A magnifying glass over a dramatic photo on a phone, with other websites open beside it to compare","Look at more than one place before you trust or share something.")),
     one("SIFT","<p class='point-text'>Four things to do when you see a claim:</p><ol class='big-list'><li>Stop</li><li>Investigate the source</li><li>Find better coverage</li><li>Trace it back</li></ol><p class='source'>SIFT was created by Mike Caulfield.</p>")],
    points("SIFT",[
     ["Stop","How does it make you feel? If you're shocked or angry, wait. That's when people share things they shouldn't."],
     ["Investigate the source","Who posted it? Look them up in a new tab. A smart-looking page is easy to fake."],
     ["Find better coverage","Is anyone you trust saying the same thing? Try the news, the NHS or the organisation's own site."],
     ["Trace it back","Find where it started. Photos and quotes often get reused with a new story attached."]]),
    [one("Listen: SIFT in action",audioCard("Listen","'College bans all phones'","About 45 seconds.","assets/audio/sift-example.mp3","Audio: using SIFT on a false claim that college has banned phones",
      "<p>Here is SIFT in action. A post claims: college bans all phones from Monday, share now. First, stop. The post urges you to share quickly, and that urgency is a warning sign. Second, investigate the source. The account is not an official college account. Third, find better coverage. Check the college website and notices, and ask your tutor. Nothing official mentions a ban. Fourth, trace it to the original. The photo comes from an old news story about a different college. Verdict: the claim is not verified, so do not share it. Stop, investigate, find better coverage, trace.</p>")),
     classifyScreen("Try it: which would you trust?","m3src","You're looking for facts. Is this a good place to start, or does it need checking first?",src,"m3",LAB_SRC),
     one("Search better","<ul class='check-visual'><li>Use exact words: 'bus pass age 16 West Midlands'</li><li>Filter for the last year if things change</li><li>Scroll past the adverts</li><li>Open two results and compare them</li></ul>"),
     one("Pictures and video",leadPic("assets/images/fake-photo.webp","A magnifying glass over a photo of a woman waving on a phone, with circles marking the places to check: her hand, her earrings, which don't match, and the background")+para("AI can make photos, voices and videos of things that never happened. Real photos get reused too.","Try a reverse image search, such as Google Lens. It shows where else the picture has been used.")),
     one("What about AI detectors?",para("Tools that claim to spot AI writing or pictures often get it wrong. Use the result as a clue, and still do your own checks.")),
     scenarioScreen("Your call: a claim in your sector","m3claim","You see this post: '"+esc(s.claim)+".' It has thousands of likes. What do you do first?",claim,"m3")])
  };
};

/* ---- Module 4 ---- */
R.m4=function(){
  var s=sector();
  var app=[
   {text:"Uninstall everything and start again.",best:false,why:"That takes ages and you might lose work. Try the small things first."},
   {text:"Close the app, open it again and check your internet connection.",best:true,why:"Start with the quick fixes. They solve most problems."},
   {text:"Email your tutor to say your computer is broken.",best:false,why:"Try the quick fixes first. If they don't work, tell your tutor what you tried."}
  ];
  var items=[
   {text:"Saving all your coursework on one USB stick.",pro:false,why:"If you lose the stick, you lose everything."},
   {text:"Installing an update when your phone asks.",pro:true,why:"Updates close gaps that criminals use."},
   {text:"Calling a file 'final final NEW'.",pro:false,why:"In a month you won't know what it is. Use the subject, the task and the date."},
   {text:"Downloading an app from the official app store.",pro:true,why:"It's checked, so it's safer than a link you've been sent."},
   {text:"Staying logged in on a shared college computer.",pro:false,why:"The next person could open your files. Always sign out."},
   {text:"Copying the exact words of an error message into a search.",pro:true,why:"Someone else has probably had the same problem and fixed it."}
  ];
  moduleRequirements.m4=[{id:"m4app",count:1},{id:"m4do",count:items.length}];
  return {
   intro:"Everyone loses a file at some point. A few habits mean you can always get it back.",
   screens:[
    one("Which would you find in a hurry?","<div class='mock-pair'>"+fileList("Hard to find",["Document1","final","final2","asdf","new final USE THIS"],"bad")+fileList("Easy to find",[s.file,"English_BookReview_2027-01-20","Maths_Percentages_2027-01-22"],"good")+"</div>"),
    one("Name it clearly","<div class='point'><p class='point-text'>Use the subject, the task and the date.</p></div><div class='email-card'>"+esc(s.file)+"</div><p class='muted'>If you put the year first in the date, your files sort themselves into order.</p>"),
    one("Use folders",para("Make one folder for each subject. When you save something, put it in the right folder straight away.")),
    one("Keep it in the cloud",leadPic("assets/images/cloud-sync.webp","Files moving up from a laptop into the cloud and down onto a phone")+para("Save your work in "+esc(P().drive)+". You can open it at college, at home or on your phone, and it's safe if your device breaks.","For anything you can't afford to lose, keep a second copy somewhere else.")),
    one("Get it back",para("If you delete the wrong paragraph, you can go back to an older version.")+"<div class='tip'><p style='margin:0 0 8px'>"+esc(P().versions)+"</p><p style='margin:0'>"+esc(P().bin)+"</p></div>"),
    one("Say yes to updates",para("Updates fix bugs and close security gaps. Let your phone and laptop install them, overnight if that's easier.")),
    one("Make it work for you","<p class='point-text'>Every phone and computer has settings that make it easier to use:</p><ul class='check-visual'><li>Bigger text</li><li>Dark mode</li><li>Read aloud</li><li>Live captions</li><li>Speak to type</li></ul>"),
    one("When something breaks",leadPic("assets/images/frozen-laptop.webp","A learner calmly restarting a laptop that has frozen, with a cup of tea beside him")+flowDiagram("Try these in order","",[["Check","Is it plugged in? Is the Wi-Fi on? Are you in the right account?"],["Restart","Close the app and open it. Then restart the device."],["Search","Type in the exact error message."],["Ask","Tell IT or your tutor what you've tried."]])),
    scenarioScreen("Your call: ten minutes to go","m4app","Your work is due in ten minutes and the app has frozen. What do you try first?",app,"m4"),
    one(secT("In "),sectorBox("<p>You'll need these habits for "+esc(s.job)+".</p>",true)),
    one("Learn something new",para("There's a short video for almost anything you want to do on a computer. The help pages from the company that made the app are the most up to date.","If you ask an AI tool how to do it and the buttons don't match, its answer may be out of date.")),
    classifyScreen("Try it: good habit?","m4do","Should you do this? Tap your answer.",items,"m4")
   ]
  };
};

/* ---- Module 5 ---- */
R.m5=function(){
  var s=sector();
  var pic=[
   {text:"Use it. If it's online, it's free.",best:false,why:"Most pictures online belong to someone, even when they're easy to copy."},
   {text:"Crop out the watermark so it looks clean.",best:false,why:"The picture still belongs to someone, and now you've hidden that."},
   {text:"Look for one you're allowed to use, and say who made it.",best:true,why:"Look for a Creative Commons licence or use your own photo. Give credit if the licence asks for it."}
  ];
  var sum=[
   {text:"=SUM(B2:B5)",best:true,why:"It adds everything from B2 down to B5, and updates if a number changes."},
   {text:"12.50 + 8 + 4.75 + 20",best:false,why:"Without an equals sign, the spreadsheet treats this as words."},
   {text:"Work it out on your phone and type in 45.25.",best:false,why:"It's right today. If a price changes, your total will be wrong and you may not notice."}
  ];
  var items=[
   {text:"Making a title by using the heading style.",pro:true,why:"People can jump to it, and screen readers can find it."},
   {text:"Using red text as the only way to show what's important.",pro:false,why:"Some people can't see the difference. Use words as well."},
   {text:"Writing a link as 'click here'.",pro:false,why:"It doesn't say where the link goes. Write 'NHS sleep advice' or similar."},
   {text:"Describing a chart in its alt text.",pro:true,why:"Someone who can't see the chart still gets the information."},
   {text:"Accepting every change a writing tool suggests.",pro:false,why:"Some change your meaning. Read each one and decide."}
  ];
  moduleRequirements.m5=[{id:"m5pic",count:1},{id:"m5sum",count:1},{id:"m5do",count:items.length}];
  return {
   intro:"People decide in seconds whether to read something. This module is about making documents, pictures and spreadsheets that people can use.",
   screens:[
    one("Which would you read?","<div class='mock-pair'><div class='mock-doc bad'><p>FIRE SAFETY if you hear the alarm leave by the nearest exit dont use the lift dont stop to get your bag go to the car park and wait for your tutor to check your name dont go back in until you are told</p></div><div class='mock-doc good'><h3 class='mock-h'>If you hear the fire alarm</h3><ol><li>Leave by the nearest exit.</li><li>Don't use the lift or stop for your bag.</li><li>Go to the car park.</li><li>Wait for your tutor to check your name.</li></ol></div></div>"),
    one("Start with your reader",leadPic("assets/images/readers.webp","Four different people reading the same thing: one listening with a screen reader, one on a tablet, one on a phone in a wheelchair, and one on paper")+para("Before you type, ask who will read it and what they need to do.","A poster for customers needs a few big words. Notes for your tutor need more detail.")),
    one("Use headings and lists",para("Use the heading style for titles, and don't just make the text bigger. Use a numbered list for steps and bullets for anything else.")),
    one("Make it work for everyone","<ul class='check-visual'><li>Dark text on a light background</li><li>Short sentences</li><li>Alt text on pictures</li><li>Links that say where they go</li><li>Captions on video</li></ul>"),
    one("Use pictures that help",para("Pick a picture that explains something. Drag it from the corner so it doesn't stretch.","If you edit a photo, don't change what it shows. A before-and-after picture has to be real.")),
    scenarioScreen("Your call: the perfect photo","m5pic","You find a great photo online for a poster. It has a photographer's name across it. What do you do?",pic,"m5"),
    one("Finding pictures you can use","<div class='tip'><p style='margin:0'>In Google Images, choose Tools, then Usage rights, then Creative Commons licences. Open the page the picture came from to check what you have to do.</p></div>"),
    one("What about AI pictures?",para("Say when a picture was made by AI. Don't use one to show something that's meant to be real, like your own practical work.")),
    one("Let a spreadsheet do the maths","<div class='mock-sheet'><table><caption class='sr'>A small spreadsheet of costs</caption><tr><th><span class='sr'>Row</span></th><th>A</th><th>B</th></tr><tr><th>1</th><td><b>Item</b></td><td><b>Cost (£)</b></td></tr><tr><th>2</th><td>Gloves</td><td>12.50</td></tr><tr><th>3</th><td>Notebook</td><td>8.00</td></tr><tr><th>4</th><td>Pens</td><td>4.75</td></tr><tr><th>5</th><td>Bus fares</td><td>20.00</td></tr><tr><th>6</th><td>Total</td><td class='hl'>?</td></tr></table></div><p>Each row is one thing. Each column is one kind of information. A formula starts with an equals sign.</p>"),
    scenarioScreen("Your call: the total","m5sum","You want the total cost in box B6, so it updates if a price changes. What do you type?",sum,"m5"),
    one("When to use a chart",leadPic("assets/images/table-to-chart.webp","A messy table of scribbles turning into a clear bar chart")+para("A bar chart is good for comparing things. A line chart shows how something changes over time.","Give it a title that says what it shows, such as 'Bus fares cost the most'.")),
    one(secT("In "),sectorBox("<p>Clear documents matter when you're "+esc(s.job)+".</p>",true)),
    classifyScreen("Try it: can everyone use it?","m5do","Should you do this? Tap your answer.",items,"m5")
   ]
  };
};

/* ---- Module 6 ---- */
R.m6=function(){
  var s=sector();
  var chan=[
   {text:"Post it in the class group chat.",best:false,why:"Everyone would see it, and your tutor might not."},
   {text:"Send them a message on Instagram.",best:false,why:"Keep college and personal accounts separate. Staff shouldn't be on your personal social media."},
   {text:"Send an email from your college account.",best:true,why:"It's private and it goes to the right person, and you both have a record."}
  ];
  var link=[
   {text:"Nothing. Only people with the link can open it, so it's private.",best:false,why:"Links get passed on. You can't tell who has it."},
   {text:"Anyone who gets the link can change or delete the work.",best:true,why:"Share with named people, and choose view, comment or edit for each one."},
   {text:"The document will run slowly for the group.",best:false,why:"Speed isn't the problem. Strangers could change your work."}
  ];
  var items=[
   {text:"Checking what's behind you before you join a video call.",pro:true,why:"People can see the whole room, including things you'd rather keep private."},
   {text:"Posting a photo of a classmate without asking.",pro:false,why:"It's their face, so ask first and take no for an answer."},
   {text:"Letting your phone's suggested reply go without reading it.",pro:false,why:"It might say something you don't mean. It goes out in your name."},
   {text:"Adding a comment on a shared document and leaving the other person's words alone.",pro:true,why:"They can see your idea and decide what to do with it."},
   {text:"Sharing a screenshot of a private chat because it's funny.",pro:false,why:"The other person trusted you. It can also be bullying."}
  ];
  moduleRequirements.m6=[{id:"m6chan",count:1},{id:"m6link",count:1},{id:"m6do",count:items.length}];
  return {
   intro:"The Professionalism course looks at what to say. This module is about where you say it, who can see it and how long it lasts.",
   screens:[].concat(
    [one("Pick the right channel","<dl class='chan'><div><dt>Phone call</dt><dd>It's urgent, or you're running late.</dd></div><div><dt>Email</dt><dd>You need a record, or there's a file to send.</dd></div><div><dt>Chat</dt><dd>It's a quick question for your group.</dd></div><div><dt>Video call</dt><dd>You need to talk something through and can't meet.</dd></div></dl>"),
     scenarioScreen("Your call: something private","m6chan","You've had a problem at home and your work will be late. How do you tell your tutor?",chan,"m6"),
     one("Keep people's details out",sectorBox("<p>Keep this out of chats and posts: "+esc(s.data)+".</p>")+"<p class='point-text'>Someone in the chat can take a screenshot, and you can't get it back.</p>"),
     one("Joining a video call",leadPic("assets/images/video-call.webp","A learner in headphones waving at classmates on a video call, with a tidy background behind him")+"<ul class='check-visual'><li>Test your camera and microphone</li><li>Mute when you're not talking</li><li>Check what's behind you</li><li>Turn on captions if they help</li></ul>")],
    points("Sharing a document",[
     ["Can view","They can read it and can't change anything. Use this for most people."],
     ["Can comment","They can leave notes for you. Use this when you want feedback."],
     ["Can edit","They can change or delete anything. Use this for people you're working with."]]),
    [scenarioScreen("Your call: anyone with the link","m6link","Your group's document is set to 'Anyone with the link can edit'. What could go wrong?",link,"m6"),
     one("Working on it together",para("Use comments to suggest changes, and don't write over someone else's work without asking.","If something goes missing, version history shows who changed what.")),
     one("Your digital footprint",figure("assets/images/footprint.webp","A learner walking along a path, leaving a trail of photos, messages, locations and shopping behind them","Your posts, tags, comments and locations all leave a trail. So do things other people post about you.")),
     one("Deleted doesn't mean gone",para("Someone may have saved it before you deleted it. Old posts can turn up in searches and in AI answers years later.","Employers do look, so it's worth hiding or removing old posts you wouldn't want them to see.")),
     one("Make it a good one",para("Your footprint can help you. A photo of your best practical work or a short post about something you've learned gives employers something good to find.")),
     classifyScreen("Try it: would you do this?","m6do","Should you do this? Tap your answer.",items,"m6")])
  };
};

/* ---- Module 7 ---- */
R.m7=function(){
  var s=sector();
  var bank=[
   {text:"Tap the link and log in quickly before the account closes.",best:false,why:"The link goes to a fake page that steals your details."},
   {text:"Reply and ask if it's real.",best:false,why:"A scammer will just say yes, and now they know your number works."},
   {text:"Leave the message, open your real banking app and look there.",best:true,why:"If there's a problem, you'll see it in your app. You can also call 159 to reach most UK banks safely."}
  ];
  var buy=[
   {text:"Pay by bank transfer, because the seller says it's quicker.",best:false,why:"It's very hard to get the money back. Scammers ask for bank transfers for that reason."},
   {text:"Look up the shop somewhere else and check the price against other sites.",best:true,why:"If the price is far too low and nobody has heard of the shop, walk away."},
   {text:"Buy it now, because there are only two left.",best:false,why:"The countdown is there to stop you thinking."}
  ];
  var items=[
   {text:"Using the same password for your email and your games.",pro:false,why:"If one gets stolen, they can get into both."},
   {text:"Putting a renewal date in your calendar when you start a free trial.",pro:true,why:"Free trials often turn into monthly payments."},
   {text:"Giving a code from your phone to someone who says they're from your bank.",pro:false,why:"Banks never ask for it. That code lets the caller into your account."},
   {text:"Saving a photo of a receipt in a folder.",pro:true,why:"You'll need it if you want to take something back."},
   {text:"Scanning a QR code stuck over another one on a parking machine.",pro:false,why:"It could be a fake that takes your card details. Use the official app or website."}
  ];
  moduleRequirements.m7=[{id:"m7bank",count:1},{id:"m7buy",count:1},{id:"m7do",count:items.length}];
  return {
   intro:"Anyone can be tricked online, including people who are good with computers. This module helps you spot it, stop it and get help.",
   screens:[
    one("What's wrong with this message?",leadPic("assets/images/scam-text.webp","A phone showing a suspicious text, with warning signs pointing to the sender, the rush and the link, and a hand that hasn't tapped it")+phoneMsg("+44 7700 900123","YourBank: Unusual payment of £489.99. If this was NOT you, cancel now or your account will be CLOSED: yourbank-secure-login.example")+"<ul class='check-visual warnlist'><li>It's rushing you</li><li>It's trying to scare you</li><li>There's a link to log in</li><li>It's from an ordinary mobile number</li></ul><p class='muted'>AI helps scammers write good English, so don't rely on spelling mistakes.</p>"),
    scenarioScreen("Your call: the bank message","m7bank","That message arrives on your phone and you do have an account with that bank. What do you do?",bank,"m7"),
    one("Report it","<dl class='chan'><div><dt>Scam text</dt><dd>Forward it to 7726. It's free.</dd></div><div><dt>Scam email</dt><dd>Forward it to report@phishing.gov.uk.</dd></div><div><dt>College account</dt><dd>Tell IT straight away.</dd></div></dl>"),
    one("If you've lost money","<div class='tip'><b>Act fast:</b><ol><li>Call your bank. The number is on your card, or dial 159.</li><li>Report it at reportfraud.police.uk or on 0300 123 2040.</li><li>Tell someone you trust. It happens to a lot of people and it isn't your fault.</li></ol></div>"),
    one("Before you buy","<ul class='check-visual'><li>Look up the shop on another website</li><li>Check the full price, with delivery</li><li>Find out how to return it</li><li>Pay by card or a payment service you know</li></ul>"),
    scenarioScreen("Your call: half-price trainers","m7buy","A website you've never heard of has trainers at a quarter of the normal price, and a clock counting down. What do you do?",buy,"m7"),
    one("Free trials and small print",para("Before you tap 'I agree', find out what it costs after the trial, when it renews and how to cancel.","An AI tool can shorten the terms for you. It may miss something, so read the parts about money yourself.")),
    one("Log in more safely","<p class='point-text'>Use the best one the site offers:</p><ol class='big-list'><li>A passkey</li><li>A strong password and 2-step verification</li></ol><p>A passkey uses your face, fingerprint or phone PIN, so there's no password to steal. If you need a password, put three random words together and use a different one for each account.</p><p class='source'>This follows <a href='https://www.ncsc.gov.uk/information/passkeys-what-you-need-to-know' target='_blank' rel='noopener noreferrer'>National Cyber Security Centre advice</a>.</p>"),
    one("Who can see you?",para("Check your privacy settings on each app. Choose who sees your posts, and turn off location for apps that don't need it.")),
    one(secT("At work in "),sectorBox("<p>The same care applies to information you use at work, such as "+esc(s.data)+". Lock the screen when you walk away.</p>",true)),
    one("Look after yourself",leadPic("assets/images/phone-down.webp","A learner relaxing on a sofa with a warm drink, watching the sunset, with her phone face down on the table beside her")+para("Apps are designed to keep you scrolling. If you're sleeping badly, or you feel worse after being online, change something.")+"<ul class='check-visual'><li>Turn off notifications you don't need</li><li>Put your phone away before bed</li><li>Set a time limit for an app</li></ul>"),
    one("If something upsets you",para("If someone threatens you, bullies you or sends you something harmful, don't reply and don't pass it on. Block them, report it in the app and tell your tutor or the college safeguarding team.")+"<div class='tip'><p style='margin:0'>If it's a sexual picture of someone under 18, don't save it or send it to anyone, even to show what happened. Tell the safeguarding team and they'll know what to do. If anyone is in danger now, call 999.</p></div>"),
    classifyScreen("Try it: safe or not?","m7do","Should you do this? Tap your answer.",items,"m7")
   ]
  };
};
})();

/* ================= END-OF-MODULE REVIEW ================= */
STAGE_CONTENT.l1.summary=function(id,s){
 return {
  m1:["AI predicts likely words. It doesn't check whether they're true.","It can make things up, be out of date or be unfair to some people.","If you can't find a source, don't use it.","Whatever you hand in or act on is your responsibility."],
  m2:["Assessed work has to be your own.","Check the brief and ask your tutor before you use AI.","Changing the words of something AI wrote doesn't make it yours.","If AI is allowed, name the tool, give the date, explain how you used it and keep screenshots.","Keep "+s.data+" out of AI tools."],
  m3:["SIFT: Stop, Investigate the source, Find better coverage, Trace it back.","If something shocks you or tells you to share it quickly, wait.","Likes and comments don't make something true.","AI summaries and pictures need checking too."],
  m4:["Name files with the subject, the task and the date.","Save your work in "+P().drive+", and keep a second copy of anything important.","Version history can bring back older work.","When something breaks: check, restart, search, then ask."],
  m5:["Think about who will read it before you start.","Use heading styles, short sentences, alt text and clear links.","Only use pictures you're allowed to use, and give credit.","Start a formula with an equals sign and let the spreadsheet do the maths."],
  m6:["Use a call for something urgent, and email when you need a record.","Share files with named people and choose view, comment or edit.","Keep "+s.data+" out of chats and posts.","Posts can last for years, even after you delete them."],
  m7:["If a message rushes or scares you, leave it and go to the real app or website.","Forward scam texts to 7726 and scam emails to report@phishing.gov.uk.","If you lose money, call your bank first.","Use a passkey where you can. Everywhere else, use a different password for each account and 2-step verification.","If something online upsets you, tell your tutor or the safeguarding team."]
 }[id]||[];
};

/* ================= QUICK CHECKS (two per module) ================= */
STAGE_CONTENT.l1.quickChecks=[
 [{q:"Why can an AI answer sound sure and still be wrong?",options:["It predicts likely words and doesn't check they're true","It only gets things wrong when it's offline","It copies one website, which might be old"],answer:0,why:"It's built to predict words. Sounding sure tells you nothing about whether it's right."},
  {q:"An AI answer gives you a phone number for a college service. What's the best thing to do?",options:["Ring it, because AI is good with numbers","Ask the AI to give you the number again","Check it on the college website first"],answer:2,why:"Numbers change and AI can make them up. The college's own site is the place to check."}],
 [{q:"You're allowed to use AI for ideas. What do you need to hand in with your work?",options:["Nothing, because it was allowed","The tool's name, the date, how you used it and screenshots","A note that says 'AI helped me'"],answer:1,why:"Being allowed to use it doesn't mean you can keep quiet about it."},
  {q:"Your brief says 'no AI'. A friend's brief for another subject says AI is fine. What do you do?",options:["Follow your own brief","Use AI, because the college must allow it","Use AI only for the introduction"],answer:0,why:"Rules change from one task to the next. Your brief is the one that counts."}],
 [{q:"A post makes you really angry and says 'share now'. What does the S in SIFT tell you to do?",options:["Search for more posts like it","Send it to someone who'll know","Stop, and wait before you do anything"],answer:2,why:"Strong feelings make us share too quickly."},
  {q:"What's the quickest way to find out if a website can be trusted?",options:["Look at how professional it seems","Open a new tab and see what others say about it","Read every page of it carefully"],answer:1,why:"A site can say anything about itself. Other sites tell you more."}],
 [{q:"Which file name will be easiest to find in six months?",options:["English_Letter_2027-02-03","letter final version","New document (4)"],answer:0,why:"It has the subject, the task and the date."},
  {q:"You deleted half your work by accident yesterday and saved it. What should you try first?",options:["Start again from memory","Ask your tutor for more time","Look in the version history"],answer:2,why:"The older copy is probably still there."}],
 [{q:"Why use a heading style and not just bigger, bold text?",options:["It uses less ink when you print","Screen readers and menus can find it","It stops people copying your work"],answer:1,why:"It helps people move around the document, especially if they can't see it."},
  {q:"What should alt text for a photo of a safety sign say?",options:["What the sign shows and says","'Image1.jpg'","'Photo'"],answer:0,why:"Someone who can't see the photo should get the same information."}],
 [{q:"You want your tutor to give feedback on your work without changing it. Which setting do you choose?",options:["Can edit","Can view","Can comment"],answer:2,why:"They can leave notes, and your words stay as they are."},
  {q:"You deleted an embarrassing post an hour after you put it up. Which is true?",options:["It's gone for good","Someone may have saved a copy","Only your friends could have seen it"],answer:1,why:"A screenshot takes a second. Think about it before you post."}],
 [{q:"Your bank app and a text message say different things. Which do you go by?",options:["The app you opened yourself","The text, because it's newer","Whichever is more worrying"],answer:0,why:"You know where the app came from. Anyone can send a text."},
  {q:"A website offers a passkey, a password or a code by text. Which is safest?",options:["A long password","A code by text","The passkey"],answer:2,why:"There's nothing to type in, so there's nothing for a scammer to steal."}]
];

/* ================= FINAL CHECK: two sets of 14, two per module ================= */
STAGE_CONTENT.l1.quiz=[
 [ /* Set A */
  {mod:0,q:"You ask AI for the opening times of a local library. What's the most likely problem?",options:["It will refuse to answer","The times might be out of date","It will tell the library you asked"],answer:1,why:"Details like times and prices change, and AI may have learned old ones (Module 1)."},
  {mod:0,q:"AI gives you a list of 'typical nurses' and every one is a woman. What is this an example of?",options:["Bias","A virus","A hallucinated source"],answer:0,why:"AI can repeat unfair patterns from the things it learned from (Module 1)."},
  {mod:1,q:"You asked AI to write an answer, then swapped most of the words. Is it your own work?",options:["Yes, if no sentences match","Yes, if you add a reference","No, because the ideas came from AI"],answer:2,why:"Paraphrasing AI content is still misuse in assessed work (Module 2)."},
  {mod:1,q:"Which question should you never put into an AI tool?",options:["'What does budget mean?'","'Write a reply to Mrs Shah at 14 Park Road about her debt'","'Give me five maths questions'"],answer:1,why:"It has someone's name, address and private business in it (Module 2)."},
  {mod:2,q:"A photo of a flood is going round with the words 'our town today'. What's the best check?",options:["See how many people have shared it","Zoom in to see if it looks real","Do a reverse image search"],answer:2,why:"It shows whether the picture was used before, somewhere else (Module 3)."},
  {mod:2,q:"You find a health claim on a site that sells vitamins. Where do you look next?",options:["The NHS website","The site's customer reviews","The site's 'About us' page"],answer:0,why:"Go to a source that isn't trying to sell you something (Module 3)."},
  {mod:3,q:"Why should you install updates on your phone?",options:["They make the battery bigger","They close security gaps","They delete old photos"],answer:1,why:"Criminals use gaps in old software to get in (Module 4)."},
  {mod:3,q:"The printer won't work. Which order makes sense?",options:["Ask IT, restart, check the cable","Search online, ask IT, check the cable","Check the cable, restart, then ask IT"],answer:2,why:"Start with the quickest checks, and ask when they haven't worked (Module 4)."},
  {mod:4,q:"Which link text is best?",options:["Bus times from Wolverhampton","Click here","www.link.example/a8d/99?x=2"],answer:0,why:"You know where it goes before you tap it (Module 5)."},
  {mod:4,q:"In a spreadsheet, what does =SUM(C2:C10) do?",options:["Finds the biggest number in column C","Adds up the numbers from C2 to C10","Counts how many rows you have"],answer:1,why:"SUM adds up every box between the two you name (Module 5)."},
  {mod:5,q:"You're running late for placement. What's the best way to tell them?",options:["Phone them","Email them","Post it in the group chat"],answer:0,why:"It's urgent, so use the quickest way to reach the right person (Module 6)."},
  {mod:5,q:"A friend posts a photo of you that you don't like. What should you do first?",options:["Post one of them to get even","Ignore it, because it's their account","Ask them to take it down"],answer:2,why:"What others post is part of your footprint. Asking usually works, and you can report it if it doesn't (Module 6)."},
  {mod:6,q:"You get a text saying a parcel is waiting and you need to pay £1.45. What do you do?",options:["Pay it, because it's only a small amount","Forward it to 7726 and delete it","Reply STOP"],answer:1,why:"They want your card details, so the small amount is a trick (Module 7)."},
  {mod:6,q:"Someone has taken money from your account. Who do you contact first?",options:["Your bank","The website you used","Your phone company"],answer:0,why:"They can stop more money leaving, and may be able to get some back (Module 7)."}
 ],
 [ /* Set B */
  {mod:0,q:"What does a chatbot do when it answers a question?",options:["Looks up the answer in an encyclopaedia","Predicts which words are likely to come next","Asks a person to write a reply"],answer:1,why:"That's why an answer can read well and still be wrong (Module 1)."},
  {mod:0,q:"A colleague follows AI instructions and something goes wrong. Who is responsible?",options:["The AI company","Nobody, because it was a computer","The person who followed them"],answer:2,why:"People are responsible for what they do with an AI answer (Module 1)."},
  {mod:1,q:"What helps to prove that your work is your own?",options:["Your notes and early drafts","A low score on an AI detector","A promise from a friend"],answer:0,why:"They show how your work grew over time (Module 2)."},
  {mod:1,q:"You're not sure whether you can use AI for a task. What should you do?",options:["Use it and mention it at the end","Use it for half of the task","Ask your tutor before you start"],answer:2,why:"Asking first is the safe choice (Module 2)."},
  {mod:2,q:"Someone shares false news because they believe it. What is this called?",options:["Disinformation","Misinformation","Phishing"],answer:1,why:"Misinformation is shared by mistake. Disinformation is shared on purpose (Module 3)."},
  {mod:2,q:"The AI summary at the top of your search says a shop is closing down. What do you do?",options:["Open the sites it used and check the date","Tell your friends straight away","Trust it, because it's at the top"],answer:0,why:"Summaries can mix up old and new stories. Read the source (Module 3)."},
  {mod:3,q:"You've finished using a shared college computer. What must you do?",options:["Turn the screen off","Close the browser window","Sign out of your account"],answer:2,why:"Closing the window can leave you logged in (Module 4)."},
  {mod:3,q:"Your phone text is too small to read comfortably. What's the best fix?",options:["Change the text size in settings","Hold the phone closer","Buy a bigger phone"],answer:0,why:"Every phone has settings that make it easier to use (Module 4)."},
  {mod:4,q:"You want to use a photo of your friend on a poster. What do you need?",options:["Nothing, because you took the photo","Your friend's permission","A watermark"],answer:1,why:"Ask people before you use their picture (Module 5)."},
  {mod:4,q:"Which chart is best for showing how your savings change each month?",options:["A pie chart","A photo of your bank card","A line chart"],answer:2,why:"Line charts show change over time (Module 5)."},
  {mod:5,q:"Which of these is safe to put in a class group chat?",options:["'What room are we in today?'","'Here's Sam's phone number'","'Look what Ali wrote to me in private'"],answer:0,why:"The other two share someone else's private information (Module 6)."},
  {mod:5,q:"You're working on a presentation with two other people. Which sharing setting fits?",options:["Anyone with the link can edit","Named people can edit","Named people can view"],answer:1,why:"Your group can work on it and strangers can't (Module 6)."},
  {mod:6,q:"You start a 7-day free trial. What should you do the same day?",options:["Delete the email they send you","Tell your bank","Set a reminder for the day before it ends"],answer:2,why:"You can cancel in time if you don't want to pay (Module 7)."},
  {mod:6,q:"Someone phones, says they're from your bank and asks for the code on your phone. What do you do?",options:["Read out the code so they can help","Hang up and dial 159","Ask them to prove who they are"],answer:1,why:"Banks never ask for codes. 159 gets you through to most UK banks safely (Module 7)."}
 ]
];

/* ================= TUTOR NOTES AND LINKS ================= */
STAGE_CONTENT.l1.dfe={
 m1:["4 Finding and evaluating information","5 Digital literacy"],
 m2:["6 Creating and editing content","21 Ethical use of technology"],
 m3:["4 Finding and evaluating information","21 Ethical use of technology"],
 m4:["1 Using devices","2 Identifying and solving technical problems","3 Managing and storing information","5 Digital literacy"],
 m5:["6 Creating and editing content","7 Multimedia integration","8 Information structuring","9 Data handling and visualisation"],
 m6:["11 Communicating","12 Collaborating","20 Digital footprint management"],
 m7:["13 Buying securely online","16 Digital agreements","18 Cybersecurity awareness","19 Privacy management","22 Digital wellbeing","23 Reporting and recovery"]
};
STAGE_CONTENT.l1.tutorNotes=[
 "Ask the group to share the oddest thing AI has told them. Use the warm-up to spot anyone who would be better starting with the Entry stage.",
 "Have a real brief to hand so learners can find the AI rule in it. Bring the current JCQ 'Information for Candidates: AI'.",
 "Do one SIFT check together on the board, using the sector claim.",
 "Works best on a computer. Give learners time in the lesson to tidy a folder.",
 "Learners need a document of their own to improve. A one-page piece of coursework is ideal.",
 "Learners who have done Professionalism have already covered writing an email, so spend the time on sharing settings.",
 "Know your safeguarding route before you teach this one. Some learners may tell you about something that has happened to them."
];
STAGE_CONTENT.l1.links=[
 [{title:"Essential digital skills standards",src:"Department for Education",url:"https://www.gov.uk/government/publications/essential-digital-skills-standards-2026"}],
 [{title:"AI use in assessments",src:"JCQ",url:"https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/"}],
 [{title:"Misinformation toolkit",src:"Full Fact",url:"https://fullfact.org/toolkit/getting-started-with-the-misinformation-toolkit/"}],
 [],
 [],
 [{title:"Social media: how to use it safely",src:"National Cyber Security Centre",url:"https://www.ncsc.gov.uk/sites/default/files/2026-09/Social-Media-how-to-use-it-safely.pdf"}],
 [{title:"How to report a scam",src:"GOV.UK",url:"https://www.gov.uk/report-suspicious-emails-websites-phishing"},
  {title:"Passkeys: what you need to know",src:"National Cyber Security Centre",url:"https://www.ncsc.gov.uk/information/passkeys-what-you-need-to-know"}]
];
/* "My next step": each module ends with one step the learner chooses to take from now on, or writes themselves. */
STAGE_CONTENT.l1.nextSteps={
 "m1": [
  "I will check an AI answer before I use it.",
  "I will only use AI tools the college allows.",
  "I will tell my tutor if an AI answer looks wrong."
 ],
 "m2": [
  "I will ask my tutor before I use AI in assessed work.",
  "I will say when I've used AI, and keep my screenshots.",
  "I will write my work in my own words."
 ],
 "m3": [
  "I will stop and check before I share a post.",
  "I will use Stop, Investigate, Find and Trace on surprising claims.",
  "I will look for the same story on a source I trust."
 ],
 "m4": [
  "I will give my files clear names and keep them in the cloud.",
  "I will keep each subject's work in its own folder.",
  "I will install updates when my device asks me to."
 ],
 "m5": [
  "I will use headings and alt text in my documents.",
  "I will make my links say where they go.",
  "I will read my work again before I hand it in."
 ],
 "m6": [
  "I will check who can open a file before I share it.",
  "I will keep other people's details out of AI tools and posts.",
  "I will think before I post, because employers search names online."
 ],
 "m7": [
  "I will turn on a passkey or 2-step verification for my main accounts.",
  "I will go to the real website or app and never use the link in a message.",
  "I will have some time away from my screen every day."
 ]
};
/* The five areas learners rate themselves on, at the start of Module 1 and at the end. */
STAGE_CONTENT.l1.selfAreas=[
 "AI: I can check an AI answer and use AI honestly",
 "Checking: I can check a post or claim before I share it",
 "Files: I can name, organise and find my work in the cloud",
 "Creating and sharing: I can make a clear document and share it safely",
 "Staying safe: I can protect my accounts and spot scams"
];
STAGE_CONTENT.l1.activityNames={m1warm:"the warm-up",m1ref:"the missing book question",m1uses:"the 'good use of AI?' activity",m2do:"the 'honest or not?' activity",m2plan:"the 'only the plan' question",
 m3src:"the 'which would you trust?' activity",m3claim:"the sector claim question",m4app:"the frozen app question",m4do:"the 'good habit?' activity",m5pic:"the photo question",m5sum:"the spreadsheet question",m5do:"the 'can everyone use it?' activity",
 m6chan:"the 'something private' question",m6link:"the shared link question",m6do:"the 'would you do this?' activity",m7bank:"the bank message question",m7buy:"the trainers question",m7do:"the 'safe or not?' activity",
 qc:"the two 'check your learning' questions",task:"the 'My next step' choice"};
