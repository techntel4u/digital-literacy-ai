"use strict";
/* ================= STATE AND SAVING ================= */
function freshState(){
  return {sector:null, level:null, name:"", email:"", personCode:"", current:0, pos:{}, done:{}, picks:{},
    tasks:{}, taskTick:{}, stretch:{}, pledges:[], quizScore:null, quizAnswers:{}, quizAttempts:0,
    quizForm:0, qcDone:{}, selfStart:{}, selfEnd:{}, startCheck:null, nextSteps:{}, focusArea:null, topThree:[], work:{}, selfVer:0, flow:"", seen:{},
    readAloud:false, autoPlay:false, completedOn:"", completedISO:"", credentialId:"", credentialSent:false, recorded:false};
}
var state = freshState();
var SAVE_BASE = "digital-literacy-ai-v1";
/* The content of the stage the learner has chosen, for example js/stage-l1.js. */
function C(){ return STAGE_CONTENT[state.level] || STAGE_CONTENT.l1; }
/* Google sign-in is on when a client ID is set in js/config.js. */
var GOOGLE_MODE = !!(window.COURSE_CONFIG && COURSE_CONFIG.googleClientId) &&
  (COURSE_CONFIG.signIn !== "test" || /[?&]signin=test\b/.test(location.search));
function allowedDomains(){ return String(COURSE_CONFIG.allowedDomain||"").toLowerCase().split(/[\s,]+/).map(function(d){ return d.replace(/^@/,""); }).filter(Boolean); }
/* Each signed-in account gets its own saved progress, so shared computers don't mix learners up.
   Each stage is saved separately too, so moving up a stage never overwrites the one before. */
var PROFILE_KEYS=["sector","level","name","email","personCode","readAloud","autoPlay"];
function saveKey(email){ email=(email===undefined?state.email:email)||""; return email ? SAVE_BASE+":"+email.toLowerCase() : SAVE_BASE; }
function store(key,obj){ try{ localStorage.setItem(key, JSON.stringify(obj)); }catch(e){} }
function fetchSaved(key){ try{ return JSON.parse(localStorage.getItem(key)||"null"); }catch(e){ return null; } }
function saveProgress(){
  if(GOOGLE_MODE && !state.email) return;
  var profile={_at:Date.now()}, progress={_at:Date.now()};
  Object.keys(state).forEach(function(k){ (PROFILE_KEYS.indexOf(k)>=0?profile:progress)[k]=state[k]; });
  store(saveKey(), profile);
  if(state.level) store(saveKey()+"|"+state.level, progress);
  if(window.Cloud) Cloud.save();
}
function mergeIn(d){ if(!d) return; var f=freshState(); Object.keys(f).forEach(function(k){ if(d[k]!==undefined && d[k]!==null) state[k]=d[k]; }); }
function loadProgress(email){
  state=freshState();
  var profile=fetchSaved(saveKey(email)); if(!profile) return false;
  mergeIn(profile);
  if(state.level && !STAGE_CONTENT[state.level]) state.level=null;
  if(state.level) mergeIn(fetchSaved(saveKey(email)+"|"+state.level));
  settleVersion();
  return true;
}
/* Move to another stage: keep who they are, and load anything they've already done there. */
function switchStage(id){
  if(state.level===id) return;
  saveProgress();
  var keep={}; PROFILE_KEYS.forEach(function(k){ keep[k]=state[k]; });
  state=freshState(); PROFILE_KEYS.forEach(function(k){ state[k]=keep[k]; });
  state.level=id; mergeIn(fetchSaved(saveKey()+"|"+id)); settleVersion(); saveProgress();
}
/* "My next step" took over from "Do it for real" in December 2026. Learners who had already done tasks, or had
   already finished, keep the version they started (flow "old"), so their work and certificate aren't lost.
   Anyone who has already chosen a next step stays on the new version. */
function useSteps(){ return !!C().nextSteps && state.flow!=="old"; }
function settleVersion(){
  if(!state.level || !C().nextSteps) return;
  if(!state.flow){
    var ids=MODULES.slice(0,7).map(function(m){ return m.id; });
    var stepped=state.topThree.length>0 || ids.some(nextStepDone);
    state.flow=(!stepped && (state.completedISO || ids.some(oldTaskDone))) ? "old" : "new";
    /* Someone who had finished: put back anything the change of version unticked. */
    if(state.flow==="old" && state.completedISO) ids.forEach(function(id){ if(oldTaskDone(id) && state.qcDone[id]) state.done[id]=true; });
  }
  /* Entry's five rating areas changed too. Ratings made against the old ones don't match the new version. */
  if(state.level==="entry" && state.flow==="new" && state.selfVer!==2){
    if(Object.keys(state.selfStart).length || Object.keys(state.selfEnd).length){ state.selfStart={}; state.selfEnd={}; }
    state.selfVer=2;
  }
  /* Levels 1 to 3 got their own five areas, with AI, in December 2026. Ratings against the old areas are cleared,
     except for anyone who has already finished: their certificate keeps the areas they rated. */
  if(state.level && state.level!=="entry" && state.selfVer!==3 && !state.completedISO){
    if(Object.keys(state.selfStart).length || Object.keys(state.selfEnd).length){ state.selfStart={}; state.selfEnd={}; state.focusArea=null; }
    state.selfVer=3;
  }
}
/* Finished before the change, with a certificate already made. */
function finishedBefore(){ return state.flow==="old" && !!state.completedISO; }
function hasStarted(){
  return !!(state.sector && state.level && (Object.keys(state.done).length>0 || Object.keys(state.pos).some(function(k){return state.pos[k]>0;}) || state.current>0));
}
/* Start again: wipe this learner's progress but keep who they are. */
function clearProgress(){
  var keep={name:state.name,email:state.email,personCode:state.personCode};
  try{ localStorage.removeItem(saveKey()+"|"+state.level); localStorage.removeItem(saveKey()); }catch(e){}
  state=freshState(); state.name=keep.name; state.email=keep.email; state.personCode=keep.personCode;
  saveProgress();
}

/* ================= SMALL HELPERS ================= */
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function sector(){ return SECTORS.filter(function(s){return s.id===state.sector;})[0]; }
function levelLabel(){ var l=STAGES.filter(function(x){return x.id===state.level;})[0]; return l?l.label:""; }
function stageInfo(){ return STAGES.filter(function(x){return x.id===state.level;})[0]||{}; }
function sectorBox(html,noLabel){ return '<div class="sector-box">'+(noLabel?'':'<b>'+esc(secT("In "))+':</b>')+html+'</div>'; }
function figure(src,alt,caption){
  return '<figure class="figure"><img src="'+src+'" width="1280" height="720" loading="lazy" alt="'+esc(alt)+'">'
    +'<figcaption>'+caption+'</figcaption></figure>';
}
/* A picture at the top of a screen, with no caption. The Listen button reads its description once it's recorded. */
function leadPic(src,alt){
  return '<figure class="figure lead"><img src="'+src+'" width="1280" height="720" loading="lazy" alt="'+esc(alt)+'"></figure>';
}
function flowDiagram(title,intro,steps){
  return '<div class="diagram" role="group" aria-label="'+esc(title)+'"><h3>'+esc(title)+'</h3>'
    +(intro?'<p style="margin:0;color:var(--muted)">'+intro+'</p>':"")
    +'<ol class="flow">'+steps.map(function(st,i){
        return '<li><span class="step-k">Step '+(i+1)+'</span><b>'+esc(st[0])+'</b><p>'+esc(st[1])+'</p></li>';
      }).join("")+'</ol></div>';
}
function audioCard(tag,title,prompt,src,label,transcriptHtml){
  return '<div class="audio-card"><span class="act-tag">'+esc(tag)+'</span><h3>'+esc(title)+'</h3>'
    +'<p>'+prompt+'</p>'
    +'<audio controls preload="none" src="'+src+'" aria-label="'+esc(label)+'"></audio>'
    +'<details><summary>Read the transcript</summary><div class="transcript">'+transcriptHtml+'</div></details></div>';
}

/* ================= SELF-RATING ================= */
function wireSelfRating(boxId,key,onChange){
  var box=$(boxId); if(!box) return;
  box.innerHTML=selfAreas().map(function(h,i){
    var btns=RATE_LABELS.map(function(l,v){
      return '<button type="button" class="rate-btn" data-rate="'+i+'" data-val="'+v+'" aria-pressed="'+(state[key][i]===v)+'">'+l+'</button>';
    }).join("");
    return '<div class="rate-row"><div><b>'+esc(h)+'</b></div><div class="rate-btns" role="group" aria-label="'+esc(h)+'">'+btns+'</div></div>';
  }).join("");
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-rate]"); if(!b) return;
    var i=parseInt(b.getAttribute("data-rate"),10);
    state[key][i]=parseInt(b.getAttribute("data-val"),10);
    Array.prototype.forEach.call(box.querySelectorAll('[data-rate="'+i+'"]'),function(c){
      c.setAttribute("aria-pressed", c===b?"true":"false");
    });
    saveProgress(); if(onChange) onChange();
  });
}
function selfAreas(){
  if(state.level==="entry") return (state.flow==="old" && state.selfVer!==2) ? SELF_AREAS : (C().selfAreas || SELF_AREAS);
  return (state.selfVer!==3 && state.completedISO) ? SELF_AREAS : (C().selfAreas || SELF_AREAS);
}
function selfComplete(store){ return selfAreas().every(function(_,i){return store[i]!==undefined;}); }

/* ================= ACTIVITIES ================= */
function picks(id){ if(!state.picks[id] || typeof state.picks[id]!=="object") state.picks[id]={}; return state.picks[id]; }
/* Sort activity: one statement at a time. */
function classifyActivity(id, intro, items){
  return '<div class="activity" data-activity="'+id+'"><p class="act-intro">'+intro+'</p><div class="act-body"></div></div>';
}
var LAB_DO={yes:"Do it",no:"Don't do it",yesNote:"Do it.",noNote:"Don't do it.",item:"Statement"};
function wireClassify(id, items, moduleId, labels){
  var L=labels||LAB_DO;
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  var body=root.querySelector(".act-body");
  /* Answers are saved by each item's original number, so a change of order doesn't mix them up. */
  function kk(i){ return items[i].n!==undefined ? items[i].n : i; }
  function firstOpen(){ var p=picks(id); for(var i=0;i<items.length;i++){ if(p[kk(i)]===undefined) return i; } return -1; }
  function summary(){
    var p=picks(id), right=items.filter(function(it,i){ return (p[kk(i)]==="pro")===it.pro; }).length;
    body.innerHTML='<div class="result '+(right===items.length?"pass":"ok")+'"><b>You got '+right+' out of '+items.length+'.</b> '
      +(right===items.length?"You got them all right.":"Have a look at the ones you missed below.")+'</div>'
      +'<details class="review"'+(right<items.length?' open':'')+'><summary>See all '+items.length+'</summary>'
      +items.map(function(it,i){ var c=(p[kk(i)]==="pro")===it.pro;
        return '<div class="review-item '+(c?"good":"warn")+'"><p><b>'+esc(it.text)+'</b></p><p>'+(it.pro?L.yesNote:L.noNote)+" "+esc(it.why)+'</p></div>'; }).join("")
      +'</details>';
    refreshGate();
  }
  function show(i){
    var it=items[i], v=picks(id)[kk(i)];
    body.innerHTML='<p class="q-count" data-n="'+(i+1)+'">'+L.item+' '+(i+1)+' of '+items.length+'</p>'
      +'<div class="q-bar"><span style="width:'+Math.round(i/items.length*100)+'%"></span></div>'
      +(it.kind?'<div class="mock-post"><b>'+esc(it.kind)+'</b><p class="statement">'+esc(it.text)+'</p></div>':'<p class="statement">'+esc(it.text)+'</p>')
      +'<div class="choice-row"><button type="button" class="choice big" data-val="pro"><span aria-hidden="true">✓ </span>'+esc(L.yes)+'</button>'
      +'<button type="button" class="choice big" data-val="not"><span aria-hidden="true">✕ </span>'+esc(L.no)+'</button></div>'
      +'<div class="feedback" role="status"></div><div class="inner-next"></div>';
    if(window.Narr) Narr.statement(id,kk(i),body.querySelector(".statement"));
    body.querySelector(".choice-row").addEventListener("click",function(e){
      var b=e.target.closest(".choice"); if(!b || picks(id)[kk(i)]!==undefined) return;
      var val=b.getAttribute("data-val"); picks(id)[kk(i)]=val; saveProgress();
      var correct=(val==="pro")===it.pro;
      Array.prototype.forEach.call(body.querySelectorAll(".choice"),function(c){ c.disabled=true; });
      b.classList.add(correct?"picked-right":"picked-wrong");
      var fb=body.querySelector(".feedback");
      fb.className="feedback show "+(correct?"good":"warn");
      fb.innerHTML="<b>"+(labels?(correct?"Right. ":"Not quite. ")+(it.pro?L.yesNote:L.noNote):(correct?(it.pro?"Right, do it.":"Right, don't do it."):(it.pro?"Not quite. You should do this.":"Not quite. You shouldn't do this.")))+"</b> "+esc(it.why);
      announce(fb); if(window.Narr) Narr.tryitFeedback(id,kk(i),correct,it.pro,fb,labels);
      var last=i===items.length-1;
      body.querySelector(".inner-next").innerHTML='<button type="button" class="btn">'+(last?"See your score":"Next one")+' →</button>';
      body.querySelector(".inner-next button").addEventListener("click",function(){ var n=firstOpen(); if(n<0){ checkModuleComplete(moduleId); summary(); } else show(n); });
      body.querySelector(".inner-next button").focus();
    });
  }
  var n=firstOpen(); if(n<0) summary(); else show(n);
}
/* Scenario: one question, three options. */
function scenarioActivity(id, situation, options){
  var html='<div class="activity" data-activity="'+id+'"><div class="scenario"><p>'+situation+'</p></div><div class="options">';
  options.forEach(function(o,i){
    html+='<button type="button" class="option" data-opt="'+i+'"><span class="letter">'+"ABCD"[i]+'</span>'+esc(o.text)+'</button>';
  });
  return html+'</div><div class="feedback" role="status"></div></div>';
}
function showScenarioPick(root, options, i){
  Array.prototype.forEach.call(root.querySelectorAll(".option"),function(c){
    c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed","false");
  });
  var btn=root.querySelector('[data-opt="'+i+'"]'); if(!btn) return;
  btn.setAttribute("aria-pressed","true");
  btn.classList.add(options[i].best?"picked-right":"picked-wrong");
  var fb=root.querySelector(".feedback");
  fb.className="feedback show "+(options[i].best?"good":"warn");
  fb.innerHTML="<b>"+(options[i].best?"Good choice.":"Not the best choice.")+"</b> "+esc(options[i].why)
    +(options[i].best?"":" Try another.");
}
function wireScenario(id, options, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  if(typeof state.picks[id]==="number") showScenarioPick(root,options,state.picks[id]);
  root.addEventListener("click",function(e){
    var btn=e.target.closest(".option"); if(!btn) return;
    state.picks[id]=parseInt(btn.getAttribute("data-opt"),10);
    showScenarioPick(root,options,state.picks[id]); saveProgress();
    announce(root.querySelector(".feedback")); if(window.Narr){ var o=options[state.picks[id]]; Narr.scenarioFeedback(id,o.k!==undefined?o.k:state.picks[id],o.best,root.querySelector(".feedback")); }
    checkModuleComplete(moduleId); refreshGate();
  });
}

/* ================= ANSWER ORDER =================
   Entry, Level 3 Year 1, Level 3 Year 2 and Level 1's quick checks were written with the right answers in a repeating pattern
   (B, C, A, B, C, A...), which learners could spot. These fixed orders put the right answer in a mixed position.
   The questions' audio reads the options in this new order. Scenario options keep their original letter (k),
   because each option's feedback clip is named after it. */
var ANSWER_ORDER={
  entry:{quiz:["ACCBABCAABCBBA","BAACBCABCCABAB"], qc:"CABBACBCAACBCA",
    scen:{m1bus:"A",m2friend:"C",m3msg:"B",m4lost:"C",m5photo:"A",m6late:"B",m7call:"A"}},
  l3y1:{quiz:["BACCABBCAACBAB","CBAABCCABBACCA"], qc:"ACBBCAABCCABAC",
    scen:{m1fake:"C",m2asked:"B",m3claim:"A",m4missing:"C",m5feedback:"B",m6unhappy:"A",m7bank:"B"}},
  l1:{qc:"BACCABACBBCAAB"},   /* Level 1's quick checks only. Its final check was already mixed. */
  l3y2:{quiz:["CABACBBACCBAAB","ABCCBAACBBCAAC"], qc:"BCAACBBACABCAB",
    scen:{m1free:"A",m2viva:"C",m3survey:"B",m4app:"A",m5group:"C",m6post:"B",m7mule:"A"}}
};
/* Move the right answer of a question to the given letter, keeping the other options in their order. */
function placeAnswer(q, letter){
  var to="ABC".indexOf(letter); if(to<0 || q.answer===to || q.placed) return;
  var right=q.options[q.answer], rest=q.options.filter(function(_,i){ return i!==q.answer; });
  rest.splice(to,0,right); q.options=rest; q.answer=to; q.placed=true;
}
(function(){
  Object.keys(ANSWER_ORDER).forEach(function(L){
    var c=STAGE_CONTENT[L], o=ANSWER_ORDER[L]; if(!c) return;
    if(o.quiz) (c.quiz||[]).forEach(function(form,f){ form.forEach(function(q,i){ placeAnswer(q,o.quiz[f][i]); }); });
    (c.quickChecks||[]).forEach(function(pair,m){ pair.forEach(function(q,i){ placeAnswer(q,o.qc[m*2+i]); }); });
  });
})();
function orderScenario(id, options){
  var o=ANSWER_ORDER[state.level], letter=o && o.scen && o.scen[id]; if(!letter) return options;
  var to="ABC".indexOf(letter), from=options.findIndex(function(x){ return x.best; });
  var out=options.map(function(x,i){ var y={}; Object.keys(x).forEach(function(k){ y[k]=x[k]; }); y.k=i; return y; });
  if(from===to) return out;
  var best=out[from], rest=out.filter(function(_,i){ return i!==from; }); rest.splice(to,0,best); return rest;
}
/* Some "Try it" activities alternated right and wrong (yes, no, yes, no...). This swaps two pairs so the order
   can't be guessed. Each item keeps its original number (n) for its audio and the learner's saved answers. */
function mixItems(items){
  var out=items.map(function(x,i){ var y={}; Object.keys(x).forEach(function(k){ y[k]=x[k]; }); y.n=i; return y; });
  var alt=out.every(function(x,i){ return i===0 || x.pro!==out[i-1].pro; });
  if(!alt || out.length<4) return out;
  var t=out[1]; out[1]=out[2]; out[2]=t;
  if(out.length>=6){ t=out[4]; out[4]=out[5]; out[5]=t; }
  return out;
}

/* ================= MODULE COMPLETION ================= */
var moduleRequirements={};
function activityDone(req){
  var p=state.picks[req.id];
  if(p===undefined) return false;
  if(typeof p==="number") return true;
  return Object.keys(p).length>=req.count;
}
function taskDone(id){
  if(useSteps() && nextStepDone(id)) return true;
  return oldTaskDone(id);
}
function oldTaskDone(id){ return !!state.taskTick[id] && (state.tasks[id]||"").trim().length>=15; }
function nextStepDone(id){ var n=state.nextSteps[id]; return !!n && (n.pick!==null && n.pick!==undefined || (n.own||"").trim().length>=5); }
/* The words of a learner's chosen step for a module, or "" if none. */
function nextStepText(id){
  var n=state.nextSteps[id], list=(C().nextSteps||{})[id]||[]; if(!n) return "";
  return (n.pick!==null && n.pick!==undefined) ? list[n.pick] : (n.own||"").trim();
}
function missingFor(moduleId){
  var miss=[];
  (moduleRequirements[moduleId]||[]).forEach(function(r){ if(!activityDone(r)) miss.push(r.id); });
  if(!state.qcDone[moduleId]) miss.push("qc");
  if(!taskDone(moduleId)) miss.push("task");
  return miss;
}
function checkModuleComplete(moduleId){
  if(!moduleId || moduleId==="final") return;
  var was=!!state.done[moduleId];
  if(missingFor(moduleId).length===0) state.done[moduleId]=true; else delete state.done[moduleId];
  saveProgress();
  if(!was && state.done[moduleId] && window.Cloud) Cloud.save(true);   /* a finished module goes to the college straight away */
  updateProgress();
}

/* ================= STANDARD SCREENS ================= */
function introScreens(i){
  var m=MODULES[i], o=C().outcomes[i], kw=(C().keywords||{})[m.id], out=[];
  out.push({t:m.title, html:'<p class="point-text">'+RENDER_INTRO[i]+'</p>'
    +(o?'<div class="outcome"><b>In this module you will learn to</b> '+esc(o)+'</div>':'')
    +reminderLink(m.id)
    +'<p class="muted">About '+moduleMins(m)+' minutes.</p>'});
  if(i<7 && kw){
    out.push({t:"Key words", html:'<div class="glossary">'+kw.map(function(g){
      return '<div><b>'+esc(g[0])+'</b>'+esc(g[1])+'</div>';
    }).join("")+'</div><p class="muted">Forgotten a word later? Choose Words at the top of the page to see them all.</p>'});
  }
  return out;
}
function quickCheckScreens(i){
  var id=MODULES[i].id, key="qc-"+id;
  return C().quickChecks[i].map(function(item,qi){
    return {t:"Check your learning", act:"qc", html:'<p class="q-count" data-n="'+(qi+1)+'">Question '+(qi+1)+' of 2</p><p class="q-text">'+esc(item.q)+'</p>'
      +'<div class="options" id="qcBox">'+item.options.map(function(o,oi){
        return '<button type="button" class="option" data-opt="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>'; }).join("")
      +'</div><div class="feedback" role="status" id="qcFb"></div>',
      gate:function(){ return picks(key)[qi]===item.answer || !!state.qcDone[id]; },
      wire:function(){
        function show(oi){
          Array.prototype.forEach.call($("qcBox").querySelectorAll(".option"),function(c){
            c.classList.remove("picked-right","picked-wrong");
            if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===item.answer?"picked-right":"picked-wrong");
          });
          var fb=$("qcFb"); fb.className="feedback show "+(oi===item.answer?"good":"warn");
          fb.innerHTML=oi===item.answer?"<b>Correct.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.";
        }
        if(picks(key)[qi]!==undefined) show(picks(key)[qi]);
        $("qcBox").addEventListener("click",function(e){
          var b=e.target.closest(".option"); if(!b) return;
          var oi=parseInt(b.getAttribute("data-opt"),10); picks(key)[qi]=oi; show(oi);
          announce($("qcFb")); if(window.Narr) Narr.checkFeedback(id,qi,oi===item.answer,$("qcFb"));
          var all=C().quickChecks[i].every(function(it,n){ return picks(key)[n]===it.answer; });
          if(all){ state.qcDone[id]=true; checkModuleComplete(id); }
          saveProgress(); refreshGate();
        });
      }};
  });
}
function nextStepScreen(i){
  var id=MODULES[i].id, list=C().nextSteps[id];
  if(!state.nextSteps[id]) state.nextSteps[id]={pick:null, own:""};
  return {t:"My next step", act:"task", html:'<p class="point-text">What will you do from now on? Choose one.</p>'
    +'<div class="options" id="nextBox">'+list.map(function(x,k){
      return '<button type="button" class="option" data-step="'+k+'" aria-pressed="false">'+esc(x)+'</button>'; }).join("")+'</div>'
    +'<label class="f" for="nextOwn">Or write your own</label>'
    +'<textarea id="nextOwn" placeholder="I will ...">'+esc(state.nextSteps[id].own||"")+'</textarea>'
    +'<p class="muted" id="nextNote" role="status"></p>',
    gate:function(){ return nextStepDone(id); },
    wire:function(){
      var n=state.nextSteps[id];
      function show(){
        Array.prototype.forEach.call($("nextBox").querySelectorAll("[data-step]"),function(b){
          var on=n.pick===parseInt(b.getAttribute("data-step"),10);
          b.setAttribute("aria-pressed",on?"true":"false"); b.classList.toggle("picked-right",on);
        });
        $("nextNote").textContent=nextStepDone(id)?"Saved. You will see this again at the end.":"";
      }
      $("nextBox").addEventListener("click",function(e){
        var b=e.target.closest("[data-step]"); if(!b) return;
        var k=parseInt(b.getAttribute("data-step"),10);
        n.pick=(n.pick===k)?null:k; if(n.pick!==null){ n.own=""; $("nextOwn").value=""; }
        show(); checkModuleComplete(id); refreshGate();
      });
      $("nextOwn").addEventListener("input",function(){
        n.own=this.value; if(n.own.trim()){ n.pick=null; }
        show(); checkModuleComplete(id); refreshGate();
      });
      show();
    }};
}
function taskScreens(i){
  var id=MODULES[i].id, t=C().tasks[id], out=[];
  if(useSteps()) out.push(nextStepScreen(i));
  else out.push({t:"Do it for real", act:"task", html:'<div class="task-card"><h3>'+esc(t.title)+' <span class="muted">('+esc(t.time)+')</span></h3><ol>'
    +t.steps().map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ol></div>'
    +'<label class="tick-row"><input type="checkbox" id="taskTick"'+(state.taskTick[id]?' checked':'')+'> <span>I\'ve done this</span></label>'
    +'<label class="f" for="taskText">'+esc(t.record)+'</label>'
    +'<div class="starters"><b>Need a start?</b> '+esc(t.start)+'</div>'
    +'<textarea id="taskText" placeholder="Write a few sentences">'+esc(state.tasks[id]||"")+'</textarea>'
    +'<p class="muted" id="taskNote" role="status"></p>',
    wire:function(){
      function note(){ $("taskNote").textContent=taskDone(id)?"Saved. This goes on your record.":"Saves as you type. You can carry on and come back, but you'll need this for your certificate."; }
      $("taskTick").addEventListener("change",function(){ state.taskTick[id]=this.checked; checkModuleComplete(id); note(); });
      $("taskText").addEventListener("input",function(){ state.tasks[id]=this.value; checkModuleComplete(id); note(); });
      note();
    }});
  if(C().extras && C().extras[id]) out.push({t:"Want a bit more? (optional)", html:'<p class="point-text">'+esc(C().extras[id])+'</p>'
    +'<textarea data-stretch="'+id+'" aria-label="Your notes" placeholder="Optional">'+esc(state.stretch[id]||"")+'</textarea>',
    wire:function(){ var el=document.querySelector("[data-stretch]"); el.addEventListener("input",function(){ state.stretch[id]=el.value; saveProgress(); }); }});
  return out;
}
function summaryScreen(i){
  var id=MODULES[i].id, list=C().summary(id, sector());
  return {t:"What you've learned", html:"<ul class='summary-list'>"
    +list.map(function(x){ return "<li>"+esc(x)+"</li>"; }).join("")+"</ul>"};
}
function completeScreen(i){
  var id=MODULES[i].id;
  return {t:"Module "+(i+1)+" complete", done:true, html:'<div id="completeArea"></div>', wire:function(){
    var miss=missingFor(id), area=$("completeArea");
    if(miss.length){
      area.innerHTML='<p class="point-text">Nearly there. Go back and finish:</p><ul class="checklist">'
        +miss.map(function(x){ return '<li>○ '+esc(x==="task" && !useSteps() ? "the 'Do it for real' task" : (C().activityNames[x]||x))+' <button type="button" class="btn secondary small" data-jump="'+x+'">Go there</button></li>'; }).join("")+'</ul>';
      area.addEventListener("click",function(e){
        var b=e.target.closest("[data-jump]"); if(!b) return;
        var x=b.getAttribute("data-jump"), idx=currentScreens.findIndex(function(sc){return sc.act===x;});
        if(idx>=0){ state.pos[id]=idx; renderScreen(); }
      });
      $("nextBtn").hidden=true;
      return;
    }
    var links=C().links[i]||[];
    area.innerHTML='<div class="done-badge">✓</div><p class="point-text" style="text-align:center">Well done. You have finished Module '+(i+1)+'.</p>'
      +(links.length?'<div class="more"><b>Want to know more? (optional)</b><ul>'+links.map(function(l){
        return '<li><a href="'+l.url+'" target="_blank" rel="noopener noreferrer">'+esc(l.title)+'</a> <span class="muted">('+esc(l.src)+')</span></li>'; }).join("")+'</ul></div>':'');
  }};
}

/* ================= BUILDING A MODULE'S SCREENS ================= */
var RENDER_INTRO=[];
/* Feedback is also read out by screen readers through one live region that's always on the page. */
function announce(el){ var l=$("srLive"); if(!l || !el) return; var t=(el.textContent||"").replace(/\s+/g," ").trim(); l.textContent=""; setTimeout(function(){ l.textContent=t; },60); }
function buildScreens(i){
  var m=MODULES[i];
  if(needsStartCheck()) return startCheckScreens();
  if(m.id==="final") return finalScreens();
  var r=C().render[m.id]();
  RENDER_INTRO[i]=r.intro;
  /* A stage can place its quick checks inside a module with {qcAt:0} or {qcAt:1}, so they don't always
     come at the end; any it doesn't place go after the summary. It can also open modules 2 to 7 with a
     question from the module before (C().recall). */
  var qcs=quickCheckScreens(i), used={};
  var body=r.screens.filter(Boolean).map(function(s){ if(s.qcAt!==undefined){ used[s.qcAt]=1; return qcs[s.qcAt]; } return s; });
  var rest=qcs.filter(function(_,n){ return !used[n]; });
  var recall=(C().recall && typeof recallScreen==="function") ? recallScreen(i) : null;
  var intro=introScreens(i);
  return arrangeModule(i, intro[0], intro[1]||null, recall, mergeReading(body, m.id), summaryScreen(i), rest, taskScreens(i), completeScreen(i));
}
/* ---------- No two modules run in the same order (December 2026) ----------
   Every module used to run: intro, key words, recall, teaching, Do it now, summary, last check, next step.
   Now each module gets one of six running orders, and each level puts them in a different sequence, so learners
   can't tell what's coming next. What changes:
   hook      opens with a 'Think first' question (or the recall question) before anything is taught
   words     key words on their own screen, or shown in a box on the first teaching screen
   recall    the question from an earlier module comes at the start, in the middle or later on
   checkFirst  the last quick check comes before 'What you've learned', not after it
   doitLate  'Do it now' comes after 'What you've learned', as the last thing to do
   extraFirst  'Want a bit more?' comes before 'My next step'
   Teaching screens and the activities tied to them never change order, so nothing is asked before it's taught. */
var LAYOUTS=[
  {words:"screen", recall:"start", hook:false, checkFirst:false, doitLate:false, extraFirst:false},
  {words:"screen", recall:"mid",   hook:true,  checkFirst:true,  doitLate:false, extraFirst:true},
  {words:"fold",   recall:"start", hook:false, checkFirst:true,  doitLate:true,  extraFirst:false},
  {words:"fold",   recall:"mid",   hook:true,  checkFirst:false, doitLate:false, extraFirst:false},
  {words:"screen", recall:"open",  hook:false, checkFirst:false, doitLate:true,  extraFirst:true},
  {words:"fold",   recall:"late",  hook:true,  checkFirst:true,  doitLate:false, extraFirst:true}
];
var LAYOUT_ORDER={entry:[0,3,1,4,2,5,3], l1:[2,5,0,3,1,4,0], l2:[4,1,5,2,0,3,5], l3y1:[1,4,2,5,3,0,2], l3y2:[3,0,4,1,5,2,4]};
function layoutFor(i){ var o=LAYOUT_ORDER[state.level]||LAYOUT_ORDER.l1; return LAYOUTS[o[i]]; }
function arrangeModule(i, title, kw, recall, body, summary, rest, tasks, complete){
  var L=layoutFor(i), mod=MODULES[i].id, head=[title], B=body.slice();
  /* Hook: the first 'Think first' screen moves to just after the module's opening screen. */
  if(L.hook){
    var h=B.findIndex(function(s){ return s.act==="reveal"; });
    if(h>1){ head.push(B.splice(h,1)[0]); }
  }
  if(recall && L.recall==="open"){ head.push(recall); recall=null; }
  /* Key words: their own screen, or a box at the top of the first teaching screen. */
  if(kw){
    var f=L.words==="fold" ? B.findIndex(function(s){ return !s.act && !s.gate && s.qcAt===undefined && s.t; }) : -1;
    if(f>=0){
      var s=B[f], kwHtml=kw.html.replace(/<p class="muted">[\s\S]*<\/p>$/,"");
      B[f]=Object.assign({}, s, {wordsBox:true, html:'<div class="words-box"><h3 class="words-h">Key words</h3>'+kwHtml+'</div>'+s.html,
        clips:function(){ return [STAGE_CLIP_PREFIX()+mod+"-key-words"].concat(screenClips(mod, s)); }});
    } else head.push(kw);
  }
  if(recall){
    if(L.recall==="start") head.push(recall);
    else { var at=Math.max(1, Math.round(B.length*(L.recall==="late"?0.66:0.4))); B.splice(at,0,recall); }
  }
  var end=[], doit=null;
  if(L.doitLate){ var d=B.findIndex(function(s){ return s.act==="doit"; }); if(d>=0) doit=B.splice(d,1)[0]; }
  if(L.checkFirst){ end=end.concat(rest,[summary]); } else { end=end.concat([summary],rest); }
  if(doit){ var si=end.indexOf(summary); end.splice(si+1,0,doit); }
  var t=tasks.slice(); if(L.extraFirst && t.length>1) t.reverse();
  return [].concat(head, B, end, t, [complete]);
}
/* Two short reading screens in a row become one, so learners spend their clicks on doing, not paging.
   Both keep their own heading and their recorded audio plays one after the other. Screens with anything
   to do, a recording player, or two pictures between them stay as they are. (December 2026) */
/* Longer screens suit the higher levels; Entry stays short. */
var MERGE_MAX_WORDS={entry:90, l1:110, l2:130, l3y1:150, l3y2:150};
function isReading(s){
  return s && s.t && !s.act && !s.gate && !s.wire && s.qcAt===undefined && !s.merged
    && !/<(audio|video|button|input|textarea|details|select)\b/i.test(s.html||"");
}
function wordsIn(html){ var d=document.createElement("div"); d.innerHTML=html||""; return (d.textContent||"").trim().split(/\s+/).filter(Boolean).length; }
function mergeReading(list, mod){
  var out=[];
  for(var k=0;k<list.length;k++){
    var a=list[k], b=list[k+1];
    /* A sector example can be the second half of a screen, never the first, so its heading never sits over other content. */
    if(isReading(a) && isReading(b) && !/sector-box/.test(a.html) && wordsIn(a.html)+wordsIn(b.html)<=(MERGE_MAX_WORDS[state.level]||110)
       && !(/<img/i.test(a.html) && /<img/i.test(b.html))){
      out.push(mergedScreen(a,b,mod)); k++; continue;
    }
    out.push(a);
  }
  return out;
}
function mergedScreen(a,b,mod){
  return {t:a.t, merged:[a.t,b.t], html:a.html+'<h3 class="merge-head">'+esc(b.t)+'</h3>'+b.html,
    clips:function(){ return screenClips(mod,a).concat(screenClips(mod,b)); }};
}

/* ================= COURSE PLAYER ================= */
var currentScreens=[];
function showModule(i, screen){
  if(needsStartCheck()) i=0;
  state.current=i;
  currentScreens=buildScreens(i);
  var n=currentScreens.length;
  if(screen===undefined) screen=state.pos[MODULES[i].id]||0;
  if(screen==="last") screen=n-1;
  screen=Math.max(0,Math.min(n-1,screen));
  state.pos[MODULES[i].id]=screen;
  closeMenu();
  renderScreen();
}
function refreshGate(){
  var nb=$("nextBtn"); if(!nb) return;
  var sc=currentScreens[state.pos[MODULES[state.current].id]];
  var open=!sc.gate || sc.gate();
  nb.hidden=!open;
  var hint=$("gateHint"); if(hint) hint.hidden=open;
}
function renderScreen(){
  var live=$("srLive"); if(live) live.textContent="";
  var i=state.current, m=MODULES[i], k=state.pos[m.id], n=currentScreens.length, sc=currentScreens[k];
  var isLast=k===n-1;
  var nextLabel = sc.nextLabel || (!isLast ? "Next" : (i<6 ? "Start Module "+(i+2) : (i===6 ? "Go to the final check" : "")));
  if(window.Narr) Narr.stop();
  var html='<div class="screen-top"><span>'+(sc.start?"Before Module 1":(i<7?("Module "+(i+1)+" of 7"):"Final check"))+'</span><span>'+(k+1)+' / '+n+'</span></div>'
    +'<div class="q-bar thin"><span style="width:'+Math.round((k+1)/n*100)+'%"></span></div>'
    +'<h2 id="screenTitle" tabindex="-1" data-t="'+esc(sc.t)+'">'+esc(sc.t)+'</h2>'
    +'<div class="screen-body">'+sc.html+'</div>'
    +'<div class="mod-nav">'
    +((k>0||i>0)?'<button type="button" class="btn secondary" id="backBtn">← Back</button>':'<span></span>')
    +'<span class="gate-hint muted" id="gateHint" hidden>Answer to continue</span>'
    +(nextLabel?'<button type="button" class="btn" id="nextBtn">'+nextLabel+' →</button>':'<span></span>')
    +'</div>';
  $("moduleMain").innerHTML=html;
  if(sc.wire) sc.wire();
  if(window.Narr) Narr.onScreen(m.id, sc);
  refreshGate();
  if($("backBtn")) $("backBtn").addEventListener("click",function(){
    if(k>0){ state.pos[m.id]=k-1; saveProgress(); renderScreen(); }
    else showModule(i-1,"last");
  });
  if($("nextBtn")) $("nextBtn").addEventListener("click",function(){
    if(sc.onNext){ sc.onNext(); return; }
    if(!isLast){ state.pos[m.id]=k+1; saveProgress(); renderScreen(); return; }
    showModule(i+1,0);
  });
  updateProgress(); saveProgress();
  if(sc.start) $("barTitle").textContent="Starting check";
  window.scrollTo({top:0,left:0,behavior:"instant"});
  var t=$("screenTitle"); if(t) t.focus({preventScroll:true});
}

/* ================= SIDEBAR ================= */
function buildNav(){
  $("navList").innerHTML=MODULES.map(function(m,i){
    return '<li><button type="button" class="nav-btn" data-nav="'+i+'"><span class="tick">'+(i<7?i+1:"★")+'</span><span>'+esc(m.title)+'</span></button></li>';
  }).join("");
}
function updateProgress(){
  var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  var pct=Math.round(doneCount/7*100);
  $("progressFill").style.width=pct+"%";
  $("progressBar").setAttribute("aria-valuenow",pct);
  $("progressNote").textContent=doneCount+" of 7 modules complete";
  $("sideWho").textContent=(state.name?state.name+" · ":"")+(sector()?sector().label:"")+" · "+levelLabel();
  Array.prototype.forEach.call($("navList").querySelectorAll(".nav-btn"),function(b,i){
    var d=i<7?state.done[MODULES[i].id]:state.done.final;
    b.classList.toggle("current",i===state.current);
    b.classList.toggle("done",!!d);
    b.querySelector(".tick").textContent=d?"✓":(i<7?i+1:"★");
  });
  $("barTitle").textContent=MODULES[state.current].title;
}
function closeMenu(){ var sd=$("side"); if(sd){ sd.classList.remove("open"); $("menuToggle").setAttribute("aria-expanded","false"); } }

/* ================= STARTING CHECK =================
   From Level 2 up, each stage opens with five questions on the stage before, taken from that stage's
   final check. One wrong or none: into the course, and a module the learner got wrong opens with a
   catch-up screen. Two or more wrong: a recap of the stage before, then the check again with new
   questions. Anyone who has already finished the stage before on this account skips the check. */
var START_QS=5, START_MAX_WRONG=1;
function prevStage(){
  var at=STAGES.map(function(x){return x.id;}).indexOf(state.level);
  /* Entry is a support stage, so Level 1 learners are never tested on it. */
  for(var j=at-1;j>=0;j--){ if(STAGES[j].id==="entry") continue; var c=STAGE_CONTENT[STAGES[j].id]; if(c && c.quiz) return STAGES[j]; }
  return null;
}
function prevStageDone(){ var p=prevStage(), d=p && fetchSaved(saveKey()+"|"+p.id); return !!(d && d.done && d.done.final); }
function needsStartCheck(){ return !!prevStage() && !prevStageDone() && !(state.startCheck && state.startCheck.passed && state.startCheck.entered); }
/* A module opens with its catch-up screen only if the learner got that module wrong in the starting check. */
function needCatchUp(mid){ var s=state.startCheck; return !!(s && s.weak && s.weak.indexOf(mid)>=0); }
/* The catch-up screen at the start of a module: the main points from the same module at the stage before,
   in that stage's own words. Only shown if the learner got that module wrong in the starting check. */
function catchUp(mid){
  if(!needCatchUp(mid)) return null;
  var p=prevStage(), P=p && STAGE_CONTENT[p.id], pts=(P && P.summary) ? P.summary(mid, sector()) : [];
  return one("Catch up from "+p.label,"<p class='point-text'>You missed this one in the starting check, so here's a reminder of the main points from "+esc(p.label)+".</p><ul class='check-visual'>"+pts.map(function(x){ return "<li>"+esc(x)+"</li>"; }).join("")+"</ul>");
}
/* Everyone else can still open a reminder from the module's first screen. */
function reminderLink(mid){
  var p=prevStage(); if(!p || !STAGE_CONTENT[p.id].summary || needCatchUp(mid)) return "";
  return '<details class="reminder"><summary>Need a reminder of '+esc(p.label)+'?</summary><ul>'
    +STAGE_CONTENT[p.id].summary(mid, sector()).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul></details>';
}
function newStartAttempt(){
  var p=STAGE_CONTENT[prevStage().id], old=state.startCheck||{}, attempt=(old.attempt===undefined?-1:old.attempt)+1;
  var form=attempt%p.quiz.length, nth=Math.floor(attempt/p.quiz.length)%2;
  /* Five of the seven modules, picked at random. Quiz items name their module by number: 0 is Module 1. */
  var mods=[0,1,2,3,4,5,6].sort(function(){ return Math.random()-0.5; }).slice(0,START_QS).sort();
  var items=mods.map(function(mi){
    var idx=p.quiz[form].map(function(q,k){ return q.mod===mi?k:-1; }).filter(function(k){ return k>=0; });
    return {form:form, idx:idx[Math.min(nth,idx.length-1)]};
  });
  state.startCheck={attempt:attempt, items:items, answers:{}, score:null, weak:[], passed:false, recaps:old.recaps||0, history:old.history||[]};
  saveProgress();
}
function startItem(n){ var it=state.startCheck.items[n]; return STAGE_CONTENT[prevStage().id].quiz[it.form][it.idx]; }
function prevPre(){ var p=prevStage().id; return p==="l1"?"":p+"-"; }
function startCheckScreens(){
  var p=prevStage(), P=STAGE_CONTENT[p.id], pre=STAGE_CLIP_PREFIX();
  if(!state.startCheck) newStartAttempt();
  var s=state.startCheck, failed=s.score!==null && !s.passed, out=[];
  out.push({t:"Before you start", start:true, clips:function(){ return [pre+"start-intro"]; },
    html:'<p class="point-text">'+esc(levelLabel())+' builds on '+esc(p.label)+'. Answer five quick questions so the course knows where to start you.</p>'
      +'<ul class="summary-list"><li>Get none or one wrong, and you go straight into '+esc(levelLabel())+'. Where you slipped up, that module starts with a short reminder.</li>'
      +'<li>Get two or more wrong, and you\'ll go through a short recap of '+esc(p.label)+' first, then try again with new questions.</li></ul>'
      +'<p class="muted">It isn\'t marked and it doesn\'t go on your certificate.</p>'});
  out.push({t:"Starting check", start:true, act:"start", html:'<div id="startArea"></div>',
    clips:function(){
      var n=Object.keys(s.answers).length;
      if(s.score===null){ var it=s.items[n]; return [prevPre()+"final-"+"ab"[it.form%2]+"-"+two(it.idx+1)]; }
      return [pre+(s.passed?"start-pass":"start-recap")];
    },
    gate:function(){ return s.score!==null; },
    nextLabel:s.passed?"Start Module 1":(failed?"Start the recap":null),
    onNext:s.passed?function(){ s.entered=true; state.pos.m1=0; saveProgress(); showModule(0,0); }:null,
    wire:renderStartCheck});
  if(failed){
    MODULES.slice(0,7).forEach(function(m,i){
      out.push({t:"Recap: "+m.title, start:true, clips:function(){ return [prevPre()+m.id+"-review"]; },
        html:'<p class="muted">From '+esc(p.label)+', Module '+(i+1)+'</p><ul class="summary-list">'
          +P.summary(m.id, sector()).map(function(x){ return '<li>'+esc(x)+'</li>'; }).join("")+'</ul>'});
      var q=P.quickChecks[i][0], key="recap-"+m.id;
      out.push({t:"Recap check", start:true, clips:function(){ return [prevPre()+m.id+"-check-1"]; },
        html:'<p class="q-count">Module '+(i+1)+'</p><p class="q-text">'+esc(q.q)+'</p><div class="options" id="qcBox">'
          +q.options.map(function(o,oi){ return '<button type="button" class="option" data-opt="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>'; }).join("")
          +'</div><div class="feedback" role="status" id="qcFb"></div>',
        gate:function(){ return picks(key)[0]===q.answer; },
        wire:function(){
          function show(oi){
            Array.prototype.forEach.call($("qcBox").querySelectorAll(".option"),function(c){
              c.classList.remove("picked-right","picked-wrong");
              if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===q.answer?"picked-right":"picked-wrong");
            });
            var fb=$("qcFb"); fb.className="feedback show "+(oi===q.answer?"good":"warn");
            fb.innerHTML=oi===q.answer?"<b>Correct.</b> "+esc(q.why):"<b>Not quite.</b> Have another go.";
          }
          if(picks(key)[0]!==undefined) show(picks(key)[0]);
          $("qcBox").addEventListener("click",function(e){
            var b=e.target.closest(".option"); if(!b) return;
            var oi=parseInt(b.getAttribute("data-opt"),10); picks(key)[0]=oi; show(oi);
            announce($("qcFb")); if(window.Narr) Narr.clipFeedback($("qcFb"), oi===q.answer?["common-correct", prevPre()+m.id+"-check-1-why"]:["common-try-again"]);
            saveProgress(); refreshGate();
          });
        }});
    });
    out.push({t:"Try the check again", start:true, clips:function(){ return [pre+"start-retry"]; },
      html:'<p class="point-text">Well done for getting through the recap. Now try the starting check again. The questions will be different this time.</p>',
      nextLabel:"Try the check again",
      onNext:function(){
        MODULES.slice(0,7).forEach(function(m){ delete state.picks["recap-"+m.id]; });
        var r=(state.startCheck.recaps||0)+1; newStartAttempt(); state.startCheck.recaps=r;
        saveProgress(); showModule(0,1);
      }});
  }
  return out;
}
function renderStartCheck(){
  var s=state.startCheck, area=$("startArea"), n=Object.keys(s.answers).length;
  if(s.score===null && n<s.items.length){
    var item=startItem(n);
    area.innerHTML='<p class="q-count" data-n="'+(n+1)+'">Question '+(n+1)+' of '+s.items.length+'</p>'
      +'<div class="q-bar"><span style="width:'+Math.round(n/s.items.length*100)+'%"></span></div>'
      +'<p class="q-text">'+esc(item.q)+'</p><div class="options">'
      +item.options.map(function(o,oi){ return '<button type="button" class="option" data-start="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>'; }).join("")+'</div>';
    area.querySelector(".options").addEventListener("click",function(e){
      var b=e.target.closest("[data-start]"); if(!b) return;
      s.answers[n]=parseInt(b.getAttribute("data-start"),10);
      if(Object.keys(s.answers).length===s.items.length){
        var weak=[]; s.items.forEach(function(it,k){ var q=startItem(k); if(s.answers[k]!==q.answer) weak.push(MODULES[q.mod].id); });
        s.score=s.items.length-weak.length; s.weak=weak; s.passed=weak.length<=START_MAX_WRONG;
        s.history.push({score:s.score, of:s.items.length, date:new Date().toISOString().slice(0,10)});
        saveProgress(); currentScreens=buildScreens(0); renderScreen(); return;
      }
      saveProgress(); renderScreen();
    });
    return;
  }
  var p=prevStage();
  if(s.passed){
    area.innerHTML='<div class="done-badge">✓</div><p class="point-text" style="text-align:center">You got '+s.score+' out of '+s.items.length+'. You\'re ready for '+esc(levelLabel())+'.</p>'
      +(s.weak.length?'<p>'+(s.weak.length===1?'This module':'These modules')+' will start with a short reminder from '+esc(p.label)+':</p><ul class="summary-list">'
        +s.weak.map(function(mid){ var mi=MODULES.findIndex(function(x){return x.id===mid;}); return '<li>Module '+(mi+1)+': '+esc(MODULES[mi].title)+'</li>'; }).join("")+'</ul>':'');
  } else {
    area.innerHTML='<p class="point-text">You got '+s.score+' out of '+s.items.length+'. That\'s fine. A quick recap of '+esc(p.label)+' will help before you start.</p>'
      +'<p>The recap has the main points from each '+esc(p.label)+' module, with one question each. It takes about 15 minutes. Then you\'ll try the check again.</p>';
  }
}

/* ================= FINAL CHECK ================= */
function finalScreens(){
  RENDER_INTRO[7]="";
  return [
    {t:"The final check", html:'<p class="point-text">This is the last part. There are fourteen questions, two from each module, and you need '+PASS_MARK+' right to pass.</p>'
      +'<ul class="check-visual"><li>One question at a time</li><li>You can only answer each question once</li><li>If you don&#39;t pass, you&#39;ll see which modules to look at again, then get a new set of questions</li></ul>'},
    {t:"Final check", act:"quiz", html:'<div id="quizArea"></div>', wire:renderQuiz,
      gate:function(){ return state.quizScore!==null && state.quizScore>=PASS_MARK; }},
    useSteps() ? progressScreen() :
    {t:"Rate yourself again", html:'<p>The same five areas as at the start. Be honest.</p><div id="selfEndBox"></div>',
      act:"selfEnd", wire:function(){ wireSelfRating("selfEndBox","selfEnd",refreshGate); }, gate:function(){ return selfComplete(state.selfEnd); }},
    useSteps() ? topThreeScreen() :
    {t:"Choose three commitments", act:"pledges", html:pledgeHtml(), wire:wirePledges, gate:function(){ return state.pledges.length===3; }},
    {t:"Your certificate", html:'<div id="certArea"></div>', wire:renderCertificate}
  ];
}
function currentQuiz(){ var Q=C().quiz; return Q[(state.quizForm||0)%Q.length]; }
function renderQuiz(){
  var Q=currentQuiz(), area=$("quizArea"), n=Object.keys(state.quizAnswers).length;
  if(n<Q.length){
    var qi=n, item=Q[qi];
    area.innerHTML='<p class="q-count" data-n="'+(qi+1)+'">Question '+(qi+1)+' of '+Q.length+' <span class="muted">· from Module '+(item.mod+1)+'</span></p>'
      +'<div class="q-bar"><span style="width:'+Math.round(qi/Q.length*100)+'%"></span></div>'
      +'<p class="q-text">'+esc(item.q)+'</p><div class="options">'
      +item.options.map(function(o,oi){return '<button type="button" class="option" data-quiz="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>';}).join("")
      +'</div>';
    if(window.Narr) Narr.quizQuestion(state.quizForm||0, qi, area.querySelector(".q-text"));
    area.querySelector(".options").addEventListener("click",function(e){
      var b=e.target.closest("[data-quiz]"); if(!b) return;
      state.quizAnswers[qi]=parseInt(b.getAttribute("data-quiz"),10);
      saveProgress(); renderQuiz();
    });
    refreshGate();
    return;
  }
  var right=Object.keys(state.quizAnswers).filter(function(k){return state.quizAnswers[k]===Q[k].answer;}).length;
  state.quizScore=right; saveProgress(); refreshGate();
  if(right>=PASS_MARK){
    area.innerHTML='<div class="result pass"><b>You passed: '+right+' out of '+Q.length+'.</b> Well done.</div>'
      +'<details class="review"><summary>See all the answers</summary>'
      +Q.map(function(item,qi){
        var c=state.quizAnswers[qi]===item.answer;
        return '<div class="review-item '+(c?"good":"warn")+'"><p><b>'+(qi+1)+'. '+esc(item.q)+'</b></p><p>'+(c?"✓ ":"✕ ")+'<span class="sr">'+(c?"You got this right. ":"You got this wrong. ")+'</span>Answer: '+esc(item.options[item.answer])+'</p><p class="muted">'+esc(item.why)+'</p><div class="fb-audio" data-review="'+qi+'"></div></div>';
      }).join("")+'</details>';
    /* Each answer has its own recording, so learners can listen to why. */
    if(window.Narr && Narr.feedbackBar) Array.prototype.forEach.call(area.querySelectorAll("[data-review]"),function(el){
      var n=parseInt(el.getAttribute("data-review"),10)+1;
      Narr.feedbackBar(el,[STAGE_CLIP_PREFIX()+"final-"+"ab"[(state.quizForm||0)%2]+"-"+("0"+n).slice(-2)+"-review"],false);
    });
    if(window.Narr) Narr.quizResult(true, area.querySelector(".result"));
  } else {
    var missed={};
    Q.forEach(function(item,qi){ if(state.quizAnswers[qi]!==item.answer) missed[item.mod]=true; });
    area.innerHTML='<div class="result fail"><b>'+right+' out of '+Q.length+'. Not quite this time.</b> You need '+PASS_MARK+' to pass.</div>'
      +'<p>Have another look at these modules:</p><div class="revisit">'
      +Object.keys(missed).map(function(m){return '<button type="button" class="btn secondary" data-nav="'+m+'">Module '+(parseInt(m,10)+1)+': '+esc(MODULES[m].title)+'</button>';}).join("")
      +'</div><p>When you&#39;re ready, try again with a different set of questions.</p>'
      +'<button type="button" class="btn" id="retakeBtn">Try again with new questions</button>';
    if(window.Narr) Narr.quizResult(false, area.querySelector(".result"));
    $("retakeBtn").addEventListener("click",function(){
      state.quizAnswers={}; state.quizScore=null; state.quizAttempts=(state.quizAttempts||0)+1;
      state.quizForm=((state.quizForm||0)+1)%C().quiz.length; saveProgress(); renderScreen();
    });
  }
}
/* Start and now for one area: a four-step bar with the words underneath. */
function progressBar(i){
  var a=state.selfStart[i], b=state.selfEnd[i]; if(a===undefined || b===undefined) return "";
  return '<div class="prog-bar" aria-hidden="true">'+RATE_LABELS.map(function(_,v){ return '<i class="'+(v<=Math.min(a,b)?"was":(v<=b?"up":(v<=a?"down":"")))+'"></i>'; }).join("")+'</div>'
    +'<span class="prog-line">Start: <b>'+RATE_LABELS[a]+'</b> &nbsp; Now: <b>'+RATE_LABELS[b]+'</b></span> ';
}
/* See your progress against each area, then choose the one to work on first. */
function progressScreen(){
  return {t:"See your progress", act:"selfEnd", html:'<p class="point-text">Look at what you said at the start. Where are you now? Be honest.</p><div id="progressBox"></div>'
    +'<h3 class="focus-h">Which skill do you want to work on first?</h3><div class="options" id="focusBox">'
    +selfAreas().map(function(h,i){ return '<button type="button" class="option" data-focus="'+i+'" aria-pressed="false">'+esc(h.split(":")[0])+'</button>'; }).join("")+'</div>',
    gate:function(){ return selfComplete(state.selfEnd) && state.focusArea!==null; },
    wire:function(){
      var box=$("progressBox");
      box.innerHTML=selfAreas().map(function(h,i){
        var was=state.selfStart[i];
        return '<div class="rate-row"><div><b>'+esc(h)+'</b><div class="was">At the start: <b>'+(was===undefined?"not rated":esc(RATE_LABELS[was]))+'</b>'+(areaCheck(i)?' &nbsp;·&nbsp; '+esc(areaCheckLine(i)):'')+'</div></div>'
          +'<div class="rate-btns" role="group" aria-label="'+esc(h)+', now">'+RATE_LABELS.map(function(l,v){
            return '<button type="button" class="rate-btn" data-rate="'+i+'" data-val="'+v+'" aria-pressed="'+(state.selfEnd[i]===v)+'">'+esc(l)+'</button>'; }).join("")
          +'</div><div class="moved" id="moved'+i+'" role="status"></div></div>';
      }).join("");
      function moved(i){
        var a=state.selfStart[i], b=state.selfEnd[i], el=$("moved"+i); if(b===undefined||a===undefined){ el.textContent=""; return; }
        el.innerHTML=progressBar(i)+'<b>'+(b>a ? "▲ Up "+(b-a)+(b-a===1?" step":" steps")+"." : (b===a ? "The same as the start." : "Lower than the start. That is OK. Ask for help with this."))+'</b>'
          +(ratingTooHigh(i)?'<p class="rate-warn">Your final check had mistakes here. Have another look at '+areaCheck(i).mods.map(function(m){ return "Module "+(m+1); }).join(" and ")+' before you rate it this high.</p>':'');
        el.classList.toggle("up",b>a);
      }
      selfAreas().forEach(function(_,i){ moved(i); });
      box.addEventListener("click",function(e){
        var b=e.target.closest("[data-rate]"); if(!b) return;
        var i=parseInt(b.getAttribute("data-rate"),10); state.selfEnd[i]=parseInt(b.getAttribute("data-val"),10);
        Array.prototype.forEach.call(box.querySelectorAll('[data-rate="'+i+'"]'),function(c){ c.setAttribute("aria-pressed",c===b?"true":"false"); });
        moved(i); saveProgress(); refreshGate();
        var rw=$("moved"+i).querySelector(".rate-warn"); if(rw && window.Narr && Narr.feedbackBar){ var d=document.createElement("div"); d.className="fb-audio"; rw.appendChild(d); Narr.feedbackBar(d,["common-rating-check"],true); }
      });
      function showFocus(){ Array.prototype.forEach.call($("focusBox").querySelectorAll("[data-focus]"),function(c){
        var on=state.focusArea===parseInt(c.getAttribute("data-focus"),10); c.setAttribute("aria-pressed",on?"true":"false"); c.classList.toggle("picked-right",on); }); }
      $("focusBox").addEventListener("click",function(e){
        var b=e.target.closest("[data-focus]"); if(!b) return;
        state.focusArea=parseInt(b.getAttribute("data-focus"),10); showFocus(); saveProgress(); refreshGate();
      });
      showFocus();
    }};
}
/* Entry: choose three of the steps chosen in the modules. */
function topThreeScreen(){
  return {t:"Choose your top three", act:"pledges", html:'<p class="point-text">These are the steps you chose in each module. Which three will help you most?</p><div id="topBox"></div>',
    gate:function(){ return state.topThree.length===3; },
    wire:function(){
      var ids=MODULES.slice(0,7).map(function(m){return m.id;}).filter(function(id){ return nextStepText(id); });
      state.topThree=state.topThree.filter(function(id){ return ids.indexOf(id)>=0; });
      if(ids.length<3){
        $("topBox").innerHTML='<p>You need a step from at least three modules first. Go back to the "My next step" screen in each module.</p>'; return;
      }
      $("topBox").innerHTML='<div class="pledge-grid" id="topGrid">'+ids.map(function(id){
          return '<button type="button" class="pledge" data-top="'+id+'" aria-pressed="'+(state.topThree.indexOf(id)>=0)+'">'+esc(nextStepText(id))+'</button>'; }).join("")
        +'</div><p class="score-line" id="topCount" role="status">'+state.topThree.length+' of 3 chosen</p>';
      $("topGrid").addEventListener("click",function(e){
        var b=e.target.closest("[data-top]"); if(!b) return;
        var id=b.getAttribute("data-top"), at=state.topThree.indexOf(id);
        if(at>=0){ state.topThree.splice(at,1); b.setAttribute("aria-pressed","false"); }
        else if(state.topThree.length<3){ state.topThree.push(id); b.setAttribute("aria-pressed","true"); }
        else { $("topCount").textContent="You already have three. Tap one you chose to swap it."; return; }
        $("topCount").textContent=state.topThree.length+" of 3 chosen"+(state.topThree.length===3?". Done.":"");
        saveProgress(); refreshGate();
      });
    }};
}
function pledgeHtml(){
  return '<p>Pick the three that will make the biggest difference for you.</p>'
    +'<div class="pledge-grid" id="pledgeGrid">'+C().pledges.map(function(p,i){
      return '<button type="button" class="pledge" data-pledge="'+i+'" aria-pressed="'+(state.pledges.indexOf(i)>=0)+'">'+esc(p)+'</button>';
    }).join("")+'</div><p class="score-line" id="pledgeCount" role="status">'+state.pledges.length+' of 3 chosen</p>';
}
function wirePledges(){
  $("pledgeGrid").addEventListener("click",function(e){
    var btn=e.target.closest("[data-pledge]"); if(!btn) return;
    var i=parseInt(btn.getAttribute("data-pledge"),10), at=state.pledges.indexOf(i);
    if(at>=0){ state.pledges.splice(at,1); btn.setAttribute("aria-pressed","false"); }
    else if(state.pledges.length<3){ state.pledges.push(i); btn.setAttribute("aria-pressed","true"); }
    else { $("pledgeCount").textContent="You already have three. Tap one you've chosen to swap it."; return; }
    $("pledgeCount").textContent=state.pledges.length+" of 3 chosen"+(state.pledges.length===3?". Done.":"");
    saveProgress(); refreshGate();
  });
}
function certChecks(){
  var modulesDone=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  return [
    {ok:modulesDone===7, label:"Complete all 7 modules ("+modulesDone+" of 7 done)",
     go:modulesDone<7?MODULES.slice(0,7).findIndex(function(m){return !state.done[m.id];}):null, act:"last"},
    {ok:state.quizScore!==null && state.quizScore>=PASS_MARK, label:"Pass the final check", go:7, act:"quiz"},
    {ok:selfComplete(state.selfStart) || finishedBefore(), label:"Rate yourself at the start of Module 1", go:0, act:"selfStart"},
    useSteps() ? {ok:selfComplete(state.selfEnd) && state.focusArea!==null, label:"See your progress at the end", go:7, act:"selfEnd"}
                  : {ok:selfComplete(state.selfEnd) || finishedBefore(), label:"Rate yourself at the end", go:7, act:"selfEnd"},
    useSteps() ? {ok:state.topThree.length===3, label:"Choose your top three steps", go:7, act:"pledges"}
                  : {ok:state.pledges.length===3, label:"Choose three commitments", go:7, act:"pledges"}
  ];
}
function jumpTo(mod, act){
  if(act==="last"){ showModule(mod,"last"); return; }
  state.current=mod; currentScreens=buildScreens(mod);
  var idx=currentScreens.findIndex(function(sc){return sc.act===act;});
  showModule(mod, idx<0?0:idx);
}
/* The passport: this stage stamped, and what the next stage adds. */
function passportHtml(){
  var at=STAGES.findIndex(function(x){return x.id===state.level;}), next=STAGES[at+1];
  return '<section class="passport no-print"><h3>Your passport</h3><ol class="stamps">'+STAGES.map(function(x,i){
      var got=i===at; return '<li class="'+(got?"got":"")+'"><span>'+(got?"✓":"")+'</span>'+esc(x.label)+(got?'<em class="sr"> (done)</em>':'')+'</li>'; }).join("")+'</ol>'
    +(next?'<h4>Next: '+esc(next.label)+'</h4><ul>'+["m1","m3","m5"].map(function(id){ return '<li>'+esc(PROGRESSION[id][at+1])+'</li>'; }).join("")+'</ul>':'')+'</section>';
}
function entryStepsSummary(){
  var top=state.topThree.map(nextStepText).filter(Boolean), f=state.focusArea;
  return '<h3>My top three steps</h3><ul>'+top.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join("")+'</ul>'
    +(f!==null&&f!==undefined?'<h3>The skill I want to work on first</h3><p>'+esc(selfAreas()[f])+'</p>':'')
    +'<h3>My next steps</h3>'+MODULES.slice(0,7).map(function(m,i){
      var t=nextStepText(m.id);
      return '<div class="sum-item"><b>Module '+(i+1)+': '+esc(m.title)+'</b><p>'+(t?esc(t):'<span class="muted">Not chosen</span>')+'</p></div>';
    }).join("");
}
/* What the learner did in the "Do it now" tasks, as evidence on the certificate (stages with C().doIt). */
function doItSummary(){
  if(!C().doIt || typeof DOIT_FIELDS==="undefined") return "";
  var pre=state.level+"-", rows=MODULES.slice(0,7).map(function(m,i){
    var d=DOIT_FIELDS[pre+m.id], w=(state.work||{})[pre+m.id]; if(!d || !w || !w.f) return "";
    var ex=(typeof DOITS!=="undefined" && DOITS[state.level] && DOITS[state.level][m.id]) ? DOITS[state.level][m.id].scen() : "";
    return '<div class="sum-item"><b>Module '+(i+1)+': '+esc(d.title)+'</b>'+(ex?'<p class="muted">'+esc(ex)+'</p>':'')+d.fields.map(function(f){
      var v=(w.f[f.k]||"").trim(); return v?'<p><span class="muted">'+esc(f.label)+':</span> '+esc(v).replace(/\n/g,"<br>")+'</p>':""; }).join("")+'</div>';
  }).join("");
  return rows?'<h3>What I did: practical tasks</h3>'+rows:"";
}
/* Which modules each self-rating area covers, so a learner's rating can be set against their final check. */
var AREA_MODS={entry:[[0,1],[3],[4],[5],[2,6]], l1:[[0,1],[2],[3],[4,5],[6]], l2:[[0,1],[2],[3],[4,5],[6]],
  l3y1:[[0,1],[2],[3],[4,5],[6]], l3y2:[[0,1],[2],[3],[4,5],[6]]};
function areaCheck(i){
  /* Only for this stage's own five areas; older records used different areas. */
  if(!C().selfAreas || selfAreas()!==C().selfAreas) return null;
  var mods=(AREA_MODS[state.level]||[])[i]; if(!mods || state.quizScore===null || state.quizScore===undefined) return null;
  var Q=currentQuiz(), right=0, total=0;
  Q.forEach(function(item,qi){ if(mods.indexOf(item.mod)>=0){ total++; if(state.quizAnswers[qi]===item.answer) right++; } });
  return total?{right:right,total:total,mods:mods}:null;
}
function areaCheckLine(i){ var c=areaCheck(i); return c?'Final check: '+c.right+' of '+c.total+' right':''; }
/* Rated 'On my own' or higher, but got some of the final check wrong in that area. */
function ratingTooHigh(i){ var c=areaCheck(i), b=state.selfEnd[i]; return !!c && b!==undefined && b>=2 && c.right<c.total; }
function certPills(){ return selfAreas().map(function(h){ return '<span>'+esc(h.split(":")[0])+'</span>'; }).join(""); }
function certHtml(name, s, today){
  return '<div class="certificate" role="img" aria-label="Certificate of Completion for '+esc(name||"you")+', '+esc(COURSE_NAME)+', '+esc(s.label)+', '+esc(levelLabel())+', '+today+'">'
    +'<div class="cf-inner">'
    +'<img class="cf-logo" src="assets/images/cowc-logo.png" alt="City of Wolverhampton College">'
    +'<div class="cf-title">Certificate of Completion</div>'
    +'<div class="cf-small">This is to certify that</div>'
    +'<div class="cf-name">'+(name?esc(name):'Your name')+'</div>'
    +'<div class="cf-small">has completed the '+esc(levelLabel())+' stage of</div>'
    +'<div class="cf-course">'+esc(COURSE_NAME)+'</div>'
    +'<div class="cf-meta">'+esc(s.label)+' &middot; '+esc(levelLabel())+'</div>'
    +'<div class="cf-habits">'+certPills()+'</div>'
    +'<div class="cf-foot">'
    +'<div class="cf-sign"><div class="cf-val">'+today+'</div><div class="cf-line"></div><div class="cf-lab">Date</div></div>'
    +'<div class="cf-seal"><div><b>Passed</b><span>Final check</span><span>'+state.quizScore+' / '+currentQuiz().length+'</span></div></div>'
    +'<div class="cf-sign"><div class="cf-val">&nbsp;</div><div class="cf-line"></div><div class="cf-lab">Tutor signature</div></div>'
    +'</div>'+'<div class="cf-id">'+(state.credentialId?'Credential ID '+esc(state.credentialId)+' &middot; ':'')+'A college programme. Not an Essential Digital Skills qualification.</div>'+'</div></div>';
}
/* The learning record: everything the learner did, kept apart from the certificate so the certificate stays one page. */
function recordHtml(name, s, today){
  return '<div class="record-print"><div class="rec-head"><h2>My learning record</h2><p>'+esc(name||"")+' &middot; '+esc(COURSE_NAME)+' &middot; '+esc(levelLabel())+' &middot; '+esc(s.label)+' &middot; '+today+'</p></div>'
    +'<h3>How I rated myself</h3><table class="rec-table"><thead><tr><th scope="col">Area</th><th scope="col">At the start</th><th scope="col">At the end</th><th scope="col">Final check</th></tr></thead><tbody>'
    +selfAreas().map(function(h,i){ var a=state.selfStart[i], b=state.selfEnd[i], c=areaCheck(i);
      return '<tr><th scope="row">'+esc(h)+'</th><td>'+(a===undefined?'Not rated':esc(RATE_LABELS[a]))+'</td><td>'+(b===undefined?'Not rated':esc(RATE_LABELS[b]))+'</td><td>'+(c?c.right+' of '+c.total:'')+'</td></tr>'; }).join("")
    +'</tbody></table>'
    +(useSteps() ? entryStepsSummary() : '')
    +simSummary()+doItSummary()+'</div>';
}
function printOnly(which){
  if(which==="record" && $("recordBox")) $("recordBox").open=true;
  document.body.classList.add(which==="record"?"printing-record":"printing-cert");
  var done=function(){ document.body.classList.remove("printing-record","printing-cert"); window.removeEventListener("afterprint",done); };
  window.addEventListener("afterprint",done);
  window.print();
  setTimeout(done, 1500);
}
function renderCertificate(){
  var area=$("certArea"), checks=certChecks(), all=checks.every(function(c){return c.ok;});
  if(!all){
    if(state.done.final){ delete state.done.final; saveProgress(); updateProgress(); }
    area.innerHTML='<p>Your certificate appears here when everything below is ticked.</p><ul class="checklist">'
      +checks.map(function(c,ci){ return '<li class="'+(c.ok?"done":"")+'">'+(c.ok?"✓ ":"○ ")+esc(c.label)
        +(c.ok||c.go===null?'':' <button type="button" class="btn secondary small" data-fix="'+ci+'">Go there</button>')+'</li>'; }).join("")+'</ul>';
    area.addEventListener("click",function(e){
      var b=e.target.closest("[data-fix]"); if(!b) return;
      var c=checks[parseInt(b.getAttribute("data-fix"),10)];
      jumpTo(c.go, c.act);
    });
    return;
  }
  state.done.final=true; saveProgress(); updateProgress();
  var s=sector();
  if(!state.completedOn){ var now=new Date(); state.completedOn=now.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}); state.completedISO=now.toISOString().slice(0,10); }
  if(window.Badge) Badge.ensureCredential();
  saveProgress();
  var today=state.completedOn, name=state.name||"";
  area.innerHTML='<p class="lead">Congratulations. You have finished the '+esc(levelLabel())+' stage.</p>'
    +'<div class="print-area cert-print">'+certHtml(name,s,today)+'</div>'
    +(name?'':'<label class="f no-print">Add your name to the certificate<input type="text" id="certName" autocomplete="name" placeholder="Your full name"></label>')
    +'<div class="final-actions"><button type="button" class="btn amber" id="printBtn">Print or save my certificate</button></div>'
    +'<details class="record" id="recordBox"><summary>My learning record <span class="muted">(what you did, your ratings and your answers)</span></summary>'
    +recordHtml(name,s,today)
    +'<div class="final-actions"><button type="button" class="btn secondary" id="printRecordBtn">Print or save my learning record</button></div></details>'
    +passportHtml()
    +'<div id="sharePanel"></div>'
    +'<p class="muted">Show your certificate and learning record to your tutor. Keep your '+(useSteps()?'top three steps':'three commitments')+' somewhere you will see them, and look back at them at half-term.</p>';
  if($("certName")) $("certName").addEventListener("change",function(){ state.name=this.value.trim(); saveProgress(); renderCertificate(); updateProgress(); });
  $("printBtn").addEventListener("click",function(){ printOnly("cert"); });
  $("printRecordBtn").addEventListener("click",function(){ printOnly("record"); });
  if(window.Badge) Badge.renderShare($("sharePanel"));
}

/* ================= GOOGLE SIGN-IN ================= */
function decodeJwt(token){
  try{
    var part=token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    while(part.length%4) part+="=";
    return JSON.parse(decodeURIComponent(Array.prototype.map.call(atob(part),function(c){
      return "%"+("00"+c.charCodeAt(0).toString(16)).slice(-2); }).join("")));
  }catch(e){ return null; }
}
function onGoogleSignIn(resp){
  var p=decodeJwt(resp && resp.credential), msg=$("signInMsg");
  if(!p || !p.email){ msg.textContent="Sign-in didn't work. Please try again."; msg.hidden=false; return; }
  var doms=allowedDomains();
  var email=String(p.email).toLowerCase();
  var ok=!doms.length || doms.some(function(d){ return (p.hd||"").toLowerCase()===d || email.slice(-(d.length+1))==="@"+d; });
  if(!ok){
    msg.textContent="Please sign in with your college Google account (ending @"+doms[0]+").";
    msg.hidden=false;
    if(window.google && google.accounts) google.accounts.id.disableAutoSelect();
    return;
  }
  msg.hidden=true;
  loadProgress(email);
  state.email=email;
  if(!state.name) state.name=p.name||"";
  saveProgress();
  showSignedIn();
  /* Then fetch anything saved on another computer. If it's newer, use it. */
  if(window.Cloud) Cloud.load(email,function(ok,changed){
    if(!ok){ Cloud.show("local"); return; }
    Cloud.show("saved");
    if(changed && $("welcome") && !$("welcome").hidden){ var n=state.name; loadProgress(email); state.email=email; if(!state.name) state.name=n; showSignedIn(); }
  });
}
function showSignedIn(){
  var signed=!!state.email;
  $("googleBlock").hidden=signed;
  $("signedInBlock").hidden=!signed;
  $("detailsBlock").hidden=!signed;
  $("nameBlock").hidden=true;
  if(signed){
    $("whoName").textContent=state.name||state.email;
    $("whoEmail").textContent=state.name?"("+state.email+")":"";
    state.personCode=String(state.personCode||"").replace(/\D/g,""); $("personCode").value=state.personCode;
  }
  var resume=signed && hasStarted();
  $("resumeHere").hidden=!resume;
  if(resume){
    var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
    var finished=!!state.done.final;
    $("resumeHereText").innerHTML="<b>Welcome back"+(state.name?", "+esc(state.name.split(" ")[0]):"")+".</b> "
      +(finished?"You've finished "+esc(levelLabel())+". Your certificate is ready.":"You've done "+doneCount+" of 7 modules.");
    $("resumeHereBtn").textContent=finished?"See my certificate →":"Carry on →";
    $("detailsBlock").hidden=true;
  }
  $("sideSignOut").hidden=!signed;
  refreshStart();
  $("wiz1Next").hidden=resume;
}
function signOut(){
  if(window.google && google.accounts) google.accounts.id.disableAutoSelect();
  if(window.Cloud) Cloud.flush();
  state=freshState();
  showWelcome();
}
function setUpGoogle(){
  $("wiz1Title").textContent="Sign in";
  $("googleBlock").hidden=false; $("detailsBlock").hidden=true; $("signedInBlock").hidden=true;
  var sc=document.createElement("script");
  sc.src="https://accounts.google.com/gsi/client"; sc.async=true; sc.defer=true;
  sc.onload=function(){
    var opts={client_id:COURSE_CONFIG.googleClientId, callback:onGoogleSignIn, auto_select:false, cancel_on_tap_outside:true};
    if(allowedDomains().length===1) opts.hd=allowedDomains()[0];
    google.accounts.id.initialize(opts);
    google.accounts.id.renderButton($("gsiButton"),{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",width:280});
  };
  sc.onerror=function(){
    var msg=$("signInMsg");
    msg.textContent="Google sign-in couldn't load. Check your internet connection and refresh the page.";
    msg.hidden=false;
  };
  document.head.appendChild(sc);
}

/* ================= WELCOME (one step at a time) ================= */
function wizTo(n){
  for(var i=0;i<4;i++) $("wiz"+i).hidden=(i!==n);
  window.scrollTo({top:0,left:0,behavior:"instant"});
  var h=$("wiz"+n).querySelector("h1,h2"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); }
  if(window.Narr) Narr.onWizard(n);
  if(n===1){ if(!GOOGLE_MODE) $("learnerName").focus(); else if(state.email && !$("detailsBlock").hidden) $("personCode").focus(); }
}
function showWelcome(){
  $("course").hidden=true; $("welcome").hidden=false;
  $("learnerName").value=state.name||"";
  state.personCode=String(state.personCode||"").replace(/\D/g,""); $("personCode").value=state.personCode;
  if(GOOGLE_MODE) showSignedIn();
  $("saveNote").textContent=COURSE_CONFIG.credentialEndpoint ? "Your progress is saved in this browser and to your college account. When you finish, your name, email, person code, sector, stage, scores and completion date are saved to the college's completions list." : "Your details and progress are kept in this browser. Your name goes on your certificate.";
  $("sectorGrid").innerHTML=SECTORS.map(function(s){
    return '<button type="button" class="sector" data-sector="'+s.id+'" aria-pressed="'+(state.sector===s.id)+'">'
      +'<span class="mono">'+s.mono+'</span><span><b>'+esc(s.label)+'</b><span>'+esc(s.sub)+'</span></span></button>';
  }).join("");
  $("levelGrid").innerHTML=STAGES.map(function(l){
    return '<button type="button" class="level" data-level="'+l.id+'"'+(stageOpen(l)?'':' disabled')+' aria-pressed="'+(state.level===l.id)+'"><b>'+esc(l.label)+(l.ready?'':(stageOpen(l)?' <i>Preview</i>':' <i>Coming soon</i>'))+'</b><span>'+esc(l.sub)+'</span></button>';
  }).join("");
  var canResume=!GOOGLE_MODE && hasStarted();
  $("resumeBanner").hidden=!canResume; $("freshStart").hidden=canResume;
  if(canResume){
    var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
    $("resumeText").innerHTML="<b>Welcome back"+(state.name?", "+esc(state.name):"")+".</b> "+(state.done.final?"You've finished "+esc(levelLabel())+". Your certificate is ready.":doneCount+" of 7 modules done.");
    $("resumeBtn").textContent=state.done.final?"See my certificate →":"Carry on →";
  }
  refreshStart(); wizTo(0);
}
function refreshStart(){
  var who=GOOGLE_MODE ? !!state.email : true;
  $("wiz1Next").disabled=!(who && (state.personCode||"").trim());
  $("sectorNext").disabled=!state.sector;
  $("startBtn").disabled=!(state.sector && state.level);
}
function startCourse(){
  $("welcome").hidden=true; $("course").hidden=false; if(window.Narr) Narr.stop();
  buildNav();
  if(state.done.final) showModule(7,"last"); else showModule(state.current||0);
}
function init(){
  if(GOOGLE_MODE) setUpGoogle(); else loadProgress();
  $("beginBtn").addEventListener("click",function(){ wizTo(1); });
  $("welcome").addEventListener("click",function(e){
    var b=e.target.closest("[data-wiz]"); if(!b || b.disabled) return;
    wizTo(parseInt(b.getAttribute("data-wiz"),10));
  });
  $("learnerName").addEventListener("keydown",function(e){ if(e.key==="Enter") $("personCode").focus(); });
  $("personCode").addEventListener("input",function(){ var d=this.value.replace(/\D/g,""); if(d!==this.value) this.value=d; state.personCode=d; saveProgress(); refreshStart(); });
  $("personCode").addEventListener("keydown",function(e){ if(e.key==="Enter" && !$("wiz1Next").disabled) wizTo(2); });
  $("signOutBtn").addEventListener("click",signOut);
  $("sideSignOut").addEventListener("click",function(){ saveProgress(); signOut(); });
  $("resumeHereBtn").addEventListener("click",startCourse);
  $("restartHereBtn").addEventListener("click",function(){ clearProgress(); showSignedIn(); wizTo(1); });
  $("sectorGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-sector]"); if(!b) return;
    state.sector=b.getAttribute("data-sector");
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("levelGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-level]"); if(!b) return;
    if(b.disabled) return; switchStage(b.getAttribute("data-level"));
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("learnerName").addEventListener("input",function(){ state.name=this.value.trim(); saveProgress(); });
  $("startBtn").addEventListener("click",startCourse);
  $("resumeBtn").addEventListener("click",startCourse);
  $("resumeClear").addEventListener("click",function(){ clearProgress(); showWelcome(); });
  $("changeBtn").addEventListener("click",function(){ saveProgress(); showWelcome(); wizTo(2); });
  $("navList").addEventListener("click",function(e){
    var b=e.target.closest("[data-nav]"); if(!b) return;
    showModule(parseInt(b.getAttribute("data-nav"),10));
  });
  $("moduleMain").addEventListener("click",function(e){
    var b=e.target.closest(".revisit [data-nav]"); if(!b) return;
    showModule(parseInt(b.getAttribute("data-nav"),10),0);
  });
  $("menuToggle").addEventListener("click",function(){
    var open=$("side").classList.toggle("open");
    this.setAttribute("aria-expanded",open?"true":"false");
  });
  document.addEventListener("play",function(e){
    if(e.target && e.target.tagName==="AUDIO"){
      Array.prototype.forEach.call(document.querySelectorAll("audio"),function(a){ if(a!==e.target && !a.paused) a.pause(); });
    }
  },true);
  showWelcome();
}
if($("welcome")) init();

/* ================= READ THIS IN YOUR LANGUAGE =================
   Learners use the browser's own translate. Narration stays in English. */
function langSteps(){
  var ua=navigator.userAgent||"", ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  var android=/Android/.test(ua), edge=/Edg\//.test(ua), firefox=/Firefox|FxiOS/.test(ua), safari=/Safari/.test(ua)&&!/Chrome|CriOS|Edg|FxiOS/.test(ua);
  if(ios&&safari) return ["Tap <b>aA</b> or the page menu next to the web address.","Tap <b>Translate to…</b> and choose your language."];
  if(ios) return ["Tap the menu (<b>⋯</b>).","Tap <b>Translate</b>, then choose your language."];
  if(android) return ["Tap the menu (<b>⋮</b>) at the top.","Tap <b>Translate</b>. Then tap <b>⋮</b> next to the languages to choose yours."];
  if(edge) return ["Right-click on the page.","Choose <b>Translate to</b> and pick your language."];
  if(firefox) return ["Click the translate button (<b>文A</b>) next to the web address.","Choose your language and click <b>Translate</b>."];
  if(safari) return ["Click the translate button next to the web address, or open the <b>View</b> menu.","Choose <b>Translate to…</b> and pick your language."];
  return ["Right-click on the page.","Choose <b>Translate to</b>, then pick your language. On a Chromebook, tap with two fingers to right-click."];
}
function openLangHelp(){
  var d=$("langHelp"); if(!d) return;
  $("langSteps").innerHTML=langSteps().map(function(x){ return "<li>"+x+"</li>"; }).join("");
  if(d.showModal) d.showModal(); else d.setAttribute("open","");
}
document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("[data-lang-help]"); if(b) openLangHelp(); });
/* Every key word in this stage, so learners can look one up without a tutor (December 2026). */
function openWords(){
  var d=$("wordsDlg"); if(!d) return;
  var kw=C().keywords||{};
  $("wordsTitle").textContent="Key words: "+levelLabel();
  $("wordsList").innerHTML=MODULES.slice(0,7).map(function(m,i){
    var list=kw[m.id]; if(!list) return "";
    return '<h3 class="words-mod">Module '+(i+1)+': '+esc(m.title)+'</h3><div class="glossary">'+list.map(function(g){
      return '<div><b>'+esc(g[0])+'</b>'+esc(g[1])+'</div>'; }).join("")+'</div>';
  }).join("");
  if(d.showModal) d.showModal(); else d.setAttribute("open","");
}
document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("#wordsBtn"); if(b) openWords(); });
