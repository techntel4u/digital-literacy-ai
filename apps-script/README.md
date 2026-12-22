# Switching on certificate checking

Learners get a credential ID (for example `CWC-DL-7K3F9Q`) when they finish the course. It's printed on the
certificate and the digital badge. To let employers check an ID, the course saves each completion to a Google Sheet,
and `verify.html` asks the sheet whether an ID is genuine.

This takes about 10 minutes and only needs doing once.

## 1. Add the script to the sheet

1. Open the Google Sheet **Course completions** in your college Google Drive. Digital Literacy in the Age of AI and the
   Professionalism Programme share this one sheet and one Web app URL. Each row says which course it is and which
   academic year (1 August to 31 July) it was recorded in.
2. Go to **Extensions > Apps Script**.
3. Delete anything in the editor, paste in everything from `Code.gs` in this folder, and click **Save**.

## 2. Publish it as a web app

1. Click **Deploy > New deployment**.
2. Next to "Select type", click the cog and choose **Web app**.
3. Set **Execute as** to **Me**, and **Who has access** to **Anyone within City of Wolverhampton College**.
   The courses talk to the script through a hidden frame, so it works for anyone signed in to a college Google account.
   Each learner's progress is saved as they go, and their certificate is saved as soon as it's ready. If a browser
   blocks this, learners see a "Save to my college record" button instead, which opens the script in a new tab. To prove a certificate to an employer, the learner
   opens their check link while signed in. The Email column is the account Google says is signed in.
4. Click **Deploy**, allow the permissions Google asks for, and copy the **Web app URL**. It ends in `/exec`.


## 3. Tell the course about it

Paste the Web app URL into `js/config.js` as `credentialEndpoint`, for example:

```js
credentialEndpoint: "https://script.google.com/macros/s/AKfy.../exec",
```

Optional: add the college LinkedIn Page number as `linkedinOrgId`, so LinkedIn shows the college logo next to the
certificate. Marketing can find it in the Page's admin view (it's the number in the admin page address).

## Managing records

- The **Progress** tab (made automatically, at the end) keeps each learner's progress, so they can carry on from any
  computer. One row per learner, course and stage. The script only ever sends a learner their own rows. You can
  delete rows at the end of the academic year; learners keep what's in their own browser.

- Each completion adds one row to the first tab, including email and person code for tracking.
  From Level 2 up, the row also shows the starting check: each attempt's score (for example "3/5, then 5/5"),
  which modules opened with a catch-up screen, and how many recaps the learner did. "Skipped" means they had
  already finished the stage before on the same account.
  The checking page never shows those.
- For the Professionalism Programme, the last three columns show the CORE commitments the learner chose, each starting with
  its CORE skill. If they change their choices and press "Save again", their row is updated. Blank for this course.
- After changing `Code.gs`, go to **Deploy > Manage deployments**, click the pencil, choose **New version**, then **Deploy**.
  This keeps the same Web app URL.
- To withdraw a certificate, change its **Status** from `Valid` to `Revoked`.
- Learners who finished before checking was switched on are saved the next time they open their certificate.
- The sheet holds personal data about learners, some under 18. Keep it shared only with staff who need it,
  and follow the college's data retention policy.
