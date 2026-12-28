/* FORWARD CHECK - engine and UI. No frameworks, no build step, no network calls
   except loading files from this same repo. */
(function () {
  "use strict";

  var S = window.FWD.SOURCES, C = window.FWD.CLAIMS;

  /* ---------- text matching ---------- */
  var NEG = ["nahi", "nahin", "nah", "mat", "not", "dont", "don't", "never", "no", "नहीं", "मत", "ना"];

  function norm(t) {
    return (t || "")
      .toLowerCase()
      .replace(/[\u2018\u2019\u201c\u201d]/g, "")
      .replace(/[^a-z0-9\u0900-\u097F%]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function toks(t) { return norm(t).split(" ").filter(Boolean); }

  function lev(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], i, j, cur;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function same(a, b) {
    if (a === b) return true;
    if (a.length > 4 && b.length > 4) {
      if (a.replace(/s$/, "") === b.replace(/s$/, "")) return true;
      if (a.length >= 6 && b.length >= 6 && lev(a, b) <= 1) return true;
    }
    return false;
  }
  /* a phrase matches if its words appear in order inside a small window */
  function findPhrase(tokens, phrase) {
    var pt = toks(phrase);
    if (!pt.length) return null;
    for (var i = 0; i < tokens.length; i++) {
      if (!same(tokens[i], pt[0])) continue;
      var j = 1, k = i + 1, last = i, slack = 3;
      while (j < pt.length && k < tokens.length) {
        if (same(tokens[k], pt[j])) { last = k; j++; k++; }
        else { k++; if (k - last > slack + pt.length) break; }
      }
      if (j === pt.length) {
        var after = tokens.slice(last + 1, last + 3);
        var prev = tokens[i - 1];
        var negated = after.some(function (w) { return NEG.indexOf(w) > -1; }) ||
          (prev && NEG.indexOf(prev) > -1);
        return { start: i, end: last, phrase: pt.join(" "), negated: negated };
      }
    }
    return null;
  }

  function detect(text) {
    var tokens = toks(text), hits = [], out = [];
    C.forEach(function (claim) {
      /* context words that mean this is safe advice, not the dangerous claim:
         "sanitizer lagao" is not "alcohol piyo", "farsh par bleach" is not
         "bleach piyo" */
      if (claim.unless && claim.unless.some(function (ph) { return findPhrase(tokens, ph); })) return;
      var matched = [], negated = 0;
      var lastGroup = claim.sig.length - 1;
      var seen = {};
      claim.sig.forEach(function (group, gi) {
        for (var a = 0; a < group.length; a++) {
          var m = findPhrase(tokens, group[a]);
          if (m) {
            /* only the action group can be negated: "aspirin mat do" is the
               opposite claim, but "corona nahi tikta" is still the same claim */
            /* a negated action kills the claim; for a "supported" claim any
               negated signal kills it, because "ORS aur zinc mat do" is not the
               correct advice, it is its opposite */
            var drop = (gi === lastGroup && m.negated) || (claim.v === "supported" && m.negated);
            if (!drop) { matched.push(m.phrase); seen[gi] = true; }
            else negated++;
            break;
          }
        }
      });
      var need = claim.need || claim.sig.length;
      var missing = (claim.must || []).some(function (i) { return !seen[i]; });
      if (!missing && matched.length >= need) {
        hits.push({ claim: claim, score: matched.length, matched: matched, negated: negated });
      }
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    /* a claim that says "this one is correct" also states what NOT to do, so it
       replaces its contradicted twin instead of showing both */
    var suppressed = {};
    hits.forEach(function (h) {
      (h.claim.supersedes || []).forEach(function (id) { suppressed[id] = true; });
    });
    hits = hits.filter(function (h) { return !suppressed[h.claim.id]; });
    return hits.slice(0, 4);
  }

  window.FWD_ENGINE = { detect: detect, norm: norm, toks: toks };
})();
