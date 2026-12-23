"use strict";
/* Tutor guide: built from the same files as the course, so it always matches what learners see. */
function stripHtml(html){ var d=document.createElement("div"); d.innerHTML=html; return (d.textContent||"").replace(/\s+/g," ").trim(); }
function answersFor(id){
  /* Read the activities straight from the screens so the answers can't drift from the course. */
  var out=[], keepC=classifyScreen, keepS=scenarioScreen;
  classifyScreen=function(t,i,intro,items,m,lab){ var L=lab||LAB_DO; out.push(t+" "+items.map(function(x){ return (x.kind?x.kind+": ":"")+x.text.replace(/\.$/,"")+" ("+(x.pro?L.yes:L.no).toLowerCase()+")"; }).join("; ")+"."); return keepC(t,i,intro,items,m,lab); };
  scenarioScreen=function(t,i,sit,opts,m){ var b=opts.filter(function(o){return o.best;})[0]; out.push(t+". Best answer: "+b.text+" "+b.why); return keepS(t,i,sit,opts,m); };
  var r=C().render[id](); classifyScreen=keepC; scenarioScreen=keepS;
  var sc=r.screens.filter(function(x){ return x && x.t; });
  sc.forEach(function(x){ if(x.key) out.push(x.key); });
  return {screens:sc, answers:out};
}
function totalMins(){ return MODULES.reduce(function(a,m){return a+(m.id==="final"?m.mins:moduleMins(m));},0); }
function tutorPack(){
  var s=sector(), c=C(), L=[], p=function(x){ L.push(x); };
  p("# "+COURSE_NAME+": tutor guide");
  p("This shows the "+levelLabel()+" stage with examples for "+s.label+". Change the sector or stage at the top to see a different version.");
  p("## Before you use it with a group");
  p("The course sends learners to you for these, so have them ready:");
  p("- the college's AI rules for students, and where they can read them");
  p("- what the brief and the awarding body say about AI for their assessed work");
  p("- the current JCQ 'Information for Candidates: AI', to hand out before coursework starts");
  p("- the college safeguarding contact, and how to report a concern");
  p("- who to contact in IT about accounts and scam emails");
  p("- which AI tools learners are allowed to use, and any age limits");
  p("The course tells learners to follow the stricter rule if two rules don't match. That's our advice, and JCQ doesn't say it, so check it fits college policy.");
  p("## How it works");
  p("Learners choose their sector and stage, then work through seven modules and a final check. Plan for about "+Math.round(totalMins()/5)*5+" minutes at this stage, "+(c.nextSteps?"plus time for the half-term activities":"including the practical tasks")+", spread over several sessions.");
  if(c.doIt) p("At this stage the modules don't follow one pattern. Each mixes different activities: putting steps in order, spotting the problems in an email or post, choosing the better of two versions and saying why, writing an answer then comparing it with a model, and 'think first' questions. Quick-check questions can come in the middle of a module. Each module runs in a different order, so learners can't predict what comes next. A question from an earlier module comes back to help it stick. Every module has a 'Do it now' practical task based on the learner's sector, which they can do on their own, and the course checks their answers before they move on. Some modules also have 'Try it for real' practice in working copies of a spreadsheet, Google Drive, email, sharing or privacy settings. What learners do goes in their learning record, which they can print separately from their one-page certificate.");
  if(c.nextSteps) p("Each module has short screens with one idea each, activities with feedback, a review, two quick-check questions and a 'My next step' screen. On that screen learners choose one thing they will do from now on, or write their own. A module is complete when the activities, the quick check and the next step are done. At the end, learners see their start ratings beside their ratings now, choose the skill to work on first, and pick their top three steps.");
  else p("Each module has short screens with one idea each, activities with feedback, a review, two quick-check questions and a practical task called 'Do it for real'. A module is complete when the activities, the quick check and the task are done. Learners have to tick the task and write a short record of what they did.");
  p("The final check has 14 questions and the pass mark is "+PASS_MARK+". Anyone who doesn't pass is told which modules to go back to, then gets a different set of questions.");
  p("The printed certificate includes their self-ratings and "+(c.nextSteps?"the steps they chose":"what they wrote for each task")+", so you can keep it as evidence. Progress saves in the browser on the device they use. Nothing goes to Moodle or any other college system.");
  p("This is a college programme. It uses the DfE Essential digital skills standards (December 2026) as a guide to level. It isn't an Essential Digital Skills qualification and doesn't cover every statement in the standards.");
  p("## How learners move up");
  p("The seven module names stay the same at every stage and the work gets harder. The DfE standards stop at Level 2, so the Level 3 and Level 4 stages are the college's own.");
  p("Ready now: "+STAGES.filter(function(x){return x.ready;}).map(function(x){return x.label;}).join(", ")+". The other stages are planned below.");
  MODULES.slice(0,7).forEach(function(m){ p("### "+m.title); STAGES.forEach(function(st,i){ p("- "+st.label+": "+PROGRESSION[m.id][i]); }); });
  MODULES.slice(0,7).forEach(function(m,i){
    var a=answersFor(m.id), t=c.tasks[m.id];
    p("## Module "+(i+1)+": "+m.title+" (about "+moduleMins(m)+" minutes)");
    p("Learners are told: 'In this module you will learn to "+c.outcomes[i].replace(/\.$/,"")+".'");
    p("DfE "+levelLabel()+" statements it draws on: "+c.dfe[m.id].join("; ")+".");
    p("Teaching tip: "+c.tutorNotes[i]);
    p("### Screens"); p(a.screens.map(function(x){return x.t;}).join("; ")+".");
    p("### Key words"); c.keywords[m.id].forEach(function(g){ p("- "+g[0]+": "+g[1]); });
    p("### Activity answers"); a.answers.forEach(function(x){ p("- "+x); });
    p("### Quick check answers"); c.quickChecks[i].forEach(function(q){ p("- "+q.q+" Answer: "+q.options[q.answer]+"."); });
    if(c.nextSteps){ p("### My next step (learners choose one or write their own)"); c.nextSteps[m.id].forEach(function(x){ p("- "+x); });
      p("### Activity for the first half-term: "+t.title); t.steps().forEach(function(x){ p("- "+x); }); p("Ask them: "+t.record); }
    if(c.doIt && DOIT_FIELDS[state.level+"-"+m.id]){ var d=DOIT_FIELDS[state.level+"-"+m.id]; p("### Do it now: "+d.title); p("Learners fill in: "+d.fields.map(function(f){return f.label.toLowerCase();}).join("; ")+". It starts from an example for the learner's sector, and they can do it on their own with what the module has taught. What they write goes in their learning record, so you can ask them about it."); }
    if(typeof SIM_INFO!=="undefined") Object.keys(SIM_INFO).forEach(function(k){ var x=SIM_INFO[k]; if(k.indexOf(state.level+":")===0 && x.mod===m.id) p("### "+x.title.replace(/^Try it: /,"Try it for real: ")+"\n\nHands-on practice in a working copy of the screen. The course checks what the learner did, and shows how after two tries."); });
    if(!c.nextSteps){ p("### Practical task: "+t.title); t.steps().forEach(function(x){ p("- "+x); }); p("Learners record: "+t.record); }
    p("Optional extra: "+c.extras[m.id]);
  });
  p("## Final check answers (pass mark "+PASS_MARK+" out of 14)");
  c.quiz.forEach(function(form,f){ p("### Set "+"AB"[f]+(f?", used on a retake":", used first")); form.forEach(function(q,i){ p((i+1)+". (Module "+(q.mod+1)+") "+q.q+" Answer: "+q.options[q.answer]+"."); }); });
  p("## Self-rating, at the start and the end"); p("Learners choose from: "+RATE_LABELS.join(", ").toLowerCase()+"."); (c.selfAreas||SELF_AREAS).forEach(function(h){ p("- "+h); });
  if(!c.nextSteps){ p("## Commitments (learners choose three)"); c.pledges.forEach(function(x){ p("- "+x); }); }
  p("## Sector examples");
  SECTORS.forEach(function(x){ p("### "+x.label); p("- AI mistake: "+x.aiSlip); p("- Claim to check: "+x.claim+". Look at "+x.source+"."); p("- Keep out of AI tools and posts: "+x.data+"."); });
  p("## Sources"); p("- [Essential digital skills standards, DfE, December 2026](https://www.gov.uk/government/publications/essential-digital-skills-standards-2026)"); p("- [AI use in assessments, JCQ, revised 20 November 2026](https://www.jcq.org.uk/knowledge-hub/ai-use-in-assessments-your-role-in-protecting-the-integrity-of-qualifications/)"); p("- [Passkeys: what you need to know, NCSC](https://www.ncsc.gov.uk/information/passkeys-what-you-need-to-know)"); p("- [Report Fraud](https://www.reportfraud.police.uk/)");
  p("Checked 21 December 2026. Check the JCQ guidance again at the start of each year.");
  return L.join("\n\n").replace(/(\n\n)(?=- |\d+\. )/g,"\n");
}
function mdToHtml(md){
  var out=[], open="";
  function inline(t){ return esc(t).replace(/\[(.+?)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'); }
  function list(tag){ if(open!==tag){ if(open) out.push("</"+open+">"); if(tag) out.push("<"+tag+">"); open=tag; } }
  md.split("\n").forEach(function(line){
    var m;
    if((m=line.match(/^(#{1,3}) (.*)/))){ list(""); out.push("<h"+m[1].length+">"+inline(m[2])+"</h"+m[1].length+">"); }
    else if((m=line.match(/^- (.*)/))){ list("ul"); out.push("<li>"+inline(m[1])+"</li>"); }
    else if((m=line.match(/^\d+\. (.*)/))){ list("ol"); out.push("<li>"+inline(m[1])+"</li>"); }
    else if(line.trim()){ list(""); out.push("<p>"+inline(line)+"</p>"); }
  });
  list(""); return out.join("\n");
}
function renderTutor(){ state.sector=$("tSector").value; state.level=$("tLevel").value; $("tutorBody").innerHTML=mdToHtml(tutorPack()); }
(function(){
  $("tSector").innerHTML=SECTORS.map(function(s){return '<option value="'+s.id+'">'+esc(s.label)+'</option>';}).join("");
  $("tLevel").innerHTML=STAGES.filter(function(l){return stageOpen(l);}).map(function(l){return '<option value="'+l.id+'">'+esc(l.label)+'</option>';}).join("");
  $("tSector").addEventListener("change",renderTutor); $("tLevel").addEventListener("change",renderTutor);
  $("tDownload").addEventListener("click",function(){
    var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([tutorPack()],{type:"text/markdown;charset=utf-8"}));
    a.download="digital-literacy-tutor-guide-"+state.level+"-"+state.sector+".md"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
  });
  renderTutor();
})();
