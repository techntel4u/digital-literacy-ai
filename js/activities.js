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

/* ---------- Put in order ---------- */
function orderScreen(t, id, intro, steps, why){
  return {t:t, act:id, orderSteps:steps, key:t+": "+steps.join(", then ")+".", html:"<p class='point-text'>"+intro+"</p><ol class='order-list' id='ord_"+id+"'></ol>"
    +"<div class='act-row'><button type='button' class='btn' id='ordCheck_"+id+"'>Check my order</button></div>"
    +"<div class='feedback' role='status' id='ordFb_"+id+"'></div>",
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), list=$("ord_"+id), tries=w.tries||0;
      if(!w.order) w.order=fixedShuffle(steps.length,id);
      function draw(marks){
        list.innerHTML=w.order.map(function(si,pos){
          var m=marks?(marks[pos]?" right":" wrong"):"";
          return "<li class='order-item"+m+"'><span class='order-n'>"+(pos+1)+"</span><span class='order-text'>"+esc(steps[si])+"</span>"
            +"<span class='order-btns'><button type='button' class='mini' data-up='"+pos+"' aria-label='Move up: "+esc(steps[si])+"'"+(pos===0?" disabled":"")+">▲</button>"
            +"<button type='button' class='mini' data-down='"+pos+"' aria-label='Move down: "+esc(steps[si])+"'"+(pos===steps.length-1?" disabled":"")+">▼</button></span></li>";
        }).join("");
      }
      function solved(){ return w.order.every(function(si,pos){ return si===pos; }); }
      function fb(good,html){ var f=$("ordFb_"+id); f.className="feedback show "+(good?"good":"warn"); f.innerHTML=html; }
      draw(isDone(id)?w.order.map(function(){return true;}):null);
      if(isDone(id)) fb(true,"<b>That's the right order.</b> "+why);
      list.addEventListener("click",function(e){
        var b=e.target.closest("button"); if(!b || isDone(id)) return;
        var up=b.getAttribute("data-up"), dn=b.getAttribute("data-down"), p=parseInt(up!==null?up:dn,10), q=up!==null?p-1:p+1;
        var tmp=w.order[p]; w.order[p]=w.order[q]; w.order[q]=tmp; draw(null);
        var again=list.querySelector(up!==null?"[data-up='"+q+"']":"[data-down='"+q+"']"); if(again && !again.disabled) again.focus();
        saveProgress();
      });
      $("ordCheck_"+id).addEventListener("click",function(){
        if(isDone(id)) return;
        var marks=w.order.map(function(si,pos){ return si===pos; }); draw(marks);
        if(solved()){ fb(true,"<b>That's the right order.</b> "+why); actDone(id); return; }
        tries=w.tries=(w.tries||0)+1;
        var right=marks.filter(Boolean).length;
        if(tries>=3){
          w.order=steps.map(function(_,i){ return i; }); draw(w.order.map(function(){return true;}));
          fb(false,"<b>Here's the right order.</b> "+why); actDone(id); return;
        }
        fb(false,"<b>"+right+" of "+steps.length+" are in the right place</b> (ticked). Move the others and check again.");
        saveProgress();
      });
    }};
}

/* ---------- Spot the problems ----------
   parts: [{text, bad:true, why}] or plain strings. need: how many problems there are. */
function spotScreen(t, id, intro, frameClass, parts){
  var bad=parts.filter(function(p){ return p && p.bad; }).length;
  return {t:t, act:id, key:t+": "+parts.filter(function(p){ return p&&p.bad; }).map(function(p){ return plain(p.text)+" ("+plain(p.why)+")"; }).join("; "), html:"<p class='point-text'>"+intro+" <b>There are "+bad+" to find.</b> Tap each one, then press Check.</p>"
    +"<div class='spot-doc "+(frameClass||"")+"' id='spot_"+id+"'>"+parts.map(function(p,i){
      var txt=typeof p==="string"?p:p.text;
      return "<button type='button' class='spot-part' data-i='"+i+"' aria-pressed='false'>"+txt+"</button>"; }).join(" ")+"</div>"
    +"<div class='act-row'><button type='button' class='btn' id='spotCheck_"+id+"'>Check</button></div>"
    +"<div class='feedback' role='status' id='spotFb_"+id+"'></div>",
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), box=$("spot_"+id); if(!w.sel) w.sel={};
      function paint(checked){
        Array.prototype.forEach.call(box.querySelectorAll(".spot-part"),function(b){
          var i=b.getAttribute("data-i"), p=parts[i], on=!!w.sel[i];
          b.setAttribute("aria-pressed",on?"true":"false");
          b.classList.toggle("on",on);
          b.classList.remove("hit","miss","false");
          if(checked){ var isBad=p && p.bad; if(on&&isBad) b.classList.add("hit"); else if(!on&&isBad) b.classList.add("miss"); else if(on&&!isBad) b.classList.add("false"); }
        });
      }
      function report(){
        var hits=0, list=[];
        parts.forEach(function(p,i){ if(p&&p.bad){ if(w.sel[i]) hits++; list.push("<li><b>"+(w.sel[i]?"✓ Found":"✕ Missed")+":</b> "+p.why+"</li>"); } });
        var falses=Object.keys(w.sel).filter(function(i){ return w.sel[i] && !(parts[i]&&parts[i].bad); }).length;
        var f=$("spotFb_"+id); f.className="feedback show "+(hits===bad?"good":"warn");
        f.innerHTML="<b>You found "+hits+" of "+bad+".</b>"+(falses?" "+(falses===1?"One part you picked was":falses+" parts you picked were")+" fine.":"")+"<ul class='spot-why'>"+list.join("")+"</ul>";
      }
      paint(isDone(id)); if(isDone(id)) report();
      box.addEventListener("click",function(e){
        var b=e.target.closest(".spot-part"); if(!b || isDone(id)) return;
        var i=b.getAttribute("data-i"); w.sel[i]=!w.sel[i]; paint(false); saveProgress();
      });
      $("spotCheck_"+id).addEventListener("click",function(){
        if(isDone(id)) return;
        paint(true); report(); actDone(id);
      });
    }};
}

/* ---------- Which is better, and why ---------- */
function compareScreen(t, id, intro, a, b, better, reasons){
  return {t:t, act:id, key:t+": "+better+" is better, because "+reasons.filter(function(r){return r.right;})[0].text.toLowerCase()+".", html:"<p class='point-text'>"+intro+"</p><div class='compare' id='cmp_"+id+"'>"
    +"<button type='button' class='compare-card' data-v='A'><span class='compare-tag'>A</span>"+a+"</button>"
    +"<button type='button' class='compare-card' data-v='B'><span class='compare-tag'>B</span>"+b+"</button></div>"
    +"<div class='feedback' role='status' id='cmpFb_"+id+"'></div>"
    +"<div id='cmpWhy_"+id+"' hidden><p class='point-text'><b>Why is "+better+" better?</b></p><div class='options' id='cmpR_"+id+"'>"
    +reasons.map(function(r,i){ return "<button type='button' class='option' data-r='"+i+"'>"+esc(r.text)+"</button>"; }).join("")+"</div>"
    +"<div class='feedback' role='status' id='cmpRFb_"+id+"'></div></div>",
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id);
      function showPick(){
        Array.prototype.forEach.call($("cmp_"+id).querySelectorAll(".compare-card"),function(c){
          var v=c.getAttribute("data-v"); c.classList.remove("picked-right","picked-wrong");
          if(w.v===v) c.classList.add(v===better?"picked-right":"picked-wrong"); });
        if(!w.v) return;
        var f=$("cmpFb_"+id); f.className="feedback show "+(w.v===better?"good":"warn");
        f.innerHTML=w.v===better?"<b>Yes, "+better+" is better.</b>":"<b>Look again.</b> Compare them line by line.";
        $("cmpWhy_"+id).hidden=w.v!==better;
      }
      function showReason(){
        if(w.r===undefined) return;
        var r=reasons[w.r];
        Array.prototype.forEach.call($("cmpR_"+id).querySelectorAll(".option"),function(c){
          c.classList.remove("picked-right","picked-wrong");
          if(parseInt(c.getAttribute("data-r"),10)===w.r) c.classList.add(r.right?"picked-right":"picked-wrong"); });
        var f=$("cmpRFb_"+id); f.className="feedback show "+(r.right?"good":"warn");
        f.innerHTML=(r.right?"<b>That's the main reason.</b> ":"<b>Not the main reason.</b> ")+r.why;
      }
      showPick(); showReason();
      $("cmp_"+id).addEventListener("click",function(e){
        var c=e.target.closest(".compare-card"); if(!c || isDone(id)) return;
        w.v=c.getAttribute("data-v"); showPick(); saveProgress();
      });
      $("cmpR_"+id).addEventListener("click",function(e){
        var c=e.target.closest(".option"); if(!c || isDone(id)) return;
        w.r=parseInt(c.getAttribute("data-r"),10); showReason();
        if(reasons[w.r].right) actDone(id); else saveProgress();
      });
    }};
}

/* ---------- Write, then compare with a model answer ---------- */
function writeScreen(t, id, prompt, placeholder, minChars, model, checklist){
  return {t:t, act:id, key:t+". Model answer: "+plain(model)+" Learners check: "+checklist.join("; ")+".", html:"<p class='point-text'>"+prompt+"</p>"
    +"<label class='f' for='wr_"+id+"'>Your answer</label><textarea id='wr_"+id+"' rows='5' placeholder='"+esc(placeholder)+"'></textarea>"
    +"<p class='muted small-print' id='wrCount_"+id+"'></p>"
    +"<div class='act-row'><button type='button' class='btn secondary' id='wrShow_"+id+"' disabled>Compare with a model answer</button></div>"
    +"<div id='wrModel_"+id+"' hidden><div class='model-answer'><b>A model answer</b>"+model+"</div>"
    +"<p class='point-text'><b>Check your answer. Tick what you did:</b></p><div class='checklist' id='wrList_"+id+"'>"
    +checklist.map(function(c,i){ return "<label class='check-item'><input type='checkbox' data-c='"+i+"'> "+esc(c)+"</label>"; }).join("")
    +"</div><p class='muted'>Missed one? Change your answer above. It's saved as you type.</p></div>",
    gate:function(){ return isDone(id); },
    wire:function(){
      var w=work(id), ta=$("wr_"+id), show=$("wrShow_"+id);
      ta.value=w.text||"";
      function count(){ var n=ta.value.trim().length; show.disabled=n<minChars && !w.shown;
        $("wrCount_"+id).textContent=n<minChars?"Write a little more first ("+(minChars-n)+" more characters).":""; }
      function open(){ $("wrModel_"+id).hidden=false; show.hidden=true;
        Array.prototype.forEach.call($("wrList_"+id).querySelectorAll("input"),function(b){ b.checked=!!(w.ticks&&w.ticks[b.getAttribute("data-c")]); }); }
      ta.addEventListener("input",function(){ w.text=ta.value; count(); saveProgress(); });
      show.addEventListener("click",function(){ w.shown=true; open(); actDone(id); });
      $("wrList_"+id).addEventListener("change",function(e){ if(!w.ticks) w.ticks={}; w.ticks[e.target.getAttribute("data-c")]=e.target.checked; saveProgress(); });
      count(); if(w.shown) open();
    }};
}

/* ---------- Think first, then reveal ---------- */
function revealScreen(t, before, question, answer){
  var id="rv_"+actSlug(t)+"_"+actSlug(question).slice(0,20);
  return {t:t, act:"reveal", key:t+": "+plain(answer), html:(before||"")+"<div class='think'><p class='think-q'><b>Think first:</b> "+question+"</p>"
    +"<button type='button' class='btn secondary' id='rvBtn'>Show me</button><div class='think-a' id='rvA' hidden>"+answer+"</div></div>",
    gate:function(){ return state.picks[id]===1; },
    wire:function(){
      function open(){ $("rvA").hidden=false; $("rvBtn").hidden=true; }
      if(state.picks[id]===1) open();
      $("rvBtn").addEventListener("click",function(){ open(); state.picks[id]=1; saveProgress(); refreshGate(); $("rvA").focus&&$("rvA").setAttribute("tabindex","-1"); $("rvA").focus(); });
    }};
}

/* ---------- Do it now: a guided practical task ----------
   fields: [{k, label, ph, min, long}]. checklist: strings. What learners write goes on their certificate. */
function doItScreen(t, id, intro, fields, checklist, tip){
  return {t:t, act:"doit", doit:id, html:"<div class='doit-badge'>Do it now</div><p class='point-text'>"+intro+"</p><p class='point-text'><b>Fill in:</b></p>"
    +fields.map(function(f){
      var inp=f.long?"<textarea id='di_"+id+"_"+f.k+"' rows='3' placeholder='"+esc(f.ph||"")+"'></textarea>":"<input type='text' id='di_"+id+"_"+f.k+"' placeholder='"+esc(f.ph||"")+"'>";
      return "<label class='f' for='di_"+id+"_"+f.k+"'>"+esc(f.label)+"</label>"+inp; }).join("")
    +"<p class='point-text'><b>Before you move on, check:</b></p><div class='checklist' id='diList_"+id+"'>"
    +checklist.map(function(c,i){ return "<label class='check-item'><input type='checkbox' data-c='"+i+"'> "+esc(c)+"</label>"; }).join("")+"</div>"
    +(tip?"<p class='muted'>"+tip+"</p>":"")+"<p class='muted small-print' id='diNote_"+id+"' role='status'></p>",
    gate:function(){ return doItComplete(id,fields,checklist); },
    wire:function(){
      var w=work(id); if(!w.f) w.f={}; if(!w.ticks) w.ticks={};
      fields.forEach(function(f){ var el=$("di_"+id+"_"+f.k); el.value=w.f[f.k]||"";
        el.addEventListener("input",function(){ w.f[f.k]=el.value; note(); saveProgress(); refreshGate(); }); });
      var list=$("diList_"+id);
      Array.prototype.forEach.call(list.querySelectorAll("input"),function(b){ b.checked=!!w.ticks[b.getAttribute("data-c")]; });
      list.addEventListener("change",function(e){ w.ticks[e.target.getAttribute("data-c")]=e.target.checked; note(); saveProgress(); refreshGate(); });
      function note(){
        var short=fields.filter(function(f){ return (w.f[f.k]||"").trim().length<(f.min||3); }).length;
        var unticked=checklist.length-Object.keys(w.ticks).filter(function(k){ return w.ticks[k]; }).length;
        $("diNote_"+id).textContent=doItComplete(id,fields,checklist)?"✓ Saved. This goes on your certificate as evidence.":
          (short?"Fill in "+short+" more box"+(short>1?"es":"")+". ":"")+(unticked?"Tick "+unticked+" more check"+(unticked>1?"s":"")+".":"");
      }
      note();
    }};
}
function doItComplete(id,fields,checklist){
  var w=(state.work||{})[id]; if(!w || !w.f) return false;
  return fields.every(function(f){ return (w.f[f.k]||"").trim().length>=(f.min||3); })
    && checklist.every(function(_,i){ return w.ticks && w.ticks[i]; });
}
/* All the "Do it now" answers for this stage, in module order, for the certificate and tutor. */
var DOIT_FIELDS={};
function registerDoIt(id, title, fields){ DOIT_FIELDS[id]={title:title, fields:fields}; }

/* ---------- Remember last time ---------- */
function recallScreen(i){
  if(i<1) return null;
  var prev=C().quickChecks[i-1]; if(!prev) return null;
  var item=prev[1], id="recall-"+MODULES[i].id;
  return {t:"Remember Module "+i+"?", act:"recall", html:"<p class='muted'>One question from last time, to help it stick.</p><p class='q-text'>"+esc(item.q)+"</p>"
    +"<div class='options' id='rcBox'>"+item.options.map(function(o,oi){
      return "<button type='button' class='option' data-opt='"+oi+"'><span class='letter'>"+"ABC"[oi]+"</span>"+esc(o)+"</button>"; }).join("")
    +"</div><div class='feedback' role='status' id='rcFb'></div>",
    gate:function(){ return state.picks[id]===item.answer; },
    wire:function(){
      function show(oi){
        Array.prototype.forEach.call($("rcBox").querySelectorAll(".option"),function(c){
          c.classList.remove("picked-right","picked-wrong");
          if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===item.answer?"picked-right":"picked-wrong"); });
        var f=$("rcFb"); f.className="feedback show "+(oi===item.answer?"good":"warn");
        f.innerHTML=oi===item.answer?"<b>You remembered.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.";
      }
      if(state.picks[id]!==undefined) show(state.picks[id]);
      $("rcBox").addEventListener("click",function(e){
        var b=e.target.closest(".option"); if(!b) return;
        state.picks[id]=parseInt(b.getAttribute("data-opt"),10); show(state.picks[id]); saveProgress(); refreshGate();
      });
    }};
}

/* Adds activities to a stage without touching its original screens.
   doIts: {m1:[title, fields, checklist, intro], ...}. mods: {m1:function(L,h){...}} where L is the module's screen list and
   h has before(title, [screens]), after(title, [screens]) and doIt(). A title ending in a space matches any screen starting with it. */
function addActivities(lv, doIts, mods){
  var S=STAGE_CONTENT[lv], R0=S.render; S.recall=true; S.doIt=true;
  function at(L,t){ for(var i=0;i<L.length;i++){ var s=L[i]; if(s && s.t && (s.t===t || (t.slice(-1)===" " && s.t.indexOf(t)===0))) return i; } return -1; }
  Object.keys(doIts).forEach(function(m){ registerDoIt(lv+"-"+m, doIts[m][0], doIts[m][1]); });
  Object.keys(mods).forEach(function(m){
    var orig=R0[m];
    R0[m]=function(){
      var r=orig(); r.screens=r.screens.filter(Boolean); var L=r.screens;
      var h={
        before:function(t,add){ var i=at(L,t); if(i<0) i=L.length; L.splice.apply(L,[i,0].concat(add)); },
        after:function(t,add){ var i=at(L,t); i=i<0?L.length:i+1; L.splice.apply(L,[i,0].concat(add)); },
        doIt:function(){ var d=doIts[m]; return doItScreen("Do it now: "+d[0].charAt(0).toLowerCase()+d[0].slice(1), lv+"-"+m, d[3], d[1], d[2]); }
      };
      mods[m](L,h); return r;
    };
  });
}
function F(k,label,min,long,ph){ return {k:k,label:label,min:min||3,long:!!long,ph:ph||""}; }
