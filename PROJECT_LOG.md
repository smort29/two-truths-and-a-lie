# Project Log: Two Truths and a Lie

**Date:** December 10, 2026

## My notes

**What Claude built:**
Claude programmed a "Two Truths and a Lie" game for me, in which the user gives three inputs then passes the device to their friend to guess the lie. It used an HTML, java script, and CSS file to do so.

**Two things I learned:**
1. The Fisher-Yates shuffle effectively randomizes three or more options
2. To code for multiple different screens using html, you store them as "sections" with the attribute "hidden"

**The change I made myself:**
I changed the font family from the generic system ui font to a fancier, more aesthetic Georgia font, adding different ranked preferential fonts and making sure the buttons inherited the font family.

---

## Summary of how Claude responded to my requests

| # | My request | How Claude responded |
|---|---|---|
| 1 | Interview me about the app, one question at a time, and narrow it down to three must-have features. No code. | Asked six questions, one at a time: who it's for, what happens after a round, how the hand-off works, how the lie is marked and shuffled, and which extras I wanted. Suggested a shuffle so the lie isn't always last. Proposed three must-haves (enter and shuffle, cover screen, guess and reveal) plus a "later" list, and I agreed to it. |
| 2 | Write `plan.md` with Goal, Who it is for, Must-haves, Nice-to-haves and Out of scope. | Wrote the file. Out of scope hadn't been discussed, so Claude filled it in from my answers and asked me to confirm it. |
| 3 | Write `ROADMAP.md` with 3 to 4 testable milestones. | Wrote four milestones, each ending with a browser test. Pointed out that it had added one item we hadn't discussed (blocking empty boxes). |
| 4 | Build Milestone 1. | Built `index.html` and `script.js`: three boxes, Submit, then click a statement to see Correct or Wrong. Tested it in a headless browser, checked it off, gave test steps and stopped. |
| 5 | Explain `index.html` and `script.js` line by line. | Gave a table for the HTML and a section-by-section walkthrough of the JavaScript. |
| 6 | Build Milestone 2. | Added the Fisher-Yates shuffle, plus the cover screen with a Ready button. Tested 30 rounds to confirm the lie moves around and stays hidden on the cover screen. |
| 7 | Build Milestone 3. | The reveal now names the lie and marks its button, the guess buttons lock after one guess, and a Play again button resets everything. Tested two rounds in a row for leftovers. |
| 8 | Build Milestone 4. | Added the empty-box check (spaces-only counts as empty) and a `style.css` file. Renamed a confusing duplicate variable. Took screenshots to check the look. Left "play with a friend" unticked, because only I could test that. |
| 9 | Explain `style.css` line by line. | Explained how CSS rules work, then went through every block, including why `[hidden]` needs `!important`. |
| 10 | Check off the last box. | Ticked it and reminded me to save copies of the files, since the cloud session is temporary. |
| 11 | Quiz me with four questions. | Asked four questions covering HTML, JavaScript, CSS and the shuffle logic. I got 4 out of 4, and Claude added a detail to each answer. |
| 12 | Tell me how to change the font, without doing it. | Pointed to the `font-family` line and explained fallback lists, quotes, and the `inherit` fix for buttons and text boxes. Mentioned Google Fonts as an option. Made no changes. |
| 13 | Generate this project log. | Wrote this file. |

**Overall pattern:** Claude asked before building, did only what each request covered, tested its own work before checking anything off, told me about anything it added or changed that I hadn't asked for, and explained things when asked instead of doing them for me.

---

## Chat transcript

_My messages are copied word for word. Claude's replies are shortened, especially the long line-by-line explanations._

**Me:** I want to build a small, simple web app that runs in a browser, using only HTML, CSS, and JavaScript. My idea: A two truths and a lie app in which one person inputs their two truths and a lie into text boxes, then the real answer is hidden for a second when they pass the device to the other person, and is revealed when they submit their guess. Before writing any code, interview me about what I want. Focus on the goal of the app and must have features vs optional features. Ask ONE question at a time. Ask follow up questions as needed. Help me narrow down to three must have features for a first product. Do not write any code yet.

**Claude:** Question 1: Who will use this app, and where? (Friends at a party, a teacher's class, family, or just you and one friend.)

**Me:** Just myself and a friend

**Claude:** Question 2: What should happen after one round: just the reveal, swap turns, or keep score?

**Me:** A reveal, and the option to play again

**Claude:** Question 3: How should the hand-off work: shuffle only, a cover screen, a timed pause, or a combination?

**Me:** cover screen

**Claude:** Question 4: If the lie is always in the third box, your friend will catch on. Should it be fixed boxes plus shuffle, or you pick the lie yourself?

**Me:** fixed boxes plus shuffle

**Claude:** Question 5: Any nice-to-haves? (Player names, score, swapping roles, showing which statement was the lie, a fun look, a phone layout.)

**Me:** after the reveal, show which statement was the lie

**Claude:** Proposed three must-haves: (1) enter and shuffle, (2) a cover screen, (3) guess and reveal, which points out the lie and has a Play again button. The rest saved for later. Question 6: Does this match what you want?

**Me:** Yes it does

**Claude:** Summarized the goal, the three must-haves and the later ideas.

**Me:** Now write plan.md with these sections: Goal (one sentence), Who it is for, Must-have features (at most 3), Nice-to-haves, Out of scope. Keep it under one page. Ask me any questions needed to fill out the plan. Do not write any code yet.

**Claude:** Wrote `plan.md`. Out of scope had not been discussed, so Claude listed what it filled in and asked if it looked right.

**Me:** That looks right! Now write ROADMAP.md: 3 to 4 milestones as a checklist. Each milestone must produce something I can open in a browser and test. Milestone 1 should be the smallest version that works. Do not write any code yet.

**Claude:** Wrote `ROADMAP.md` with four milestones and pointed out that the empty-box check in Milestone 4 was its own addition.

**Me:** Build milestone 1 from ROADMAP.md. Build only that milestone. When you are done, check it off in ROADMAP.md, tell me how to test it, and stop.

**Claude:** Built `index.html` and `script.js`, tested them in a headless browser, checked off Milestone 1 and gave test steps. Noted that the files need to sit in the same folder.

**Me:** can you explain the index.html and script.js documents line by line

**Claude:** Walked through both files: a table for each HTML line, and each part of the JavaScript (finding elements, the click listener, the statements array, the `forEach` loop, making buttons, the `? :` shorthand, and switching screens).

**Me:** Build milestone 2 from ROADMAP.md. Build only that milestone. When you are done, check it off in ROADMAP.md, tell me how to test it, and stop.

**Claude:** Added the shuffle and the cover screen, tested 30 rounds, checked off Milestone 2 and gave test steps.

**Me:** Build milestone 3 from ROADMAP.md. Build only that milestone. When you are done, check it off in ROADMAP.md, tell me how to test it, and stop.

**Claude:** Added the full reveal, locked the buttons after a guess and added Play again. Tested two rounds, checked off Milestone 3 and gave test steps.

**Me:** Build milestone 4 from ROADMAP.md. Build only that milestone. When you are done, check it off in ROADMAP.md, tell me how to test it, and stop.

**Claude:** Added the empty-box check and `style.css`, and renamed a duplicate variable. Tested it, checked off the two items it built and left the friend test for me.

**Me:** can you explain the style.css document line by line

**Claude:** Explained the selector/property/value pattern, then every block: page, heading, card, labels, text boxes, buttons, statement buttons, disabled buttons, error, result, and the `[hidden]` rule.

**Me:** Check off the last box - playing it with a friend works

**Claude:** Ticked it. All milestones were complete. Reminded me to save copies of the files.

**Me:** Briefly quiz me on the code to make sure I understand it - ask me four multiple choice or simple short answer questions

**Claude:** Asked about the `hidden` attribute, why each statement has `isLie`, the empty-box check with `return`, and CSS specificity.

**Me:** 1. B 2. Later on, each individual statement has the potential to be checked to see if it's the lie - and they're all shuffled 3. This line makes sure that the page doesn't change if the user forgets to fill out a text box; the return statement ensures that the response to clicking the button stops there and the screen doesn't change 4. B

**Claude:** All four correct, with a detail added to each answer.

**Me:** Hooray! Now tell me how to change the font but don't do it for me

**Claude:** Explained the `font-family` line in `style.css`, fallback lists, quoting names with spaces, adding `font-family: inherit;` to buttons and text boxes, and Google Fonts as an option.

**Me:** It worked! Now generate a document template for my project log. I want to fill in three lines myself: what you built, two things I learned, and the change I made myself. Then append the chat and a summary of how you responded to my requests.

**Claude:** Created this file.

![alt text](image.png)