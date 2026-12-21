"use strict";
/* ================= RECORDED NARRATION =================
   Clips go in assets/audio/narration/<name>.mp3. Add each name to NARRATION_FILES to switch it on.
   A screen plays its recordings when all of them are listed. Otherwise the device's own voice reads it. */
var NARRATION_FILES = [
  /* Shared with the Professionalism Programme */
  "common-correct","common-good-choice","common-not-best","common-notquite-do","common-notquite-dont",
  "common-right-do","common-right-dont","common-try-again","common-try-another",
  /* Batch 1 from Tilly, 21 December 2026: Start and finish, Module 1 */
  "home","m1-check-1","m1-check-1-why","m1-check-2","m1-check-2-why","m1-complete","m1-extra",
  "m1-how-a-chatbot-answers-you","m1-intro","m1-it-can-be-out-of-date","m1-it-can-be-unfair",
  "m1-it-makes-things-up","m1-key-words","m1-rate-yourself","m1-review","m1-sounding-right-is-easy","m1-task",
  "m1-try-it-good-use-of-ai","m1-uses-01","m1-uses-01-why","m1-uses-02","m1-uses-02-why","m1-uses-03",
  "m1-uses-03-why","m1-uses-04","m1-uses-04-why","m1-uses-05","m1-uses-05-why","m1-warm-01","m1-warm-01-why",
  "m1-warm-02","m1-warm-02-why","m1-warm-03","m1-warm-03-why","m1-warm-04","m1-warm-04-why","m1-warm-05",
  "m1-warm-05-why","m1-warm-up-true-or-false","m1-where-you-meet-ai","m1-whos-responsible",
  "m1-your-call-the-missing-book","m1-your-call-the-missing-book-a-why","m1-your-call-the-missing-book-b-why",
  "m1-your-call-the-missing-book-c-why","setup-about","setup-about-google","setup-sector","setup-stage"
];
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
  /* A screen with a picture can have a description in the second voice. It plays after the screen once it's recorded. */
  var c = pre+mod+"-"+slug(t);
  return NARRATION_FILES.indexOf(c+"-picture")>=0 ? [c, c+"-picture"] : [c];
}
/* Level 1 clips have no prefix. Later stages get their own, for example l2-m1-intro. */
function STAGE_CLIP_PREFIX(){ return state.level && state.level!=="l1" ? state.level+"-" : ""; }
