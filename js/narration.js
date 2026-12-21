"use strict";
/* ================= RECORDED NARRATION =================
   Clips go in assets/audio/narration/<name>.mp3. Add each name to NARRATION_FILES to switch it on.
   A screen plays its recordings when all of them are listed. Otherwise the device's own voice reads it. */
var NARRATION_FILES = [];
var NARRATION_BASE = "assets/audio/narration/";
/* Screens where some words depend on the learner's sector. @ becomes the sector id. */
var SECTOR_CLIPS = {
  m1:{"In ":["sector-aislip-@"]},
  m2:{"Keep people out of it":["m2-keep-people-out-of-it-a","sector-data-@","m2-keep-people-out-of-it-b"]},
  m3:{"Your call: a claim in your sector":["sector-claim-@"]},
  m4:{"In ":["m4-in-your-sector","sector-job-@"]},
  m5:{"In ":["m5-in-your-sector","sector-job-@"]},
  m6:{"Keep people's details out":["m6-keep-peoples-details-out-a","sector-data-@","m6-keep-peoples-details-out-b"]},
  m7:{"At work in ":["m7-at-work-a","sector-data-@","m7-at-work-b"]}
};
function slug(t){ return t.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function two(n){ return ("0"+n).slice(-2); }
/* m1warm, 0 -> m1-warm-01 */
function itemClip(actId, i){ return actId.slice(0,2)+"-"+actId.slice(2)+"-"+two(i+1); }
function screenClips(mod, sc){
  var pre = STAGE_CLIP_PREFIX(), t = sc.t, bySector = SECTOR_CLIPS[mod]||{};
  for(var k in bySector){ if(t===k || (/ $/.test(k) && t===k+sector().label)) return bySector[k].map(function(c){ c=c.replace("@",state.sector); return c.indexOf("sector-")===0 ? c : pre+c; }); }
  if(mod==="final"){
    if(t==="The final check") return [pre+"final-intro"];
    if(t==="Rate yourself again") return [pre+"final-rate-again"];
    if(t==="Choose three commitments") return [pre+"final-commitments"];
    if(t==="Your certificate") return [pre+(state.done.final?"final-cert-ready":"final-cert-not-ready")];
    return [];
  }
  var m = MODULES.filter(function(x){return x.id===mod;})[0];
  if(t===m.title) return [pre+mod+"-intro"];
  if(t==="Key words") return [pre+mod+"-key-words"];
  if(t==="What you've learned") return [pre+mod+"-review"];
  if(t==="Check your learning") return [pre+mod+"-check-"+/Question (\d)/.exec(sc.html)[1]];
  if(t==="Do it for real") return [pre+mod+"-task"];
  if(t.indexOf("Want a bit more")===0) return [pre+mod+"-extra"];
  if(sc.done) return missingFor(mod).length ? [] : [pre+mod+"-complete"];
  return [pre+mod+"-"+slug(t)];
}
/* Level 1 clips have no prefix. Later stages get their own, for example l2-m1-intro. */
function STAGE_CLIP_PREFIX(){ return state.level && state.level!=="l1" ? state.level+"-" : ""; }
