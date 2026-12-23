"use strict";
/* ================= TRY IT FOR REAL (December 2026) =================
   Hands-on practice in working copies of the screens learners use: a spreadsheet, Google Drive, version history,
   an email, sharing settings, phone and privacy settings, and checking an AI answer against a real source.
   Learners do the skill, not just read about it. Everything works without a tutor, an account or the internet,
   and the course checks what they did. Every control has a label and works with a keyboard and a screen reader.

   Each practice screen: its own recording (<prefix><module>-<title>), one feedback line at a time with its own
   recording (fbBase(id)+"-"+key), "Show me how" after two tries (fbBase(id)+"-how"), and a line in the learner's
   learning record saying what they did. */

var SIM_INFO={};
var SIM_DATA={};
var SIM_TEXTS={};
var SIM_HOW={};    /* id -> {text, steps} for 'Show me how', recorded as fbBase(id)+'-how' */  /* id -> {key: feedback line}. The same lines are recorded as fbBase(id)+'-'+key. */   /* id -> the practice's settings, used by the automated tests */   /* id -> {title, ev(w)} for the learning record */
function simShell(id, intro, inner, tryHere){
  return "<div class='doit-badge sim-badge'>Try it for real</div><p class='point-text'>"+intro+"</p>"
    +"<div class='sim-frame' id='sim_"+id+"'>"+inner+"</div>"
    +"<div class='act-row'><button type='button' class='btn' id='simCheck_"+id+"'>Check</button>"
    +"<button type='button' class='btn secondary' id='simHow_"+id+"' hidden>Show me how</button></div>"
    +"<div class='sim-how' id='simHowBox_"+id+"' hidden tabindex='-1'></div>"
    +fbHtml("simFb_"+id)+liveHtml("sim_"+id)
    +(tryHere?"<p class='muted small-print'>"+tryHere+"</p>":"");
}
/* Shared wiring: check() returns {ok, key, text} for the first thing that isn't right yet. */
function simWire(id, check, howSteps, howText, onDone){
  var w=work(id); if(!w.v) w.v={};
  var B=fbBase(id);
  function result(quiet){
    var r=check(w);
    setFb("simFb_"+id,"sim_"+id,r.ok,(r.ok?"<b>Done.</b> ":"<b>Not yet.</b> ")+r.text,[r.ok?"common-sim-done":"common-sim-not-yet", B+"-"+r.key],quiet);
    if(r.ok){ state.picks[id]=1; w.ev=r.ev||""; if(onDone) onDone(); checkModuleComplete(MODULES[state.current].id); }
    else if(!quiet){ w.tries=(w.tries||0)+1; if(w.tries>=2) $("simHow_"+id).hidden=false; }
    saveProgress(); refreshGate();
  }
  $("simCheck_"+id).addEventListener("click",function(){ result(false); });
  $("simHow_"+id).addEventListener("click",function(){
    var box=$("simHowBox_"+id); box.hidden=false;
    box.innerHTML="<p><b>Here's how.</b> "+howText+"</p><ol>"+howSteps.map(function(x){ return "<li>"+x+"</li>"; }).join("")+"</ol><div class='fb-audio'></div>";
    if(window.Narr && Narr.feedbackBar) Narr.feedbackBar(box.querySelector(".fb-audio"),["common-sim-how",B+"-how"],true);
    box.focus();
  });
  if((w.tries||0)>=2) $("simHow_"+id).hidden=false;
  if(state.picks[id]===1) result(true);
}
function simScreen(t, id, html, wire){ return {t:t, act:id, sim:true, html:html, wire:wire, gate:function(){ return isDone(id); }}; }

/* ---------- 1. A working spreadsheet ----------
   rows: [[label, number]], col: header for the numbers. targets: [{row label, fn, hint}] typed in column B under the data.
   Formulas really work: SUM, AVERAGE, MAX, MIN, COUNT and MEDIAN on any range in column B. */
function sheetCalc(f, nums){
  var m=/^=\s*(SUM|AVERAGE|MAX|MIN|COUNT|MEDIAN)\s*\(\s*B(\d+)\s*:\s*B(\d+)\s*\)\s*$/i.exec(String(f||"").trim());
  if(!m) return null;
  var a=Math.min(+m[2],+m[3]), b=Math.max(+m[2],+m[3]), v=[];
  for(var r=a;r<=b;r++){ var x=nums[r-2]; if(typeof x==="number") v.push(x); }
  if(!v.length) return null;
  var fn=m[1].toUpperCase(), s=v.reduce(function(p,c){return p+c;},0), o=v.slice().sort(function(p,q){return p-q;});
  var out={SUM:s, AVERAGE:s/v.length, MAX:o[o.length-1], MIN:o[0], COUNT:v.length,
    MEDIAN:o.length%2?o[(o.length-1)/2]:(o[o.length/2-1]+o[o.length/2])/2}[fn];
  return {fn:fn, a:a, b:b, val:out};
}
function fmtNum(x, money, dp){ if(x===null||x===undefined||isNaN(x)) return ""; var r=Math.round(x*100)/100;
  return money ? r.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2}) : x.toLocaleString("en-GB",{maximumFractionDigits:(dp===undefined?0:dp)}); }
function sheetSim(t, id, intro, o){
  SIM_DATA[id]=o;
  var T=SIM_TEXTS[id]={noequals:"A formula starts with an equals sign. A number you worked out yourself won't update if a figure changes.",
    shape:"Check how it's written: the function, then the first and last cells in brackets, like =SUM(B2:B"+(o.rows.length+1)+").",
    range:"Check the cells: the figures are in B2 to B"+(o.rows.length+1)+".", done:o.done};
  o.targets.forEach(function(tg,k){ T["empty-"+k]="Type a formula in the box for "+tg.label.toLowerCase()+"."; T["fn-"+k]=tg.wrongFn; });
  SIM_HOW[id]={text:"Click in the empty box at the bottom and type the formula.", steps:o.how};
  var n=o.rows.length, first=2, last=first+n-1;
  var inner="<p class='sim-app'><span aria-hidden='true'>▦</span> "+esc(o.file)+"</p>"
    +"<div class='sheet-wrap'><table class='sheet' aria-label='"+esc(o.file)+"'><colgroup><col class='rh-col'><col class='a-col'><col></colgroup><thead><tr><th scope='col' class='rh'><span class='sr'>Row</span></th><th scope='col'>A</th><th scope='col'>B</th></tr></thead><tbody>"
    +"<tr><th scope='row' class='rh'>1</th><td><b>"+esc(o.labelHead)+"</b></td><td><b>"+esc(o.col)+"</b></td></tr>"
    +o.rows.map(function(r,i){ return "<tr><th scope='row' class='rh'>"+(i+2)+"</th><td>"+esc(r[0])+"</td><td class='num'><input type='text' inputmode='decimal' class='cell-num' data-r='"+i+"' value='"+r[1]+"' aria-label='Cell B"+(i+2)+", "+esc(r[0])+"'></td></tr>"; }).join("")
    +o.targets.map(function(tg,k){ var row=last+1+k; return "<tr class='target'><th scope='row' class='rh'>"+row+"</th><td><b>"+esc(tg.label)+"</b></td><td><input type='text' class='cell-f' data-k='"+k+"' aria-label='Cell B"+row+", "+esc(tg.label)+". Type a formula' placeholder='Type here' autocomplete='off' spellcheck='false'><output class='cell-out' id='out_"+id+"_"+k+"' aria-live='polite'></output></td></tr>"; }).join("")
    +"</tbody></table></div>"
    +"<p class='muted small-print'>Type in the empty boxes at the bottom, then press Check. When you've got it, try changing a number and watch your answer update.</p>";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={}; if(!w.nums) w.nums=o.rows.map(function(r){ return r[1]; });
    var root=$("sim_"+id);
    function nums(){ return w.nums.map(function(x){ return typeof x==="number"?x:parseFloat(x); }); }
    function redraw(){
      o.targets.forEach(function(tg,k){ var v=w.v[k]||"", c=sheetCalc(v, nums()), out=$("out_"+id+"_"+k);
        out.textContent=c?"= "+fmtNum(c.val,o.money,o.dp):(v && v.charAt(0)!=="=" ? "" : ""); });
    }
    Array.prototype.forEach.call(root.querySelectorAll(".cell-f"),function(el){ var k=el.getAttribute("data-k"); el.value=w.v[k]||"";
      el.addEventListener("input",function(){ w.v[k]=el.value; saveProgress(); });
      el.addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); redraw(); } });
      el.addEventListener("change",redraw); });
    Array.prototype.forEach.call(root.querySelectorAll(".cell-num"),function(el){ var r=+el.getAttribute("data-r"); el.value=w.nums[r];
      el.addEventListener("input",function(){ var x=parseFloat(el.value); w.nums[r]=isNaN(x)?el.value:x; redraw(); saveProgress(); }); });
    redraw();
    simWire(id, function(w){
      redraw();
      var T=SIM_TEXTS[id];
      for(var k=0;k<o.targets.length;k++){
        var tg=o.targets[k], v=String(w.v[k]||"").trim(), c=sheetCalc(v, nums());
        if(!v) return {ok:false,key:"empty-"+k,text:T["empty-"+k]};
        if(v.charAt(0)!=="=") return {ok:false,key:"noequals",text:T.noequals};
        if(!c) return {ok:false,key:"shape",text:T.shape};
        if(c.fn!==tg.fn) return {ok:false,key:"fn-"+k,text:T["fn-"+k]};
        if(c.a!==first || c.b!==last) return {ok:false,key:"range",text:T.range};
      }
      return {ok:true,key:"done",text:T.done, ev:o.targets.map(function(tg,k){ return tg.label+": "+String(w.v[k]).trim().toUpperCase().replace(/\s/g,""); }).join("; ")};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}

/* ---------- 2. Google Drive: name it, file it, find it ---------- */
function driveSim(t, id, intro, o){
  SIM_DATA[id]=o;
  SIM_TEXTS[id]={rename:"Give the file a new name first.", date:"Add the date, written year, month, day, like "+o.date+".",
    wrongdate:"Check the date: you wrote it on "+o.dateWords+".", what:"Say what it is in the name, like "+o.example+".",
    nofolder:"Choose a folder to move it to.", folder:"Think about the subject. Which folder will you look in later?",
    find:"Now search for a word in your file's name, and choose your file in the results.",
    done:"You named it clearly, put it in the right folder and found it again with search."};
  SIM_HOW[id]={text:"Do it one step at a time.", steps:["Type a new name in the box, like "+o.example+".","Choose the "+o.folders[o.folder]+" folder.","Type a word from the name, like "+o.searchWord+", in the search box.","Choose your file in the results, then press Check."]};
  var inner="<p class='sim-app'><span aria-hidden='true'>▲</span> Google Drive</p>"
    +"<div class='drive'><div class='drive-step'><h3 class='drive-h'>1. Rename the file</h3><p class='drive-file'><span aria-hidden='true'>📄</span> <span id='dfName_"+id+"'>Document1</span></p>"
    +"<label class='f' for='dfIn_"+id+"'>New name</label><input type='text' id='dfIn_"+id+"' autocomplete='off' spellcheck='false' placeholder='Type the new name'></div>"
    +"<div class='drive-step'><h3 class='drive-h'>2. Move it to a folder</h3><div role='radiogroup' aria-label='Folders' class='drive-folders'>"
    +o.folders.map(function(f,i){ return "<label class='radio-chip'><input type='radio' name='df_"+id+"' value='"+i+"'> <span aria-hidden='true'>📁</span> "+esc(f)+"</label>"; }).join("")+"</div></div>"
    +"<div class='drive-step'><h3 class='drive-h'>3. Find it again</h3><label class='f' for='dfS_"+id+"'>Search in Drive</label><input type='search' id='dfS_"+id+"' autocomplete='off' placeholder='Search in Drive'>"
    +"<ul class='drive-results' id='dfR_"+id+"' aria-live='polite'></ul></div></div>";
  o.tryHere=o.tryHere||"At college, you can do this in your own Google Drive too.";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={};
    var nameIn=$("dfIn_"+id), s=$("dfS_"+id), res=$("dfR_"+id);
    nameIn.value=w.v.name||""; s.value=w.v.q||"";
    Array.prototype.forEach.call(document.querySelectorAll("input[name='df_"+id+"']"),function(r){ r.checked=(String(w.v.folder)===r.value);
      r.addEventListener("change",function(){ w.v.folder=r.value; saveProgress(); }); });
    function files(){ var mine=(w.v.name||"").trim()||"Document1"; return o.others.concat([mine]); }
    function search(){
      var q=(w.v.q||"").trim().toLowerCase(); $("dfName_"+id).textContent=(w.v.name||"").trim()||"Document1";
      if(!q){ res.innerHTML=""; return; }
      var hits=files().filter(function(f){ return f.toLowerCase().indexOf(q)>=0; });
      res.innerHTML=hits.length?hits.map(function(f){ var mine=f===((w.v.name||"").trim()||"Document1");
        return "<li><button type='button' class='drive-hit"+(w.v.found&&mine?" on":"")+"' data-f='"+esc(f)+"' aria-pressed='"+(w.v.found&&mine?"true":"false")+"'><span aria-hidden='true'>📄</span> "+esc(f)+"</button></li>"; }).join(""):"<li class='muted'>No files found</li>";
    }
    nameIn.addEventListener("input",function(){ w.v.name=nameIn.value; w.v.found=false; search(); saveProgress(); });
    s.addEventListener("input",function(){ w.v.q=s.value; w.v.found=false; search(); saveProgress(); });
    res.addEventListener("click",function(e){ var b=e.target.closest(".drive-hit"); if(!b) return;
      w.v.found=b.getAttribute("data-f")===((w.v.name||"").trim()); search(); saveProgress(); });
    search();
    simWire(id, function(w){
      var n=(w.v.name||"").trim(), T=SIM_TEXTS[id], r=function(k){ return {ok:false,key:k,text:T[k]}; };
      if(!n || n==="Document1") return r("rename");
      if(!/\d{4}-\d{2}-\d{2}/.test(n)) return r("date");
      if(n.indexOf(o.date)<0) return r("wrongdate");
      if(!o.words.some(function(x){ return n.toLowerCase().indexOf(x)>=0; })) return r("what");
      if(w.v.folder===undefined) return r("nofolder");
      if(+w.v.folder!==o.folder) return r("folder");
      if(!w.v.found) return r("find");
      return {ok:true,key:"done",text:T.done, ev:"Named a file "+n+", saved it in "+o.folders[o.folder]+" and found it with search"};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}

/* ---------- 3. Version history: get back a deleted paragraph ---------- */
function versionSim(t, id, intro, o){
  SIM_DATA[id]=o;
  var T=SIM_TEXTS[id]={restore:"Look through the versions, choose one and press Restore this version.", done:o.done};
  o.versions.forEach(function(v,i){ if(v.bad) T["v"+i]=v.bad; });
  SIM_HOW[id]={text:"Find the newest version that still has the paragraph.", steps:o.how};
  var inner="<p class='sim-app'><span aria-hidden='true'>📄</span> "+esc(o.file)+" &middot; Version history</p>"
    +"<div class='versions'><div role='radiogroup' aria-label='Versions' class='ver-list'>"
    +o.versions.map(function(v,i){ return "<label class='radio-chip ver'><input type='radio' name='vh_"+id+"' value='"+i+"'> "+esc(v.when)+"</label>"; }).join("")+"</div>"
    +"<div class='ver-preview' id='vp_"+id+"' aria-live='polite'><p class='muted'>Choose a version to see it.</p></div></div>"
    +"<div class='act-row'><button type='button' class='btn secondary' id='vr_"+id+"'>Restore this version</button></div><p class='muted small-print' id='vrNote_"+id+"' role='status'></p>";
  o.tryHere=o.tryHere||"In Google Docs: File, Version history, See version history.";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={};
    function preview(){ var i=w.v.pick; if(i===undefined) return;
      $("vp_"+id).innerHTML="<p class='ver-when'><b>"+esc(o.versions[i].when)+"</b></p>"+o.versions[i].text.map(function(p){ return "<p>"+esc(p)+"</p>"; }).join(""); }
    Array.prototype.forEach.call(document.querySelectorAll("input[name='vh_"+id+"']"),function(r){ r.checked=(String(w.v.pick)===r.value);
      r.addEventListener("change",function(){ w.v.pick=+r.value; w.v.restored=undefined; $("vrNote_"+id).textContent=""; preview(); saveProgress(); }); });
    $("vr_"+id).addEventListener("click",function(){ if(w.v.pick===undefined){ $("vrNote_"+id).textContent="Choose a version first."; return; }
      w.v.restored=w.v.pick; $("vrNote_"+id).textContent="Restored: "+o.versions[w.v.pick].when+". Now press Check."; saveProgress(); });
    preview();
    simWire(id, function(w){
      var T=SIM_TEXTS[id];
      if(w.v.restored===undefined) return {ok:false,key:"restore",text:T.restore};
      var v=o.versions[w.v.restored];
      if(v.bad) return {ok:false,key:"v"+w.v.restored,text:T["v"+w.v.restored]};
      return {ok:true,key:"done",text:T.done, ev:"Got back a deleted paragraph with version history ("+v.when+")"};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}

/* ---------- 4. An email ----------
   contacts: [{name, addr, want:"to"|"cc"|"bcc"|"none", key}] choose where each goes. checks: [{key, test(fields), text}] */
var EMAIL_PLACES=[["none","Don't send"],["to","To"],["cc","Cc"],["bcc","Bcc"]];
function emailSim(t, id, intro, o){
  SIM_DATA[id]=o;
  var T=SIM_TEXTS[id]={done:o.done};
  o.contacts.forEach(function(c){ T[c.key]=c.wrong; }); o.checks.forEach(function(c){ T[c.key]=c.text; });
  SIM_HOW[id]={text:o.howText||"Work through it from the top.", steps:o.how};
  var inner="<p class='sim-app'><span aria-hidden='true'>✉</span> New email</p>"
    +"<fieldset class='mail-who'><legend>Who gets it?</legend>"+o.contacts.map(function(c,i){
      return "<div class='mail-row'><label for='em_"+id+"_c"+i+"'><b>"+esc(c.name)+"</b> <span class='muted'>"+esc(c.addr)+"</span></label>"
        +"<select id='em_"+id+"_c"+i+"' data-c='"+i+"'>"+EMAIL_PLACES.map(function(p){ return "<option value='"+p[0]+"'>"+p[1]+"</option>"; }).join("")+"</select></div>"; }).join("")+"</fieldset>"
    +"<label class='f' for='em_"+id+"_s'>Subject</label><input type='text' id='em_"+id+"_s' autocomplete='off'>"
    +"<label class='f' for='em_"+id+"_b'>Message</label><textarea id='em_"+id+"_b' rows='7' placeholder='"+esc(o.ph||"")+"'></textarea>";
  o.tryHere=o.tryHere||"This is a practice email. Nothing is sent.";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={}; if(!w.v.c) w.v.c={};
    o.contacts.forEach(function(c,i){ var el=$("em_"+id+"_c"+i); el.value=w.v.c[i]||"none"; el.addEventListener("change",function(){ w.v.c[i]=el.value; saveProgress(); }); });
    var sj=$("em_"+id+"_s"), bd=$("em_"+id+"_b"); sj.value=w.v.s||""; bd.value=w.v.b||"";
    sj.addEventListener("input",function(){ w.v.s=sj.value; saveProgress(); }); bd.addEventListener("input",function(){ w.v.b=bd.value; saveProgress(); });
    simWire(id, function(w){
      for(var i=0;i<o.contacts.length;i++){ var c=o.contacts[i], got=w.v.c[i]||"none";
        if(got!==c.want && !(c.also && c.also.indexOf(got)>=0)) return {ok:false,key:c.key,text:c.wrong}; }
      var f={s:(w.v.s||"").trim(), b:(w.v.b||"").trim()};
      for(var k=0;k<o.checks.length;k++){ if(!o.checks[k].test(f)) return {ok:false,key:o.checks[k].key,text:o.checks[k].text}; }
      return {ok:true,key:"done",text:o.done, ev:o.ev+" Subject: "+f.s};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}
var RX={
  greet:function(n){ return function(f){ return new RegExp("^\\s*(hello|hi|dear|good (morning|afternoon))\\b[^\\n]{0,30}"+(n||""),"i").test(f.b); }; },
  /* Ends politely, with a name after the sign-off: 'Thank you, Amina', or 'Kind regards' then a name. */
  close:function(f){ var tail=f.b.split(/\n/).slice(-4).join("\n"), re=/(thank you|thanks|kind regards|best wishes|many thanks|regards)/ig, m, last=-1, len=0;
    while((m=re.exec(tail))){ last=m.index; len=m[0].length; }
    if(last<0) return false;
    return /\b(?!I\b)[A-Z][a-z'-]+/.test(tail.slice(last+len)); },
  words:function(n){ return function(f){ return (f.b.match(/[A-Za-z']+/g)||[]).length>=n; }; },
  subj:function(n){ return function(f){ return (f.s.match(/[A-Za-z0-9']+/g)||[]).length>=n; }; }
};

/* ---------- 5. Settings: sharing, app permissions, privacy ----------
   rows: [{label, options:[...], want:[ok values], key, wrong}] */
function settingsSim(t, id, intro, o){
  SIM_DATA[id]=o;
  var T=SIM_TEXTS[id]={done:o.done};
  o.rows.forEach(function(r){ T[r.key]=r.wrong; });
  SIM_HOW[id]={text:o.howText||"Change each setting that needs it.", steps:o.how};
  var inner="<p class='sim-app'><span aria-hidden='true'>"+(o.icon||"⚙")+"</span> "+esc(o.app)+"</p>"
    +(o.note?"<p class='sim-note'>"+o.note+"</p>":"")
    +"<div class='set-list'>"+o.rows.map(function(r,i){
      return "<div class='set-row'>"+(r.group?"<p class='set-group'>"+esc(r.group)+"</p>":"")
        +"<label for='st_"+id+"_"+i+"'>"+esc(r.label)+(r.sub?"<span class='muted'>"+esc(r.sub)+"</span>":"")+"</label>"
        +"<select id='st_"+id+"_"+i+"'>"+r.options.map(function(x){ return "<option>"+esc(x)+"</option>"; }).join("")+"</select></div>"; }).join("")+"</div>";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={};
    o.rows.forEach(function(r,i){ var el=$("st_"+id+"_"+i); el.value=(w.v[i]!==undefined?w.v[i]:r.start); w.v[i]=el.value;
      el.addEventListener("change",function(){ w.v[i]=el.value; saveProgress(); }); });
    simWire(id, function(w){
      for(var i=0;i<o.rows.length;i++){ var r=o.rows[i]; if(r.want.indexOf(w.v[i])<0) return {ok:false,key:r.key,text:r.wrong}; }
      return {ok:true,key:"done",text:o.done, ev:o.ev};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}

/* ---------- 6. Check an AI answer against a real source ---------- */
var SRC_MARKS=["Choose…","Matches the source","Wrong","Not in the source"];
function sourceSim(t, id, intro, o){
  SIM_DATA[id]=o;
  var T=SIM_TEXTS[id]={blank:"Mark every sentence: matches, wrong or not in the source.", done:o.done};
  o.lines.forEach(function(l,i){ T["l"+(i+1)]=l.why; });
  SIM_HOW[id]={text:"Read each sentence, then find the same fact in the source.", steps:o.how};
  var inner="<div class='src-grid'><div class='src-ai'><p class='sim-app'><span aria-hidden='true'>✦</span> "+esc(o.tool)+" said</p>"
    +o.lines.map(function(l,i){ return "<div class='src-line'><p>"+esc(l.text)+"</p><label class='sr' for='sl_"+id+"_"+i+"'>Sentence "+(i+1)+": "+esc(l.text)+"</label>"
      +"<select id='sl_"+id+"_"+i+"'>"+SRC_MARKS.map(function(m,k){ return "<option value='"+k+"'>"+m+"</option>"; }).join("")+"</select></div>"; }).join("")+"</div>"
    +"<div class='src-real'><p class='sim-app'><span aria-hidden='true'>🏛</span> "+esc(o.source)+"</p>"+o.sourceText.map(function(p){ return "<p>"+esc(p)+"</p>"; }).join("")+"</div></div>";
  return simScreen(t, id, simShell(id, intro, inner, o.tryHere), function(){
    var w=work(id); if(!w.v) w.v={};
    o.lines.forEach(function(l,i){ var el=$("sl_"+id+"_"+i); el.value=w.v[i]||"0"; el.addEventListener("change",function(){ w.v[i]=el.value; saveProgress(); }); });
    simWire(id, function(w){
      for(var i=0;i<o.lines.length;i++){ var got=+(w.v[i]||0), l=o.lines[i];
        if(!got) return {ok:false,key:"blank",text:SIM_TEXTS[id].blank};
        if(got!==l.mark) return {ok:false,key:"l"+(i+1),text:l.why}; }
      return {ok:true,key:"done",text:o.done, ev:o.ev};
    }, SIM_HOW[id].steps, SIM_HOW[id].text);
  });
}

/* Puts the practice screens into each stage, and makes them part of finishing the module. */
function addSims(lv, mods){
  var names={};
  Object.keys(mods).forEach(function(m){ mods[m].forEach(function(x){ names[x.id]=x.name; SIM_INFO[lv+":"+x.id]={title:x.title}; }); });
  addActivities(lv, Object.keys(mods).reduce(function(acc,m){
    acc[m]=function(L,h){
      mods[m].forEach(function(x){ (x.before?h.before:h.after)(x.at,[x.make()]); });
      var req=moduleRequirements[m]=(moduleRequirements[m]||[]).filter(function(r){ return !mods[m].some(function(x){ return x.id===r.id; }); });
      mods[m].forEach(function(x){ req.push({id:x.id,count:1}); });
    };
    return acc; },{}));
  var an=STAGE_CONTENT[lv].activityNames=STAGE_CONTENT[lv].activityNames||{};
  Object.keys(names).forEach(function(k){ an[k]=names[k]; });
}
/* For the learning record: what the learner did in each practice. */
function simSummary(){
  var rows=MODULES.slice(0,7).map(function(m,i){
    return Object.keys(SIM_INFO).filter(function(k){ return k.indexOf(state.level+":")===0; }).map(function(k){
      var id=k.split(":")[1], w=(state.work||{})[id]; if(!w || !w.ev || SIM_INFO[k].mod!==m.id) return "";
      return "<li><b>Module "+(i+1)+": "+esc(SIM_INFO[k].title)+".</b> "+esc(w.ev)+"</li>"; }).join("");
  }).join("");
  return rows?"<h3>What I practised</h3><ul class='rec-list'>"+rows+"</ul>":"";
}

/* ================= THE PRACTICE SCREENS, LEVEL BY LEVEL ================= */
function SIM(m,id,at,title,name,make,before){ return {mod:m,id:id,at:at,title:title,name:name,make:make,before:!!before}; }
function regSims(lv, list){
  var mods={}; list.forEach(function(x){ (mods[x.mod]=mods[x.mod]||[]).push(x); });
  addSims(lv, mods); list.forEach(function(x){ SIM_INFO[lv+":"+x.id].mod=x.mod; });
}

/* ---------- ENTRY ---------- */
regSims("entry",[
 SIM("m4","en4sim","Find it again","Try it: save it and find it","the 'save it and find it' practice",function(){
  return driveSim("Try it: save it and find it","en4sim","You wrote a letter for English on 14 January 2027. It is called Document1. Give it a good name, move it to the right folder, then find it again.",
   {folders:["Maths","English","Work"], folder:1, date:"2027-01-14", dateWords:"14 January 2027", words:["english","letter"], example:"English_Letter_2027-01-14", searchWord:"Letter",
    others:["Maths_Money_2027-01-20","English_Poem_2026-12-02","Work_Rota_2027-01-09"]}); }),
 SIM("m6","en6sim","A good email","Try it: send the email","the 'send the email' practice",function(){
  return emailSim("Try it: send the email","en6sim","You have a job interview on Friday morning, so you will miss college. Write an email to your tutor, Ms Khan. Choose who gets it, write a subject, then write the email.",
   {ph:"Hello Ms Khan,", contacts:[{name:"Ms Khan (your tutor)",addr:"r.khan@wolvcoll.ac.uk",want:"to",key:"tutor",wrong:"Your tutor needs to get this. Put Ms Khan in To."},
      {name:"Sam (a friend)",addr:"sam@students.wolvcoll.ac.uk",want:"none",key:"friend",wrong:"Sam does not need this email. Choose Don't send for Sam."}],
    checks:[{key:"subject",test:RX.subj(2),text:"Write a subject that says what it is about, like Away on Friday."},
      {key:"hello",test:RX.greet("khan"),text:"Start with Hello and her name: Hello Ms Khan."},
      {key:"why",test:function(f){ return /friday/i.test(f.b) && RX.words(12)(f); },text:"Say which day you will miss, and why, in one or two short sentences."},
      {key:"thanks",test:RX.close,text:"End with Thank you and your name."}],
    done:"Your email goes to the right person, has a subject, and starts and ends politely.", ev:"Wrote an email to a tutor about missing college.",
    how:["Choose To for Ms Khan, and Don't send for Sam.","Subject: Away on Friday.","Start with: Hello Ms Khan","Write: I have a job interview on Friday morning. I will miss college.","End with: Thank you, and your name."]}); })
]);

/* ---------- LEVEL 1 ---------- */
regSims("l1",[
 SIM("m1","l1m1sim","What goes wrong","Try it: check an AI answer","the 'check an AI answer' practice",function(){
  return sourceSim("Try it: check an AI answer","l1m1sim","A learner asked an AI tool about NHS 111. Check each sentence against the NHS website.",
   {tool:"An AI tool", source:"NHS website: When to use 111",
    sourceText:["NHS 111 can help if you think you need medical help right now.","Answer questions about your symptoms on the website or in the NHS App and you will be told what to do next.","111 online is for people aged 5 and over.","Help in other languages: call 111 and ask for an interpreter."],
    lines:[{text:"NHS 111 can help if you need medical help right now.",mark:1,why:"Check the first line of the source. Does it say the same?"},
      {text:"111 online is for adults only.",mark:2,why:"Look again at who 111 online is for. The source says people aged 5 and over."},
      {text:"You can call 111 and ask for an interpreter.",mark:1,why:"Check the last line of the source."},
      {text:"111 will send a doctor to your home within an hour.",mark:3,why:"Does the source say anything about doctors coming to your home? If it doesn't, you can't tell if it's true."}],
    done:"You checked every sentence. One was wrong and one wasn't in the source at all, so you'd check further before you relied on it.", ev:"Checked an AI answer about NHS 111 against the NHS website",
    how:["NHS 111 can help right now: it's in the source, so it matches.","Adults only: the source says aged 5 and over, so it's wrong.","An interpreter: it's in the source, so it matches.","A doctor at home in an hour: it isn't mentioned, so mark Not in the source."], tryHere:"The real page is on the NHS website: When to use 111."}); }),
 SIM("m4","l1m4sim","Get it back","Try it: get it back","the 'get it back' practice",function(){
  return versionSim("Try it: get it back","l1m4sim","This morning you deleted the paragraph about safety checks by mistake, then kept working. Use version history to get it back without losing your other work.",
   {file:"Placement_Notes_2027-01-14", done:"You got the paragraph back and kept the work you did after it.",
    versions:[{when:"Today, 11:40 (current)",text:["Placement notes","People: my supervisor is Ms Begum.","Next steps: ask about my rota by Friday."],bad:"That's the current version. The safety paragraph is already gone."},
      {when:"Today, 10:15",text:["Placement notes","Safety checks: I found the fire exits and the first aid box on my first day.","People: my supervisor is Ms Begum.","Next steps: ask about my rota by Friday."]},
      {when:"Today, 9:30",text:["Placement notes","Safety checks: I found the fire exits and the first aid box on my first day."],bad:"That one has the paragraph, but you'd lose the work you did after 9:30. Choose a newer version."}],
    how:["Choose each version and read it.","10:15 has the safety paragraph and your later work.","Choose Today, 10:15, press Restore this version, then Check."]}); }),
 SIM("m5","l1m5sim","Your call: the total","Try it: add it up","the 'add it up' practice",function(){
  return sheetSim("Try it: add it up","l1m5sim","Now do it yourself. Your list has one more item, lunch. Type a formula in B7 to add up all the costs.",
   {file:"Course costs", labelHead:"Item", col:"Cost (£)", money:true, rows:[["Gloves",12.5],["Notebook",8],["Pens",4.75],["Bus fares",20],["Lunch",15]],
    targets:[{label:"Total",fn:"SUM",wrongFn:"That finds something else. Which function adds everything up?"}],
    done:"=SUM(B2:B6) adds all five costs. Try changing a price: the total changes too.",
    how:["Click in the empty box next to Total.","Type =SUM(B2:B6)","Press Enter, then Check."], tryHere:"At college, try the same thing in Google Sheets."}); }),
 SIM("m6","l1m6sim","Which setting?","Try it: share it safely","the 'share it safely' practice",function(){
  return settingsSim("Try it: share it safely","l1m6sim","You're sharing your CV with an employer, and you want your tutor to comment on it. Set the sharing.",
   {app:"Share 'CV_JordanKaur'", icon:"👥", rows:[
     {label:"Ms Begum (employer)",options:["No access","Can view","Can comment","Can edit"],start:"Can edit",want:["Can view"],key:"employer",wrong:"The employer only needs to read it. Give them the least access they need."},
     {label:"Mr Ali (your tutor)",options:["No access","Can view","Can comment","Can edit"],start:"Can view",want:["Can comment"],key:"tutor",wrong:"Your tutor should leave feedback without changing your words. Which setting does that?"},
     {label:"General access",options:["Restricted: only people added","Anyone with the link can view","Anyone with the link can edit"],start:"Anyone with the link can edit",want:["Restricted: only people added"],key:"link",wrong:"Links get passed on. Only the people you added should be able to open it."}],
    done:"The employer can read it, your tutor can comment, and nobody else can open it.", ev:"Set sharing: employer can view, tutor can comment, link off",
    how:["Ms Begum: Can view.","Mr Ali: Can comment.","General access: Restricted.","Then press Check."], tryHere:"In Google Drive, it's the Share button on any file."}); })
]);

/* ---------- LEVEL 2 ---------- */
regSims("l2",[
 SIM("m1","l2m1sim","Compare two answers","Try it: check it against GOV.UK","the 'check it against GOV.UK' practice",function(){
  return sourceSim("Try it: check it against GOV.UK","l2m1sim","A learner asked an AI tool about breaks for workers under 18. Check each sentence against GOV.UK.",
   {tool:"An AI tool", source:"GOV.UK: rest breaks for young workers",
    sourceText:["Young workers (above school leaving age and under 18) are usually entitled to:","a 30 minute rest break if they work more than 4.5 hours (if possible this should be one continuous break)","daily rest of 12 hours","weekly rest of 48 hours"],
    lines:[{text:"Workers under 18 get a 30-minute break if they work more than 4.5 hours.",mark:1,why:"Find the line about breaks in the source. Does it say the same?"},
      {text:"They must have 8 hours' rest between shifts.",mark:2,why:"Check the daily rest in the source. It's 12 hours, not 8."},
      {text:"They get 48 hours off each week.",mark:1,why:"Check the weekly rest line in the source."},
      {text:"They must be paid extra for working on a Sunday.",mark:3,why:"Is Sunday pay mentioned anywhere in the source? If not, you can't tell from here."}],
    done:"You checked the answer line by line. One fact was wrong and one wasn't in the source, so you'd look further before using it.", ev:"Checked an AI answer about young workers' breaks against GOV.UK",
    how:["30-minute break after 4.5 hours: in the source, so it matches.","8 hours' rest: the source says 12, so it's wrong.","48 hours a week: matches.","Sunday pay: not mentioned, so Not in the source."], tryHere:"The real page is GOV.UK: Rest breaks at work, Young workers."}); }),
 SIM("m5","l2m5sim","Your call: the average","Try it: use functions","the 'use functions' practice",function(){
  return sheetSim("Try it: use functions","l2m5sim","These are your hours on placement this week. Type a formula in B8 for your average day, and one in B9 for your shortest day.",
   {file:"Placement hours", labelHead:"Day", col:"Hours", money:false, dp:2, rows:[["Monday",7],["Tuesday",6.5],["Wednesday",8],["Thursday",7.5],["Friday",5],["Saturday",4]],
    targets:[{label:"Average day",fn:"AVERAGE",wrongFn:"Check the function in B8. Which one finds the average?"},{label:"Shortest day",fn:"MIN",wrongFn:"Check the function in B9. Which one finds the lowest number?"}],
    done:"AVERAGE finds a typical day and MIN finds the shortest. Change Saturday's hours and watch both update.",
    how:["In B8, type =AVERAGE(B2:B7)","In B9, type =MIN(B2:B7)","Press Enter after each, then Check."], tryHere:"These work the same way in Google Sheets and Excel."}); }),
 SIM("m6","l2m6sim","Your call: 30 employers","Try it: email local businesses","the 'email local businesses' practice",function(){
  return emailSim("Try it: email local businesses","l2m6sim","Your class is running a charity car wash. Write one email to 20 local businesses, asking them to sponsor it. Put everyone in the right box, then write a short email.",
   {ph:"Dear…", contacts:[{name:"You",addr:"jordan.k@students.wolvcoll.ac.uk",want:"to",key:"me",wrong:"Put your own address in To, so the businesses' addresses can all go somewhere hidden."},
      {name:"20 local businesses",addr:"info@abc-motors.example, hello@greenleaf.example and 18 more",want:"bcc",key:"businesses",wrong:"If the businesses can see each other's addresses, you've shared their details without asking. Which box hides them?"},
      {name:"Mr Ali (your tutor)",addr:"m.ali@wolvcoll.ac.uk",want:"cc",also:["none"],key:"tutor",wrong:"Your tutor doesn't need to be hidden. Use Cc so he knows, or don't send it to him."}],
    checks:[{key:"subject",test:RX.subj(3),text:"Write a subject that says what you're asking about, like Sponsor our charity car wash."},
      {key:"greet",test:RX.greet(""),text:"Start with a greeting, like Dear Sir or Madam."},
      {key:"ask",test:function(f){ return /sponsor/i.test(f.b) && RX.words(25)(f); },text:"Say who you are and what you're asking for, in two or three sentences."},
      {key:"close",test:RX.close,text:"End politely, like Kind regards, and your name."}],
    done:"Each business gets the email, and nobody can see who else got it.", ev:"Emailed 20 businesses using Bcc.",
    how:["You: To. Businesses: Bcc. Your tutor: Cc.","Subject: Sponsor our charity car wash.","Dear Sir or Madam, I'm a Level 2 learner at City of Wolverhampton College. Our class is running a charity car wash on 14 March. Would your business sponsor it?","Kind regards, and your name."]}); }),
 SIM("m7","l2m7sim","What can your apps see?","Try it: check app permissions","the 'check app permissions' practice",function(){
  return settingsSim("Try it: check app permissions","l2m7sim","Open the permissions for three apps on your phone. Turn off anything an app doesn't need.",
   {app:"Settings › Apps › Permissions", icon:"📱", rows:[
     {group:"Torch",label:"Location",options:["Allow all the time","Only while using the app","Don't allow"],start:"Allow all the time",want:["Don't allow"],key:"torch-loc",wrong:"Does a torch need to know where you are?"},
     {label:"Contacts",options:["Allow","Don't allow"],start:"Allow",want:["Don't allow"],key:"torch-contacts",wrong:"Does a torch need your contacts?"},
     {group:"Maps",label:"Location",options:["Allow all the time","Only while using the app","Don't allow"],start:"Allow all the time",want:["Only while using the app"],key:"maps-loc",wrong:"Maps needs your location to work, but only when you're using it."},
     {group:"Puzzle game",label:"Microphone",options:["Allow","Don't allow"],start:"Allow",want:["Don't allow"],key:"game-mic",wrong:"Does a puzzle game need to hear you?"}],
    done:"Each app can only use what it needs.", ev:"Turned off app permissions that weren't needed",
    how:["Torch: Location, Don't allow. Contacts, Don't allow.","Maps: Location, Only while using the app.","Puzzle game: Microphone, Don't allow."], tryHere:"On your own phone, look in Settings, then Apps or Privacy."}); })
]);

/* ---------- LEVEL 3, YEAR 1 ---------- */
regSims("l3y1",[
 SIM("m4","l3y1m4sim","Which sharing is safer?","Try it: set up the project folder","the 'set up the project folder' practice",function(){
  return settingsSim("Try it: set up the project folder","l3y1m4sim","Your group's project folder is shared badly. Fix the sharing so the group can work, your tutor and client can comment, and nobody else gets in.",
   {app:"Shared drive: Website project", icon:"📁", note:"Folders: 01 Plan, 02 Research, 03 Drafts, 04 Final, 05 Records", rows:[
     {label:"Amira, Josh and you (the group)",options:["Can view","Can comment","Can edit","Manager"],start:"Can view",want:["Can edit","Manager"],key:"group",wrong:"The group has to change the files. Which setting lets them?"},
     {label:"Mr Ali (tutor)",options:["Can view","Can comment","Can edit"],start:"Can edit",want:["Can comment"],key:"tutor",wrong:"Your tutor should give feedback without changing your work."},
     {label:"Mr Hussain (client)",options:["No access","Can view","Can comment","Can edit"],start:"Can edit",want:["Can comment","Can view"],key:"client",wrong:"Your client shouldn't be able to change or delete your files."},
     {label:"Link sharing",options:["Off: only people added","Anyone with the link can view","Anyone with the link can edit"],start:"Anyone with the link can view",want:["Off: only people added"],key:"link",wrong:"An open link can be passed on to anyone. Turn it off."}],
    done:"Everyone has only the access they need, and the link can't be passed on.", ev:"Set up a shared project space: group edit, tutor and client comment, link off",
    how:["Group: Can edit.","Tutor: Can comment.","Client: Can comment.","Link sharing: Off."], tryHere:"Google calls these shared drives. Microsoft keeps them in Teams."}); }),
 SIM("m6","l3y1m6sim","When they don't reply","Try it: tell a client about a delay","the 'tell a client about a delay' practice",function(){
  return emailSim("Try it: tell a client about a delay","l3y1m6sim","On placement, you promised the client, Mr Hussain, his new homepage on Friday. It will be ready on Monday instead, because his photos arrived late. Your supervisor, Ms Reyes, asks you to email him and copy her in.",
   {ph:"Dear Mr Hussain,", contacts:[{name:"Mr Hussain (client)",addr:"a.hussain@hussainflowers.example",want:"to",key:"client",wrong:"The email is for the client, so he goes in To."},
      {name:"Ms Reyes (your supervisor)",addr:"c.reyes@brightweb.example",want:"cc",key:"supervisor",wrong:"Your supervisor asked to be copied in, so everyone can see she knows."},
      {name:"Placement group chat",addr:"group@brightweb.example",want:"none",key:"group",wrong:"Client emails don't go to a group chat."}],
    checks:[{key:"subject",test:function(f){ return RX.subj(3)(f) && /(homepage|website|delay|update|monday)/i.test(f.s); },text:"Make the subject say exactly what it's about, like Homepage update: ready on Monday."},
      {key:"greet",test:RX.greet("hussain"),text:"Start with Dear and his name."},
      {key:"when",test:function(f){ return /monday/i.test(f.b); },text:"Say clearly when it will be ready."},
      {key:"why",test:function(f){ return /(photo|image|picture)/i.test(f.b); },text:"Say briefly why, without blaming anyone."},
      {key:"sorry",test:function(f){ return /(sorry|apolog)/i.test(f.b); },text:"Say sorry for the change of date."},
      {key:"close",test:RX.close,text:"End with Kind regards, your name and your role."}],
    done:"The right people get it, and it says what's happening, when and why, politely.", ev:"Emailed a client about a delay, copying in the supervisor.",
    how:["To: Mr Hussain. Cc: Ms Reyes. Group chat: Don't send.","Subject: Homepage update: ready on Monday","Dear Mr Hussain, I'm sorry, but your new homepage will be ready on Monday, not Friday. We need a little more time to add the photos, which reached us on Thursday. I'll send you the link on Monday morning.","Kind regards, your name, and Placement student, Bright Web."]}); })
]);

/* ---------- LEVEL 3, YEAR 2 ---------- */
regSims("l3y2",[
 SIM("m3","l3y2m3sim","Averages can hide things","Try it: mean or median?","the 'mean or median?' practice",function(){
  return sheetSim("Try it: mean or median?","l3y2m3sim","A small shop says its average pay is over £30,000. Work out the mean in B9 and the median in B10. Which tells you more about a typical worker?",
   {file:"Shop pay", labelHead:"Job", col:"Pay a year (£)", money:false, rows:[["Sales assistant",21000],["Sales assistant",22000],["Sales assistant",22500],["Stock room",23000],["Supervisor",24000],["Supervisor",25000],["Owner",95000]],
    targets:[{label:"Mean",fn:"AVERAGE",wrongFn:"In B9, use the function that finds the mean. In spreadsheets it's called AVERAGE."},{label:"Median",fn:"MEDIAN",wrongFn:"In B10, use the function that finds the middle value."}],
    done:"The mean is £33,214, pulled up by one big salary. The median, £23,000, is what a typical worker earns.",
    how:["In B9, type =AVERAGE(B2:B8)","In B10, type =MEDIAN(B2:B8)","Press Enter after each, then Check."], tryHere:"MEDIAN works the same in Google Sheets and Excel."}); }),
 SIM("m6","l3y2m6sim","Search yourself","Try it: tidy your privacy settings","the 'tidy your privacy settings' practice",function(){
  return settingsSim("Try it: tidy your privacy settings","l3y2m6sim","You searched your name in a private window. Your old social media account came up first. Change the settings before you apply for jobs.",
   {app:"Social app › Settings › Privacy", icon:"🔒", rows:[
     {label:"Who can see your posts",options:["Everyone","Friends","Only me"],start:"Everyone",want:["Friends","Only me"],key:"posts",wrong:"Employers can see posts set to Everyone. Who should see your personal posts?"},
     {label:"Review tags before they appear on your profile",options:["On","Off"],start:"Off",want:["On"],key:"tags",wrong:"Other people's photos of you can appear without you knowing. Turn on tag review."},
     {label:"Add your location to posts",options:["On","Off"],start:"On",want:["Off"],key:"location",wrong:"Your location shows where you live and go. Turn it off."},
     {label:"A public post you shared at 14, making fun of a group of people",options:["Keep it","Delete it"],start:"Keep it",want:["Delete it"],key:"old",wrong:"Would you stand by that post now? An employer may judge you on it."}],
    done:"Your personal posts are private, you control your tags and location, and the old post is gone.", ev:"Tightened privacy settings and deleted an old post",
    how:["Who can see your posts: Friends or Only me.","Review tags: On.","Location: Off.","The old post: Delete it."], tryHere:"Most apps keep these under Settings, then Privacy."}); })
]);
