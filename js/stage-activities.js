"use strict";
/* ================= MORE TO DO, LESS TO PREDICT: ENTRY, LEVEL 1, LEVEL 2, LEVEL 3 YEAR 2 =================
   December 2026. Level 3 Year 1 has its own version at the end of stage-l3y1.js.
   Each module mixes different activities in a different order, places its quick checks in different spots,
   opens with a question from the module before (from Module 2), and has a "Do it now" task for the certificate.
   The work gets harder by level:
   Entry: short words, 3 or 4 steps to order, 2 to 4 things to spot, short answers, done with a tutor.
   Level 1: everyday examples, 4 steps, 3 things to spot, short write-ups.
   Level 2: college and placement examples, longer orders, writing to a model answer.
   Level 3 Year 2: work and university examples, judging evidence, longer writing. */

/* ---------------- ENTRY ---------------- */
addActivities("entry",{
  m1:["Ask and check",[F("q","The question you asked",5,true,"For example, What time does the library open?"),F("said","What the chatbot said",3,true),
      F("where","Where you checked",3,false,"For example, the college website, or my tutor"),F("right","Was it right?",2,false,"Yes, no, or part right")],
    ["I checked in another place, or asked a person","I did not type my name, address or phone number"],
    "Do this with your tutor. Ask a chatbot a question about college or your town. Then check the answer."],
  m2:["Find the rule",[F("task","Which task or subject",3),F("rule","What your tutor said about AI",5,true),F("can","One thing you can use AI for",3,true,"Or write 'nothing' if AI is not allowed")],
    ["I asked my tutor","I wrote down what they said"],
    "Choose one task you are doing now. Ask your tutor: 'Can I use AI for this?'"],
  m3:["Check one message",[F("msg","The message or post you saw",5,true,"Do not write anyone's name or number"),F("who","Who sent it?",2),
      F("where","Where you checked",3),F("true","Is it true?",2,false,"Yes, no, or I can't tell")],
    ["I did not share it before I checked","I looked on a website I trust, or asked someone"],
    "Find a message or post you are not sure about. Check it before you share it."],
  m4:["Save it and find it",[F("name","The name of your file",5,false,"For example, English_Letter_2027-01-14"),F("where","Where you saved it",3,false,"For example, my English folder in Google Drive"),
      F("found","How you found it again",3,true)],
    ["My file name says what it is, and the date","I found it in my folder or with the search box","I signed out at the end"],
    "Make a new document in Google Drive. Give it a good name. Close it, then find it again."],
  m5:["Write about you",[F("title","Your title",3),F("text","Three short sentences about you",30,true,"For example, My name is… I study… I like…")],
    ["I used a title","I used short lines","I checked the red lines under words","I read it again"],
    "Write this in a Google Doc first if you can. Then copy it here."],
  m6:["Send a clear email",[F("to","Who it is to",3,false,"For example, my tutor"),F("subject","Subject",3,false,"For example, Absent today"),F("email","Your email",40,true,"Hello…")],
    ["It has a subject","It starts with Hello and their name","It is short and clear","It ends with Thank you and my name","It goes to the right person"],
    "Write an email you need to send, from your college email. You can write it here first."],
  m7:["Check one account",[F("acc","Which account?",3,false,"For example, my college email. Do not write your password."),F("did","What you checked or changed",5,true,"For example, I changed my password. I know how to sign out.")],
    ["I did not write my password here","My password is not my name or my birthday","I know who to tell if something goes wrong"],
    "Do this with your tutor. Choose one account and make it safer."]
},{
  m1:function(L,h){
    h.before("AI can be wrong",[revealScreen("Is it right?",para("You ask a chatbot: 'When does the college library open?' It says: '7am.'"),
      "Is the chatbot right?","<p class='point-text'>You do not know yet. It sounds sure, but it can be wrong. Check the college website, or ask a person.</p>")]);
    h.after("How to check",[spotScreen("Find what to check","en1spot","A chatbot wrote this. Some parts could be wrong. Find the parts you must check.","post",[
      "Hello! Here is help for your class.",
      {text:"Your class is at 9am on Monday in Room 4.",bad:true,why:"Times and rooms can be wrong. Check your timetable."},
      "Bring a pen and some paper.",
      {text:"Your tutor is Mr Smith.",bad:true,why:"AI can make up names. Ask at college."},
      "Have a good day!"])]);
    h.after("Your call: the bus time",[{qcAt:0}]);
    h.after("You decide",[h.doIt()]);
  },
  m2:function(L,h){
    h.before("Ask first",[orderScreen("What comes first?","en2order","You want to use AI for college work. Put these in order.",
      ["Read the task","Ask your tutor: 'Can I use AI?'","Do what your tutor says"],"Read first, then ask, then follow. Your tutor knows the rules for each task.")]);
    h.after("Be honest",[compareScreen("Which is honest?","en2cmp","A chatbot explained the word 'budget'. Two learners wrote this at the end of their work.",
      "<p>I wrote this myself.</p>","<p>I used a chatbot to explain the word 'budget'. I wrote all of this work myself.</p>","B",
      [{text:"It says what the AI did",right:true,why:"Your tutor can see how you used AI. That is honest."},
       {text:"It is longer",right:false,why:"Long is not the point. It must say what the AI did."},
       {text:"It uses a hard word",right:false,why:"Hard words are not needed. It must say what the AI did."}])]);
    h.after("Your call: copy my work",[{qcAt:0},h.doIt()]);
  },
  m3:function(L,h){
    h.after("Before you share",[{qcAt:0}]);
    h.after("Photos can be fake",[spotScreen("Find the warning signs","en3spot","A message comes to your phone.","post",[
      {text:"From: Unknown number",bad:true,why:"You do not know who sent it."},
      "Hi everyone!",
      {text:"FREE bus passes for all students!",bad:true,why:"It is too good to be true."},
      {text:"Tap this link:",bad:true,why:"Do not tap links when you are not sure who sent them."},
      "free-bus-pass.example",
      {text:"Today only!",bad:true,why:"It is rushing you. Stop and check."}]),{qcAt:1}]);
    h.after("Your call: college is closed",[h.doIt()]);
  },
  m4:function(L,h){
    h.after("Give it a good name",[compareScreen("Which name is better?","en4cmp","Two files have the same letter in them.",
      "<p>Document1</p>","<p>English_Letter_2027-01-14</p>","B",
      [{text:"It says what it is, and the date",right:true,why:"You can find it fast, even months later."},
       {text:"It is longer",right:false,why:"Long is not the point. It must say what the file is."},
       {text:"It has numbers in it",right:false,why:"Both have numbers. Only B says what the file is."}])]);
    h.after("Sign out",[{qcAt:0}]);
    h.before("When it stops working",[orderScreen("It stopped working","en4order","Your app stops working. What do you try first? Put these in order.",
      ["Check it is on, and the Wi-Fi is on","Close the app and open it again","Ask your tutor or IT"],"Try the easy things first. If they don't work, ask for help.")]);
    h.after("Your call: the lost work",[h.doIt()]);
  },
  m5:function(L,h){
    h.after("Which is easier to read?",[writeScreen("Your turn: make it easy to read","en5write",
      "Make this easier to read. Use a title and short lines: 'CAKE SALE ON TUESDAY IN THE LIBRARY AT 12 ALL CAKES 50P'","Cake sale…",15,
      "<p>Cake sale<br>Tuesday at 12<br>In the library<br>All cakes 50p</p>",["I used a title","I used short lines","I did not use all big letters"])]);
    h.before("Tools that help you write",[revealScreen("What can help?",para("Spelling in English is hard for you. You want to write a letter."),
      "What can help you?","<p class='point-text'>The red line under a word shows a spelling to check. Speak to type writes your words for you. Read aloud reads your words back, so you can hear mistakes.</p>")]);
    h.after("Your call: the poster photo",[{qcAt:0},h.doIt()]);
  },
  m6:function(L,h){
    h.after("Friend or tutor?",[spotScreen("Find the problems","en6spot","A learner wrote this email to their tutor.","email",[
      {text:"Subject: (empty)",bad:true,why:"Add a subject, like 'Absent today'."},
      "Hello Ms Khan,",
      {text:"im not cumin 2day",bad:true,why:"Use full words: I am not coming today."},
      "I have a doctor's appointment.",
      {text:"bye",bad:true,why:"End with Thank you and your name."}])]);
    h.before("A good email",[orderScreen("Build the email","en6order","Put the parts of an email in order.",
      ["Subject","Hello and their name","What you need","Thank you and your name"],"The subject comes first, so they know what it is about. Then say hello, say what you need, and say thank you.")]);
    h.after("Check before you send",[{qcAt:0}]);
    h.after("Your call: the late bus",[h.doIt()]);
  },
  m7:function(L,h){
    h.before("What to do",[orderScreen("You get a scam text","en7order","What do you do? Put these in order.",
      ["Do not reply or tap the link","Forward it to 7726","Delete it","Tell someone you trust"],"First, don't reply or tap anything. Then report it, delete it and tell someone.")]);
    h.after("Your call: the phone call",[{qcAt:0}]);
    h.after("Who to tell",[spotScreen("Find the scam signs","en7spot","A text message comes to your phone.","post",[
      "Parcel service:",
      "Your parcel is waiting.",
      {text:"Pay £1.99 now",bad:true,why:"It asks for money. Real companies tell you about fees in other ways."},
      {text:"or it goes back today.",bad:true,why:"It is rushing you."},
      {text:"parcel-pay-now.example",bad:true,why:"A strange link. Do not tap it."}])]);
    h.after("If something upsets you",[h.doIt()]);
  }
});

/* ---------------- LEVEL 1 ---------------- */
addActivities("l1",{
  m1:["Check an AI answer",[F("q","What you asked",10,true),F("tool","Which tool, and the date",5),F("said","What it said, in short",10,true),
      F("where","Where you checked it",5,false,"For example, the college website, GOV.UK, your handbook"),F("verdict","Right, wrong or out of date? What was different?",10,true)],
    ["I checked it in a source I trust","I didn't type anyone's personal details","I wrote down anything it got wrong"],
    "Ask an AI tool a question about your course or your sector. Then check it."],
  m2:["Find your rules and write a statement",[F("brief","What your brief says about AI",10,true,"Or 'My brief doesn't say', then ask your tutor"),F("tutor","What your tutor said",5,true),
      F("stmt","An AI statement for this task",30,true,"I used… on… to… I checked… / or: I did not use AI for this work.")],
    ["I read the brief","I asked my tutor if I wasn't sure","My statement names the tool, the date and what I used it for, or says I didn't use AI"],
    "Choose a piece of work you're doing now."],
  m3:["SIFT something real",[F("claim","The claim",10,true),F("who","Who posted it, and what you found out about them",10,true),
      F("cover","What trusted sources say",10,true),F("orig","Where it started",5,true),F("verdict","Your verdict",5,false,"True, false, misleading, or can't tell yet")],
    ["I stopped before sharing it","I checked who posted it in a new tab","I looked for better coverage"],
    "Find a claim online this week that surprised you. Use SIFT on it."],
  m4:["Tidy one folder",[F("folder","Which folder or subject",3),F("made","The folders you made",5,true),
      F("names","Three files you renamed: old name, then new name",20,true,"doc1 → English_BookReview_2027-01-20"),F("copy","Where your second copy is",3)],
    ["Each new name has the subject, task and date","Each file is in the right folder","Anything I can't lose has a second copy"],
    "Tidy one subject's work in Google Drive."],
  m5:["Make one document easier to read",[F("doc","Which document",3),F("changed","What you changed",15,true,"For example, headings, a numbered list, alt text, darker text"),
      F("who","Who checked it, and what they said",5,true)],
    ["I used the heading style","I used a list for steps","I checked the contrast and added alt text to pictures"],
    "Choose a document you've made for your course."],
  m6:["Check who can see your work",[F("what","Which document or account",3),F("before","Who could see it before",5,true),F("after","What you changed",5,true)],
    ["Most people can view, not edit","Nothing is shared with 'Anyone with the link' unless it should be","I checked the privacy settings on one social media app"],
    "Open your shared documents in Google Drive, and the privacy settings on one app you use."],
  m7:["Make one account safer",[F("acc","Which account",3,false,"Don't write your password"),F("on","What you turned on",5,true,"For example, 2-step verification or a passkey"),
      F("priv","One privacy or location setting you changed",5,true)],
    ["I didn't write my password here","The account has a different password from my others","I know how to report a scam text and email"],
    "Choose an account that matters, such as your email."]
},{
  m1:function(L,h){
    h.before("How a chatbot answers you",[orderScreen("How does it work?","l1m1order","Before you see the next screen, put these in the order a chatbot works.",
      ["It's trained on a huge amount of writing","You ask it a question","It predicts which words are likely to come next","It gives an answer that sounds sure"],
      "It learns first, then predicts the words of its answer one after another. That's why it can sound sure and still be wrong.")]);
    h.after("Sounding right is easy",[{qcAt:0}]);
    h.after("What goes wrong",[spotScreen("Spot what to check","l1m1spot","An AI tool answered a learner's question about the library. Find the parts you'd need to check before using them.","post",[
      {text:"The college library is open until 9pm every night.",bad:true,why:"Opening times change, and AI can be out of date. Check the college website."},
      "Libraries let you borrow books and use computers.",
      {text:"Dr Ellen Price (2023) found that students who use the library get better grades.",bad:true,why:"A name and a year don't make it real. Search for the source before you use it."},
      {text:"This is 100% guaranteed.",bad:true,why:"Sounding sure doesn't make it right."}])]);
    h.after("Who's responsible?",[h.doIt()]);
  },
  m2:function(L,h){
    h.before("Check before you use it",[orderScreen("Where do you look?","l1m2order","You want to use AI for a task. Put these in the order you'd check.",
      ["The brief for the task","Your tutor","The college's AI rules"],"The brief is the most exact, then your tutor. If they don't match, follow the stricter one and ask.")]);
    h.after("What can happen",[{qcAt:0}]);
    h.before("What it looks like",[compareScreen("Which statement is better?","l1m2cmp","Two learners used AI to make practice questions.",
      "<p>I used AI a bit.</p>","<p>I used Gemini on 14 January 2027 to make practice questions. I checked the answers in my handbook. None of the AI's words are in this work.</p>","B",
      [{text:"It names the tool and date, and says what AI did and didn't do",right:true,why:"Your tutor can see exactly how you used it, and it matches your screenshots."},
       {text:"It sounds more formal",right:false,why:"Tone isn't the point. A formal statement that doesn't say what AI did wouldn't help."},
       {text:"It mentions a handbook",right:false,why:"That helps, but the main thing is the tool, date and what it was used for."}])]);
    h.after("Keep people out of it",[writeScreen("Your turn: write a statement","l1m2write",
      "You used Copilot on 3 March to make a list of practice questions about customer service. You checked the answers in your course handbook. Write the statement.",
      "I used…",50,"<p>I used Copilot on 3 March 2027 to make practice questions about customer service. I checked the answers in my course handbook. None of Copilot's words are in this work.</p>",
      ["I named the tool","I gave the date","I said what I used it for","I said how I checked it"]),{qcAt:1},h.doIt()]);
  },
  m3:function(L,h){
    h.before("Before you believe it",[revealScreen("Would you share it?",para("A post says: 'Energy drinks to be banned for under-25s from next month.' It has 20,000 shares."),
      "Would you share it?","<p class='point-text'>Not yet. Lots of shares don't make it true. Look at who posted it, and whether trusted news or GOV.UK says the same. That's what SIFT is for.</p>")]);
    h.after("Search better",[{qcAt:0}]);
    h.after("Pictures and video",[spotScreen("Spot the warning signs","l1m3spot","A post with a photo appears in your feed.","post",[
      {text:"Shark spotted on the M6 after flooding!",bad:true,why:"A shocking claim is your cue to stop. Real photos get reused, and AI can make fake ones."},
      "📸 Photo attached.",
      {text:"Share this before it's taken down!",bad:true,why:"Pressure to share fast is a warning sign."},
      {text:"Posted by @newsflash_uk_247, account made last week.",bad:true,why:"A new account with a news-sounding name. Investigate the source."}])]);
    h.after("Your call: a claim in your sector",[h.doIt()]);
  },
  m4:function(L,h){
    h.after("Name it clearly",[writeScreen("Your turn: name it","l1m4write",
      "You've finished your English book review on 20 January 2027. It's called 'doc1 final2'. Type a better name.","English_…",10,
      "<p>English_BookReview_2027-01-20</p>",["I put the subject first","I said what the task is","I put the date with the year first"])]);
    h.after("Use folders",[{qcAt:0}]);
    h.before("Get it back",[revealScreen("Is it gone?",para("An hour ago, you deleted a paragraph you needed. The document saved itself since then."),
      "Is the paragraph gone for good?","<p class='point-text'>No. Version history keeps older copies of the document, so you can go back to one from before you deleted it.</p>")]);
    h.before("When something breaks",[orderScreen("Something's broken","l1m4order","Put these in the order you'd try them.",
      ["Check it's plugged in, and the Wi-Fi is on","Close the app and open it again","Search for the exact error message","Tell IT what you've tried"],
      "Start with the quick checks. IT can help faster when you tell them what you've already tried.")]);
    h.after("Your call: ten minutes to go",[{qcAt:1}]);
    h.after("Try it: good habit?",[h.doIt()]);
  },
  m5:function(L,h){
    h.after("Make it work for everyone",[spotScreen("Spot the problems","l1m5spot","This describes a notice for a fire drill. Find what makes it hard for some people to use.","post",[
      "Title: Fire drill on Friday at 10am.",
      {text:"Light grey text on a white page.",bad:true,why:"Low contrast is hard to read. Use dark text on a light background."},
      {text:"For more information, click here.",bad:true,why:"'Click here' doesn't say where the link goes. Try 'Read the fire safety guide'."},
      {text:"A photo of the meeting point, with no alt text.",bad:true,why:"Screen reader users miss it. Add alt text, such as 'The meeting point sign in the main car park'."},
      "Meet at the car park and wait for your tutor."])]);
    h.after("Your call: the perfect photo",[{qcAt:0}]);
    h.before("When to use a chart",[compareScreen("Which chart title is better?","l1m5cmp","Two learners made the same bar chart of their weekly costs.",
      "<p><b>Chart 1</b></p>","<p><b>Bus fares cost the most each week</b></p>","B",
      [{text:"It tells the reader what the chart shows",right:true,why:"The reader gets the point straight away, before they even read the bars."},
       {text:"It's longer",right:false,why:"Length isn't the point. It has to say what the chart shows."},
       {text:"It's in bold",right:false,why:"Both are in bold. Only B says what the chart shows."}])]);
    h.after("Try it: can everyone use it?",[h.doIt()]);
  },
  m6:function(L,h){
    h.after("Keep people's details out",[spotScreen("Spot the problems","l1m6spot","Someone posts this in the class group chat after placement.","post",[
      "Hi all, placement update:",
      {text:"Mrs Patel at 14 Elm Road",bad:true,why:"A client's name and address. Keep it out of chats."},
      "was happy with our work today.",
      {text:"Her number is 07700 900789 if anyone needs it.",bad:true,why:"Contact details don't belong in a group chat. Anyone can screenshot it."},
      {text:"lol she can't even use her phone",bad:true,why:"Unkind and unprofessional, and it can't be taken back."}])]);
    h.after("Sharing a document",[compareScreen("Which setting?","l1m6cmp","You're sending your finished CV to an employer to read.",
      "<p><b>Employer:</b> can edit</p>","<p><b>Employer:</b> can view</p>","B",
      [{text:"They only need to read it, and nothing can be changed by mistake",right:true,why:"Give people the least access they need."},
       {text:"It looks more professional",right:false,why:"They won't see the difference. It's about what they can do to your work."},
       {text:"Editing makes the file bigger",right:false,why:"It doesn't. The reason is what they can change."}])]);
    h.after("Working on it together",[{qcAt:0}]);
    h.before("Your digital footprint",[revealScreen("What would they find?",para("An employer types your full name into a search engine before your interview."),
      "What might they find?","<p class='point-text'>Your public posts, photos you're tagged in, comments and old accounts. Some of it may be things other people posted about you.</p>")]);
    h.after("Make it a good one",[{qcAt:1},h.doIt()]);
  },
  m7:function(L,h){
    h.before("If you've lost money",[orderScreen("You've been scammed","l1m7order","You paid a scammer. Put these in the best order.",
      ["Call your bank on the number on your card, or 159","Report it at reportfraud.police.uk","Tell someone you trust"],"Your bank first, because they may be able to stop the payment. Then report it.")]);
    h.after("Your call: half-price trainers",[{qcAt:0}]);
    h.after("Free trials and small print",[spotScreen("Read the small print","l1m7spot","A sign-up page for a music app.","post",[
      "Free for 7 days!",
      {text:"Then £14.99 a month.",bad:true,why:"Check what it costs after the trial, and put a reminder in your calendar."},
      {text:"Renews automatically unless you cancel 48 hours before.",bad:true,why:"You have to cancel early, or you pay."},
      {text:"To cancel, call our premium line.",bad:true,why:"Hard to cancel, and the call may cost you."},
      "Listen on any device."])]);
    h.before("Log in more safely",[revealScreen("Which is stronger?",para("Two passwords: <b>Password1!</b> and <b>purple tractor biscuit</b>."),
      "Which is harder to guess?","<p class='point-text'>Three random words. They're longer and easier to remember. 'Password1!' is one of the first things a scammer tries. Better still is a passkey, if the site offers one.</p>")]);
    h.after("If something upsets you",[h.doIt()]);
  }
});

/* ---------------- LEVEL 2 ---------------- */
addActivities("l2",{
  m1:["Compare two AI answers",[F("q","Your question, word for word",15,true),F("a1","Tool 1: what it said",10,true),F("a2","Tool 2: what it said",10,true),
      F("diff","Where they disagree",10,true),F("src","What a trusted source says",10,true),F("dec","What you'll use, and why",10,true)],
    ["I asked both tools the same question in the same words","I checked the difference in a source I trust","I didn't put anyone's personal details in"],
    "Use the question for your sector from earlier in this module, or one from your course."],
  m2:["Reference three sources",[F("r1","Reference 1",25,true),F("r2","Reference 2",25,true),F("r3","Reference 3",25,true),
      F("cite","One sentence from your work with a citation in it",20,true,"…(NHS, 2026).")],
    ["Each has the author, year, title, link and date I accessed it","They're in A to Z order by author","My citation matches a reference in the list"],
    "Use three sources you've really used for coursework."],
  m3:["Settle a disagreement",[F("topic","The question",10,true),F("s1","Source 1: who, when, what it says",15,true),F("s2","Source 2: who, when, what it says",15,true),
      F("orig","What the original evidence shows",10,true),F("verdict","Which is stronger, or can't you tell yet?",10,true)],
    ["I checked who wrote each and when","I looked for the original evidence","I checked the numbers behind any percentage"],
    "Find two sources that disagree about something in your sector."],
  m4:["Work across Google and Microsoft",[F("file","Which file",5),F("conv","What you converted it to, and how",10,true),
      F("diff","What changed in the layout",5,true,"Or 'Nothing changed'"),F("send","What you'd send an employer, and why",10,true)],
    ["I downloaded it in a Microsoft format or as a PDF","I opened the copy and checked it","I know which format to send for a final version"],
    "Take a Google Doc or Sheet you've made and make a Microsoft or PDF copy."],
  m5:["Make a small data sheet",[F("what","What it tracks",5,false,"For example, a week of spending"),F("formulas","The formulas you used",8,true,"=SUM(B2:B8)…"),
      F("chart","Your chart and its title",10,true),F("found","What the numbers show",10,true)],
    ["Each row is one thing and each column one kind of information","I used at least two functions","My chart has a title that says what it shows and labelled axes"],
    "Use real numbers from your life or your sector."],
  m6:["Give and take feedback",[F("gave","Feedback you gave someone, word for word",30,true),F("got","Feedback you got",10,true),F("changed","What you changed because of it",10,true)],
    ["My feedback said what worked and what to change, and how","I used Suggesting or comments, not overwriting","I said thank you for the feedback I got"],
    "Swap a piece of work with someone in your group."],
  m7:["Check your accounts",[F("breach","Was your email in a breach?",2,false,"Yes, no. Don't write the email address"),F("pw","Password manager or passkey: what you set up",5,true),
      F("perm","Two app permissions you turned off",10,true),F("budget","One thing you'll change in your monthly budget",5,true)],
    ["I checked haveibeenpwned.com","My important accounts have different passwords","I turned off at least one permission an app didn't need"],
    "Do this on your own phone or laptop."]
},{
  m1:function(L,h){
    h.after("Why answers differ",[{qcAt:0}]);
    h.after("Ask a better question",[writeScreen("Your turn: a better question","l2m1write","Improve this prompt: 'Tell me about health and safety.'","I'm a…",50,
      "<p>I'm a Level 2 learner on a business course. Explain the three main things an employer must do to keep staff safe at work, in plain English, in five bullet points.</p>",
      ["I said who I am","I said exactly what I need","I said how I want the answer"])]);
    h.after("What happens to what you type?",[spotScreen("Spot what shouldn't be there","l2m1spot","A learner on placement typed this into a free AI tool. Find what shouldn't be in it.","post",[
      "Write a polite reply to a complaint from",
      {text:"my customer Jane Morris",bad:true,why:"A real customer's name is personal data. Use 'a customer' instead."},
      {text:"at jane.morris@example.com",bad:true,why:"Never put contact details into an AI tool."},
      "about an order that arrived late.",
      {text:"Her account number is 40071182.",bad:true,why:"Account details must stay in the company's own systems."},
      "Keep it short and say sorry."])]);
    h.after("You decide",[h.doIt()]);
  },
  m2:function(L,h){
    h.after("Why reference?",[{qcAt:0}]);
    h.before("Harvard examples",[orderScreen("Build a reference","l2m2order","Put the parts of a Harvard reference for a web page in order.",
      ["Author","(Year)","Title","Available at: the web address","(Accessed: the date you read it)"],
      "Author and year come first, because that's what goes in brackets in your writing. Then the title, where to find it, and when you looked.")]);
    h.after("Quote or paraphrase?",[spotScreen("Spot the problems","l2m2spot","A paragraph from a learner's assignment. Find the referencing problems.","post",[
      "Many students don't get enough sleep.",
      {text:"\"Young people need more sleep than adults.\"",bad:true,why:"Exact words in quotation marks need a citation, such as (NHS, 2026)."},
      "Lack of sleep can make it harder to concentrate (NHS, 2026).",
      {text:"Studies show phones are the main cause.",bad:true,why:"Which studies? A claim like this needs a source, or leave it out."},
      {text:"Reference list: nhs.uk",bad:true,why:"A reference needs the author, year, title, link and the date you accessed it."}])]);
    h.before("A fuller AI statement",[compareScreen("Which statement is better?","l2m2cmp","Two learners used AI for research, and their brief allowed it.",
      "<p>I used Gemini for research. I checked everything.</p>","<p>I used Gemini on 14 January to explain the fire triangle. I checked it against my course notes and the fire service website. None of its words are in my work.</p>","B",
      [{text:"It says what was asked, how it was checked and what wasn't used",right:true,why:"Your assessor can see the AI didn't do the assessed part."},
       {text:"It uses a more trusted tool",right:false,why:"They used the same tool. The difference is the detail."},
       {text:"It gives a date",right:false,why:"The date helps, but the main thing is what it was used for and how it was checked."}])]);
    h.after("Your call: last year's essay",[h.doIt()]);
  },
  m3:function(L,h){
    h.before("Go to the original",[revealScreen("Would you use it?",para("A headline says: 'Chocolate helps you lose weight, says study.'"),
      "What would you want to know before you used it in your work?","<p class='point-text'>How many people were studied, for how long, and who paid for it. Headlines often leave that out, so go to the original study.</p>")]);
    h.after("Numbers can mislead",[spotScreen("Spot what's misleading","l2m3spot","A post in a local community group.","post",[
      {text:"Burglaries UP 100% in our town!",bad:true,why:"One burglary becoming two is 'up 100%'. Look for the real numbers."},
      {text:"A survey of 10 residents found",bad:true,why:"Ten people can't tell you much about a whole town."},
      "most people want more street lights.",
      {text:"Source: a friend who works for the council.",bad:true,why:"Not a source anyone can check. Look for the official figures."}])]);
    h.after("Charts can mislead",[{qcAt:0}]);
    h.after("Fake voices and videos",[{qcAt:1}]);
    h.after("Using AI to check",[h.doIt()]);
  },
  m4:function(L,h){
    h.after("File types",[compareScreen("Which would you send?","l2m4cmp","You're sending your finished CV to an employer.",
      "<p><b>CV_JordanKaur.docx</b></p>","<p><b>CV_JordanKaur.pdf</b></p>","B",
      [{text:"It looks the same on every device, and it's a final version",right:true,why:"Your layout won't move about, whatever they open it on."},
       {text:"PDFs are smaller",right:false,why:"Not always. The reason is that it looks the same everywhere."},
       {text:"Employers can't open Word files",right:false,why:"Most can. But a PDF shows them exactly what you made."}])]);
    h.after("Moving between them",[{qcAt:0}]);
    h.before("When your storage is full",[revealScreen("What's taking the space?",para("Your Google Drive says it's full."),
      "What's likely to be taking up the most space?","<p class='point-text'>Usually videos. Sort by size to find the biggest files first. Deleted files still count until you empty the Bin.</p>")]);
    h.after("Describe the problem clearly",[writeScreen("Your turn: ask IT for help","l2m4write",
      "Your spreadsheet 'Maths_Budget' won't open. It says 'Unable to load file'. You've restarted the laptop and tried another browser. Write your message to IT.","I was trying to…",60,
      "<p>I was trying to open my Sheets file 'Maths_Budget'. I get the message 'Unable to load file'. I've restarted my laptop and tried another browser, and it still won't open.</p>",
      ["I said what I was trying to do","I gave the exact error message","I said what I've already tried"]),h.doIt()]);
  },
  m5:function(L,h){
    h.after("Spreadsheet functions",[writeScreen("Your turn: write the formula","l2m5write",
      "Your travel costs for five days are in B2 to B6. Write the formula to find the most you spent in one day.","=",8,
      "<p>=MAX(B2:B6)</p>",["I started with an equals sign","I used MAX, not SUM or AVERAGE","I put the range in brackets with a colon"])]);
    h.after("Sort and filter",[{qcAt:0}]);
    h.after("Charts that tell the truth",[spotScreen("Spot the problems","l2m5spot","This describes a learner's chart of monthly sales. Find what needs fixing.","post",[
      {text:"Title: Chart 1",bad:true,why:"A title should say what it shows, such as 'Sales rose every month to June'."},
      "Bar chart of sales for each month, January to June.",
      {text:"The axis starts at £900.",bad:true,why:"Bar charts should start at zero, or small differences look huge."},
      {text:"Neither axis has a label.",bad:true,why:"Label both, so readers know it's months and pounds."},
      "Source: our sales records."])]);
    h.after("AI to start, you to finish",[{qcAt:1},h.doIt()]);
  },
  m6:function(L,h){
    h.after("Comments that help",[writeScreen("Your turn: a helpful comment","l2m6write",
      "A friend's leaflet for a charity car wash has clear steps, but no contact number and very small text. Write a comment that helps.","The…",50,
      "<p>The steps are really clear. Could you add a phone number or email, so people know how to book? The text is quite small. Try 14 point or bigger so it's easy to read from a distance.</p>",
      ["I said what works","I said what to change","I said how to change it","It's kind"])]);
    h.after("Reply, CC and BCC",[{qcAt:0}]);
    h.before("Sharing your screen",[revealScreen("What might they see?",para("You share your whole screen in a class video call."),
      "What could people see that you didn't mean to show?","<p class='point-text'>Messages popping up, other tabs, your files and anything open on your desktop. Share one window or tab, and turn on 'do not disturb'.</p>")]);
    h.after("Group work online",[{qcAt:1}]);
    h.after("Your call: the quiet one",[h.doIt()]);
  },
  m7:function(L,h){
    h.after("Agree a safe word",[{qcAt:0}]);
    h.after("Selling online",[spotScreen("Spot the scam signs","l2m7spot","Messages from a buyer about the jacket you're selling.","post",[
      "Hi, is it still available?",
      {text:"I'll pay £50 extra if you post it today.",bad:true,why:"Real buyers don't pay more than you ask. It's a set-up."},
      {text:"I can't use the app's payment, so I'll send it by bank transfer.",bad:true,why:"Keep payment inside the app, where you're protected."},
      {text:"Just send me the code I'm texting you, to prove you're real.",bad:true,why:"That code lets them into your account. Never send it."}])]);
    h.before("If your account is hacked",[orderScreen("Your account's been hacked","l2m7order","Put these in the best order.",
      ["Change the password from a device you trust","Sign out of all devices","Check the recovery email and phone are yours","Turn on 2-step verification or a passkey","Warn your contacts"],
      "Lock them out first, then make sure they can't get back in, then warn people.")]);
    h.before("Buy now, pay later",[revealScreen("What if you miss one?",para("Trainers cost £120. You can pay in three parts of £40."),
      "What happens if you miss a payment?","<p class='point-text'>You may pay a late fee, and it can make it harder to borrow money later. It's still borrowing.</p>")]);
    h.after("If something upsets you",[h.doIt()]);
  }
});

/* ---------------- LEVEL 3, YEAR 2 ---------------- */
addActivities("l3y2",{
  m1:["Judge an AI tool",[F("tool","The tool, and what it's for",10,true),F("job","Does it do the job? How you tested it",15,true),F("fair","Is it fair? Who could it treat worse?",10,true),
      F("data","What data it uses, and where it goes",10,true),F("rec","Your recommendation, and who should check it",20,true)],
    ["I tested it on real tasks, including unusual ones","I checked its privacy policy or terms","My recommendation names who is responsible for checking it"],
    "Choose an AI tool your course, placement or a business might use."],
  m2:["Write a full AI statement",[F("policy","Which policy applies, and what it says",15,true),F("stmt","Your full AI statement",80,true,"I used… to… I asked… I kept… I rejected… I checked…")],
    ["It says which tool, what I asked and why","It says what I kept and what I rejected","It says how I checked it","I could explain it in a viva"],
    "Use a real piece of work, or one you're planning."],
  m3:["Judge a study or a chart",[F("what","The study or chart, and where you found it",10,true),F("method","Who, how many, compared with what, for how long",20,true),
      F("missing","What's missing or misleading",10,true),F("verdict","How far you'd trust it, and why",15,true)],
    ["I found the original, not just a report of it","I checked the sample and the comparison","I checked averages and risks: from what, to what?"],
    "Find a study or chart about your sector in the news."],
  m4:["Choose tools for a project",[F("needs","What the project needs",15,true),F("opts","The two options you compared",10,true),
      F("choice","Your choice, and why it's better",20,true),F("risk","Any risk, and what you'll do about it",10,true)],
    ["I started from the needs, not the tool","I checked cost after any free trial","I checked everyone can use it, and where the data goes"],
    "Plan the tools for a real project you're starting."],
  m5:["Make a portfolio piece",[F("brief","The brief, and who it was for",10,true),F("process","How you got there: drafts and feedback",15,true),
      F("link","Where it lives",5,false,"For example, a Google Site or a PDF in Drive"),F("refl","What worked, and what you'd change",15,true)],
    ["I have permission for any photos of people","Names and details of clients are removed","I checked the link in a private window"],
    "Choose your best piece of work this year."],
  m6:["Check your online presence",[F("found","What you found when you searched your name",10,true),F("changed","What you changed, hid or removed",5,true),
      F("profile","Your profile headline",10,false,"For example, Level 3 Business learner seeking a marketing apprenticeship")],
    ["I searched in a private window, including images","I checked old accounts","My profile is honest and up to date"],
    "Search your full name, then tidy what you find."],
  m7:["Protect your identity",[F("twofa","Where you've turned on 2-step verification",5,true),F("docs","Documents you'll never post, and where you keep them",10,true),
      F("pay","One thing you checked on a payslip or your student finance account",10,true,"Or what you'll check when you get one")],
    ["My email and banking have 2-step verification","I go to websites myself, not through links in messages","I know what a money mule is, and who I'd tell"],
    "Do this for your own accounts."]
},{
  m1:function(L,h){
    h.after("Bias in, bias out",[spotScreen("Spot the red flags","l3y2m1spot","From a sales page for an AI tool that sorts job applications.","post",[
      {text:"100% unbiased.",bad:true,why:"No tool can promise this. Ask how they've tested it for fairness."},
      {text:"Trained on your last ten years of hiring decisions.",bad:true,why:"If past hiring was unfair, the tool learns to be unfair too."},
      "Works with your current email system.",
      {text:"No need for a person to check the shortlist.",bad:true,why:"Someone must always be responsible for checking."}])]);
    h.after("Personal data and the law",[{qcAt:0}]);
    h.after("Make a recommendation",[writeScreen("Your turn: recommend","l3y2m1write",
      "A gym wants an AI chatbot on its website to answer members' questions and book classes. Write a short recommendation using the five questions.","Tool: …",120,
      "<p>Tool: AI booking chatbot. Does the job: test it on real questions, including cancellations and complaints. Fair: check it works for members with accessibility needs and doesn't confuse people. Data: it handles names and bookings, so check where they're stored and who can see them. Cost: check the price after the trial. Recommendation: try it for a month, with a named manager checking a sample of chats each week.</p>",
      ["I covered whether it does the job","I covered fairness","I covered data","I named who checks it"]),h.doIt()]);
  },
  m2:function(L,h){
    h.before("Defend, don't just declare",[revealScreen("Is it enough?",para("Your statement says: 'I used AI for ideas.' Your university's policy allows AI for planning."),
      "Is that enough at this level?","<p class='point-text'>No. It doesn't say which tool, what you asked, what you kept or how you checked. If someone questions your work, you need to show exactly what AI did.</p>")]);
    h.after("Paraphrasing tools",[spotScreen("Spot the problems","l3y2m2spot","Part of a learner's literature review.","post",[
      "Remote work can raise productivity (Patel, 2024).",
      {text:"\"Trust matters more than tools\" (Patel, 2024).",bad:true,why:"A direct quote needs a page number: (Patel, 2024, p. 12)."},
      {text:"Ahmed (2019) found the same.",bad:true,why:"If you read Ahmed in Patel's book, say 'cited in Patel, 2024'."},
      {text:"I ran Patel's paragraph through a rewording app, so it doesn't need a reference.",bad:true,why:"Reworded ideas are still Patel's. Many universities treat this as breaking the rules."}]),{qcAt:0}]);
    h.after("Your call: the viva question",[{qcAt:1}]);
    h.before("If you're accused",[orderScreen("Your work is flagged","l3y2m2order","Your work has been flagged for possible AI misuse. Put these in the best order.",
      ["Stay calm and ask what the concern is","Gather your drafts, version history, notes and AI log","Ask for someone to support you","Explain how you made the work, with your evidence"],
      "Find out the concern first, so you know what evidence to bring.")]);
    h.after("If you're accused",[h.doIt()]);
  },
  m3:function(L,h){
    h.before("Read the method first",[spotScreen("Spot the weak points","l3y2m3spot","From a company's press release.","post",[
      {text:"Our survey of 40 customers",bad:true,why:"Forty people who already use the app can't speak for everyone."},
      {text:"in the week before Christmas",bad:true,why:"A short and unusual time. Results might be different the rest of the year."},
      {text:"shows our app cuts stress by half.",bad:true,why:"Compared with what? Without a group who didn't use the app, you can't say the app caused it."},
      "Full results are on our website."])]);
    h.after("Averages can hide things",[writeScreen("Your turn: which average?","l3y2m3write",
      "Five apprentices earn £14,000, £15,000, £15,000, £16,000 and £60,000 a year. Which average describes their pay better, and why?","The…",60,
      "<p>The median, £15,000, is better. The mean is £24,000, but the one high salary pulls it up, and four of the five earn much less than that.</p>",
      ["I chose the median","I said why the mean is misleading here"])]);
    h.after("Risk can sound bigger",[{qcAt:0}]);
    h.after("Charts can choose what you see",[h.doIt()]);
  },
  m4:function(L,h){
    h.before("Start from the job, not the tool",[orderScreen("Choosing tools","l3y2m4order","Before you see the next screen, put these in the order you'd choose tools for a project.",
      ["List what the project needs","Check what you already have","Compare the options against the needs","Choose, and explain why"],
      "Starting from the needs stops you picking a tool because it looks good.")]);
    h.after("An example comparison",[{qcAt:0}]);
    h.after("Explain your choice",[writeScreen("Your turn: explain it","l3y2m4write",
      "You chose Google Drive and Docs over WhatsApp and email for a group video project. Write two or three sentences explaining your choice to your tutor.","We need…",100,
      "<p>We need to share large video files and let you see our progress. Google Drive handles large files and you can comment on our drafts, which WhatsApp and email can't do. The risk is someone deleting files, so we'll keep a second copy.</p>",
      ["I said what the project needs","I said what I chose","I said why it's better than the other option","I named a risk"]),h.doIt()]);
  },
  m5:function(L,h){
    h.before("Show how you got there",[revealScreen("What do they want?",para("An employer looks at two portfolios. One has perfect final pieces only. The other has fewer pieces, with drafts and notes on what changed."),
      "Which tells them more about you?","<p class='point-text'>Often the second. It shows how you think, how you use feedback and how you'd work for them.</p>")]);
    h.after("Permission and privacy",[{qcAt:0}]);
    h.after("Make it easy to see",[spotScreen("Spot the problems","l3y2m5spot","Notes on a learner's portfolio page.","post",[
      "Brief: a leaflet for a local gym.",
      {text:"Photos of the children at my placement nursery.",bad:true,why:"Never include photos of children from a placement."},
      {text:"Client: Mr J. Davies, 22 Park Lane.",bad:true,why:"Remove clients' names and details."},
      {text:"Final version only. No drafts.",bad:true,why:"Drafts and feedback show how you got there."},
      {text:"Link only opens when I'm signed in.",bad:true,why:"Check it in a private window. Others must be able to open it."}])]);
    h.after("Your call: the group project",[h.doIt()]);
  },
  m6:function(L,h){
    h.after("Before the meeting",[{qcAt:0}]);
    h.before("After the meeting",[writeScreen("Your turn: the actions","l3y2m6write",
      "In your project meeting on 4 March: Amira will finish the survey by Friday. Josh will book the filming room by Wednesday. You'll send the draft to your tutor by Monday. You'll meet again on 11 March at 2pm. Write the action notes.","Project meeting…",80,
      "<p>Project meeting, 4 March: actions<br>Amira: finish the survey questions by Friday.<br>Josh: book the room for filming by Wednesday.<br>Me: send the draft to our tutor by Monday.<br>Next meeting: 11 March, 2pm.</p>",
      ["Each action has a name","Each action has a deadline","I included the next meeting"])]);
    h.before("Search yourself",[revealScreen("What do they see?",para("You apply for an apprenticeship. The employer searches your name before the interview."),
      "What do you think they'll find first?","<p class='point-text'>You won't know until you look. Search your full name in a private window, including images, and check old accounts.</p>"),{qcAt:1}]);
    h.after("A professional profile",[h.doIt()]);
  },
  m7:function(L,h){
    h.before("Your first payslip",[revealScreen("Which did you get?",para("Your payslip says gross pay £800 and net pay £700."),
      "Which amount goes into your bank?","<p class='point-text'>Net pay, £700. Gross is before tax and National Insurance are taken off.</p>")]);
    h.after("Student finance",[spotScreen("Spot the scam signs","l3y2m7spot","An email arrives about your student finance.","email",[
      {text:"From: studentfinance-update@gmail.com",bad:true,why:"A real government service doesn't email from a Gmail address."},
      "Dear Jordan,",
      {text:"Your payment is on hold.",bad:true,why:"Scams worry you so you act without thinking."},
      {text:"Log in here within 24 hours to confirm your bank details.",bad:true,why:"Never log in through a link. Go to GOV.UK yourself."}])]);
    h.after("Money mules",[{qcAt:0}]);
    h.after("If something upsets you",[h.doIt()]);
  }
});
