"use strict";
/* ================= HARDER FINAL CHECKS (December 2026) =================
   Questions that only tested recall ("What does Ctrl+F do?", "Where can you check a company is registered?")
   are swapped for ones that ask learners to use what they learned in a new situation.
   Each new question keeps the old one's place and its right answer's letter, so the answer patterns stay mixed.
   swapQ(level, set, number, module, question, [right, wrong, wrong], why). Set 0 is A, set 1 is B; number counts from 0. */
function swapQ(lv, f, i, mod, q, opts, why){
  var old=STAGE_CONTENT[lv].quiz[f][i], at=old.answer, wrong=opts.slice(1), options=[];
  for(var n=0;n<3;n++) options.push(n===at ? opts[0] : wrong.shift());
  STAGE_CONTENT[lv].quiz[f][i]={mod:mod, q:q, options:options, answer:at, why:why, newQ:true};
}

/* Entry */
swapQ("entry",1,0,0,"You use a wrong answer from a chatbot. Who is responsible?",
  ["You are.","The chatbot.","Nobody."],"AI can help, but you make the choice. 'The computer said so' is not a good reason (Module 1).");
swapQ("entry",0,6,3,"You saved your work on a college computer, not in Google Drive. What can go wrong?",
  ["You cannot open it at home or on another computer.","Nothing. It is safe there.","Your tutor will mark it twice."],"Save it in Google Drive, so you can open it anywhere (Module 4).");
swapQ("entry",1,8,4,"You want to hear your letter, so you can find mistakes. What tool do you use?",
  ["Read aloud.","Speak to type.","Insert, then Image."],"Read aloud reads your words to you (Module 5).");
swapQ("entry",1,9,4,"Typing is hard for you. How can you write your email?",
  ["Use speak to type.","Ask a friend to write it for you.","Do not send it."],"Speak to type writes the words you say (Module 5).");
swapQ("entry",0,10,5,"You write a message in your class group chat. Who can see it?",
  ["Everyone in the group.","Only your best friend.","Nobody. It is private."],"Everyone in a group chat can see your message (Module 6).");

/* Level 1 */
swapQ("l1",1,0,0,"An AI tool gives you a neat answer with a statistic in it. Why can't you trust it just because it reads well?",
  ["It predicts likely words, so it can sound right and be wrong","It only uses facts from before 2000","Statistics in AI answers are always made up"],"AI writes what's likely, not what's checked (Module 1).");
swapQ("l1",1,4,2,"Your aunt shares a post about a 'new law' that isn't real. She believes it. What's the best thing to do?",
  ["Show her where to check it, such as GOV.UK","Share it too, just in case it's true","Report her account"],"She's sharing misinformation by mistake. Help her check (Module 3).");
swapQ("l1",0,6,3,"Your laptop asks to install an update the night before your deadline. What's best?",
  ["Save your work, then let it update tonight","Turn off updates for good","Ignore it for the next few months"],"Updates close security gaps. Pick a time that suits you (Module 4).");
swapQ("l1",0,9,4,"You add a new cost in C11. Your total in C12 uses =SUM(C2:C10). What happens?",
  ["The new cost isn't in the total","The total updates by itself","The spreadsheet shows an error"],"The range stops at C10. Change it to C2:C11 (Module 5).");

/* Level 2 */
swapQ("l2",0,6,3,"Your placement uses Microsoft 365. They want your budget as a spreadsheet file. What do you send?",
  ["Your Sheet downloaded as an .xlsx file","A screenshot of your Sheet","Your Sheet downloaded as a .docx file"],".xlsx is Excel's format, so it opens with the formulas working (Module 4).");
swapQ("l2",1,7,3,"You need to find every mention of 'deadline' in a 20-page document. What's quickest?",
  ["Press Ctrl+F and type 'deadline'","Read every page carefully","Press Ctrl+Z and type 'deadline'"],"Ctrl+F finds a word on the page (Module 4).");
swapQ("l2",1,9,4,"Before you send a Word poster to the printers, how do you check everyone can read it?",
  ["Run Check Accessibility on the Review tab and fix what it finds","Make all the text bold","Add more pictures"],"The checker finds missing alt text, poor contrast and more (Module 5).");
swapQ("l2",0,13,6,"You want a £90 jacket with buy now, pay later. What should you ask yourself first?",
  ["Could I pay for it in full today?","Is the jacket in a sale?","How many payments can I spread it over?"],"It's borrowing. If you couldn't pay today, it may be hard to keep up (Module 7).");
swapQ("l2",1,4,2,"A shocking video of a well-known person is going round. What's the best check?",
  ["See if Full Fact or BBC Verify have checked it, and find the original","Count how many people have shared it","Ask an AI detector whether it's real"],"Fact-checkers show their evidence. Detectors often get it wrong (Module 3).");

/* Level 3, Year 1 */
swapQ("l3y1",0,6,3,"Your group's folders are called 'Stuff', 'New' and 'Final bits'. Nobody can find the plan. What's the best fix?",
  ["Agree numbered folders, such as '01 Plan', and move the files","Put everything in one folder","Email the plan to everyone each time it changes"],"A clear, numbered structure means everyone knows where things go (Module 4).");
swapQ("l3y1",0,9,4,"Your leaflet says 'Click here for details'. Screen reader users can list just the links. What should it say?",
  ["'Read the course details'","'CLICK HERE'","The full web address"],"A link should say where it goes (Module 5).");
swapQ("l3y1",0,10,5,"Your email to an employer says 'hope ur ok, any jobs going?'. What's the main problem?",
  ["It's too casual and doesn't say what you want","It's too short for them to read","It should be in capital letters"],"Use their name, full words and say exactly what you're asking for (Module 6).");
swapQ("l3y1",0,12,6,"A new supplier offers cheap gloves for your placement. Before you order, what's the best check?",
  ["Look them up on Companies House, and check their address and reviews","Check that their website looks professional","Ask them if they're a real company"],"A smart website is easy to fake. Check them somewhere else (Module 7).");
swapQ("l3y1",1,2,1,"Your brief allows AI for research. Which uses go in your AI log?",
  ["Every time you use it, including asking it to explain a topic","Only the times you copy its words","Only if your tutor asks to see it"],"A full log shows exactly what AI did, and protects you if anyone asks (Module 2).");
swapQ("l3y1",1,11,5,"A client emails a question you can't answer yet. What's best?",
  ["Reply to say you've got it and when they'll hear back, then ask your supervisor","Wait until you know the answer before you reply","Guess the answer so they're not kept waiting"],"A quick holding reply is professional. Then get the right answer (Module 6).");

/* Level 3, Year 2 */
swapQ("l3y2",0,6,3,"Your manager likes a project app because it has 50 features. What should you ask?",
  ["Which of our needs does it meet, and what does it cost after the trial?","Does it have more features than the others?","Is it the most downloaded app?"],"Compare tools against what the project needs (Module 4).");
swapQ("l3y2",0,10,5,"A week after a meeting, nobody has done their actions. What would most likely have helped?",
  ["Action points with names and deadlines, sent the same day","A longer meeting","Recording the meeting"],"People act on clear actions sent while the meeting is fresh (Module 6).");
swapQ("l3y2",1,3,1,"Your essay quotes Patel's exact words. Your citation says (Patel, 2024). What's missing?",
  ["The page number","The title of the book","Patel's first name"],"A direct quote needs a page number, such as (Patel, 2024, p. 12) (Module 2).");
swapQ("l3y2",1,9,4,"An employer says your portfolio link asks them to sign in. What went wrong?",
  ["It's only shared with you. Change the sharing and test it in a private window","Their internet is too slow","Portfolios always need a sign-in"],"Check links in a private window, to see what others see (Module 5).");
swapQ("l3y2",1,13,6,"A letter says you've missed payments on a loan you never took out. What's most likely?",
  ["Someone has used your identity. Check your credit report and contact the lender","It's a mistake that will fix itself","You must pay it to protect your credit"],"Your credit report shows anything borrowed in your name (Module 7).");

/* Harder questions where the old ones only tested recall: Level 2 (final check B and A) */
swapQ("l2",0,9,4,"You want to compare how many customers each of five shops had last month. Which chart is best?",
  ["A bar chart","A line chart","A pie chart"],"Bar charts compare amounts. Line charts show change over time (Module 5).");
swapQ("l2",0,10,5,"You BCC your tutor on an email to an employer. Who can see that your tutor got a copy?",
  ["Only you and your tutor","Everyone on the email","Only the employer"],"Nobody else on the email can see a BCC address (Module 6).");
swapQ("l2",1,2,1,"Your reference list has sources by Smith, Ahmed and the NHS. What order do they go in?",
  ["Ahmed, NHS, Smith","Smith, Ahmed, NHS, the order you used them","NHS, Smith, Ahmed"],"Harvard reference lists go in A to Z order by author (Module 2).");
swapQ("l2",1,8,4,"You only want to see Monday's sales in a big spreadsheet, without deleting anything. What do you use?",
  ["A filter","Sort","Delete the other rows"],"A filter hides rows for now. Nothing is lost (Module 5).");
/* Level 1 */
swapQ("l1",0,1,0,"AI gives you a list of 'typical nurses', and every one is a woman. What should you do?",
  ["Spot the bias, and don't use the list as it is","Use it, because it came from AI","Ask the AI if it's sure"],"AI can repeat unfair patterns from what it learned. That's bias (Module 1).");
/* Level 3, Year 1 */
swapQ("l3y1",0,5,2,"A study praising a sports drink was paid for by the company that makes it. What should you do?",
  ["Treat it with care, and look for independent research","Trust it, because it's a study","Ignore every study about drinks"],"Who paid for it is a conflict of interest. Look for research by others (Module 3).");
swapQ("l3y1",1,10,5,"You're away from your placement for a week. What should people who email you get?",
  ["An automatic reply saying when you're back and who to contact","No reply until you're back","A reply asking them to email again next week"],"An automatic reply means nobody's left waiting (Module 6).");

/* ---------------- Quick checks ----------------
   swapQC(level, module number from 0, question 0 or 1, question, [right, wrong, wrong], why) */
function swapQC(lv, m, k, q, opts, why){
  var old=STAGE_CONTENT[lv].quickChecks[m][k], at=old.answer, wrong=opts.slice(1), options=[];
  for(var n=0;n<3;n++) options.push(n===at ? opts[0] : wrong.shift());
  STAGE_CONTENT[lv].quickChecks[m][k]={q:q, options:options, answer:at, why:why, newQ:true};
}
swapQC("l2",1,0,"You copy a sentence word for word from a website. What must you do?",
  ["Put it in quotation marks and add a citation","Change a few words so it's yours","Just add the link at the end of your work"],"Exact words need quotation marks and a citation, such as (NHS, 2026).");
swapQC("l2",2,1,"You read a news story about a new study on sleep. What should you look for next?",
  ["The study itself","More news stories that say the same","The comments under the story"],"The study is the primary source. News stories can leave things out.");
swapQC("l2",4,0,"You want the lowest price from a list in C2 to C9. What do you type?",
  ["=MIN(C2:C9)","=MAX(C2:C9)","=COUNT(C2:C9)"],"MIN finds the lowest number. MAX finds the highest.");
swapQC("l3y1",6,1,"You bought supplies with the company card. What do you do with the receipt?",
  ["Keep it with the invoice, where the business keeps its records","Throw it away once the supplies arrive","Keep it in your own wallet"],"Businesses must keep records of what they spend.");

/* Minutes for each module, worked out in December 2026 from what's on each screen: reading speed for the level,
   plus time for each activity and Do it now task. Recalculate with the learner tests if modules change. */
var MODULE_MINS={"entry": {"m1": 25, "m2": 22, "m3": 19, "m4": 25, "m5": 22, "m6": 24, "m7": 24}, "l1": {"m1": 30, "m2": 29, "m3": 24, "m4": 30, "m5": 30, "m6": 31, "m7": 30}, "l2": {"m1": 35, "m2": 34, "m3": 28, "m4": 29, "m5": 33, "m6": 32, "m7": 35}, "l3y1": {"m1": 30, "m2": 29, "m3": 25, "m4": 29, "m5": 27, "m6": 28, "m7": 29}, "l3y2": {"m1": 32, "m2": 28, "m3": 30, "m4": 26, "m5": 25, "m6": 29, "m7": 26}};
function moduleMins(m){ var t=MODULE_MINS[state.level]; return (t && t[m.id]) || Math.round(m.mins*(C().pace||1)); }

/* ---------------- Wrong answers that length can't give away (24 December 2026) ----------------
   The right answer was so often the longest that choosing the longest every time passed some final checks.
   Each line swaps one wrong answer for a fuller, more believable one. Right answers and their places don't change.
   fuller(level, set, question, old wrong answer, new wrong answer). Set A or B is a final check, Q is the quick checks
   (two per module). Questions count from 0. */
function fuller(lv, set, n, from, to){
  var s=STAGE_CONTENT[lv], q=set==="Q" ? s.quickChecks[Math.floor(n/2)][n%2] : s.quiz[set==="A"?0:1][n], at=q.options.indexOf(from);
  if(at<0 || at===q.answer){ if(window.console) console.error("fuller: check "+lv+" "+set+n); return; }
  q.options[at]=to;
}
[
 ["entry","A",4,"Share it quickly.","Share it quickly to warn people."],
 ["entry","A",7,"Buy a new computer.","Tap the screen many times until it works."],
 ["entry","A",9,"Add more pictures.","Add more pictures to make it look good."],
 ["entry","B",1,"Believe it.","Believe it, because it sounds sure."],
 ["entry","B",4,"It is very important.","It is very important and you must be fast."],
 ["entry","B",7,"Start again.","Start again and write it all a second time."],
 ["entry","B",12,"Give the code.","Give the code, because the bank needs it."],

 ["l1","Q",4,"Send it to someone who'll know","Share it with a friend and ask if they think it's true"],
 ["l1","Q",9,"'Photo'","'A photo of a safety sign at work'"],

 ["l2","A",0,"They copy each other","One searches the whole internet and the other makes everything up"],
 ["l2","A",4,"Which one has more likes?","Which one has been shared by more people?"],
 ["l2","A",5,"Nothing","Nothing, because the numbers on the chart are correct"],
 ["l2","A",7,"Make a new account","Make a second account and save your new work there"],
 ["l2","A",11,"'Good'","'Really good, well done, I liked all of it'"],
 ["l2","A",12,"A normal check","A normal check to prove you're a real seller"],
 ["l2","B",1,"It's definitely true","It's true, because two separate tools can't both be wrong"],
 ["l2","B",3,"Use it only for the plan","Use it only for the plan, because that isn't marked"],
 ["l2","B",5,"It used percentages","It should have asked about other subjects too"],
 ["l2","B",6,"Tell them to use Google","Ask them to make a Google account so they can open it"],
 ["l2","B",11,"Turn your camera off","Turn your camera off so nobody can see what you're doing"],
 ["l2","B",12,"Nothing, it's old","Nothing, as long as you haven't noticed anything strange in your account"],
 ["l2","B",13,"Allow it","Allow it, because the app won't work without them"],
 ["l2","Q",3,"Asking AI to check your final draft","Asking AI to check your final draft and improve the wording"],
 ["l2","Q",4,"How many people shared it","Whether other accounts are sharing the same headline"],
 ["l2","Q",9,"It looks neater","It makes room for the labels and looks neater"],
 ["l2","Q",13,"Wait and see","Wait a week to see if it happens again"],

 ["l3y2","A",0,"Whether it works on phones","Whether it works on everyone's phone as well as on laptops"],
 ["l3y2","A",2,"General advice on AI from the internet","The rules your college gave you for your last qualification"],
 ["l3y2","A",3,"Only if you quote it word for word","Only if some of the original sentences are still the same"],
 ["l3y2","A",4,"Who said it?","Has anyone else reported the same thing?"],
 ["l3y2","A",5,"It should have used percentages","It should have given that result as a percentage"],
 ["l3y2","A",7,"Let them work separately and send their part by email","Let them work separately and email their part to someone else to add"],
 ["l3y2","A",9,"Leave it out, because it wasn't all yours","Leave it out, because employers only want to see work that's all yours"],
 ["l3y2","A",11,"Yes, if it's only for your own notes","Yes, as long as it's only for your own notes and you delete it later"],
 ["l3y2","B",0,"It can't read modern CVs","It won't be able to read CVs written in a modern layout"],
 ["l3y2","B",2,"Saying which tool you used","Saying which tool and which version you used"],
 ["l3y2","B",4,"1,000 people who replied to an online poll","10,000 people who chose to reply to a poll on social media"],
 ["l3y2","B",5,"It has too few years to show","It covers too many years to show a clear pattern"],
 ["l3y2","B",7,"Never switch mid-project","Say no, because you should never change tools once a project has started"],
 ["l3y2","B",11,"Make the account private and keep it","Make the account private, so there's no need to delete the post"],
 ["l3y2","Q",1,"It can't read applications written in different fonts","It can't read applications that are written in unusual fonts or layouts"],
 ["l3y2","Q",7,"Word files are always more secure","Security: Word files are always safer than files made in other apps"],
 ["l3y2","Q",11,"Look at your own profiles while logged in","Look through your own profiles while you're logged in to each one"],
 ["l3y2","Q",12,"You've been paid for one week's holiday","You've been paid for one week, and the rest will come next month"]
].forEach(function(x){ fuller(x[0],x[1],x[2],x[3],x[4]); });
