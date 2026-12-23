"use strict";
/* ================= LISTEN BUTTONS =================
   Plays the recorded clips for a screen (js/narration.js). Where there's no recording yet, the device's
   own voice reads the words. Read aloud (on/off) is remembered: when it's on, screens play by themselves. */
var Narr = (function(){
  var syn = window.speechSynthesis, OK = !!(syn && window.SpeechSynthesisUtterance);
  var have = {}; NARRATION_FILES.forEach(function(n){ have[n] = true; });
  var player = new Audio(), btn = null, run = 0, screenBtn = null;
  function recorded(c){ return !!(c && c.length && c.every(function(n){ return have[n]; })); }
  function voice(){
    var v = syn.getVoices();
    return v.filter(function(x){ return /en[-_]GB/i.test(x.lang); })[0] || v.filter(function(x){ return /^en/i.test(x.lang); })[0] || null;
  }
  var paused = false, usingSyn = false;
  /* mode: "idle" (Listen), "playing" (Pause) or "paused" (Resume). The Stop button shows while something is playing or paused. */
  function label(b, mode){
    if(!b) return;
    b.querySelector(".ico").textContent = mode==="playing" ? "⏸ " : mode==="paused" ? "▶ " : "🔊 ";
    b.querySelector(".lbl").textContent = mode==="playing" ? "Pause" : mode==="paused" ? "Resume" : "Listen";
    b.setAttribute("aria-pressed", mode==="idle" ? "false" : "true");
    b.classList.toggle("is-paused", mode==="paused");
    var st = b.parentNode && b.parentNode.querySelector(".stop-btn"); if(st) st.hidden = mode==="idle";
  }
  function stop(){ run++; paused = false; try{ player.pause(); }catch(e){} if(OK) syn.cancel(); label(btn, "idle"); btn = null; }
  function pause(){ if(!btn || paused) return; paused = true; if(usingSyn){ try{ syn.pause(); }catch(e){} } else { try{ player.pause(); }catch(e){} } label(btn, "paused"); }
  function resume(){ if(!btn || !paused) return; paused = false; if(usingSyn){ try{ syn.resume(); }catch(e){} } else { var p = player.play(); if(p && p.catch) p.catch(function(){ stop(); }); } label(btn, "playing"); }
  function textOf(el){
    var c = el.cloneNode(true), out = [];
    Array.prototype.forEach.call(c.querySelectorAll(".listen-bar,textarea,audio,details,.inner-next,.rate-btns,.letter,.sr,input,[hidden],[aria-hidden=true]"), function(n){ n.remove(); });
    Array.prototype.forEach.call(c.querySelectorAll("p,li,h2,h3,h4,b,dt,dd,td,th,button,div,figcaption,span"), function(n){ n.appendChild(document.createTextNode("\n")); });
    (c.textContent||"").split(/\n+/).forEach(function(l){ l = l.trim(); if(l) (l.match(/[^.!?]+[.!?]*['")]*\s*/g)||[l]).forEach(function(x){ if(x.trim()) out.push(x.trim()); }); });
    return out;
  }
  function chain(n, one, me){ (function next(i){ if(me!==run) return; if(i>=n){ stop(); return; } one(i, function(){ next(i+1); }); })(0); }
  function start(src, b){
    stop(); var me = run, clips = src.clips ? src.clips() : null;
    btn = b; label(b, "playing");
    if(recorded(clips)){ usingSyn = false;
      chain(clips.length, function(i, next){
        player.onended = next; player.onerror = next; player.src = NARRATION_BASE+clips[i]+".mp3";
        var p = player.play(); if(p && p.catch) p.catch(function(err){ if(me!==run) return; stop(); if(src.onBlocked && err && err.name==="NotAllowedError") src.onBlocked(); });
      }, me); return;
    }
    if(!OK){ stop(); return; }
    usingSyn = true;
    var lines = [], v = voice(); src.els().forEach(function(e){ if(e) lines = lines.concat(textOf(e)); });
    chain(lines.length, function(i, next){
      var u = new SpeechSynthesisUtterance(lines[i]); u.lang = "en-GB"; if(v) u.voice = v; u.rate = .95;
      u.onend = next; u.onerror = function(){ if(me===run) stop(); }; syn.speak(u);
    }, me);
  }
  function bar(at, src, o){
    if(!OK && !recorded(src.clips && src.clips())) return null;
    var d = document.createElement("div"); d.className = "listen-bar";
    var b = document.createElement("button"); b.type = "button"; b.className = "listen-btn"+(o.small?" small":"");
    b.innerHTML = '<span class="ico" aria-hidden="true">🔊 </span><span class="lbl">Listen</span>'; b.setAttribute("aria-pressed","false");
    if(o.aria) b.setAttribute("aria-label", o.aria);
    b.addEventListener("click", function(){ if(btn === b){ if(paused) resume(); else pause(); } else start(src, b); });
    d.appendChild(b);
    var s = document.createElement("button"); s.type = "button"; s.className = "listen-btn stop-btn"+(o.small?" small":""); s.hidden = true;
    s.innerHTML = '<span class="ico" aria-hidden="true">⏹ </span><span class="lbl">Stop</span>';
    s.addEventListener("click", function(){ if(btn === b) stop(); });
    d.appendChild(s);
    if(o.toggle){
      var t = document.createElement("label"); t.className = "read-aloud";
      t.innerHTML = '<input type="checkbox" aria-describedby="autoNote'+(++noteN)+'"'+(autoOn()?" checked":"")+'> Play automatically<span id="autoNote'+noteN+'" class="sr-only"> If you use a screen reader, leave this off so the recording does not talk over it.</span>';
      t.querySelector("input").addEventListener("change", function(e){ state.autoPlay = e.target.checked; saveProgress(); if(e.target.checked) start(src, b); else stop(); });
      d.appendChild(t);
    }
    at.insertAdjacentElement(o.inside ? "beforeend" : "afterend", d);
    return b;
  }
  /* Feedback gets its own small button, and plays by itself when Read aloud is on. */
  /* Nothing plays by itself unless the learner turns "Play automatically" on (it starts off). The device's voice never starts by itself. */
  var noteN=0;
  function autoOn(){ return state.autoPlay === true; }
  function auto(src){ return autoOn() && recorded(src.clips && src.clips()); }
  function feedback(el, clips){
    var src = {els:function(){ return [el]; }, clips:function(){ return clips; }};
    var b = bar(el, src, {small:true, inside:true, aria:"Listen to the feedback"});
    if(b && auto(src)) start({els:function(){ return [el]; }, clips:function(){ return clips; }}, b);
  }
  function pre(){ return STAGE_CLIP_PREFIX(); }
  window.addEventListener("pagehide", stop);
  document.addEventListener("play", function(){ stop(); }, true);
  var current = null;
  return {
    stop: stop,
    onScreen: function(modId, sc){
      var title = document.getElementById("screenTitle"); if(!title) return;
      current = {els:function(){ return [title, document.querySelector(".screen-body")]; }, clips:function(){
        var c = screenClips(modId, sc), n;
        var act = document.querySelector("[data-activity]"), q = document.querySelector(".act-body .q-count");
        if(act && q && (n=q.getAttribute("data-n"))) c = c.concat(pre()+itemClip(act.getAttribute("data-activity"), n-1));
        if(sc.t==="Final check"){ q = document.querySelector("#quizArea .q-count"); n = q && q.getAttribute("data-n"); c = n ? [pre()+"final-"+"ab"[(state.quizForm||0)%2]+"-"+two(n)] : [pre()+(state.quizScore>=PASS_MARK?"final-pass":"final-fail")]; }
        return c;
      }};
      screenBtn = bar(title, current, {toggle:true});
      if(screenBtn && auto(current)) start(current, screenBtn);
    },
    statement: function(id, i, el){
      var src = {els:function(){ return [el]; }, clips:function(){ return [pre()+itemClip(id,i)]; }};
      if(!(i>0 && screenBtn && auto(src))) return;
      start(src, screenBtn);
    },
    tryitFeedback: function(id, i, correct, pro, el, labels){
      var first = labels ? "common-"+(correct?"right-":"notquite-")+slug(pro?labels.yes:labels.no) : "common-"+(correct?"right-":"notquite-")+(pro?"do":"dont");
      feedback(el, [first, pre()+itemClip(id,i)+"-why"]);
    },
    scenarioFeedback: function(id, i, best, el){
      var base = id.slice(0,2)+"-"+slug(document.getElementById("screenTitle").getAttribute("data-t"));
      feedback(el, [best?"common-good-choice":"common-not-best", pre()+base+"-"+"abc"[i]+"-why"].concat(best?[]:["common-try-another"]));
    },
    clipFeedback: feedback,
    /* For activities: a Listen button for feedback, which plays by itself only when asked to (not when a page is redrawn). */
    feedbackBar: function(at, clips, play){
      var src = {els:function(){ return [at.parentNode]; }, clips:function(){ return clips; }};
      var b = bar(at, src, {small:true, inside:true, aria:"Listen to the feedback"});
      if(b && play && auto(src)) start(src, b);
    },
    checkFeedback: function(m, q, correct, el){ feedback(el, correct ? ["common-correct", pre()+m+"-check-"+(q+1)+"-why"] : ["common-try-again"]); },
    quizQuestion: function(){ if(screenBtn && current && auto(current) && current && Object.keys(state.quizAnswers).length) start(current, screenBtn); },
    quizResult: function(){ if(screenBtn && current && auto(current)) start(current, screenBtn); },
    onWizard: function(n){
      stop();
      Array.prototype.forEach.call(document.querySelectorAll("#welcome .listen-bar"), function(x){ x.remove(); });
      var panel = document.getElementById("wiz"+n), at = n===0 ? panel.querySelector(".hero-sub") : panel.querySelector("h2");
      var wsrc = {els:function(){ return n===0 ? [panel.querySelector("h1"), at] : [panel]; },
        clips:function(){ return [["home"],[GOOGLE_MODE?"setup-about-google":"setup-about"],["setup-sector"].concat(have["setup-sector-everyday"]?["setup-sector-everyday"]:[]),["setup-stage"]][n]; }};
      screenBtn = bar(at, wsrc, {toggle:true});
      /* The welcome on screen 1 plays by itself for every learner, once per visit (December 2026).
         Browsers block sound until the learner has tapped the page, so if it's blocked it starts on the
         first mouse click or tap there. Key presses don't start it, so keyboard and screen reader users
         aren't talked over. Every other screen plays only when the learner presses Listen. */
      if(n===0){
        var played = false; try{ played = sessionStorage.getItem("dlWelcomePlayed")==="1"; }catch(e){}
        wsrc.onBlocked = function(){
          var b = screenBtn;
          function go(e){
            if(panel.hidden){ off(); return; }
            if(e.target && e.target.closest && e.target.closest("button,a,input,label,select,textarea,summary")) return;
            off(); if(!btn) start(wsrc, b);
          }
          function off(){ document.removeEventListener("pointerdown", go, true); }
          document.addEventListener("pointerdown", go, true);
        };
        if(screenBtn && !played && recorded(wsrc.clips())){
          /* Only count it as played once sound has really started, not when the browser blocked it. */
          player.addEventListener("playing", function mark(){ player.removeEventListener("playing", mark); try{ sessionStorage.setItem("dlWelcomePlayed","1"); }catch(e){} });
          start(wsrc, screenBtn);
        }
      }
      else if(screenBtn && auto(wsrc)) start(wsrc, screenBtn);
    }
  };
})();
