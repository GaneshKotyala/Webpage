# Visitor review: first visit to the PixelForge site

**Date:** 3 December 2026.
**Method:** I read the site as a small-business owner looking for someone to build their website, landing from a link. I scrolled the homepage at normal speed, with motion on, on a laptop (1440 px) and a phone (390 px), then opened the concepts. The frames are in `qa/tmp/visit/`. This is an opinion pass, not a test run; the tests are in `QA_REPORT.md`.

## First 10 seconds

- **"Websites that work for a living."** Clear and confident. I know straight away this is a web studio.
- The live concept on the right, half pixels and half finished site, is the most memorable thing on the page. "Drag to forge" invites me to play.
- **Two buttons.** "Start a project" and "See the work" are exactly the two things I want.
- **Fine print.** The small grey line "Concept site, not client work" is honest. I noticed it and trusted the site more because of it.

## Scrolling the page

- **Studio paragraph.** Long, but the voice is good: "rather be serving customers than fighting their website" is the line that made me feel understood.
- **Services.** Easy to scan. Opening a row shows a real screenshot, and "Added where you need them" answers the domain, hosting and maintenance questions before I ask.
- **Work, "Five industries. All working."** The best part. Each concept opens a real, working site, so I can play with a shop's bag or book a salon slot. Seeing "We have not invented clients" next to it made the rest of the page believable.
- **Process and Why.** Calm and specific. "A quote for your scope" and "You own it" are the reassurances I was looking for.
- **FAQ.** Answers the cost question honestly: quoted per project, no number.

## What would make me leave or hesitate

| # | Moment | Why it matters | Status |
|---|---|---|---|
| V-1 | **I fill in the brief and press "Prepare my brief": nothing is sent.** The page tells me to copy it, but there is no email or number to send it to. | This is the one moment that matters to the business, and it is a dead end. I would leave. | **Built; waiting on you.** You chose Netlify Forms plus a published email. On Netlify the button now reads "Send my brief", posts the brief, and shows "Thank you, … Your brief is with us"; if sending fails, the brief is kept to copy. Tested locally with Netlify's reply simulated (`qa/netlify-form.mjs`, 8 of 8 pass). Your email is now on the site (beside the form, in the footer and in the failed-send message). Still needed: the Netlify setup in `prototype/DEPLOY.md` (form detection and an email notification). |
| V-2 | I share the link with my partner on WhatsApp: no preview card. | A bare link looks like spam and does not get opened. | **Fixed.** Added a link-preview image (`og.jpg`, 1200×630, the homepage hero) with title and description. It becomes a full URL once `SITE_URL` is set at deploy. |
| V-3 | A Verdure label in the Work section and the hero said "WhatsApp confirmation". | It suggests a booking is confirmed, which it is not. | **Fixed:** now "WhatsApp request". |
| V-4 | Who is PixelForge? "One person to talk to", but no name, photo or city. | People buy from people. A name and a city ("India" is broad) would add a lot of trust. | **Needs your input.** I will not invent a person or a location. |
| V-5 | **No price signal at all.** | Some visitors want a ballpark before writing a brief. | Kept, as you asked ("no public pricing anywhere"). The FAQ explains why. |
| V-6 | On the phone, the sticky "Start a project" bar sits over the last lines of text while I scroll. | A minor annoyance: scrolling a little further reveals the text. | Not changed. It is the main conversion button, and it hides on the contact section. |
| V-7 | Concept sites in search results, after launch. | A stranger searching "ATELIER 09" could think it is a real shop. | **Fixed:** concept pages are always `noindex`, whatever the indexing setting. Only the landing page can be indexed. |
| V-8 | Opening the browser tab on an iPhone home screen gave a generic icon. | Small polish. | **Fixed:** added `apple-touch-icon.png`. |

## Verdict as a visitor

The page looks like a studio that cares, and the working concepts are more convincing than testimonials would be.

It is not ready to receive customers until V-1 is finished on Netlify's side (form detection and the email notification). Everything else is polish.
