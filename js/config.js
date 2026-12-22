"use strict";
/* Course settings.
   googleClientId: the OAuth client ID (type "Web application") from Google Cloud Console,
                   with https://techntel4u.github.io added as an authorised JavaScript origin.
   allowedDomain:  the college's Google Workspace domains, without the @. Separate several with commas.
   signIn:         "test" means sign-in only appears when the address ends ?signin=test, so it can be tried
                   before learners see it. Change it to "on" when it works.
   While googleClientId is empty, the course asks for the learner's name instead of signing in. */
var COURSE_CONFIG = {
  googleClientId: "110867537581-3g7097qtvu5dudb68eo5ufnbpsr0892p.apps.googleusercontent.com",
  allowedDomain: "students.wolvcoll.ac.uk, wolvcoll.ac.uk",
  signIn: "test",
  /* Which apps students use: "google" (Google Drive and Docs) or "microsoft" (OneDrive and Word).
     Changing this one word updates the instructions in every practical task. */
  platform: "google",
  /* Link to the college's AI rules for students. While empty, learners are told to ask their tutor. */
  aiPolicyUrl: "https://sites.google.com/wolvcoll.ac.uk/artifical-intelligence-ai-hub/artifical-intelligence",
  /* Completion record and badge checking (see apps-script/README.md). */
  credentialEndpoint: "https://script.google.com/a/macros/wolvcoll.ac.uk/s/AKfycbwIpQKB6k-YK4u-yj54L1ltAOk-62Tc1_rtNjWAoyDjzvOY-S7M-j2aKXBnfM6KmjLw/exec",
  linkedinOrgId: "",
  siteUrl: "https://techntel4u.github.io/digital-literacy-ai/"
};
var PLATFORMS = {
  google: {drive:"Google Drive", doc:"Google Doc", sheet:"Google Sheets",
    rename:"Right-click the file and choose Rename. On a phone, tap the three dots next to it.",
    versions:"Open a document on a computer, then choose File, Version history, See version history.",
    bin:"Deleted files stay in the Bin for 30 days.",
    heading:"Click on your title. In the box that says 'Normal text', choose Heading 1.",
    alt:"Right-click a picture and choose Alt text. Write one sentence that says what it shows.",
    share:"Open the file and choose Share. Look at the list of people, then at 'General access'.",
    restrict:"If it says 'Anyone with the link', change it to 'Restricted' unless you have a good reason."},
  microsoft: {drive:"OneDrive", doc:"Word document", sheet:"Excel",
    rename:"Right-click the file and choose Rename. On a phone, tap the three dots next to it.",
    versions:"Find the file in OneDrive on the web, right-click it and choose Version history.",
    bin:"Deleted files go to the Recycle bin, and you can restore them from there for a while.",
    heading:"Click on your title. On the Home tab, open Styles and choose Heading 1.",
    alt:"Right-click a picture and choose the Alt Text option. Write one sentence that says what it shows.",
    share:"Open the file and choose Share, then open the settings for the link.",
    restrict:"If it says 'Anyone with the link', change it to people you choose unless you have a good reason."}
};
function P(){ return PLATFORMS[COURSE_CONFIG.platform] || PLATFORMS.google; }
