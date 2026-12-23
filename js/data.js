"use strict";
/* Content shared by every stage: sectors, stages, module names, the progression plan and links.
   The teaching content for each stage is in its own file, for example js/stage-l1.js.
   Use straight quotes; put speech in single quotes. */
var COURSE_NAME = "Digital Literacy in the Age of AI";

/* aiSlip: an AI mistake that would matter in this sector.   claim: something to fact-check.
   source: where a good answer would come from.   data: information that must stay out of AI tools and posts.
   file: a clear file name.   job: an everyday digital job in this sector. */
var SECTORS = [
 {id:"business", mono:"BU", label:"Business & Professional", sub:"Business, admin, finance, law, management",
  aiSlip:"An AI tool could make up a sales figure for a client report, and it would look just as neat as the real ones.",
  claim:"A new app is guaranteed to double a small business's sales in 30 days", source:"reviews and news on other websites, away from the seller's own page",
  data:"client names, contact details and account information", file:"Business_ClientLetter_2027-01-14", job:"sending a client the right version of a document",
  l1files:"You'll send clients documents. Name each version clearly, so you never send an old one.", l1docs:"A clear letter or report helps a client trust you. Use headings, short sentences and a clear title.", l1guide:"answering client emails, for new staff"},
 {id:"digital", mono:"DI", label:"Computing & Digital", sub:"IT, software, cyber, digital media tech",
  aiSlip:"An AI tool could give you code that runs but leaves a security hole, or suggest a command that deletes files.",
  claim:"This free tool removes every virus from your computer in one click", source:"the National Cyber Security Centre or the software maker's own site",
  data:"passwords, access keys and customer records", file:"Computing_NetworkDiagram_2027-01-14", job:"keeping a clear record of a fault and how it was fixed",
  l1files:"You'll keep records of faults and fixes. Save each one in a folder for that job, so anyone can find it later.", l1docs:"Clear instructions help people fix a problem themselves. Number the steps and give screenshots alt text.", l1guide:"setting up 2-step verification, for staff"},
 {id:"childcare", mono:"CH", label:"Childcare & Early Years", sub:"Nurseries, pre-schools, primary support",
  aiSlip:"An AI tool could suggest a snack for a toddler group that includes a choking risk or an allergen.",
  claim:"Babies sleep safely in any position as long as the room is warm", source:"the NHS website or your setting's own guidance",
  data:"children's names, photos and family details", file:"EarlyYears_ActivityPlan_2027-01-14", job:"writing up an observation and saving it where only the right staff can see it",
  l1files:"You'll write observations about children. Save them where only the right staff can see them, with a clear name and date.", l1docs:"Parents and staff read notices quickly. Use a clear title, short lines and pictures that help.", l1guide:"what to pack for nursery, for parents"},
 {id:"health", mono:"HE", label:"Health & Social Care", sub:"NHS, care homes, community support",
  aiSlip:"An AI tool could give the wrong advice about a medicine and sound completely sure.",
  claim:"This supplement cures diabetes, so you can stop your tablets", source:"the NHS website or a pharmacist",
  data:"anything about a patient or service user, including their first name", file:"HealthCare_CarePlanTask_2027-01-14", job:"updating a care record accurately at the end of a visit",
  l1files:"You'll update care records. Save them in the right place straight away, so the next carer has the latest information.", l1docs:"Clear care plans help everyone give the right care. Use headings, short steps and plain words.", l1guide:"handwashing, for new carers"},
 {id:"construction", mono:"CO", label:"Construction & Trades", sub:"Building, plumbing, electrical, plastering, groundworks, rail track",
  aiSlip:"An AI tool could give you the wrong mix ratio or cable size, and someone could be hurt.",
  claim:"You don't need to check for pipes and cables if the hole is less than 5cm deep", source:"the Health and Safety Executive or the manufacturer's instructions",
  data:"customers' addresses, alarm codes and photos of their homes", file:"Construction_SitePhotos_2027-01-14", job:"taking clear site photos and saving them under the right job",
  l1files:"You'll take photos on site. Save them in a folder for each job, named with the job and the date.", l1docs:"A clear method statement can stop someone getting hurt. Use headings, numbered steps and a clear title.", l1guide:"checking for pipes and cables before drilling, for new apprentices"},
 {id:"engineering", mono:"EN", label:"Engineering & Automotive", sub:"Engineering, motor vehicle, EV & green tech, polymer & manufacturing",
  aiSlip:"An AI tool could make up a torque setting, and a wheel could come loose.",
  claim:"One torque setting works for the wheel nuts on every car", source:"the manufacturer's workshop manual",
  data:"customers' registration numbers, addresses and payment details", file:"MotorVehicle_ServiceSheet_2027-01-14", job:"recording test results on a digital job sheet",
  l1files:"You'll record test results on job sheets. Save each one under the vehicle or job number, so it's easy to find.", l1docs:"Clear workshop instructions stop mistakes. Use numbered steps, pictures that help and a clear title.", l1guide:"checking tyre tread, for new apprentices"},
 {id:"hairbeauty", mono:"HB", label:"Hair, Beauty & Barbering", sub:"Salons, barbershops, spas",
  aiSlip:"An AI tool could tell you to skip a patch test, and a client could have a bad reaction.",
  claim:"This treatment clears acne for good in one session, and here's the photo to prove it", source:"the NHS website or the product maker's instructions",
  data:"clients' phone numbers, health answers and photos", file:"Hair_ColourConsultation_2027-01-14", job:"keeping client record cards up to date",
  l1files:"You'll keep client record cards. Update them after every visit, so the next stylist knows what was used.", l1docs:"Clear aftercare advice helps clients look after their hair or skin. Use short steps and plain words.", l1guide:"aftercare after a colour, for clients"},
 {id:"hospitality", mono:"HO", label:"Hospitality, Catering & Bakery", sub:"Kitchens, restaurants, hotels, bakeries, licensed hospitality",
  aiSlip:"An AI tool could leave an allergen out of a recipe, and a guest could become seriously ill.",
  claim:"Picking the nuts out of a dish makes it safe for someone with a nut allergy", source:"the Food Standards Agency",
  data:"guests' names, bookings and allergy details", file:"Catering_AllergenChart_2027-01-14", job:"updating the allergen chart when a recipe changes",
  l1files:"You'll update the allergen chart when a recipe changes. Save the new version clearly, so nobody uses the old one.", l1docs:"A clear allergen chart can save a life. Use headings, a clear table and text that's big enough to read.", l1guide:"checking allergens before serving, for new staff"},
 {id:"creative", mono:"CR", label:"Creative Arts & Media", sub:"Art, design, media, music, performing arts, photography, games",
  aiSlip:"An AI image tool could copy another artist's style so closely that a client gets a complaint.",
  claim:"This dramatic photo was taken in Wolverhampton last night", source:"a reverse image search and local news sites",
  data:"unreleased client work and photos of people who haven't agreed", file:"Media_PosterDraft_v2_2027-01-14", job:"sending a client the right file in the right format",
  l1files:"You'll send clients files. Name each version clearly, so you always send the right one in the right format.", l1docs:"Clear briefs and proposals win work. Use headings, short sections and pictures that explain.", l1guide:"how to give feedback on a design, for clients"},
 {id:"sport", mono:"SP", label:"Sport & Fitness", sub:"Coaching, gyms, leisure, sports therapy",
  aiSlip:"An AI tool could write a training plan that ignores someone's injury.",
  claim:"Athletes should cut out water before a match to stay light", source:"the NHS website or the sport's governing body",
  data:"members' health answers and photos of young players", file:"Sport_SessionPlan_2027-01-14", job:"sharing a session plan with the rest of the coaching team",
  l1files:"You'll share session plans with your team. Keep them in one shared folder, named by date and group.", l1docs:"A clear session plan keeps people safe. Use headings, timings and short steps.", l1guide:"warming up safely, for new members"},
 {id:"travel", mono:"TR", label:"Travel & Tourism", sub:"Airlines, hotels, travel agencies, visitor attractions",
  aiSlip:"An AI tool could give out-of-date passport rules, and a family could be turned away at the airport.",
  claim:"UK travellers don't need to check passport rules for Europe", source:"the foreign travel advice pages on GOV.UK",
  data:"passport numbers, bookings and travel dates", file:"Travel_CityBreakPlan_2027-01-14", job:"checking a customer's booking before you confirm it",
  l1files:"You'll check bookings before you confirm them. Save each one under the customer's booking reference, so it's easy to find.", l1docs:"Clear travel information helps customers avoid problems. Use headings, dates and short steps.", l1guide:"checking passport rules before they travel, for customers"},
 {id:"uniformed", mono:"UP", label:"Uniformed Public Services", sub:"Police, fire, ambulance, armed forces, security",
  aiSlip:"An AI tool could describe an incident that never happened, and people could panic.",
  claim:"This video shows a big fire in the city centre right now", source:"the fire service's or police force's official account",
  data:"names of people involved in an incident, and shift or location details", file:"PublicServices_IncidentReport_2027-01-14", job:"writing a clear, factual incident report",
  l1files:"You'll write incident reports. Save each one with the date and a reference, where only the right people can see it.", l1docs:"A clear, factual report helps others act quickly. Use headings, times and plain words.", l1guide:"what to do in a fire drill, for cadets"},
 {id:"education", mono:"ED", label:"Education & Training", sub:"Teaching, learning support, training roles",
  aiSlip:"An AI summary of safeguarding guidance could miss out the step where you report a concern.",
  claim:"Pupils only learn if teaching matches their learning style", source:"the Education Endowment Foundation or your course materials",
  data:"learners' names, marks and support needs", file:"Education_ReadingActivity_2027-01-14", job:"making a worksheet that every learner can read",
  l1files:"You'll make worksheets and keep records. Save them in folders by class and date, so you can find them again.", l1docs:"Worksheets that every learner can read help everyone take part. Use a clear font, headings and short steps.", l1guide:"using the college library, for learners"},
 {id:"science", mono:"SC", label:"Science & A Levels", sub:"Applied science, labs, academic study routes",
  aiSlip:"An AI tool could give you a reference to a study that doesn't exist.",
  claim:"Scientists have proved that we only use 10% of our brains", source:"your textbook or a science site such as the NHS or a university",
  data:"other people's results, and names on samples or surveys", file:"Science_TitrationResults_2027-01-14", job:"recording results in a table exactly as you saw them",
  l1files:"You'll record results. Save each set with the experiment and the date, exactly as you measured them.", l1docs:"A clear method lets someone else repeat your experiment. Use numbered steps and a clear table.", l1guide:"staying safe in the lab, for new students"},
 {id:"general", mono:"EV", label:"Everyday life and work", sub:"ESOL, foundation courses, or not sure yet",
  aiSlip:"An AI tool could give you the wrong opening times for your doctor's surgery, and you could miss your appointment.",
  claim:"The council is giving every family £500 if you reply with your bank details today", source:"the council's own website",
  data:"your bank details, your home address, and your children's names and photos", file:"Personal_CV_2027-01-14", job:"filling in a job application form online",
  l1files:"You'll fill in forms and keep copies. Save each one with a clear name and date, so you can find it when you need it.", l1docs:"A clear CV or letter helps people say yes. Use headings, short lines and plain words.", l1guide:"applying for a job online, for a friend"}
];

/* A stage that isn't ready can be previewed by adding ?preview=<stage id> to the address, for example ?preview=l2.
   Learners without that address still see it as coming soon. */
var PREVIEW_STAGE = (function(){ try{ var m = /[?&]preview=([a-z0-9]+)/.exec(location.search); return m ? m[1] : ""; }catch(e){ return ""; } })();
/* Screen titles that name the sector. The 'Everyday life and work' option has no sector, so it reads more naturally. */
function secT(prefix){
  if(state.sector==="general") return prefix==="At work in " ? "At work" : "In everyday life";
  return prefix + sector().label;
}
function stageOpen(l){ return !!(l && (l.ready || l.id===PREVIEW_STAGE)); }
/* The six stages. ready:false stages show as 'coming next' and can't be chosen yet. */
var STAGES = [
 {id:"entry", label:"Entry", short:"ENTRY", sub:"First steps, with support.", ready:true},
 {id:"l1", label:"Level 1", short:"LEVEL 1", sub:"Doing everyday digital tasks on your own.", ready:true},
 {id:"l2", label:"Level 2", short:"LEVEL 2", sub:"Solving problems and making your own judgements.", ready:true},
 {id:"l3y1", label:"Level 3, Year 1", short:"LEVEL 3 Y1", sub:"Using digital skills in your sector.", ready:true},
 {id:"l3y2", label:"Level 3, Year 2", short:"LEVEL 3 Y2", sub:"Getting ready for work or university.", ready:true},
 {id:"l4", label:"Level 4 to HND", short:"LEVEL 4", sub:"Leading other people's digital work.", ready:false}
];

/* Module names stay the same at every stage. dfe = areas of the DfE Essential digital skills standards (December 2026). */
var MODULES = [
 {id:"m1", title:"Understanding AI", mins:14, dfe:"Devices and information; safe and legal"},
 {id:"m2", title:"Using AI honestly", mins:15, dfe:"Creating and editing; safe and legal"},
 {id:"m3", title:"Checking what's true", mins:13, dfe:"Devices and information"},
 {id:"m4", title:"Devices, files and cloud", mins:16, dfe:"Devices and information"},
 {id:"m5", title:"Creating and editing", mins:16, dfe:"Creating and editing; safe and legal"},
 {id:"m6", title:"Communicating and sharing", mins:13, dfe:"Communicating and collaborating; safe and legal"},
 {id:"m7", title:"Staying safe with money, accounts and time", mins:17, dfe:"Transacting; safe and legal"},
 {id:"final", title:"Final check and your certificate", mins:10}
];

/* What learners do in each module at each stage. Shown in the tutor guide, and the next stage is
   previewed on the learner's certificate screen. Order: entry, l1, l2, l3y1, l3y2, l4. */
var PROGRESSION = {
 m1:["Spot when you're using AI, and know that it can be wrong.",
     "Explain in simple words how AI gets things wrong, and check one of its answers.",
     "Compare answers from two AI tools and say which you'd trust, and why.",
     "Test an AI tool on a task from your sector and write up what it got wrong.",
     "Judge whether an AI tool is suitable for a job, including bias, cost and privacy.",
     "Write a case for or against using an AI tool in a team, and say who is accountable for it."],
 m2:["Know that your work has to be your own, and ask before you use AI.",
     "Follow the assessment rules and write a simple statement saying how you used AI.",
     "Decide what's allowed in different briefs and reference the sources you used.",
     "Keep a full record of AI use for a sector project, with prompts, screenshots and drafts.",
     "Defend your AI use in a longer piece of work, and reference to the standard a university expects.",
     "Write AI-use rules for a team, covering confidentiality, checking and sign-off."],
 m3:["Spot a message that looks wrong and ask someone about it.",
     "Use SIFT to check a post before you share it.",
     "Compare sources that disagree and decide which is stronger.",
     "Check a claim from your sector and trace it to the original source.",
     "Judge the evidence behind a study or a chart, including what has been left out.",
     "Set the checking process a team uses before information goes to clients or the public."],
 m4:["Log in, open an app, save a file and find it again.",
     "Name and organise files, recover an old version and work through a simple fault.",
     "Back up your work, protect your files and fix problems that have more than one cause.",
     "Set up and run a shared project space for a sector task.",
     "Choose the right tools for a project and explain your choice.",
     "Plan how a team stores, protects and gets back its information."],
 m5:["Type, edit and save a short document with a picture.",
     "Make a clear document with headings, a picture people can use and a simple spreadsheet.",
     "Use data to answer a question, with a chart and a short explanation.",
     "Make a piece of work for a real sector audience that meets accessibility basics.",
     "Produce a portfolio piece you could show an employer or a university.",
     "Lead a digital project, check its accessibility and explain the ethics and data choices."],
 m6:["Send a clear message to someone you know.",
     "Choose the right way to contact someone and share a document safely.",
     "Work with others on a shared document using comments, versions and the right permissions.",
     "Keep up a professional conversation with a client or employer online.",
     "Run an online meeting or project, and check your online presence before you apply for jobs.",
     "Set the communication standards for a team, including contact with clients."],
 m7:["Know what to keep private and who to tell if something goes wrong.",
     "Spot a scam, secure an account and check a purchase before you pay.",
     "Manage subscriptions and a budget, and compare privacy settings across apps.",
     "Book, order or buy safely for a work task and keep the records.",
     "Look after your money, identity and wellbeing as you move into work or university.",
     "Assess digital risks for a team and plan what happens after an incident."]
};

/* Self-rating at the start and end: the five DfE areas in plain words. */
var SELF_AREAS=["Files and devices: I can organise my files and sort out simple problems","Creating: I can make clear documents and simple spreadsheets","Communicating: I can choose the right channel and share files safely","Buying and paying: I can shop, pay and spot scams online","Staying safe: I can protect my accounts and check what's true"];
var RATE_LABELS=["Not yet","With help","On my own","I can teach it"];
var PASS_MARK=10; /* of 14 */
