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
swapQ("entry",1,0,0,"A chatbot says your class is in Room 9. What do you do?",
  ["Check your timetable.","Go to Room 9.","Ask the chatbot again."],"A chatbot can be wrong. Check your timetable (Module 1).");
swapQ("entry",0,6,3,"You saved your work on a college computer, not in Google Drive. What can go wrong?",
  ["You cannot open it at home or on another computer.","Nothing. It is safe there.","Your tutor will mark it twice."],"Save it in Google Drive, so you can open it anywhere (Module 4).");
swapQ("entry",1,8,4,"There is a red line under a word in your letter. What do you do?",
  ["Check how the word is spelled.","Delete the whole sentence.","Leave it. It does not matter."],"A red line means the spelling may be wrong (Module 5).");
swapQ("entry",1,9,4,"Typing is hard for you. How can you write your email?",
  ["Use speak to type.","Ask a friend to write it for you.","Do not send it."],"Speak to type writes the words you say (Module 5).");
swapQ("entry",0,10,5,"You are ill and cannot come to college. What is a good subject for your email?",
  ["Absent today","Hello","Email"],"The subject says what the email is about (Module 6).");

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
swapQ("l3y1",1,2,1,"Your tutor asks you to show that an essay is your own. What's the strongest evidence?",
  ["Your version history, drafts and AI log","Saying how hard you worked on it","An AI detector saying it was written by a person"],"They show how your work grew over time (Module 2).");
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
