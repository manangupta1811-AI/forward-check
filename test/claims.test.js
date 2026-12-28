/* Regression tests for the matcher. Run: node test/claims.test.js
   Every case here is a real forward shape, including the ones an outside
   reviewer broke on 28 December 2026. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data/claims.js", "assets/app.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), ctx);
}
const detect = ctx.window.FWD_ENGINE.detect;

const CASES = [
  // text, expected claim id (or null for no match), why
  ["Garam pani me nimbu daal ke piyo, garmi se corona virus mar jata hai", "covid-hot-weather", "the classic forward"],
  ["Dengue bukhar me Disprin ya Brufen de do, bukhar turant utar jayega", "dengue-painkillers", "dangerous brand names"],
  ["Dengue me Crocin de do, bukhar utar jayega", "dengue-paracetamol", "Crocin is paracetamol, must never warn"],
  ["Dengue me paracetamol do, aspirin mat do", "dengue-paracetamol", "correct advice, one card not two"],
  ["Dengue me aspirin ya brufen mat do, paracetamol do", "dengue-paracetamol", "README example must work"],
  ["Loose motion me ORS aur zinc mat do, sirf antibiotic do", null, "negated correct advice is not correct"],
  ["Bachche ko loose motions me ORS aur zinc do", "diarrhoea-ors-zinc", "correct advice"],
  ["Papaya patte ka juice se platelets badh jate hain", "dengue-papaya", "unsupported claim"],
  ["Antibiotic se corona theek ho jata hai", "covid-antibiotics", "myth"],
  ["Mask pehenne se oxygen kam ho jati hai aur CO2 poisoning hoti hai", "covid-mask-co2", "myth"],
  ["Karela juice se diabetes poori tarah theek ho jati hai", "diabetes-cure", "unsupported"],
  ["सर्दी जुकाम में एंटीबायोटिक लेना चाहिए", "antibiotic-viral", "devanagari"],
  ["डेंगू में बुखार हो तो डिस्प्रिन दे दो", "dengue-painkillers", "devanagari brand name"],
  ["Kal school jana hai, homework complete karo", null, "not health at all"],
  ["Haldi doodh se cancer theek ho jata hai", "cancer-food-cure", "single-food cancer cure, in the library"],
  ["Tulsi ke patte 5G radiation se bachate hain", null, "outside the library, must say so not guess"],
  ["Farsh par bleach spray karo corona se bachne ke liye", null, "cleaning surfaces is safe advice, not poison"],
  ["Haath par sanitizer lagao corona se bachne ke liye", null, "sanitizer is not drinking alcohol"],
];

let pass = 0, fail = 0;
for (const [text, want, why] of CASES) {
  const hits = detect(text);
  const got = hits.length ? hits[0].claim.id : null;
  const ok = got === want;
  if (ok) pass++; else fail++;
  console.log((ok ? "ok   " : "FAIL ") + why + "  ->  " + got + (ok ? "" : "  (wanted " + want + ")"));
}
console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
