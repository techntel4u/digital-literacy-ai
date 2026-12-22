"use strict";
/* ================= SAVING TO THE COLLEGE ACCOUNT =================
   Progress is kept in this browser and, when it can be, in the college's own records, so a learner can carry on
   from any computer where they're signed in to their college Google account. The completion record is saved the
   same way, as soon as the certificate is ready.

   How it works: the college Apps Script (apps-script/Code.gs) only lets in people signed in to a college account.
   The course talks to it through a hidden frame. The script knows who is signed in, so a learner can only ever
   load or save their own progress. It answers by posting a short message back to this page.
   If the browser blocks this (some browsers block sign-in inside frames), nothing breaks: progress stays in this
   browser, and the certificate page shows the "Save to my college record" button instead. */
var Cloud=(function(){
  var EP=(window.COURSE_CONFIG && COURSE_CONFIG.credentialEndpoint)||"", COURSE="DL";
  var waiting={}, saveTimer=null, frameN=0, status="";   /* status: "", "saving", "saved", "local" */
  function on(){ return !!EP && typeof GOOGLE_MODE!=="undefined" && GOOGLE_MODE && !!state.email; }
  function ref(){ return Math.random().toString(36).slice(2,10); }
  function frame(){
    var f=document.createElement("iframe"); f.name="cwcFrame"+(++frameN);
    f.setAttribute("aria-hidden","true"); f.tabIndex=-1; f.title="College records";
    f.style.cssText="position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0";
    document.body.appendChild(f); return f;
  }
  function wait(r, ms, done){
    var f=null, t=setTimeout(function(){ delete waiting[r]; done(null); cleanup(); }, ms);
    function cleanup(){ if(f && f.parentNode) f.parentNode.removeChild(f); }
    waiting[r]=function(d){ clearTimeout(t); delete waiting[r]; done(d); setTimeout(cleanup,500); };
    return function(fr){ f=fr; };
  }
  window.addEventListener("message",function(e){
    var host=""; try{ host=new URL(e.origin).hostname; }catch(x){}
    if(!/(^|\.)googleusercontent\.com$|(^|\.)script\.google\.com$/.test(host)) return;
    var d=e.data; if(!d || typeof d!=="object" || !d.cwc || !waiting[d.ref]) return;
    waiting[d.ref](d);
  });
  function post(payload, r){
    var f=frame(), form=document.createElement("form");
    form.method="post"; form.action=EP; form.target=f.name; form.style.display="none";
    var i=document.createElement("input"); i.type="hidden"; i.name="data"; i.value=JSON.stringify(payload);
    form.appendChild(i); document.body.appendChild(form); form.submit(); form.remove();
    return f;
  }
  function show(s){
    status=s; var el=document.getElementById("syncNote"); if(!el) return;
    el.textContent = s==="saved" ? "✓ Saved to your college account. You can carry on from any college computer."
      : s==="saving" ? "Saving…"
      : s==="local" ? "Saved on this computer only. To carry on somewhere else, use this computer, or try again later." : "";
  }
  /* Get this learner's saved progress from the college. Anything newer than what's in this browser replaces it. */
  function load(email, done){
    if(!EP || !email){ done(false); return; }
    var r=ref(), keyBase=saveKey(email);
    var attach=wait(r, 9000, function(d){
      if(!d || !d.rows || d.error){ done(false); return; }
      var changed=false;
      d.rows.forEach(function(row){
        if(!row || !row.key || !row.data) return;
        var k=row.key==="profile" ? keyBase : keyBase+"|"+row.key, here=fetchSaved(k);
        var data; try{ data=typeof row.data==="string" ? JSON.parse(row.data) : row.data; }catch(x){ return; }
        /* A profile made a moment ago on this computer has no stage yet, so the saved one wins. */
        var blank = row.key==="profile" && here && !here.level && data.level;
        if(!here || blank || (Number(data._at)||0) > (Number(here._at)||0)){ store(k, data); changed=true; }
      });
      done(true, changed);
    });
    var f=frame(); attach(f);
    f.src=EP+(EP.indexOf("?")<0?"?":"&")+"action=load&course="+COURSE+"&ref="+r;
  }
  /* Save the profile and the current stage, a few seconds after the last change. */
  function save(now){
    if(!on()) return;
    clearTimeout(saveTimer);
    saveTimer=setTimeout(function(){
      var items=[{key:"profile", data:fetchSaved(saveKey())}];
      if(state.level) items.push({key:state.level, data:fetchSaved(saveKey()+"|"+state.level)});
      var r=ref(); show("saving");
      var attach=wait(r, 15000, function(d){ show(d && !d.error ? "saved" : "local"); });
      attach(post({action:"progress", course:COURSE, ref:r, items:items}, r));
    }, now ? 50 : 4000);
  }
  /* Save the completion record. done(true) once the college has it. */
  function record(json, done){
    if(!EP){ done(false); return; }
    var r=ref(), d=JSON.parse(json); d.embed=true; d.ref=r;
    var attach=wait(r, 15000, function(m){ done(!!(m && m.cwc==="recorded" && !m.error)); });
    attach(post(d, r));
  }
  return {load:load, save:save, record:record, show:show, status:function(){ return status; }, on:on};
})();
