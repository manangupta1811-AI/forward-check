# FORWARD CHECK

**Paste or screenshot a health forward from WhatsApp. See whether it is true or false, and what WHO and ICMR actually say, with the exact quote, the source link and the date it was read.**

Live app: **https://manangupta1811-AI.github.io/forward-check/** (GitHub Pages, served straight from this repo, no backend)

![FORWARD CHECK demo](demo/forward-check.gif)

A forwarded message saying "garmi se corona virus mar jata hai" reaches a family group in seconds. The person who believes it is not careless, they just have no way to check. FORWARD CHECK gives them one: drop the screenshot in, get a verdict, and get a reply they can paste back into the group with the source attached.

## What it does

1. Takes a screenshot of a health forward, or the text pasted in.
2. Reads the text in the browser (OCR, English and Hindi), so the image never leaves the device.
3. Matches the wording against **18 claims** checked against **7 WHO and ICMR pages**.
4. Shows one verdict per claim, the exact sentence from the source, a link, and the date the page was read.
5. Offers a one-tap "copy reply" with the quote and the source, so the correction can go back into the same chat.

Verdicts are limited to three, so nothing is dressed up:

| Verdict | Meaning |
|---|---|
| **FALSE** | A WHO or ICMR page says the opposite, and the app quotes that line. |
| **NOT SUPPORTED** | None of the pages read mention the claim. This does not mean the thing is harmful, it means no source stands behind it. |
| **CORRECT** | The source says the same thing. The app does not call every forward false. |

Anything outside the library gets an honest "not in the library" card with a link to WHO's fact sheets. It never guesses.

## What works, and what does not

**Works (tested):**
- Screenshot to verdict, fully in the browser. Tested with a WhatsApp-style forward image: read correctly, two claims found, both matched.
- English and Hinglish wording, and Devanagari (Hindi) text, matched by the same rule engine.
- Negation: "dengue me aspirin mat do, paracetamol do" is read as the correct claim, not the dangerous one.
- Copy-reply produces a paste-ready message with the quote and URL.
- Works offline after the page loads, because the OCR engine and language data are in this repo. No API key, no account, no server.

**Does not work / limits (stated plainly):**
- **Rule-based, not a model.** Matching is phrase and keyword logic over 18 curated claims. There is no AI model and no generated text at answer time. That is deliberate: every verdict is explainable and reproducible, and nothing can be hallucinated. The cost is coverage, 18 claims is a start, not a fact-checking service.
- **Not a doctor.** No diagnosis, no treatment advice, no dosage. Every card ends in "see a doctor".
- **OCR can misread.** Screenshots with stickers, heavy compression or mixed fonts can come out garbled. The app always shows the text it read, so the user can see what it actually worked on.
- **Hindi OCR is weaker than English.** The Hindi language model here is the small "fast" one to keep the repo light.
- **Only claims with a source behind them.** Where WHO and ICMR are silent, the verdict is NOT SUPPORTED and says so, rather than inventing a refutation. On those cards the quote is labelled as the source line, because the page does not mention the remedy at all.
- **Brand names are the weak spot.** Crocin, Calpol and Dolo are paracetamol; Disprin and Brufen are not. The library maps the common Indian brands, and `test/claims.test.js` locks that mapping down, but an unfamiliar brand can still slip past the matcher.

## How the matching works

`assets/app.js` normalises the text, then for each claim checks a set of signals. Each signal is a group of alternative phrases, in English, Hinglish and Devanagari; a signal counts once if any alternative is found. A claim needs a fixed number of signals (usually three: the subject, the claim, and the action) before it is reported. Word comparison tolerates one typo in longer words, which is what OCR produces.

Negation is only applied to the action signal, so "aspirin **mat** do" is read as the opposite claim, while "corona nahi tikta" stays part of the original claim.

`test/claims.test.js` holds 18 regression cases, including the dangerous ones (Crocin must never be flagged as a painkiller to avoid, "ORS mat do" must not read as correct advice, a negated correct statement must not become a false verdict). Run it with `node test/claims.test.js`; it needs nothing installed.

The whole library is visible in the app's Library tab and in `data/claims.js`. Every claim carries the quote it will show, so the evidence can be audited without running anything.

## Sources

Every source was opened and read on **28 December 2026**. The exact line quoted in the app is recorded in `data/claims.js`, and the full list with URLs and dates is in [SOURCES.md](SOURCES.md).

- WHO, Coronavirus disease (COVID-19) advice for the public: Mythbusters, 19 January 2022
- WHO, Dengue fact sheet, 21 August 2025
- WHO, Diabetes fact sheet, 2025
- WHO, Cancer fact sheet, 2025
- WHO, Diarrhoeal disease fact sheet, 2025
- ICMR, Standard Treatment Workflow for the Management of Dengue Fever, October 2019
- ICMR, Treatment Guidelines for Antimicrobial Use in Common Syndromes, 2019

## Run it locally

```
git clone <this repo>
cd forward-check
python3 -m http.server 8000
# open http://localhost:8000
```

No build step, no dependencies to install. Open `index.html` through a local server rather than `file://` so the OCR worker can load.

## Project layout

```
index.html            the app
assets/style.css      styling
assets/app.js         text matching engine
assets/ui.js          interface, OCR, copy reply
data/claims.js        the 18 claims and the 7 sources, with quotes
vendor/tesseract/     OCR engine and English + Hindi language data (Apache-2.0)
demo/                 sample forwards and the demo GIF
SOURCES.md            every source, URL and date read
```

## Licence

MIT, see [LICENSE](LICENSE). The bundled OCR engine and language data are Apache-2.0, from tesseract.js and tessdata_fast.

## Built with

Built solo for HackTheCure 2026, Health Education and Misinformation track. AI tools were used for drafting and for the code.

Provenance, stated precisely: every **verdict** is anchored to a direct quote from a WHO or ICMR page listed above, read by hand, and the quote is stored next to the claim. The plain-language explanations and the "what to do" lines are written summaries for this app, not quotes, and they add nothing that the cited page does not say. No claim in the library comes from a model's memory.
