"use strict";
/* ================= LISTEN BUTTONS =================
   Reads the words on the screen with the device's own voice (UK English where there is one).
   Read aloud (on/off) is remembered: when it's on, each new screen is read out by itself.
   Recorded narration can replace this later without changing the rest of the course. */
var Narr = (function(){
  var syn = window.speechSynthesis, OK = !!(syn && window.SpeechSynthesisUtterance);
  var btn = null, run = 0;
  function voice(){
    var v = syn.getVoices();
    return v.filter(function(x){ return /en[-_]GB/i.test(x.lang); })[0] || v.filter(function(x){ return /^en/i.test(x.lang); })[0] || null;
  }
  function label(b, on){ if(!b) return; b.querySelector(".ico").textContent = on ? "⏹ " : "🔊 "; b.querySelector(".lbl").textContent = on ? "Stop" : "Listen"; b.setAttribute("aria-pressed", on ? "true" : "false"); }
  function stop(){ run++; if(OK) syn.cancel(); label(btn, false); btn = null; }
  /* The words to read: each block on its own, without buttons, players or hidden text. */
  function textOf(el){
    var c = el.cloneNode(true), out = [];
    Array.prototype.forEach.call(c.querySelectorAll(".listen-bar,textarea,audio,details,.inner-next,.rate-btns,.letter,.sr,input,[hidden],[aria-hidden=true]"), function(n){ n.remove(); });
    Array.prototype.forEach.call(c.querySelectorAll("p,li,h2,h3,h4,b,dt,dd,td,th,button,div,figcaption,span"), function(n){ n.appendChild(document.createTextNode("\n")); });
    (c.textContent||"").split(/\n+/).forEach(function(l){ l = l.trim(); if(l) (l.match(/[^.!?]+[.!?]*['")]*\s*/g)||[l]).forEach(function(x){ if(x.trim()) out.push(x.trim()); }); });
    return out;
  }
  function speak(els, b){
    stop(); var lines = [], me = run, v = voice();
    els.forEach(function(e){ if(e) lines = lines.concat(textOf(e)); });
    if(!lines.length) return;
    btn = b; label(b, true);
    (function next(i){
      if(me !== run) return;
      if(i >= lines.length){ stop(); return; }
      var u = new SpeechSynthesisUtterance(lines[i]); u.lang = "en-GB"; if(v) u.voice = v; u.rate = .95;
      u.onend = function(){ next(i+1); }; u.onerror = function(){ if(me===run) stop(); };
      syn.speak(u);
    })(0);
  }
  function bar(after, getEls, toggle){
    if(!OK) return null;
    var d = document.createElement("div"); d.className = "listen-bar";
    var b = document.createElement("button"); b.type = "button"; b.className = "listen-btn";
    b.innerHTML = '<span class="ico" aria-hidden="true">🔊 </span><span class="lbl">Listen</span>'; b.setAttribute("aria-pressed","false");
    b.addEventListener("click", function(){ if(btn === b) stop(); else speak(getEls(), b); });
    d.appendChild(b);
    if(toggle){
      var t = document.createElement("label"); t.className = "read-aloud";
      t.innerHTML = '<input type="checkbox"'+(state.readAloud?" checked":"")+'> Read aloud';
      t.querySelector("input").addEventListener("change", function(e){ state.readAloud = e.target.checked; saveProgress(); if(e.target.checked) speak(getEls(), b); else stop(); });
      d.appendChild(t);
    }
    after.insertAdjacentElement("afterend", d);
    return b;
  }
  var screenBtn = null;
  function reread(el){ if(OK && state.readAloud && el) speak([el], screenBtn); }
  window.addEventListener("pagehide", stop);
  document.addEventListener("play", function(){ stop(); }, true);
  return {
    stop: stop,
    onScreen: function(modId, sc){
      var title = document.getElementById("screenTitle"); if(!title) return;
      var els = function(){ return [title, document.querySelector(".screen-body")]; };
      screenBtn = bar(title, els, true);
      if(screenBtn && state.readAloud) speak(els(), screenBtn);
    },
    statement: function(id, i, el){ if(i>0) reread(el); },
    tryitFeedback: function(id, i, c, p, el){ reread(el); },
    scenarioFeedback: function(id, i, b, el){ reread(el); },
    checkFeedback: function(m, q, c, el){ reread(el); },
    quizQuestion: function(f, q, el){ if(q>0) reread(el.parentElement); },
    quizResult: function(p, el){ reread(el); },
    onWizard: function(n){
      stop();
      Array.prototype.forEach.call(document.querySelectorAll("#welcome .listen-bar"), function(x){ x.remove(); });
      if(n===0) return;
      var panel = document.getElementById("wiz"+n), h = panel.querySelector("h2");
      screenBtn = bar(h, function(){ return [panel]; }, true);
    }
  };
})();
