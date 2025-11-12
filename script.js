const translations = {
  en: {
    title: "🎉 Welcome to the Extraordinary Laughverse!",
    subtitle: "The funniest corner of the universe — where laughter defies gravity, and jokes fly faster than rockets! 🚀",
    button: "😂 Drop the funniest joke ever!",
    footer: "Made with 😂, 🚀, and unlimited creativity — The Laughverse™",
    jokes: [
      "Why don’t scientists trust atoms? Because they make up everything! ⚛️",
      "I used to play piano by ear, but now I use my hands. 🎹",
      "Why did the math book look sad? It had too many problems. 📘",
      "If April showers bring May flowers, what do May flowers bring? Pilgrims! ⛵",
      "Why don’t programmers like nature? Too many bugs. 🐛"
    ]
  },
  hi: {
    title: "🎉 खुशियों के अद्भुत ब्रह्मांड में आपका स्वागत है!",
    subtitle: "हंसी का वह कोना जहाँ मज़ाक़ गुरुत्वाकर्षण को मात देते हैं और चुटकुले रॉकेट से तेज़ उड़ते हैं! 🚀",
    button: "😂 सबसे मज़ेदार चुटकुला सुनाओ!",
    footer: "बनाया गया 😂, 🚀, और असीम रचनात्मकता के साथ — Laughverse™",
    jokes: [
      "वैज्ञानिकों पर भरोसा क्यों नहीं किया जाता? क्योंकि वे सब कुछ बनाते हैं! ⚛️",
      "मैं पहले कान से पियानो बजाया करता था, अब हाथों से बजाता हूँ। 🎹",
      "गणित की किताब उदास क्यों दिखी? उसमें बहुत सारी समस्याएँ थीं। 📘",
      "अगर अप्रैल की बारिश मई के फूल लाती है, तो मई के फूल क्या लाते हैं? यात्री! ⛵",
      "प्रोग्रामर्स को प्रकृति पसंद नहीं है — वहाँ बहुत बग्स हैं। 🐛"
    ]
  },
  ml: {
    title: "🎉 അസാധാരണ ചിരിയുടെ ലോകത്തിലേക്ക് സ്വാഗതം!",
    subtitle: "ഹാസ്യത്തിന് ആതിരമില്ല — ജോക്സ് റോക്കറ്റിവേഗത്തിൽ പറക്കുന്ന സ്ഥലം! 🚀",
    button: "😂 രസകരമായ തമാശ പറയൂ!",
    footer: "സൃഷ്ടിച്ചത് 😂, 🚀, അതുല്യമായ രസതന്ത്രത്തോടുകൂടി — Laughverse™",
    jokes: [
      "ശാസ്ത്രജ്ഞന്മാരെ ആറ്റങ്ങൾ വിശ്വസിക്കരുത് — അവ എല്ലാം ഉണ്ടാക്കുന്നു! ⚛️",
      "ഞാൻ കാതിലൂടെ പിയാനോ വായിച്ചിരുന്നു, ഇനി കൈകൾ ഉപയോഗിക്കുന്നു. 🎹",
      "ഗണിത പുസ്തകം ദുഃഖിതമായി തോന്നി — അതിന് പ്രശ്നങ്ങൾ കൂടുതലായിരുന്നു. 📘",
      "ഏപ്രിൽ മഴ മേയ് പൂക്കൾ കൊണ്ടുവരുന്നുവെങ്കിൽ, മേയ് പൂക്കൾ എന്ത് കൊണ്ടുവരും? യാത്രക്കാർ! ⛵",
      "പ്രോഗ്രാമർമാർക്ക് പ്രകൃതി ഇഷ്ടമല്ല — അവിടെ ബഗുകൾ അധികമാണ്. 🐛"
    ]
  }
};

let currentLang = "en";

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.getElementById("title").innerText = t.title;
  document.getElementById("subtitle").innerText = t.subtitle;
  document.getElementById("joke-btn").innerText = t.button;
  document.getElementById("footer").innerText = t.footer;
  document.getElementById("joke-box").innerText = "";
}

function tellJoke() {
  const jokes = translations[currentLang].jokes;
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  document.getElementById("joke-box").innerText = randomJoke;
}
