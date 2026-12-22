# Digital Literacy in the Age of AI

An interactive digital skills course for all City of Wolverhampton College learners, part of the Digital Progression Passport. Learners move up a stage each year, from Entry to Level 4, and get new content each time.

The original outline and student version were created by Tilly. Made into this course by BLT (Business Learning Technology). It works the same way as the [Professionalism Programme](https://github.com/techntel4u/Professionalism-).

## What's ready

Level 1, Level 2, Level 3 Year 1 and Level 3 Year 2 are built and fully narrated. Entry is in preview at `?preview=entry`, waiting for pictures and narration. Level 4 to HND shows as 'Coming soon'. A stage that isn't ready yet can be tried by adding `?preview=` and its id to the address. What each stage covers in each module is planned in `PROGRESSION` in `js/data.js`, and tutors can read it in the tutor guide.

## Sectors

Learners choose one of 15 options. The last, 'Everyday life and work' (id `general`), is for ESOL learners, foundation courses and anyone not sure of their sector. It uses everyday examples (jobs, forms, appointments, bills) at every level, and the screen titles say 'In everyday life' or 'At work' in place of a sector name (`secT()` in `js/data.js`).

## How it works for learners

Learners give their name, choose a sector (there are 14) and a stage, then work through seven modules and a final check. Level 1 takes about 2 hours, spread over several sessions.

Each module has about 20 short screens with one idea each. There are activities with feedback, a review, two quick-check questions and a practical task called 'Do it for real'. Learners have to do the task and write a short record of it before the module counts as complete.

The final check has 14 questions and the pass mark is 10. Anyone who doesn't pass gets a different set of questions next time. The certificate prints with their self-ratings and task records, so tutors can keep it as evidence.

Every screen has a Listen button. Until the narration is recorded, it uses the voice built into the learner's device.

## What it is and isn't

This is a college programme. It uses the DfE Essential digital skills standards (December 2026) as a guide to level. It isn't an Essential Digital Skills qualification, and it doesn't cover every statement in the standards.

## Before learners use it

1. Read `tutor.html`. The top lists what tutors need to have ready, such as the college's AI rules and the safeguarding contact.
2. If the AI rules are online, put the link in `aiPolicyUrl` in `js/config.js`.
3. Check the JCQ guidance on AI at the start of each year and update Module 2 if it has changed.
4. Switch on Google sign-in: create an OAuth client ID in Google Cloud Console (consent screen Internal, type Web application, authorised origin `https://techntel4u.github.io`). Put the Client ID and the students' email domain in `googleClientId` and `allowedDomain` in `js/config.js`. The same client ID can be used for the Professionalism Programme.
5. Switch on the completion record: paste `apps-script/Code.gs` into the Google Sheet "Digital Literacy in the Age of AI completions" (Extensions, Apps Script), deploy it as a Web app (Execute as Me, access Anyone) and put the `/exec` address in `credentialEndpoint`. The steps are in `apps-script/README.md`.

The tutor guide has all the answers in it. It isn't linked from the course, but anyone with the address can open it.

## Settings

Everything is in `js/config.js`.

- `platform` is "google" or "microsoft". It changes the instructions in the practical tasks between Google Drive and OneDrive.
- `googleClientId` and `allowedDomain` switch on college sign-in. Until then, learners type their name.
- `credentialEndpoint` switches on certificate checking. See `apps-script/README.md`.

## Files

```
index.html          the course
tutor.html          the tutor guide
verify.html         the certificate checking page
js/config.js        settings
js/data.js          sectors, stages, module names, the progression plan
js/stage-l1.js      all the Level 1 content: screens, activities, tasks and questions
js/app.js           the course player
js/narration.js     which recorded clip plays on which screen
js/audio.js         the Listen buttons
js/badge.js         the digital badge
js/tutor.js         builds the tutor guide from the course content
```

To add a stage, copy `js/stage-l1.js` to a new file, change the content and the stage id, load it in `index.html` and `tutor.html`, and set `ready:true` for that stage in `js/data.js`.

## Writing a new stage

Learners can join the college at any stage, so never assume they did the stage before.

- Don't write "last year you learned..." or "this year you'll...". Start the intro with what a good start looks like, then say why this module matters, for example "Checking a single post is a good start. Sometimes good sources disagree, and numbers and charts can mislead without telling a lie."
- Don't repeat the learning outcome in the intro. The intro screen shows the outcome straight after it, and the narration reads both.
- Make every wrong answer in a check something a learner might really pick. If an option can be ruled out by common sense, the question doesn't test anything.
- From Level 2 up, each stage opens with a five-question starting check on the stage before. Anyone who gets two or more wrong does a short recap, and each module the learner got wrong opens with a catch-up screen. Every module's first screen also has a "Need a reminder?" link. These cover the gap, so the new stage's own screens don't need to repeat earlier content.
- Keep the house style: plain British English, short sentences, no dashes or curly quotes.
- Any change to words that have a recording means the clip needs recording again. Take its name out of `NARRATION_FILES` until the new clip arrives, so the device's voice reads the new words.

## Adding narration

Put the MP3s in `assets/audio/narration/` and add their names, without `.mp3`, to `NARRATION_FILES` in `js/narration.js`. A screen uses its recordings once all of its clips are listed. The nine `common-` clips there now came from the Professionalism Programme. Add their names at the same time as the rest, so learners don't hear two different voices.

## Publishing

In the repo, go to Settings, then Pages. Choose 'Deploy from a branch', pick `main` and `/ (root)`, and save. The course will be at https://techntel4u.github.io/digital-literacy-ai/.

## Credits

SIFT was created by Mike Caulfield. Illustrations and the two listening activities come from Tilly's version.
