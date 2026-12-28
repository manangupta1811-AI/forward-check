/* FORWARD CHECK claim library.
   Key map: v = verdict, h/e = title (Hinglish / English), s/se = short answer,
   d/de = explanation, q = exact quote from the source, src = source key,
   a/ae = what to do instead, sig = signals (each signal is a list of alternative
   phrases; a signal counts once if any alternative is found), need = signals required.
   Verdicts: contradicted | not-supported | supported. Nothing else is used. */
const SOURCES = {
  whoCovid: {
    org: "WHO",
    title: "Coronavirus disease (COVID-19) advice for the public: Mythbusters",
    url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters",
    published: "19 January 2022",
    read: "28 December 2026"
  },
  whoDengue: {
    org: "WHO",
    title: "Dengue (fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue",
    published: "21 August 2025",
    read: "28 December 2026"
  },
  icmrDengue: {
    org: "ICMR",
    title: "Standard Treatment Workflow (STW) for the Management of Dengue Fever, October 2019 (paediatric)",
    url: "https://www.icmr.gov.in/icmrobject/uploads/STWs/1725952338_paediatrics_dengue_fever.pdf",
    published: "October 2019",
    read: "28 December 2026"
  },
  icmrAmr: {
    org: "ICMR",
    title: "Treatment Guidelines for Antimicrobial Use in Common Syndromes, 2nd edition",
    url: "https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/Treatment_Guidelines_2019_Final.pdf",
    published: "2019",
    read: "28 December 2026"
  },
  whoDiabetes: {
    org: "WHO",
    title: "Diabetes (fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/diabetes",
    published: "11 November 2026",
    read: "28 December 2026"
  },
  whoCancer: {
    org: "WHO",
    title: "Cancer (fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/cancer",
    published: "3 July 2026",
    read: "28 December 2026"
  },
  whoDiarrhoea: {
    org: "WHO",
    title: "Diarrhoeal disease (fact sheet)",
    url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease",
    published: "7 March 2024",
    read: "28 December 2026"
  }
};

const CLAIMS = [
  {
    id: "covid-hot-weather",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Dhoop, garmi ya 25 degree se zyada temperature corona ko maar deti hai",
    e: "Sunlight, hot weather or temperatures above 25C kill the coronavirus",
    s: "Nahi. Garmi se corona nahi marta.",
    se: "No. Hot weather does not stop the coronavirus.",
    d: "Jitni bhi garmi ho, corona ho sakta hai. Garmi wale deshon mein bhi cases aaye hain. Bachav ka tareeka doori, mask aur saaf haath hai, temperature nahi.",
    de: "You can catch COVID-19 however hot or sunny it is. Hot countries reported cases too. The protection is distance, masks and clean hands, not temperature.",
    q: "You can catch COVID-19, no matter how sunny or hot the weather is. Countries with hot weather have reported cases of COVID-19.",
    a: "Garmi par bharosa mat karo. Bheed se doori rakho, mask pehno, haath dhote raho.",
    ae: "Do not rely on heat. Keep distance, wear a mask, wash your hands.",
    sig: [["dhoop", "garmi", "garam mausam", "hot weather", "sunlight", "sun", "temperature", "25 degree", "धूप", "गर्मी"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["mar", "marta", "maar", "kill", "khatam", "nashi", "kills", "मर", "खत्म", "नष्ट"]],
    need: 3
  },
  {
    id: "covid-cold-weather",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Thandi hawa ya baraf corona ko maar deti hai",
    e: "Cold weather or snow kills the coronavirus",
    s: "Nahi. Thandi se virus nahi marta.",
    se: "No. Cold does not kill the virus.",
    d: "Baraf ya thandi hawa se corona nahi marta. Insaan ke shareer ka temperature 36.5 se 37 degree rehta hai, bahar ka mausam kuch bhi ho.",
    de: "Snow and cold air do not kill the coronavirus. Human body temperature stays around 36.5 to 37C whatever the weather outside.",
    q: "There is no reason to believe that cold weather can kill the new coronavirus or other diseases. The normal human body temperature remains around 36.5C to 37C, regardless of the external temperature or weather.",
    a: "Thandi hawa se bachav ka dawa jhoota hai. Wahi kaam karo jo sach me bachata hai: doori, mask, saaf haath.",
    ae: "Cold air is not protection. Use what works: distance, masks, clean hands.",
    sig: [["thandi", "thanda", "baraf", "snow", "ac", "air conditioner", "cold weather", "ठंड", "बर्फ"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["mar", "marta", "maar", "kill", "khatam", "मर", "खत्म"]],
    need: 3
  },
  {
    id: "covid-antibiotics",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Antibiotic se corona theek ho jata hai",
    e: "Antibiotics cure COVID-19",
    s: "Nahi. Antibiotic virus par kaam nahi karta.",
    se: "No. Antibiotics do not work on viruses.",
    d: "Antibiotic sirf bacteria par kaam karta hai. Corona virus hai, isliye antibiotic se na theek hota hai na bachav hota hai. Bina doctor ki salah ke antibiotic lena nuksan karta hai.",
    de: "Antibiotics work only against bacteria. COVID-19 is caused by a virus, so antibiotics neither treat nor prevent it, and taking them without a doctor's advice causes harm.",
    q: "Antibiotics work only against bacteria, not viruses. COVID-19 is caused by a virus, and therefore antibiotics should not be used for prevention or treatment.",
    a: "Antibiotic apne aap mat lo. Doctor jo bole, wahi lo.",
    ae: "Do not self-medicate with antibiotics. Take them only when a doctor prescribes them.",
    sig: [["antibiotic", "antibiotics", "azithromycin", "azithral", "amoxicillin", "एंटीबायोटिक"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["theek", "ilaaj", "cure", "thik", "mar", "इलाज", "ठीक"]],
    need: 3
  }
];
CLAIMS.push(
  {
    id: "covid-supplements",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Vitamin D, vitamin C ya zinc se corona ka ilaaj hota hai",
    e: "Vitamin D, vitamin C or zinc cure or prevent COVID-19",
    s: "Nahi. Ye supplements corona ko theek nahi karte.",
    se: "No. These supplements do not cure COVID-19.",
    d: "Vitamin D, C aur zinc body ke liye zaroori hain, par WHO kehta hai in se corona theek nahi hota. Inhe corona ke ilaaj ke roop me lene ki koi salah nahi hai.",
    de: "Vitamins D and C and zinc matter for a healthy immune system, but WHO states they cannot cure COVID-19 and gives no guidance to use them as a treatment.",
    q: "Vitamin and mineral supplements cannot cure COVID-19. ... There is currently no guidance on the use of micronutrient supplements as a treatment of COVID-19.",
    a: "Supplement ko dawa ki tarah mat lo. Corona ho to doctor se poocho.",
    ae: "Do not treat supplements as medicine. If someone is ill, ask a doctor.",
    sig: [["vitamin d", "vitamin c", "zinc", "supplement", "multivitamin", "विटामिन", "जिंक"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["theek", "ilaaj", "cure", "bachav", "prevent", "इलाज", "ठीक", "बचाव"]],
    need: 3
  },
  {
    id: "covid-mask-co2",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Medical mask pehenne se CO2 poisoning ya oxygen ki kami ho jati hai",
    e: "Wearing a mask causes CO2 poisoning or low oxygen",
    s: "Nahi. Mask se oxygen kam nahi hota.",
    se: "No. A mask does not lower your oxygen.",
    d: "Mask thodi der ke liye asaani kam kar sakta hai, par isse CO2 poisoning ya oxygen ki kami nahi hoti. Mask theek se pehno, geeela ho to badal do.",
    de: "A mask can be uncomfortable, but it does not cause CO2 intoxication or oxygen deficiency. Wear it fitted, and change it when damp.",
    q: "The prolonged use of medical masks when properly worn, DOES NOT cause CO2 intoxication nor oxygen deficiency.",
    a: "Mask pehnte raho, sirf theek se pehno aur geele hone par badlo.",
    ae: "Keep wearing a mask, fitted, and change it when it gets damp.",
    sig: [["mask", "masks", "masker", "मास्क"],
          ["co2", "oxygen", "oxy", "saans", "dum", "breathing", "ऑक्सीजन", "सांस"],
          ["poison", "kami", "kam", "nuksan", "harm", "danger", "कमी", "नुकसान"]],
    need: 3
  },
  {
    id: "covid-alcohol-drink",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Alcohol peene se corona se bachav hota hai ya virus mar jata hai",
    e: "Drinking alcohol protects you from COVID-19 or kills the virus inside the body",
    s: "Nahi. Alcohol peene se bachav nahi hota, nuksan hota hai.",
    se: "No. Drinking alcohol does not protect you, and it is harmful.",
    d: "Alcohol peene se corona se bachav nahi hota. Zyada alcohol peene se health ko nuksan hota hai. Haath saaf karne wala sanitizer alag cheez hai, wo peena nahi hai.",
    de: "Drinking alcohol does not protect against COVID-19 and harmful drinking increases health risks. Hand sanitizer is for hands, never to be drunk.",
    q: "Drinking alcohol does not protect you against COVID-19 and can be dangerous. The harmful use of alcohol increases your risk of health problems.",
    unless: ["sanitizer", "sanitiser", "hand rub", "haath", "hands", "सैनिटाइजर", "हाथ"],
    a: "Alcohol ko bachav ka tareeka mat samjho.",
    ae: "Do not treat alcohol as protection.",
    sig: [["alcohol", "sharab", "daroo", "daaru", "wine", "beer", "शराब", "दारू"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["bachav", "protect", "mar", "marta", "kill", "prevent", "बचाव", "मर"]],
    need: 3
  }
);
CLAIMS.push(
  {
    id: "covid-bleach-body",
    t: "COVID-19", v: "contradicted", src: "whoCovid", danger: true,
    h: "Bleach, chlorine ya disinfectant peene se ya body par lagane se corona se bachav hota hai",
    e: "Drinking or spraying bleach or disinfectant on your body protects you from COVID-19",
    s: "Bilkul nahi. Ye zeher hai, jaan ja sakti hai.",
    se: "No, and this is dangerous. These are poisons.",
    d: "Bleach, chlorine aur disinfectant zeher hain. Inhe peena ya body par daalna jaan le sakta hai. Ye sirf farsh aur surface saaf karne ke liye hain.",
    de: "Bleach, chlorine and disinfectants are poisons. Drinking them or putting them on your body can cause disability and death. They are only for surfaces.",
    q: "Spraying and introducing bleach or another disinfectant into your body WILL NOT protect you against COVID-19 and can be dangerous. ... Methanol, ethanol, and bleach are poisons. Drinking them can lead to disability and death.",
    unless: ["farsh", "farash", "surface", "surfaces", "floor", "फर्श", "सतह", "kapde", "toilet", "bathroom"],
    a: "Agar kisi ne galti se pi liya hai to turant 108 par call karo ya nazdeeki hospital jao.",
    ae: "If someone has swallowed any of this, call 108 or go to the nearest hospital immediately.",
    sig: [["bleach", "chlorine", "disinfectant", "phenyl", "phenol", "ब्लीच", "क्लोरीन"],
          ["piyo", "peena", "drink", "spray", "body par", "पीना", "स्प्रे"]],
    need: 2
  },
  {
    id: "covid-mosquito",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Machhar ke katne se corona failta hai",
    e: "Mosquito bites spread COVID-19",
    s: "Nahi. Machhar se corona nahi failta.",
    se: "No. COVID-19 does not spread through mosquito bites.",
    d: "Corona saans ke zariye failta hai, machhar se nahi. Machhar se dengue, malaria jaise rog failte hain, corona nahi.",
    de: "The coronavirus spreads through droplets from breathing, coughing and sneezing, not through mosquito bites.",
    q: "The COVID-19 virus CANNOT be spread through mosquito bites. To date there has been no information nor evidence to suggest that the new coronavirus could be transmitted by mosquitoes.",
    a: "Machhar se bachna dengue ke liye zaroori hai, corona ke liye nahi.",
    ae: "Mosquito protection matters for dengue, not for COVID-19.",
    sig: [["machhar", "machar", "mosquito", "मच्छर"],
          ["corona", "covid", "कोरोना", "कोविड"],
          ["failta", "spread", "fail", "phailta", "फैलता"]],
    need: 3
  },
  {
    id: "covid-hand-dryer",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Hand dryer se corona virus mar jata hai",
    e: "Hand dryers kill the coronavirus",
    s: "Nahi. Hand dryer virus nahi mara.",
    se: "No. Hand dryers do not kill the virus.",
    d: "Hand dryer se virus nahi marta. Haath sabun se dhona ya sanitizer lagana kaam karta hai. Sukhane ke liye paper towel ya dryer theek hai, par wo virus nahi mara.",
    de: "Hand dryers do not kill the virus. Wash hands with soap or use sanitizer. A dryer or paper towel only dries them.",
    q: "Hand dryers are not effective in killing the COVID-19 virus.",
    a: "Haath sabun se 20-30 second dhoyo, phir sukhao.",
    ae: "Wash hands with soap for 20-30 seconds, then dry them.",
    sig: [["hand dryer", "hand drier", "dryer", "हैंड ड्रायर"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["mar", "marta", "kill", "khatam", "मर", "खत्म"]],
    need: 3
  }
);
CLAIMS.push(
  {
    id: "covid-hot-pepper",
    t: "COVID-19", v: "contradicted", src: "whoCovid",
    h: "Mirch, kali mirch ya garam masala corona ko theek karta hai",
    e: "Hot peppers or spicy food prevent or cure COVID-19",
    s: "Nahi. Mirch se corona theek nahi hota.",
    se: "No. Hot peppers do not prevent or cure COVID-19.",
    d: "Mirch khane me tasty hai, par corona se nahi bachati aur na theek karti hai. Bachav ke liye doori aur saaf haath zaroori hain.",
    de: "Hot peppers are tasty but they neither prevent nor cure COVID-19. Distance and clean hands are what help.",
    q: "Hot peppers in your food, though very tasty, cannot prevent or cure COVID-19.",
    a: "Khana theek hai, par use dawa mat samjho.",
    ae: "Enjoy the food, but do not treat it as medicine.",
    sig: [["mirch", "kali mirch", "hot pepper", "spicy", "masala", "मिर्च"],
          ["corona", "covid", "virus", "कोरोना", "कोविड"],
          ["theek", "ilaaj", "cure", "bachav", "prevent", "इलाज", "ठीक", "बचाव"]],
    need: 3
  },
  {
    id: "dengue-painkillers",
    t: "Dengue", v: "contradicted", src: "whoDengue", danger: true,
    h: "Dengue ke bukhar me aspirin, Disprin, Brufen ya Combiflam lena chahiye",
    e: "In dengue, take aspirin, ibuprofen (Brufen, Combiflam) for the fever",
    s: "Nahi. Dengue me ye dawaiyan bleeding badhati hain.",
    se: "No. In dengue these painkillers can increase bleeding.",
    d: "Dengue me aspirin aur ibuprofen jaisi dawaiyan khoon behne ka khatra badhati hain. Bukhar ke liye paracetamol theek hai, par dengue ka shak ho to doctor ko dikhao.",
    de: "Aspirin and ibuprofen raise the risk of bleeding in dengue. Paracetamol is used for pain and fever, but anyone with suspected dengue should be seen by a doctor.",
    q: "Non-steroidal anti-inflammatory medicines such as ibuprofen and aspirin should be avoided as they can increase the risk of bleeding.",
    a: "Dengue me aspirin, Disprin, Brufen, Combiflam mat do. Doctor se poocho.",
    ae: "Do not give aspirin, ibuprofen or combination painkillers in dengue. Ask a doctor.",
    sig: [["dengue", "डेंगू"],
          ["aspirin", "disprin", "dispirin", "ibuprofen", "brufen", "combiflam", "painkiller", "एस्पिरिन", "डिस्प्रिन", "ब्रूफेन", "दर्द की दवा"],
          ["lo", "lelo", "lena", "khila", "do", "de", "dena", "chahiye", "लो", "देना", "दे", "दो", "खिला"]],
    need: 3
  },
  {
    id: "dengue-paracetamol",
    t: "Dengue", v: "supported", src: "whoDengue", supersedes: ["dengue-painkillers"],
    h: "Dengue me dard aur bukhar ke liye paracetamol theek hai, aspirin aur ibuprofen nahi",
    e: "For dengue, paracetamol is the pain and fever medicine; avoid aspirin and ibuprofen",
    s: "Haan, ye sahi hai.",
    se: "Yes, this one is correct.",
    d: "WHO kehta hai dengue me dard ke liye paracetamol diya ja sakta hai, aur aspirin aur ibuprofen se bachna chahiye kyunki inse bleeding ka khatra badhta hai. Dengue ka koi special ilaaj nahi hai, isliye doctor ki nigrani zaroori hai.",
    de: "WHO says pain in dengue can be managed with paracetamol, while aspirin and ibuprofen should be avoided because they raise bleeding risk. There is no specific treatment for dengue, so medical care still matters.",
    q: "There is no specific treatment for dengue, although pain can be managed with medication such as paracetamol (acetaminophen). Non-steroidal anti-inflammatory medicines such as ibuprofen and aspirin should be avoided as they can increase the risk of bleeding.",
    a: "Paracetamol theek hai, par dengue me doctor ko zaroor dikhao.",
    ae: "Paracetamol is fine, but anyone with dengue should still be seen by a doctor.",
    sig: [["dengue", "डेंगू"],
          ["paracetamol", "crocin", "calpol", "dolo", "पैरासिटामोल", "क्रोसिन", "डोलो", "कैलपोल"],
          ["aspirin", "ibuprofen", "brufen", "disprin", "एस्पिरिन", "डिस्प्रिन"]],
    need: 2, must: [0, 1]
  }
);
CLAIMS.push(
  {
    id: "dengue-papaya",
    t: "Dengue", v: "not-supported", src: "icmrDengue", second: "whoDengue",
    h: "Papaya patte ka juice platelets badhata hai aur dengue theek karta hai",
    e: "Papaya leaf juice raises platelets and cures dengue",
    s: "Is dawa ka koi WHO ya ICMR source nahi mila.",
    se: "No WHO or ICMR page we read supports this.",
    d: "Humne jo WHO aur ICMR pages padhe, unme papaya patte ke juice ka koi zikr nahi hai. ICMR ka dengue workflow platelet transfusion sirf tab batata hai jab platelets 10,000 se neeche hon. Matlab ye nahi ki juice nuksan karta hai, matlab ye hai ki iska dawa kisi source se nahi aata. Platelets ki chinta ho to doctor se khoon ki jaanch karwao.",
    de: "None of the WHO and ICMR pages we read mention papaya leaf juice. The ICMR dengue workflow reserves platelet transfusion for counts below 10,000. That does not prove the juice is harmful, it means no source supports the claim. If platelets worry you, get a blood test and see a doctor.",
    q: "Indication for platelet transfusion: prophylactic platelet transfusion (PLT <10.000/cumm).",
    a: "Juice par bharosa mat karo. Platelets ki jaanch karwao aur doctor ki salah lo.",
    ae: "Do not rely on the juice. Get the platelet count tested and follow a doctor's advice.",
    sig: [["papaya", "papita", "पपीता", "पपीते"],
          ["platelet", "platelets", "प्लेटलेट्स"],
          ["badhata", "badhata hai", "increase", "theek", "ilaaj", "बढ़ाता", "इलाज"]],
    need: 2
  },
  {
    id: "dengue-day-bite",
    t: "Dengue", v: "contradicted", src: "whoDengue",
    h: "Dengue ka machhar sirf raat me kaatta hai, din me safe hai",
    e: "The dengue mosquito only bites at night, so daytime is safe",
    s: "Nahi. Dengue ka machhar din me bhi kaatta hai.",
    se: "No. The dengue mosquito bites during the day too.",
    d: "Dengue failane wala Aedes machhar khaas taur par din me kaatta hai. Isliye din me bhi pairon aur bazuon ko dhak kar rakho aur ghar me paani jama na hone do.",
    de: "The Aedes mosquito that spreads dengue bites especially during the day, so protect arms and legs in daytime too and do not let water collect.",
    q: "You can lower your risk of dengue by avoiding mosquito bites, especially during the day.",
    a: "Din me bhi machhar se bacho, aur ghar ke aas paas paani jama mat hone do.",
    ae: "Protect against mosquito bites in the daytime as well, and stop water collecting near the house.",
    sig: [["dengue", "डेंगू"],
          ["raat", "night", "रात"],
          ["machhar", "mosquito", "kaatta", "bite", "मच्छर", "काटता"]],
    need: 3
  },
  {
    id: "antibiotic-viral",
    t: "Antibiotics", v: "contradicted", src: "icmrAmr",
    h: "Sardi, jukam, gale me kharash ya viral bukhar me antibiotic lena chahiye",
    e: "Take an antibiotic for a cold, sore throat or viral fever",
    s: "Nahi. Viral bimari me antibiotic nahi chahiye.",
    se: "No. Antibiotics are not indicated for viral illness.",
    d: "ICMR ki guideline saaf kehti hai ki viral upar ke saans ke infection me antibiotic nahi dena chahiye. Aaram, paani, paracetamol aur ghar ke nuskhe kaafi hain. Bina zaroorat antibiotic lene se dawa asar karna band kar deti hai.",
    de: "ICMR's guideline states plainly that antimicrobial therapy is not indicated for viral upper respiratory infection. Rest, fluids, paracetamol and home remedies are the treatment. Unnecessary antibiotics make medicines stop working when they are really needed.",
    q: "Antimicrobial therapy is not indicated for viral URTI. The patients should be warned about symptoms which indicate complications like breathing difficulty, persistent fever beyond 4-5 days or ear pain.",
    a: "Doctor ki salah ke bina antibiotic mat lo. Saans ki takleef ya 4-5 din se zyada bukhar ho to doctor ko dikhao.",
    ae: "Do not take antibiotics without a doctor's advice. See a doctor if breathing gets difficult or fever lasts beyond 4-5 days.",
    sig: [["antibiotic", "antibiotics", "azithromycin", "amoxicillin", "एंटीबायोटिक"],
          ["sardi", "jukam", "zukaam", "gala", "gale", "kharash", "cold", "flu", "viral", "सर्दी", "जुकाम", "गला"],
          ["lena", "lelo", "chahiye", "lo", "dena", "लेना", "चाहिए"]],
    need: 3
  }
);
CLAIMS.push(
  {
    id: "diabetes-cure",
    t: "Diabetes", v: "not-supported", src: "whoDiabetes",
    h: "Karela, neem, methi ya jamun se diabetes poori tarah theek ho jati hai",
    e: "Bitter gourd, neem, fenugreek or jamun cure diabetes completely",
    s: "Poori tarah theek hone ka koi source nahi mila.",
    se: "No source supports a complete cure.",
    d: "WHO kehta hai type 1 diabetes me roz insulin chahiye, aur type 2 ko lifestyle se rok ya der kiya ja sakta hai aur dawa se control kiya ja sakta hai. Kisi ek sabzi ya ped se diabetes poori tarah theek hone ka koi WHO ya ICMR source nahi mila. Dawai band karna khatarnak hai.",
    de: "WHO says type 1 diabetes needs daily insulin, and type 2 can be prevented or delayed by lifestyle and controlled with medicine. No WHO or ICMR page we read says a single vegetable or plant cures it. Stopping prescribed medicine is dangerous.",
    q: "Type 1 diabetes (previously known as insulin-dependent, juvenile or childhood-onset) is characterized by deficient insulin production and requires daily administration of insulin.",
    q2: "Lifestyle changes are the best way to prevent or delay the onset of type 2 diabetes.",
    a: "Doctor ki dawa band mat karo. Khaane aur chalne ki aadat sudharo, aur sugar ki jaanch karwate raho.",
    ae: "Do not stop prescribed medicine. Improve diet and activity, and keep checking sugar levels.",
    sig: [["karela", "neem", "methi", "jamun", "करेला", "नीम", "मेथी", "जामुन"],
          ["diabetes", "sugar", "shugar", "डायबिटीज", "शुगर"],
          ["theek", "cure", "ilaaj", "khatam", "जड़", "ठीक", "इलाज"]],
    need: 3
  },
  {
    id: "cancer-food-cure",
    t: "Cancer", v: "not-supported", src: "whoCancer",
    h: "Nimbu, garam paani, haldi ya soda se cancer theek ho jata hai",
    e: "Lemon, hot water, turmeric or baking soda cures cancer",
    s: "Kisi ek cheez se cancer theek hone ka source nahi mila.",
    se: "No source supports a single-food cure for cancer.",
    d: "WHO kehta hai har cancer ka apna ilaaj hota hai, jo surgery, radiotherapy ya dawai se chalta hai, aur jaldi pakadne par theek hone ke chance zyada hain. Nimbu ya haldi se cancer theek hone ka koi source nahi mila. Ilaaj late karne se nuksan hota hai.",
    de: "WHO says every cancer type needs its own treatment regimen of surgery, radiotherapy or systemic therapy, and that early detection gives the best chance of cure. No source supports curing cancer with lemon, turmeric or soda. Delaying treatment causes harm.",
    q: "A correct cancer diagnosis is essential for appropriate and effective treatment because every cancer type requires a specific treatment regimen. Treatment usually includes surgery, radiotherapy, and/or systemic therapy (chemotherapy, hormonal treatments, targeted biological therapies).",
    a: "Ghar ke nuskhe par cancer ka ilaaj mat rukwao. Doctor se jaanch karwao.",
    ae: "Do not delay cancer treatment for home remedies. Get tested and treated by a doctor.",
    sig: [["cancer", "kaink", "कैंसर"],
          ["nimbu", "lemon", "haldi", "turmeric", "baking soda", "soda", "नींबू", "हल्दी"],
          ["theek", "cure", "ilaaj", "ठीक", "इलाज"]],
    need: 3
  },
  {
    id: "diarrhoea-ors-zinc",
    t: "Diarrhoea", v: "supported", src: "whoDiarrhoea",
    h: "Loose motions me ORS aur zinc dena chahiye",
    e: "Give ORS and zinc for diarrhoea",
    s: "Haan, ye sahi hai.",
    se: "Yes, this one is correct.",
    d: "WHO kehta hai loose motions me ORS (namak, cheeni aur saaf paani) dena chahiye, aur 10 se 14 din tak zinc ki dawa dene se loose motions jaldi rukte hain. Bachche ko paani ki kami se bachana sabse zaroori hai.",
    de: "WHO says diarrhoea should be treated with ORS made from clean water, salt and sugar, and a 10 to 14 day course of zinc shortens it. Keeping fluids in is the priority, especially for children.",
    q: "Diarrhoea should be treated with oral rehydration solution (ORS), a solution of clean water, sugar and salt. In addition, a 10-14 day supplemental treatment course of dispersible zinc tablets shortens diarrhoea duration and improves outcomes.",
    a: "ORS ghar par banao ya dawa ki dukaan se lo, aur zinc 10-14 din do. Khoon aaye, bukhar ho ya bachcha sust ho to doctor ko dikhao.",
    ae: "Use ORS and a 10-14 day zinc course. See a doctor if there is blood, fever, or a child who is very weak.",
    sig: [["ors", "oral rehydration", "ओआरएस"],
          ["zinc", "जिंक"],
          ["loose motion", "dast", "diarrhoea", "diarrhea", "दस्त"]],
    need: 3
  }
);

window.FWD = { SOURCES: SOURCES, CLAIMS: CLAIMS };
