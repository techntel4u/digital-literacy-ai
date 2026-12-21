"use strict";
/* ================= RECORDED NARRATION =================
   Clips go in assets/audio/narration/<name>.mp3. Add each name to NARRATION_FILES to switch it on.
   A screen plays its recordings when all of them are listed. Otherwise the device's own voice reads it. */
var NARRATION_FILES = [
  /* Feedback, shared with the Professionalism Programme where they match */
  "common-correct","common-good-choice","common-not-best","common-notquite-check-it-first",
  "common-notquite-do","common-notquite-dont","common-notquite-false","common-notquite-good-place-to-start",
  "common-notquite-true","common-right-check-it-first","common-right-do","common-right-dont",
  "common-right-false","common-right-good-place-to-start","common-right-true","common-try-again",
  "common-try-another",
  /* Start and finish, Modules 1 to 7 and the final check */
  "final-a-01","final-a-02","final-a-03","final-a-04","final-a-05","final-a-06","final-a-07","final-a-08",
  "final-a-09","final-a-10","final-a-11","final-a-12","final-a-13","final-a-14","final-b-01","final-b-02",
  "final-b-03","final-b-04","final-b-05","final-b-06","final-b-07","final-b-08","final-b-09","final-b-10",
  "final-b-11","final-b-12","final-b-13","final-b-14","final-cert-not-ready","final-cert-ready",
  "final-commitments","final-fail","final-intro","final-pass","final-rate-again","home","m1-check-1",
  "m1-check-1-why","m1-check-2","m1-check-2-why","m1-complete","m1-extra","m1-how-a-chatbot-answers-you",
  "m1-intro","m1-it-can-be-out-of-date","m1-it-can-be-unfair","m1-it-makes-things-up","m1-key-words",
  "m1-rate-yourself","m1-review","m1-sounding-right-is-easy","m1-sounding-right-is-easy-picture","m1-task",
  "m1-try-it-good-use-of-ai","m1-uses-01","m1-uses-01-why","m1-uses-02","m1-uses-02-why","m1-uses-03",
  "m1-uses-03-why","m1-uses-04","m1-uses-04-why","m1-uses-05","m1-uses-05-why","m1-warm-01","m1-warm-01-why",
  "m1-warm-02","m1-warm-02-why","m1-warm-03","m1-warm-03-why","m1-warm-04","m1-warm-04-why","m1-warm-05",
  "m1-warm-05-why","m1-warm-up-true-or-false","m1-where-you-meet-ai","m1-whos-responsible",
  "m1-your-call-the-missing-book","m1-your-call-the-missing-book-a-why","m1-your-call-the-missing-book-b-why",
  "m1-your-call-the-missing-book-c-why","m2-check-1","m2-check-1-why","m2-check-2","m2-check-2-why",
  "m2-check-before-you-use-it","m2-complete","m2-do-01","m2-do-01-why","m2-do-02","m2-do-02-why","m2-do-03",
  "m2-do-03-why","m2-do-04","m2-do-04-why","m2-do-05","m2-do-05-why","m2-do-06","m2-do-06-why","m2-extra",
  "m2-green-amber-or-red","m2-if-ai-is-allowed-say-so","m2-intro","m2-keep-people-out-of-it-a",
  "m2-keep-people-out-of-it-b","m2-key-words","m2-listen-mayas-deadline","m2-review","m2-task",
  "m2-the-main-rule","m2-try-it-honest-or-not","m2-what-can-happen","m2-what-it-looks-like",
  "m2-who-makes-these-rules","m2-your-call-it-was-only-the-plan","m2-your-call-it-was-only-the-plan-a-why",
  "m2-your-call-it-was-only-the-plan-b-why","m2-your-call-it-was-only-the-plan-c-why",
  "m3-before-you-believe-it","m3-before-you-believe-it-picture","m3-check-1","m3-check-1-why","m3-check-2",
  "m3-check-2-why","m3-complete","m3-extra","m3-find-better-coverage","m3-intro","m3-investigate-the-source",
  "m3-key-words","m3-listen-sift-in-action","m3-pictures-and-video","m3-review","m3-search-better","m3-sift",
  "m3-src-01","m3-src-01-why","m3-src-02","m3-src-02-why","m3-src-03","m3-src-03-why","m3-src-04",
  "m3-src-04-why","m3-src-05","m3-src-05-why","m3-stop","m3-task","m3-trace-it-back",
  "m3-try-it-which-would-you-trust","m3-what-about-ai-detectors","m3-your-call-a-claim-in-your-sector-a-why",
  "m3-your-call-a-claim-in-your-sector-b-why","m3-your-call-a-claim-in-your-sector-c-why","m4-check-1",
  "m4-check-1-why","m4-check-2","m4-check-2-why","m4-complete","m4-do-01","m4-do-01-why","m4-do-02",
  "m4-do-02-why","m4-do-03","m4-do-03-why","m4-do-04","m4-do-04-why","m4-do-05","m4-do-05-why","m4-do-06",
  "m4-do-06-why","m4-extra","m4-get-it-back","m4-in-your-sector","m4-intro","m4-keep-it-in-the-cloud",
  "m4-key-words","m4-learn-something-new","m4-make-it-work-for-you","m4-name-it-clearly","m4-review",
  "m4-say-yes-to-updates","m4-task","m4-try-it-good-habit","m4-use-folders","m4-when-something-breaks",
  "m4-which-would-you-find-in-a-hurry","m4-your-call-ten-minutes-to-go",
  "m4-your-call-ten-minutes-to-go-a-why","m4-your-call-ten-minutes-to-go-b-why",
  "m4-your-call-ten-minutes-to-go-c-why","m5-check-1","m5-check-1-why","m5-check-2","m5-check-2-why",
  "m5-complete","m5-do-01","m5-do-01-why","m5-do-02","m5-do-02-why","m5-do-03","m5-do-03-why","m5-do-04",
  "m5-do-04-why","m5-do-05","m5-do-05-why","m5-extra","m5-finding-pictures-you-can-use","m5-in-your-sector",
  "m5-intro","m5-key-words","m5-let-a-spreadsheet-do-the-maths","m5-make-it-work-for-everyone","m5-review",
  "m5-start-with-your-reader","m5-task","m5-try-it-can-everyone-use-it","m5-use-headings-and-lists",
  "m5-use-pictures-that-help","m5-what-about-ai-pictures","m5-when-to-use-a-chart","m5-which-would-you-read",
  "m5-your-call-the-perfect-photo","m5-your-call-the-perfect-photo-a-why",
  "m5-your-call-the-perfect-photo-b-why","m5-your-call-the-perfect-photo-c-why","m5-your-call-the-total",
  "m5-your-call-the-total-a-why","m5-your-call-the-total-b-why","m5-your-call-the-total-c-why",
  "m6-can-comment","m6-can-edit","m6-can-view","m6-check-1","m6-check-1-why","m6-check-2","m6-check-2-why",
  "m6-complete","m6-deleted-doesnt-mean-gone","m6-do-01","m6-do-01-why","m6-do-02","m6-do-02-why","m6-do-03",
  "m6-do-03-why","m6-do-04","m6-do-04-why","m6-do-05","m6-do-05-why","m6-extra","m6-intro",
  "m6-joining-a-video-call","m6-keep-peoples-details-out-a","m6-keep-peoples-details-out-b","m6-key-words",
  "m6-make-it-a-good-one","m6-pick-the-right-channel","m6-review","m6-task","m6-try-it-would-you-do-this",
  "m6-working-on-it-together","m6-your-call-anyone-with-the-link","m6-your-call-anyone-with-the-link-a-why",
  "m6-your-call-anyone-with-the-link-b-why","m6-your-call-anyone-with-the-link-c-why",
  "m6-your-call-something-private","m6-your-call-something-private-a-why",
  "m6-your-call-something-private-b-why","m6-your-call-something-private-c-why","m6-your-digital-footprint",
  "m6-your-digital-footprint-picture","m7-at-work-a","m7-at-work-b","m7-before-you-buy","m7-check-1",
  "m7-check-1-why","m7-check-2","m7-check-2-why","m7-complete","m7-do-01","m7-do-01-why","m7-do-02",
  "m7-do-02-why","m7-do-03","m7-do-03-why","m7-do-04","m7-do-04-why","m7-do-05","m7-do-05-why","m7-extra",
  "m7-free-trials-and-small-print","m7-if-something-upsets-you","m7-if-youve-lost-money","m7-intro",
  "m7-key-words","m7-log-in-more-safely","m7-look-after-yourself","m7-report-it","m7-review","m7-task",
  "m7-try-it-safe-or-not","m7-whats-wrong-with-this-message","m7-who-can-see-you",
  "m7-your-call-half-price-trainers","m7-your-call-half-price-trainers-a-why",
  "m7-your-call-half-price-trainers-b-why","m7-your-call-half-price-trainers-c-why",
  "m7-your-call-the-bank-message","m7-your-call-the-bank-message-a-why","m7-your-call-the-bank-message-b-why",
  "m7-your-call-the-bank-message-c-why","setup-about","setup-about-google","setup-sector","setup-stage",
  /* Sector clips, four for each of the 14 sectors */
  "sector-aislip-business","sector-aislip-childcare","sector-aislip-construction","sector-aislip-creative",
  "sector-aislip-digital","sector-aislip-education","sector-aislip-engineering","sector-aislip-hairbeauty",
  "sector-aislip-health","sector-aislip-hospitality","sector-aislip-science","sector-aislip-sport",
  "sector-aislip-travel","sector-aislip-uniformed","sector-claim-business","sector-claim-childcare",
  "sector-claim-construction","sector-claim-creative","sector-claim-digital","sector-claim-education",
  "sector-claim-engineering","sector-claim-hairbeauty","sector-claim-health","sector-claim-hospitality",
  "sector-claim-science","sector-claim-sport","sector-claim-travel","sector-claim-uniformed",
  "sector-data-business","sector-data-childcare","sector-data-construction","sector-data-creative",
  "sector-data-digital","sector-data-education","sector-data-engineering","sector-data-hairbeauty",
  "sector-data-health","sector-data-hospitality","sector-data-science","sector-data-sport",
  "sector-data-travel","sector-data-uniformed","sector-job-business","sector-job-childcare",
  "sector-job-construction","sector-job-creative","sector-job-digital","sector-job-education",
  "sector-job-engineering","sector-job-hairbeauty","sector-job-health","sector-job-hospitality",
  "sector-job-science","sector-job-sport","sector-job-travel","sector-job-uniformed",
  /* Level 1 picture descriptions, and Level 2 batch 1: start, finish and Module 1 */
  "l2-final-cert-not-ready","l2-final-cert-ready","l2-final-commitments","l2-final-fail",
  "l2-final-intro","l2-final-pass","l2-final-rate-again","l2-m1-ai-in-the-apps-you-already-use",
  "l2-m1-ask-for-sources","l2-m1-catch-up-from-level-1","l2-m1-check-1","l2-m1-check-1-why",
  "l2-m1-check-2","l2-m1-check-2-why","l2-m1-compare-two-answers","l2-m1-complete",
  "l2-m1-extra","l2-m1-intro","l2-m1-key-words","l2-m1-not-all-ai-tools-are-the-same",
  "l2-m1-prompt-01","l2-m1-prompt-01-why","l2-m1-prompt-02","l2-m1-prompt-02-why",
  "l2-m1-prompt-03","l2-m1-prompt-03-why","l2-m1-prompt-04","l2-m1-prompt-04-why",
  "l2-m1-prompt-05","l2-m1-prompt-05-why","l2-m1-rate-yourself","l2-m1-review",
  "l2-m1-say-how-you-want-it","l2-m1-say-what-you-need","l2-m1-say-who-you-are","l2-m1-task",
  "l2-m1-try-it-clear-or-needs-more","l2-m1-warm-01","l2-m1-warm-01-why","l2-m1-warm-02",
  "l2-m1-warm-02-why","l2-m1-warm-03","l2-m1-warm-03-why","l2-m1-warm-04",
  "l2-m1-warm-04-why","l2-m1-warm-05","l2-m1-warm-05-why","l2-m1-warm-up-true-or-false",
  "l2-m1-what-happens-to-what-you-type","l2-m1-why-answers-differ","l2-m1-you-decide","l2-m1-your-call-two-answers",
  "l2-m1-your-call-two-answers-a-why","l2-m1-your-call-two-answers-b-why","l2-m1-your-call-two-answers-c-why","l2-start-intro",
  "l2-start-pass","l2-start-recap","l2-start-retry","m1-whos-responsible-picture",
  "m2-green-amber-or-red-picture","m2-what-it-looks-like-picture","m3-pictures-and-video-picture","m4-keep-it-in-the-cloud-picture",
  "m4-when-something-breaks-picture","m5-start-with-your-reader-picture","m5-when-to-use-a-chart-picture","m6-joining-a-video-call-picture",
  "m7-look-after-yourself-picture","m7-whats-wrong-with-this-message-picture",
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
  if(sc.clips) return sc.clips();
  var pre = STAGE_CLIP_PREFIX(), t = sc.t, bySector = (stageSectorClips()[mod])||{};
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
/* Each stage has its own sector clips. Level 1 uses SECTOR_CLIPS; later stages define SECTOR_CLIPS_<STAGE> in their own file. */
function stageSectorClips(){ if(!state.level || state.level==="l1") return SECTOR_CLIPS; var v = window["SECTOR_CLIPS_"+state.level.toUpperCase()]; return v || {}; }
/* Level 1 clips have no prefix. Later stages get their own, for example l2-m1-intro. */
function STAGE_CLIP_PREFIX(){ return state.level && state.level!=="l1" ? state.level+"-" : ""; }
