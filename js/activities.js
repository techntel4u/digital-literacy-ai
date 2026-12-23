"use strict";
/* ================= MORE WAYS TO TAKE PART =================
   Added December 2026 so modules aren't all "read, then pick an option". Each helper returns a screen
   ({t, act, html, wire, gate}) that a stage's render function can put anywhere in a module.
   Answers are saved in state.picks[id] (1 once the activity is done) and, where the learner writes something,
   in state.work[id]. Every activity works with a keyboard and a screen reader: no dragging is needed.

   orderScreen   put steps in the right order (move up / move down)
   spotScreen    tap the problems in an email, post or document
   compareScreen choose the better of two versions, then say why
   writeScreen   write a short answer, then compare it with a model answer and tick a checklist
   revealScreen  think first, then tap to see the answer
   doItScreen    a guided practical task: fill in what you did, tick a checklist (evidence for the certificate)
   recallScreen  one question from the last module, to help it stick */

function work(id){ if(!state.work) state.work={}; if(!state.work[id]) state.work[id]={}; return state.work[id]; }
function actDone(id){ state.picks[id]=1; saveProgress(); refreshGate(); }
function actSlug(x){ return String(x).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function plain(x){ return String(x).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(); }
function isDone(id){ return state.picks[id]===1; }

/* A fixed shuffle that never leaves the items in the right order. */
function fixedShuffle(n, seed){
  var idx=[]; for(var i=0;i<n;i++) idx.push(i);
  var s=0; for(var c=0;c<seed.length;c++) s=(s*31+seed.charCodeAt(c))>>>0;
  for(var j=n-1;j>0;j--){ s=(s*1103515245+12345)>>>0; var k=s%(j+1); var t=idx[j]; idx[j]=idx[k]; idx[k]=t; }
  if(idx.every(function(v,i){ return v===i; })) idx.push(idx.shift());
  return idx;
}

/* ---------- Feedback, audio and screen readers ----------
   Every feedback message is shown in a box, read out by screen readers through a hidden live region
   that's always on the page, and gets its own Listen button with recorded clips (js/narration.js).
   fbBase() names an activity's own clips, for example l2-fb-l2m3spot-2. Shared phrases are common-… clips. */
function fbBase(id){ return (typeof STAGE_CLIP_PREFIX==="function"?STAGE_CLIP_PREFIX():"")+"fb-"+actSlug(id); }
function liveHtml(id){ return "<p class='sr' role='status' aria-live='polite' id='live_"+id+"'></p>"; }
function fbHtml(id){ return "<div class='feedback' id='"+id+"'><div class='fb-text'></div><div class='fb-audio'></div></div>"; }
function say(liveId, text){
  var l=$("live_"+liveId); if(!l) return; l.textContent="";
  setTimeout(function(){ l.textContent=text; }, 60);
}
/* quiet: true when the page is just being drawn again, so nothing is announced or played. */
function setFb(boxId, liveId, good, html, clips, quiet){
  var f=$(boxId); if(!f) return;
  f.className="feedback show "+(good?"good":"warn");
  f.querySelector(".fb-text").innerHTML=html;
  var a=f.querySelector(".fb-audio"); a.innerHTML="";
  if(window.Narr && Narr.feedbackBar && clips && clips.length) Narr.feedbackBar(a, clips, !quiet);
  if(!quiet) say(liveId, f.querySelector(".fb-text").textContent.replace(/\s+/g," ").trim());
}
function clearFb(boxId){ var f=$(boxId); if(f){ f.className="feedback"; f.querySelector(".fb-text").innerHTML=""; f.querySelector(".fb-audio").innerHTML=""; } }

/* ---------- Put in order ---------- */
function orderScreen(t, id, intro, steps, why){
  return {t:t, act:id, orderSteps:steps, why:why, key:t+": "+steps.join(", then ")+".", html:"<p class='point-text'>"+intro+"</p>"
    +"<p class='muted small-print'>Use the arrow buttons next to each step to move it up or down.</p>"
    +"<ol class='order-list' id='ord_"+id+"' aria-label='Steps to put in order'></ol>"
    +"<div class='act-row'><button type='button' class='btn' id='ordCheck_"+id+"'>Check my order</button></div>"
    +fbHtml("ordFb_"+id)+liveHtml(id),
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), list=$("ord_"+id), B=fbBase(id);
      if(!w.order) w.order=fixedShuffle(steps.length,id);
      function draw(marks){
        list.innerHTML=w.order.map(function(si,pos){
          var m=marks?(marks[pos]?" right":" wrong"):"", sr=marks?(marks[pos]?" (in the right place)":" (not in the right place)"):"";
          return "<li class='order-item"+m+"'><span class='order-n' aria-hidden='true'>"+(marks?(marks[pos]?"✓":"✕"):(pos+1))+"</span><span class='order-text'>"+esc(steps[si])+"<span class='sr'>"+sr+"</span></span>"
            +"<span class='order-btns'><button type='button' class='mini' data-up='"+pos+"' aria-label='Move up: "+esc(steps[si])+"'"+(pos===0?" disabled":"")+">▲</button>"
            +"<button type='button' class='mini' data-down='"+pos+"' aria-label='Move down: "+esc(steps[si])+"'"+(pos===steps.length-1?" disabled":"")+">▼</button></span></li>";
        }).join("");
      }
      function solved(){ return w.order.every(function(si,pos){ return si===pos; }); }
      draw(isDone(id)?w.order.map(function(){return true;}):null);
      if(isDone(id)) setFb("ordFb_"+id,id,true,"<b>"+(w.shown?"Here's the right order.":"That's the right order.")+"</b> "+why,[w.shown?"common-order-shown":"common-order-right",B+"-why"],true);
      list.addEventListener("click",function(e){
        var b=e.target.closest("button"); if(!b || isDone(id)) return;
        var up=b.getAttribute("data-up"), dn=b.getAttribute("data-down"), p=parseInt(up!==null?up:dn,10), q=up!==null?p-1:p+1;
        var tmp=w.order[p]; w.order[p]=w.order[q]; w.order[q]=tmp; draw(null); clearFb("ordFb_"+id);
        var again=list.querySelector(up!==null?"[data-up='"+q+"']":"[data-down='"+q+"']");
        if(!again || again.disabled) again=list.querySelector(up!==null?"[data-down='"+q+"']":"[data-up='"+q+"']");
        if(again) again.focus();
        say(id, "Moved "+(up!==null?"up":"down")+". "+steps[w.order[q]]+" is now number "+(q+1)+" of "+steps.length+".");
        saveProgress();
      });
      $("ordCheck_"+id).addEventListener("click",function(){
        if(isDone(id)) return;
        var marks=w.order.map(function(si,pos){ return si===pos; }); draw(marks);
        if(solved()){ setFb("ordFb_"+id,id,true,"<b>That's the right order.</b> "+why,["common-order-right",B+"-why"]); actDone(id); return; }
        w.tries=(w.tries||0)+1;
        if(w.tries>=3){
          w.order=steps.map(function(_,i){ return i; }); w.shown=true; draw(w.order.map(function(){return true;}));
          setFb("ordFb_"+id,id,false,"<b>Here's the right order.</b> "+why,["common-order-shown",B+"-why"]); actDone(id); return;
        }
        if(marks.some(Boolean)) setFb("ordFb_"+id,id,false,"<b>Not yet.</b> The steps with a tick are in the right place. Move the others and check again.",["common-order-notyet"]);
        else setFb("ordFb_"+id,id,false,"<b>Not yet.</b> None of the steps are in the right place. Move them and check again.",["common-order-none"]);
        saveProgress();
      });
    }};
}

/* ---------- Spot the problems ----------
   parts: [{text, bad:true, why}] or plain strings. */
function spotScreen(t, id, intro, frameClass, parts){
  var bad=parts.filter(function(p){ return p && p.bad; }).length;
  return {t:t, act:id, spotParts:parts, key:t+": "+parts.filter(function(p){ return p&&p.bad; }).map(function(p){ return plain(p.text)+" ("+plain(p.why)+")"; }).join("; "), html:"<p class='point-text'>"+intro+" <b>There are "+bad+" to find.</b> Tap each one, then press Check.</p>"
    +"<div class='spot-doc "+(frameClass||"")+"' id='spot_"+id+"' role='group' aria-label='Tap the parts that are a problem'>"+parts.map(function(p,i){
      var txt=typeof p==="string"?p:p.text;
      return "<button type='button' class='spot-part' data-i='"+i+"' aria-pressed='false'>"+txt+"<span class='sr spot-state'></span></button>"; }).join(" ")+"</div>"
    +"<div class='act-row'><button type='button' class='btn' id='spotCheck_"+id+"'>Check</button></div>"
    +fbHtml("spotFb_"+id)+liveHtml(id),
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), box=$("spot_"+id), B=fbBase(id); if(!w.sel) w.sel={};
      function paint(checked){
        Array.prototype.forEach.call(box.querySelectorAll(".spot-part"),function(b){
          var i=b.getAttribute("data-i"), p=parts[i], on=!!w.sel[i], st="";
          b.setAttribute("aria-pressed",on?"true":"false");
          b.classList.toggle("on",on);
          b.classList.remove("hit","miss","false");
          if(checked){ var isBad=p && p.bad;
            if(on&&isBad){ b.classList.add("hit"); st=" (a problem, and you found it)"; }
            else if(!on&&isBad){ b.classList.add("miss"); st=" (a problem you missed)"; }
            else if(on&&!isBad){ b.classList.add("false"); st=" (this part was fine)"; } }
          b.querySelector(".spot-state").textContent=st;
          if(checked) b.setAttribute("aria-disabled","true");
        });
      }
      function report(quiet){
        var hits=0, list=[], clips=[], n=0;
        parts.forEach(function(p,i){ if(p&&p.bad){ n++; var f=!!w.sel[i]; if(f) hits++;
          list.push("<li><b>"+(f?"✓ Found":"✕ Missed")+":</b> "+p.why+"</li>"); clips.push(f?"common-found":"common-missed", B+"-"+n); } });
        var falses=Object.keys(w.sel).filter(function(i){ return w.sel[i] && !(parts[i]&&parts[i].bad); }).length;
        var head=["common-spot-"+hits+"-of-"+bad].concat(falses?["common-spot-fine-"+Math.min(falses,5)]:[]);
        setFb("spotFb_"+id,id,hits===bad,"<b>You found "+hits+" of "+bad+".</b>"+(falses?" "+(falses===1?"One part you picked was":falses+" parts you picked were")+" fine.":"")+"<ul class='spot-why'>"+list.join("")+"</ul>",head.concat(clips),quiet);
      }
      paint(isDone(id)); if(isDone(id)) report(true);
      box.addEventListener("click",function(e){
        var b=e.target.closest(".spot-part"); if(!b || isDone(id)) return;
        var i=b.getAttribute("data-i"); w.sel[i]=!w.sel[i]; paint(false); saveProgress();
      });
      $("spotCheck_"+id).addEventListener("click",function(){
        if(isDone(id)) return;
        paint(true); report(false); actDone(id);
      });
    }};
}

/* ---------- Which is better, and why ---------- */
function compareScreen(t, id, intro, a, b, better, reasons){
  return {t:t, act:id, cmpReasons:reasons, better:better, key:t+": "+better+" is better, because "+reasons.filter(function(r){return r.right;})[0].text.toLowerCase()+".", html:"<p class='point-text'>"+intro+"</p><div class='compare' id='cmp_"+id+"' role='group' aria-label='Choose A or B'>"
    +"<button type='button' class='compare-card' data-v='A' aria-pressed='false'><span class='compare-tag'>A</span>"+a+"</button>"
    +"<button type='button' class='compare-card' data-v='B' aria-pressed='false'><span class='compare-tag'>B</span>"+b+"</button></div>"
    +fbHtml("cmpFb_"+id)
    +"<div id='cmpWhy_"+id+"' hidden><p class='point-text' id='cmpQ_"+id+"'><b>Why is "+better+" better?</b></p><div class='options' id='cmpR_"+id+"' role='group' aria-labelledby='cmpQ_"+id+"'>"
    +reasons.map(function(r,i){ return "<button type='button' class='option' data-r='"+i+"' aria-pressed='false'>"+esc(r.text)+"</button>"; }).join("")+"</div>"
    +fbHtml("cmpRFb_"+id)+"</div>"+liveHtml(id),
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), B=fbBase(id);
      function showPick(quiet){
        Array.prototype.forEach.call($("cmp_"+id).querySelectorAll(".compare-card"),function(c){
          var v=c.getAttribute("data-v"); c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed",w.v===v?"true":"false");
          if(w.v===v) c.classList.add(v===better?"picked-right":"picked-wrong"); });
        if(!w.v) return;
        var ok=w.v===better;
        setFb("cmpFb_"+id,id,ok,ok?"<b>Yes, "+better+" is better.</b> Now say why.":"<b>Look again.</b> Compare them line by line.",ok?["common-compare-yes-"+better.toLowerCase()]:["common-compare-look-again"],quiet);
        $("cmpWhy_"+id).hidden=!ok;
      }
      function showReason(quiet){
        if(w.r===undefined) return;
        var r=reasons[w.r];
        Array.prototype.forEach.call($("cmpR_"+id).querySelectorAll(".option"),function(c){
          var on=parseInt(c.getAttribute("data-r"),10)===w.r; c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed",on?"true":"false");
          if(on) c.classList.add(r.right?"picked-right":"picked-wrong"); });
        setFb("cmpRFb_"+id,id,r.right,(r.right?"<b>That's the main reason.</b> ":"<b>Not the main reason.</b> ")+r.why+(r.right?"":" Try another."),[r.right?"common-main-reason":"common-not-main-reason",B+"-r"+(w.r+1)].concat(r.right?[]:["common-try-another"]),quiet);
      }
      showPick(true); showReason(true);
      $("cmp_"+id).addEventListener("click",function(e){
        var c=e.target.closest(".compare-card"); if(!c || isDone(id)) return;
        w.v=c.getAttribute("data-v"); showPick(false); saveProgress();
      });
      $("cmpR_"+id).addEventListener("click",function(e){
        var c=e.target.closest(".option"); if(!c || isDone(id)) return;
        w.r=parseInt(c.getAttribute("data-r"),10); showReason(false);
        if(reasons[w.r].right) actDone(id); else saveProgress();
      });
    }};
}

/* ---------- Write, then compare with a model answer ---------- */
function writeScreen(t, id, prompt, placeholder, minChars, model, checklist){
  return {t:t, act:id, model:model, checks:checklist, key:t+". Model answer: "+plain(model)+" Learners check: "+checklist.join("; ")+".", html:"<p class='point-text' id='wrP_"+id+"'>"+prompt+"</p>"
    +"<label class='f' for='wr_"+id+"'>Your answer</label><textarea id='wr_"+id+"' rows='5' placeholder='"+esc(placeholder)+"' aria-describedby='wrP_"+id+" wrCount_"+id+"'></textarea>"
    +"<p class='muted small-print' id='wrCount_"+id+"'></p>"
    +"<div class='act-row'><button type='button' class='btn secondary' id='wrShow_"+id+"' disabled>Compare with a model answer</button></div>"
    +"<div id='wrModel_"+id+"' hidden><div class='model-answer' id='wrBox_"+id+"' tabindex='-1'><b>A model answer</b>"+model+"<div class='fb-audio'></div></div>"
    +"<p class='point-text' id='wrQ_"+id+"'><b>Check your answer. Tick what you did:</b></p><div class='checklist' id='wrList_"+id+"' role='group' aria-labelledby='wrQ_"+id+"'>"
    +checklist.map(function(c,i){ return "<label class='check-item'><input type='checkbox' data-c='"+i+"'> "+esc(c)+"</label>"; }).join("")
    +"</div><p class='muted'>Missed one? Change your answer above. It's saved as you type.</p></div>",
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), ta=$("wr_"+id), show=$("wrShow_"+id);
      ta.value=w.text||"";
      function count(){ var n=ta.value.trim().length; show.disabled=n<minChars && !w.shown;
        $("wrCount_"+id).textContent=n<minChars?"Write a little more first ("+(minChars-n)+" more characters).":""; }
      function open(quiet){ $("wrModel_"+id).hidden=false; show.hidden=true;
        Array.prototype.forEach.call($("wrList_"+id).querySelectorAll("input"),function(b){ b.checked=!!(w.ticks&&w.ticks[b.getAttribute("data-c")]); });
        var a=$("wrBox_"+id).querySelector(".fb-audio"); a.innerHTML="";
        if(window.Narr && Narr.feedbackBar) Narr.feedbackBar(a,[fbBase(id)+"-model"],!quiet);
        if(!quiet) $("wrBox_"+id).focus(); }
      ta.addEventListener("input",function(){ w.text=ta.value; count(); saveProgress(); });
      show.addEventListener("click",function(){ w.shown=true; open(false); actDone(id); });
      $("wrList_"+id).addEventListener("change",function(e){ if(!w.ticks) w.ticks={}; w.ticks[e.target.getAttribute("data-c")]=e.target.checked; saveProgress(); });
      count(); if(w.shown) open(true);
    }};
}

/* ---------- Think first, then reveal ---------- */
function revealScreen(t, before, question, answer){
  var id="rv_"+actSlug(t)+"_"+actSlug(question).slice(0,20);
  return {t:t, act:"reveal", answer:answer, key:t+": "+plain(answer), html:(before||"")+"<div class='think'><p class='think-q'><b>Think first:</b> "+question+"</p>"
    +"<button type='button' class='btn secondary' id='rvBtn' aria-expanded='false' aria-controls='rvA'>Show me</button><div class='think-a' id='rvA' tabindex='-1' hidden>"+answer+"<div class='fb-audio'></div></div></div>",
    gate:function(){ return state.picks[id]===1; },
    wire:function(){
      function open(quiet){ $("rvA").hidden=false; $("rvBtn").hidden=true; $("rvBtn").setAttribute("aria-expanded","true");
        var a=$("rvA").querySelector(".fb-audio"); a.innerHTML="";
        if(window.Narr && Narr.feedbackBar) Narr.feedbackBar(a,[fbBase("rv-"+t)],!quiet); }
      if(state.picks[id]===1) open(true);
      $("rvBtn").addEventListener("click",function(){ open(false); state.picks[id]=1; saveProgress(); refreshGate(); $("rvA").focus(); });
    }};
}

/* ---------- Do it now: a guided practical task ----------
   fields: [{k, label, ph, min, long, kind}]. checklist: strings. What learners write goes in their learning record.
   December 2026: answers are checked properly. Every box needs real words (not 'abc' or 'asdf asdf'), and some boxes
   check for what the task asks for, such as a date in a file name or a greeting in an email. A box that isn't right yet
   says what's missing, and 'Check my answers' gives spoken feedback. */
var DOIT_KINDS={
  filename:{test:function(v){ return /\d{4}-\d{2}-\d{2}/.test(v) && /[A-Za-z]{3,}/.test(v); }, hint:"Put what it is and the date, like Work_Notes_2027-01-14.",
    why:function(v){ return /\d{1,2}[-\/.]\d{1,2}[-\/.]\d{4}/.test(v) ? "Write the date year first, like 2027-01-14, so your files stay in date order." : ""; }},
  statement:{test:function(v){ return /\b(gemini|copilot|chatgpt|chatbot|claude|grammarly|translator|ai|tool|app)\b/i.test(v) && /\b(check|compar|verif|confirm|made sure|make sure|tested|matched|looked (it )?up|against)/i.test(v); }, hint:"Say which tool you used, and how you checked what it gave you."},
  email:{test:function(v){ return /^\s*(hello|hi|hiya|dear|(good )?(morning|afternoon|evening))\b/i.test(v) && /(thank|regards|best wishes|many thanks)/i.test(v); }, hint:"Start with a greeting, like Hello and their name, and end with Thank you or Kind regards and your name."},
  harvard:{test:function(v){ return /\(\s*\d{4}\s*\)/.test(v) && /(available at|https?:\/\/|www\.)/i.test(v) && /accessed/i.test(v); }, hint:"A Harvard reference needs the author, the year in brackets, the title, 'Available at:' and the link, and the date you accessed it."},
  cite:{test:function(v){ return /\([^()]*\d{4}[^()]*\)/.test(v); }, hint:"Add a citation in brackets with the author and year, like (NHS, 2026)."},
  prompt:{test:function(v){ return (v.match(/[A-Za-z']+/g)||[]).length>=12; }, hint:"Say who you are, what you need and how you want it. That takes at least a full sentence."},
  formula:{test:function(v){ return /=\s*(sum|average|max|min|count|median)\s*\(/i.test(v); }, hint:"A formula starts with an equals sign, like =SUM(B2:B6)."},
  aiNamed:{test:function(v){ return /\b(chatbot|ai|gemini|copilot|chatgpt|tool|app)\b/i.test(v); }, hint:"Say that you used a chatbot, and what it did."},
  autoreply:{test:function(v){ return /\b(back|return|returning|until|till|reply|respond|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}(st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))/i.test(v) && /\b(contact|email|call|speak|ask|phone|message)/i.test(v); }, hint:"Say when you're back, and who to contact in the meantime."},
  subject:{test:function(v){ return (v.match(/[A-Za-z0-9']+/g)||[]).length>=2; }, hint:"A subject needs a few words that say what it's about."}
};
function fieldProblem(f, v){
  v=String(v||"").trim(); var min=f.min||3;
  if(!v) return "Fill this in.";
  if(v.length<min) return "Write a bit more.";
  var words=v.match(/[A-Za-z\u00C0-\u024F']+/g)||[];
  var real=words.filter(function(w){ return w.length>=2 && /[aeiouy]/i.test(w) && !/(.)\1\1/i.test(w) && !/^(asdf|qwer|zxcv|sdf|jkl)/i.test(w); });
  var uniq={}; real.forEach(function(w){ uniq[w.toLowerCase()]=1; });
  var need=Math.max(1, Math.round(min/10));
  if(f.kind!=="filename" && f.kind!=="formula" && (real.length<need || Object.keys(uniq).length<Math.min(need,3))) return "Use real words, so it makes sense to someone reading it.";
  if(f.kind && DOIT_KINDS[f.kind] && !DOIT_KINDS[f.kind].test(v)) return (DOIT_KINDS[f.kind].why && DOIT_KINDS[f.kind].why(v)) || DOIT_KINDS[f.kind].hint;
  return "";
}
function doItScreen(t, id, intro, fields, checklist, tip, opts){
  opts=opts||{};
  return {t:t, act:"doit", doit:id, html:"<div class='doit-badge'>Do it now</div><p class='point-text'>"+intro+"</p>"+(opts.scen?"<div class='doit-scen'><b>Your sector</b>"+esc(opts.scen)+"</div>":"")+"<p class='point-text'><b>Fill in:</b></p>"
    +fields.map(function(f){
      var fid="di_"+id+"_"+f.k, hid=fid+"_h";
      var inp=f.long?"<textarea id='"+fid+"' rows='3' aria-describedby='"+hid+"' placeholder='"+esc(f.ph||"")+"'></textarea>":"<input type='text' id='"+fid+"' aria-describedby='"+hid+"' placeholder='"+esc(f.ph||"")+"'>";
      return "<label class='f' for='"+fid+"'>"+esc(f.label)+"</label>"+inp+"<p class='field-hint' id='"+hid+"'></p>"; }).join("")
    +"<p class='point-text'><b>Before you move on, check:</b></p><div class='checklist' id='diList_"+id+"'>"
    +checklist.map(function(c,i){ return "<label class='check-item'><input type='checkbox' data-c='"+i+"'> "+esc(c)+"</label>"; }).join("")+"</div>"
    +(tip?"<p class='muted'>"+tip+"</p>":"")
    +"<div class='act-row'><button type='button' class='btn' id='diCheck_"+id+"'>Check my answers</button></div>"
    +fbHtml("diFb_"+id)+liveHtml("di_"+id)
    +"<p class='muted small-print' id='diNote_"+id+"'></p>",
    gate:function(){ return doItComplete(id,fields,checklist); },
    wire:function(){
      var w=work(id); if(!w.f) w.f={}; if(!w.ticks) w.ticks={};
      fields.forEach(function(f){ var el=$("di_"+id+"_"+f.k); el.value=w.f[f.k]||"";
        el.addEventListener("input",function(){ w.f[f.k]=el.value; if(!fieldProblem(f,w.f[f.k])) hint(f); note(); saveProgress(); refreshGate(); });
        el.addEventListener("blur",function(){ hint(f); }); });
      var list=$("diList_"+id);
      Array.prototype.forEach.call(list.querySelectorAll("input"),function(b){ b.checked=!!w.ticks[b.getAttribute("data-c")]; });
      list.addEventListener("change",function(e){ w.ticks[e.target.getAttribute("data-c")]=e.target.checked; note(); saveProgress(); refreshGate(); });
      /* A hint shows once the learner has typed something in the box, or pressed Check. */
      function hint(f, force){
        var el=$("di_"+id+"_"+f.k), h=$("di_"+id+"_"+f.k+"_h"), v=w.f[f.k]||"", p=fieldProblem(f,v);
        var show=p && (force || v.trim().length>0);
        h.textContent=show?p:""; h.classList.toggle("show",!!show); el.classList.toggle("needs-work",!!show);
        el.setAttribute("aria-invalid",show?"true":"false");
      }
      function note(){
        var short=fields.filter(function(f){ return fieldProblem(f,w.f[f.k]); }).length;
        var unticked=checklist.length-Object.keys(w.ticks).filter(function(k){ return w.ticks[k]; }).length;
        $("diNote_"+id).textContent=doItComplete(id,fields,checklist)?"✓ Saved in your learning record.":
          (short?short+" box"+(short>1?"es":"")+" to finish. ":"")+(unticked?"Tick "+unticked+" more check"+(unticked>1?"s":"")+".":"");
      }
      $("diCheck_"+id).addEventListener("click",function(){
        fields.forEach(function(f){ hint(f,true); });
        var ok=doItComplete(id,fields,checklist), firstBad=fields.filter(function(f){ return fieldProblem(f,w.f[f.k]); })[0];
        setFb("diFb_"+id,"di_"+id,ok,ok?"<b>That's done.</b> It's saved in your learning record.":
          (firstBad?"<b>Not yet.</b> Read the notes under the boxes and add what they ask for.":"<b>Nearly.</b> Tick each check when it's true for your answers."),
          [ok?"common-doit-done":(firstBad?"common-doit-not-yet":"common-doit-ticks")]);
        if(!ok && firstBad) $("di_"+id+"_"+firstBad.k).focus();
      });
      fields.forEach(function(f){ hint(f); }); note();
    }};
}
function doItComplete(id,fields,checklist){
  var w=(state.work||{})[id]; if(!w || !w.f) return false;
  return fields.every(function(f){ return !fieldProblem(f, w.f[f.k]); })
    && checklist.every(function(_,i){ return w.ticks && w.ticks[i]; });
}
/* All the "Do it now" answers for this stage, in module order, for the certificate and tutor. */
var DOIT_FIELDS={};
function registerDoIt(id, title, fields){ DOIT_FIELDS[id]={title:title, fields:fields}; }

/* ---------- Remember last time ---------- */
/* The question comes from further back, not from the end of the module just finished (December 2026):
   Module 2 asks Module 1's first check, Module 3 asks Module 1's second, then two modules back each time.
   It plays a short shared opening, then the original question's own recording. */
var RECALL_FROM=[null,[0,0],[0,1],[1,1],[2,0],[3,1],[4,0]];
function recallScreen(i){
  var src=RECALL_FROM[i]; if(!src) return null;
  var set=C().quickChecks[src[0]]; if(!set || !set[src[1]]) return null;
  var item=set[src[1]], id="recall-"+MODULES[i].id, srcMod=MODULES[src[0]].id, pre=(typeof STAGE_CLIP_PREFIX==="function"?STAGE_CLIP_PREFIX():"");
  return {t:"Remember Module "+(src[0]+1)+"?", act:"recall", recallItem:item,
    clips:function(){ return ["common-recall-intro", pre+srcMod+"-check-"+(src[1]+1)]; },
    html:"<p class='muted'>A question from earlier in the course, to help it stick.</p><p class='q-text'>"+esc(item.q)+"</p>"
    +"<div class='options' id='rcBox' role='group' aria-label='Answers'>"+item.options.map(function(o,oi){
      return "<button type='button' class='option' data-opt='"+oi+"'><span class='letter' aria-hidden='true'>"+"ABC"[oi]+"</span>"+esc(o)+"</button>"; }).join("")
    +"</div>"+fbHtml("rcFb")+liveHtml("recall"),
    gate:function(){ return state.picks[id]===item.answer; },
    wire:function(){
      function show(oi){
        Array.prototype.forEach.call($("rcBox").querySelectorAll(".option"),function(c){
          c.classList.remove("picked-right","picked-wrong");
          if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===item.answer?"picked-right":"picked-wrong"); });
        var ok=oi===item.answer;
        setFb("rcFb","recall",ok,ok?"<b>You remembered.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.",
          ok?["common-remembered",pre+srcMod+"-check-"+(src[1]+1)+"-why"]:["common-try-again"],quiet);
      }
      var quiet=true; if(state.picks[id]!==undefined) show(state.picks[id]); quiet=false;
      $("rcBox").addEventListener("click",function(e){
        var b=e.target.closest(".option"); if(!b) return;
        state.picks[id]=parseInt(b.getAttribute("data-opt"),10); show(state.picks[id]); saveProgress(); refreshGate();
      });
    }};
}

/* Adds activities to a stage without touching its original screens.
   The Do it now tasks are in doit-2026.js. mods: {m1:function(L,h){...}} where L is the module's screen list and
   h has before(title, [screens]), after(title, [screens]) and doIt(). A title ending in a space matches any screen starting with it. */
function addActivities(lv, mods){
  var S=STAGE_CONTENT[lv], R0=S.render; S.recall=true; S.doIt=true;
  function at(L,t){ for(var i=0;i<L.length;i++){ var s=L[i]; if(s && s.t && (s.t===t || (t.slice(-1)===" " && s.t.indexOf(t)===0))) return i; } return -1; }
  function miss(t,m){ (window.ACT_MISSING=window.ACT_MISSING||[]).push(lv+" "+m+": "+t); }
  Object.keys(mods).forEach(function(m){
    var orig=R0[m];
    R0[m]=function(){
      var r=orig(); r.screens=r.screens.filter(Boolean); var L=r.screens;
      var h={
        before:function(t,add){ var i=at(L,t); if(i<0){ miss(t,m); i=L.length; } L.splice.apply(L,[i,0].concat(add)); },
        after:function(t,add){ var i=at(L,t); if(i<0) miss(t,m); i=i<0?L.length:i+1; L.splice.apply(L,[i,0].concat(add)); },
        doIt:function(){ return doItFor(lv,m); }
      };
      mods[m](L,h); return r;
    };
  });
}
function F(k,label,min,long,ph,kind){ return {k:k,label:label,min:min||3,long:!!long,ph:ph||"",kind:kind||""}; }
