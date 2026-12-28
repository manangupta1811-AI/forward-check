/* FORWARD CHECK - UI. Plain JavaScript, no dependencies besides tesseract.js. */
(function () {
  "use strict";
  var S = window.FWD.SOURCES, C = window.FWD.CLAIMS, E = window.FWD_ENGINE;
  var lang = "hi";

  var T = {
    hi: {
      tagline: "WHO aur ICMR se seedha jawab", tabCheck: "Check karo", tabLibrary: "Library",
      tabAbout: "Kaise kaam karta hai",
      h1: "WhatsApp pe aaya health forward <em>sach hai ya nahi?</em>",
      lede: "Screenshot daalo ya text paste karo. Har verdict ke saath WHO ya ICMR ka asli quote, source ka link aur padhne ki date milegi.",
      dropBig: "Screenshot yahan chhodo, ya tap karke chuno",
      dropSm: "Phone ka screenshot bhi chalega. Text paste karna zyada tez hai.",
      pick: "Screenshot chuno", sample: "Sample forward dekho", checkBtn: "Check karo", clearBtn: "Saaf karo",
      textPh: "Ya forward ka text yahan paste karo...",
      reading: "Screenshot padha ja raha hai", loadingOcr: "Text engine load ho raha hai",
      readDone: "Padh liya. Ab claim dhoondh rahe hain.", noText: "Koi text nahi mila. Doosra screenshot ya text paste karo.",
      sum: "claims mile", sumOne: "claim mila", sumNone: "Yeh forward hamari 18-claim library me nahi hai. Hum andaza nahi lagate.",
      sumNoneHelp: "Aap khud WHO ki site par dekh sakte hain. Ya Library tab me poora list dekho.",
      openWho: "WHO par kholo", openLib: "Library dekho",
      ocrText: "Jo text padha gaya", copy: "Reply copy karo", copied: "Copy ho gaya",
      action: "Kya karein", srcRead: "padha", quoteFrom: "Source",
      libH1: "Poore 18 claims, aur har claim ka source",
      libLede: "Yeh wahi library hai jo app use karta hai. Har claim ke neeche WHO ya ICMR ka exact quote hai. Kuch bhi chhupa nahi hai.",
      aboutH1: "Kaise kaam karta hai, aur kya nahi karta",
      howH2: "Teen step", how1: "Aap screenshot dete ho. Text padhne wala engine (OCR) browser ke andar chalta hai, aapka photo kahin upload nahi hota.",
      how2: "App forward ke shabdon ko 18 verified claims se milata hai. Yeh rule-based matching hai, koi AI andaza nahi.",
      how3: "Har match ke saath WHO ya ICMR ka wahi line dikhti hai jo humne khud padhi, source ka link aur padhne ki date.",
      verdictsH2: "Sirf teen verdict",
      v1: "<b>GALAT</b> - WHO ya ICMR ka page ulta kehta hai, aur hum wahi line quote karte hain.",
      v2: "<b>SOURCE NAHI MILA</b> - jo pages humne padhe, unme is dawa ka koi zikr nahi. Iska matlab yeh nahi ki cheez nuksan karti hai, matlab yeh hai ki dawa kisi source se nahi aati.",
      v3: "<b>SAHI HAI</b> - source isi baat ko kehta hai. App har forward ko galat nahi kehta.",
      limitsH2: "Kya nahi karta (saaf saaf)",
      l1: "Yeh doctor nahi hai. Koi bimari ka ilaaj ya diagnosis nahi deta.",
      l2: "Sirf 18 claims cover karta hai. Library ke bahar ka claim app \"nahi pata\" bolta hai, andaza nahi lagata.",
      l3: "OCR screenshot ko galat padh sakta hai. Jo text padha gaya, wo app dikha deta hai taaki aap khud dekh sako.",
      l4: "Koi server nahi hai, koi account nahi, koi data bahar nahi jata. Sab kuch isi page par chalta hai.",
      srcsH2: "Sources (sab padhe gaye, 28 December 2026)",
      foot1: "FORWARD CHECK - ek student project. Code MIT licence par hai.",
      foot2: "Yeh medical salah nahi hai. Bimari ho to doctor se milo. India me emergency ke liye 108.",
      vlabel: { contradicted: "GALAT", "not-supported": "SOURCE NAHI MILA", supported: "SAHI HAI" },
      all: "Sab"
    },
    en: {
      tagline: "Answers straight from WHO and ICMR", tabCheck: "Check", tabLibrary: "Library",
      tabAbout: "How it works",
      h1: "Is that health forward on WhatsApp <em>true or false?</em>",
      lede: "Drop a screenshot or paste the text. Every verdict carries the exact WHO or ICMR quote, the source link and the date it was read.",
      dropBig: "Drop a screenshot here, or tap to choose one",
      dropSm: "A phone screenshot works. Pasting the text is faster.",
      pick: "Choose screenshot", sample: "Show a sample forward", checkBtn: "Check it", clearBtn: "Clear",
      textPh: "Or paste the text of the forward here...",
      reading: "Reading the screenshot", loadingOcr: "Loading the text engine",
      readDone: "Read. Looking for claims now.", noText: "No text found. Try another screenshot or paste the text.",
      sum: "claims found", sumOne: "claim found", sumNone: "This forward is not in our 18-claim library. We do not guess.",
      sumNoneHelp: "You can check it on WHO's site yourself, or open the Library tab to see everything covered.",
      openWho: "Open WHO", openLib: "Open the library",
      ocrText: "Text that was read", copy: "Copy a reply", copied: "Copied",
      action: "What to do", srcRead: "read", quoteFrom: "Source",
      libH1: "All 18 claims, and the source for each",
      libLede: "This is the same library the app uses. Each claim sits under the exact WHO or ICMR quote. Nothing is hidden.",
      aboutH1: "How it works, and what it does not do",
      howH2: "Three steps", how1: "You give a screenshot. The text reader (OCR) runs inside the browser, so your image is never uploaded.",
      how2: "The app matches the wording against 18 verified claims. This is rule-based matching, not an AI guess.",
      how3: "Every match shows the exact line we read ourselves, the source link and the date it was read.",
      verdictsH2: "Only three verdicts",
      v1: "<b>FALSE</b> - a WHO or ICMR page says the opposite, and we quote that line.",
      v2: "<b>NOT SUPPORTED</b> - none of the pages we read mention the claim. That does not mean the thing is harmful, it means the claim has no source behind it.",
      v3: "<b>CORRECT</b> - the source says the same thing. The app does not call every forward false.",
      limitsH2: "What it does not do (plainly)",
      l1: "It is not a doctor. It gives no diagnosis and no treatment.",
      l2: "It covers 18 claims. Anything outside the library gets an honest \"not in the library\", never a guess.",
      l3: "OCR can misread a screenshot, so the app shows you the text it read.",
      l4: "No server, no account, no data leaves the page. Everything runs here.",
      srcsH2: "Sources (all read on 28 December 2026)",
      foot1: "FORWARD CHECK - a student project. Code under the MIT licence.",
      foot2: "This is not medical advice. See a doctor when someone is ill. In India, call 108 in an emergency.",
      vlabel: { contradicted: "FALSE", "not-supported": "NOT SUPPORTED", supported: "CORRECT" },
      all: "All"
    }
  };
  function t(k) { return T[lang][k]; }

  function applyLang() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[lang][el.getAttribute("data-i18n")];
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.placeholder = T[lang][el.getAttribute("data-i18n-ph")];
    });
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.getElementById("lang-hi").classList.toggle("on", lang === "hi");
    document.getElementById("lang-en").classList.toggle("on", lang === "en");
    renderLibrary(); renderSources();
  }

  /* views */
  document.querySelectorAll("nav.tabs button").forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll("nav.tabs button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      ["check", "library", "about"].forEach(function (v) {
        document.getElementById("view-" + v).hidden = v !== b.dataset.view;
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });
  document.getElementById("lang-hi").onclick = function () { lang = "hi"; applyLang(); };
  document.getElementById("lang-en").onclick = function () { lang = "en"; applyLang(); };

  /* library */
  function renderLibrary() {
    var topics = [t("all")];
    C.forEach(function (c) { if (topics.indexOf(c.t) < 0) topics.push(c.t); });
    var f = document.getElementById("filters");
    if (!f.dataset.built) {
      f.dataset.built = "1";
      topics.forEach(function (tp, i) {
        var b = document.createElement("button");
        b.textContent = tp; b.dataset.topic = tp;
        if (i === 0) b.classList.add("on");
        b.onclick = function () {
          f.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          document.querySelectorAll("#library .libitem").forEach(function (it) {
            it.hidden = !(i === 0 || it.dataset.topic === tp);
          });
        };
        f.appendChild(b);
      });
    } else {
      f.firstChild.textContent = t("all");
    }
    var lib = document.getElementById("library");
    lib.innerHTML = "";
    C.forEach(function (c) {
      var d = document.createElement("div");
      d.className = "libitem"; d.dataset.topic = c.t;
      var title = lang === "hi" ? c.h : c.e;
      var short = lang === "hi" ? c.s : c.se;
      var src = S[c.src];
      d.innerHTML = '<div class="vrow"><span class="chip">' + t("vlabel")[c.v] +
        '</span><span class="topic">' + c.t + "</span></div>" +
        "<h4>" + title + "</h4><p>" + short + "</p>" +
        '<blockquote style="margin:8px 0 10px;font-size:13.5px">&ldquo;' + c.q + '&rdquo;</blockquote>' +
        '<p style="font-size:12.5px">' + src.org + " - " + src.title + " &middot; " + t("srcRead") + " " + src.read + " &middot; " +
        '<a href="' + src.url + '" target="_blank" rel="noopener">source</a></p>';
      lib.appendChild(d);
    });
  }

  function renderSources() {
    var tb = document.getElementById("srctable");
    tb.innerHTML = "";
    Object.keys(S).forEach(function (k) {
      var s = S[k], tr = document.createElement("tr");
      tr.innerHTML = "<td>" + s.org + "</td><td>" + s.title +
        '<br><a href="' + s.url + '" target="_blank" rel="noopener">' + s.url + "</a>" +
        '<br><span style="color:#8f9db5">Published ' + s.published + " &middot; " + t("srcRead") + " " + s.read + "</span></td>";
      tb.appendChild(tr);
    });
  }

  window.FWD_UI = { t: function (k) { return t(k); }, get lang() { return lang; } };
  /* ---------- the check flow ---------- */
  var SAMPLES = [
    "Forwarded many times\n\nGaram pani me nimbu daal kar piyo. 25 degree se zyada temperature wale ilaake me corona virus nahi tikta, garmi se virus mar jata hai. Sabko share karo.",
    "Dengue bukhar ho to Disprin ya Brufen de do, bukhar turant utar jayega. Doctor ke paas jaane ki zaroorat nahi.",
    "Papaya patte ka juice roz subah piyo. Dengue me platelets 2 din me badh jate hain, yeh pakka ilaaj hai."
  ];
  var sampleIdx = 0, worker = null, lastText = "";

  var $ = function (id) { return document.getElementById(id); };
  function setStatus(s) { $("status").textContent = s || ""; }
  function setProgress(p) {
    $("prog").classList.toggle("on", p >= 0);
    $("prog").firstElementChild.style.width = Math.max(0, Math.min(100, p * 100)) + "%";
  }

  async function getWorker() {
    if (worker) return worker;
    setStatus(t("loadingOcr"));
    worker = await Tesseract.createWorker(["eng", "hin"], 1, {
      workerPath: "vendor/tesseract/worker.min.js",
      corePath: "vendor/tesseract/tesseract-core-simd-lstm.wasm.js",
      langPath: "vendor/tesseract/lang",
      logger: function (m) {
        if (m.status === "recognizing text") { setStatus(t("reading") + " " + Math.round(m.progress * 100) + "%"); setProgress(m.progress); }
      }
    });
    return worker;
  }

  async function readImage(file) {
    try {
      var w = await getWorker();
      var res = await w.recognize(file);
      setProgress(-1);
      var txt = (res.data.text || "").trim();
      if (!txt) { setStatus(t("noText")); return ""; }
      setStatus(t("readDone"));
      return txt;
    } catch (e) {
      setProgress(-1);
      setStatus("OCR error: " + e.message + " - text paste karke check karo.");
      return "";
    }
  }

  function replyFor(c) {
    var src = S[c.src];
    var short = lang === "hi" ? c.s : c.se;
    return short + "\n\n" + src.org + ": \"" + c.q + "\"\n" + src.url + "\n(" + t("srcRead") + ": " + src.read + ")";
  }

  function card(c, i) {
    var src = S[c.src], src2 = c.second ? S[c.second] : null;
    var title = lang === "hi" ? c.h : c.e;
    var short = lang === "hi" ? c.s : c.se;
    var detail = lang === "hi" ? c.d : c.de;
    var action = lang === "hi" ? c.a : c.ae;
    var el = document.createElement("article");
    el.className = "card v-" + c.v;
    el.innerHTML =
      '<div class="vrow"><span class="chip">' + t("vlabel")[c.v] + '</span><span class="topic">' + c.t + "</span></div>" +
      "<h3>" + title + "</h3>" +
      '<p class="short">' + short + "</p>" +
      '<p class="detail">' + detail + "</p>" +
      "<blockquote>" + (c.v === "not-supported" ? '<span class="qnote">' + (lang === "hi" ? "Yeh source ki line hai. Isme is dawa ka zikr nahi hai." : "This is the source line. It does not mention this remedy.") + "</span>" : "") +
      "&ldquo;" + c.q + "&rdquo;<span class=\"src\">" + src.org + " &middot; " + src.title +
      " &middot; <a href=\"" + src.url + "\" target=\"_blank\" rel=\"noopener\">" + t("quoteFrom") + "</a>" +
      " &middot; " + t("srcRead") + " " + src.read + "</span></blockquote>" +
      (c.q2 ? "<blockquote>&ldquo;" + c.q2 + "&rdquo;<span class=\"src\">" + (src2 || src).org + " &middot; <a href=\"" + (src2 || src).url + "\" target=\"_blank\" rel=\"noopener\">" + t("quoteFrom") + "</a></span></blockquote>" : "") +
      '<p class="action"><b>' + t("action") + ":</b> " + action + "</p>" +
      '<button class="copy" data-i="' + i + '">' + t("copy") + "</button>";
    el.querySelector(".copy").onclick = function () {
      var btn = this;
      navigator.clipboard.writeText(replyFor(c)).then(function () {
        btn.textContent = t("copied"); btn.classList.add("done");
        setTimeout(function () { btn.textContent = t("copy"); btn.classList.remove("done"); }, 2200);
      });
    };
    return el;
  }

  function render(text) {
    var hits = E.detect(text);
    var box = $("results");
    box.innerHTML = "";
    if (!hits.length) {
      var d = document.createElement("div");
      d.className = "card v-not-supported";
      d.innerHTML = '<div class="vrow"><span class="chip">' + (lang === "hi" ? "PATA NAHI" : "NOT IN LIBRARY") + "</span></div>" +
        "<h3>" + t("sumNone") + "</h3><p class=\"detail\">" + t("sumNoneHelp") + "</p>" +
        '<div class="row" style="justify-content:flex-start">' +
        '<button class="btn ghost" id="goLib">' + t("openLib") + "</button>" +
        '<a class="btn ghost" style="text-decoration:none" href="https://www.who.int/news-room/fact-sheets" target="_blank" rel="noopener">' + t("openWho") + "</a></div>";
      box.appendChild(d);
      d.querySelector("#goLib").onclick = function () { document.querySelector('nav.tabs button[data-view="library"]').click(); };
      return;
    }
    var counts = {};
    hits.forEach(function (h) { counts[h.claim.v] = (counts[h.claim.v] || 0) + 1; });
    var parts = [];
    Object.keys(counts).forEach(function (k) { parts.push(counts[k] + " " + t("vlabel")[k].toLowerCase()); });
    var s = document.createElement("div");
    s.className = "summary";
    s.textContent = hits.length + " " + (hits.length === 1 ? t("sumOne") : t("sum")) + ": " + parts.join(", ");
    box.appendChild(s);
    hits.forEach(function (h, i) { box.appendChild(card(h.claim, i)); });

    var det = document.createElement("details");
    det.innerHTML = "<summary>" + t("ocrText") + "</summary><pre>" +
      text.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre>";
    box.appendChild(det);
  }

  function run() {
    var text = $("text").value.trim();
    if (!text) { setStatus(t("noText")); return; }
    lastText = text;
    render(text);
    setStatus("");
  }

  /* events */
  $("pick").onclick = function (e) { e.stopPropagation(); $("file").click(); };
  $("drop").onclick = function () { $("file").click(); };
  $("file").onchange = async function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    setProgress(0.02);
    var txt = await readImage(f);
    if (txt) { $("text").value = txt; render(txt); }
  };
  ["dragenter", "dragover"].forEach(function (ev) {
    $("drop").addEventListener(ev, function (e) { e.preventDefault(); $("drop").classList.add("hot"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    $("drop").addEventListener(ev, function (e) { e.preventDefault(); $("drop").classList.remove("hot"); });
  });
  $("drop").addEventListener("drop", async function (e) {
    var f = e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    setProgress(0.02);
    var txt = await readImage(f);
    if (txt) { $("text").value = txt; render(txt); }
  });
  document.addEventListener("paste", function (e) {
    var items = (e.clipboardData || {}).items || [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") === 0) {
        var f = items[i].getAsFile();
        setProgress(0.02);
        readImage(f).then(function (txt) { if (txt) { $("text").value = txt; render(txt); } });
        return;
      }
    }
  });
  $("sample").onclick = function (e) {
    e.stopPropagation();
    $("text").value = SAMPLES[sampleIdx % SAMPLES.length];
    sampleIdx++;
    run();
  };
  $("check").onclick = run;
  $("clear").onclick = function () { $("text").value = ""; $("results").innerHTML = ""; setStatus(""); setProgress(-1); };

  applyLang();
})();
