/* Ek Thiyo website: tiny router, no build step at runtime.
   Index data: data/stories.js (window.EKTHIYO). Story text: data/text/<slug>.json, fetched on open. */
(function () {
  "use strict";
  const DATA = window.EKTHIYO;
  const LANGS = ["ne", "en", "hi"];
  const LOCALE = { ne: "ne-NP", en: "en-GB", hi: "hi-IN" };
  const LANG_NAME = { ne: "नेपाली", en: "English", hi: "हिन्दी" };
  const GENRES = ["ghost", "folk", "legend"];

  const T = {
    ne: {
      eyebrow: "नेपालका कथा", heroTitle: "एक थियो…",
      heroLead: "भूतका कथा, लोककथा र पौराणिक कथा: नेपाली, अङ्ग्रेजी र हिन्दीमा। भिडियो हेर्नुहोस् वा कथा पढ्नुहोस्।",
      subscribe: "सब्स्क्राइब गर्नुहोस्", playlist: "पूरा प्लेलिस्ट",
      watchNow: "अहिले हेर्नुहोस्", watchNowSub: "नेपाली प्लेलिस्टमा आएका नयाँ भिडियो",
      all: "सबै कथा", allSub: "कुनै पनि कथा खोलेर पढ्नुहोस्", allChip: "सबै",
      search: "कथा खोज्नुहोस्…", noResults: "कुनै कथा भेटिएन।",
      playlists: "तीन भाषा, तीन प्लेलिस्ट", playlistsSub: "एउटै कथा, आफ्नो भाषामा",
      watch: "हेर्नुहोस्", min: "मिनेट", readMin: "मिनेट पढाइ",
      soon: "भिडियो चाँडै", soonOn: "भिडियो सार्वजनिक हुने मिति", noVideo: "यो कथाको भिडियो चाँडै आउँदैछ। तल कथा पढ्नुहोस्।",
      home: "गृहपृष्ठ", alsoIn: "यो कथा अरू भाषामा", more: "अरू कथा",
      ghost: "भूतको कथा", folk: "लोककथा", legend: "पौराणिक कथा",
      textSize: "अक्षरको आकार", openYT: "YouTube मा हेर्नुहोस्",
      foot: "एक थियो: नेपालका कथा, नेपाली, अङ्ग्रेजी र हिन्दीमा।",
      notFound: "यो कथा भेटिएन।", videos: "भिडियो", stories: "कथा", loading: "कथा खुल्दैछ…", loadFail: "कथा खोल्न सकिएन। फेरि प्रयास गर्नुहोस्।",
      prev: "अघिल्लो कथा", next: "अर्को कथा",
      followFb: "Facebook मा फलो गर्नुहोस्", share: "यो कथा सेयर गर्नुहोस्", shareBtn: "सेयर", copy: "लिङ्क कपी", copied: "लिङ्क कपी भयो!",
      fb: {
        nav: "सुझाव / सच्याउनुहोस्", title: "सुझाव र सच्याइ",
        lead: "कथामा गल्ती भेट्नुभयो? नाम, ठाउँ वा घटना फरक सुन्नुभएको छ? नयाँ कथाको सुझाव छ? हामीलाई लेख्नुहोस्। हामी हरेक सन्देश पढ्छौँ।",
        onStory: "यो कथामा गल्ती भेट्नुभयो? सच्याउन सुझाव दिनुहोस्",
        kind: "के बारेमा?", kinds: { correction: "गल्ती सच्याउने", change: "कथामा परिवर्तनको अनुरोध", idea: "नयाँ कथाको सुझाव", other: "अन्य" },
        story: "कुन कथा?", general: "कुनै खास कथा होइन", language: "कुन भाषाको पाठ?",
        paragraph: "कुन अनुच्छेद? (ऐच्छिक)", paragraphHint: "जस्तै: ५, वा 'सुरुतिर'",
        quote: "गलत लागेको वाक्य (ऐच्छिक)", quoteHint: "कथाबाट वाक्य यहाँ टाँस्नुहोस्",
        message: "तपाईंको सन्देश", messageHint: "के सच्याउनुपर्छ, वा तपाईंले कसरी सुन्नुभएको थियो?",
        name: "नाम (ऐच्छिक)", email: "इमेल (ऐच्छिक, जवाफ चाहिए मात्र)",
        privacy: "तपाईंको इमेल कहिल्यै सार्वजनिक गरिँदैन।",
        send: "पठाउनुहोस्", sending: "पठाउँदै…",
        thanks: "धन्यवाद! तपाईंको सन्देश हामीकहाँ आइपुग्यो।", again: "अर्को सन्देश पठाउनुहोस्",
        fail: "पठाउन सकिएन। केही बेरपछि फेरि प्रयास गर्नुहोस्।", required: "कृपया सन्देश लेख्नुहोस्।"
      }
    },
    en: {
      eyebrow: "Stories from Nepal", heroTitle: "Once upon a time…",
      heroLead: "Ghost stories, folk tales and legends from Nepal, in Nepali, English and Hindi. Watch the video or read the story.",
      subscribe: "Subscribe", playlist: "Full playlist",
      watchNow: "Watch now", watchNowSub: "The latest videos in the English playlist",
      all: "All stories", allSub: "Open any story and read it", allChip: "All",
      search: "Search stories…", noResults: "No stories match.",
      playlists: "Three languages, three playlists", playlistsSub: "The same stories, in your language",
      watch: "Watch", min: "min", readMin: "min read",
      soon: "Video soon", soonOn: "Video goes public on", noVideo: "The video for this story is coming soon. Read the story below.",
      home: "Home", alsoIn: "This story in other languages", more: "More stories",
      ghost: "Ghost story", folk: "Folk tale", legend: "Legend",
      textSize: "Text size", openYT: "Watch on YouTube",
      foot: "Ek Thiyo: stories from Nepal, in Nepali, English and Hindi.",
      notFound: "We couldn't find that story.", videos: "videos", stories: "stories", loading: "Opening the story…", loadFail: "Couldn't load the story. Please try again.",
      prev: "Previous story", next: "Next story",
      followFb: "Follow on Facebook", share: "Share this story", shareBtn: "Share", copy: "Copy link", copied: "Link copied!",
      fb: {
        nav: "Feedback / corrections", title: "Suggestions and corrections",
        lead: "Spotted a mistake in a story? Heard a name, place or event told differently? Have a story we should tell? Write to us. We read every message.",
        onStory: "Spotted a mistake in this story? Suggest a correction",
        kind: "What is it about?", kinds: { correction: "A correction", change: "A change to a story", idea: "A story idea", other: "Something else" },
        story: "Which story?", general: "Not about one story", language: "Which language's text?",
        paragraph: "Which paragraph? (optional)", paragraphHint: "e.g. 5, or 'near the start'",
        quote: "The words that look wrong (optional)", quoteHint: "Paste the sentence from the story here",
        message: "Your message", messageHint: "What should change, or how did you hear it told?",
        name: "Name (optional)", email: "Email (optional, only if you want a reply)",
        privacy: "We never show your email publicly.",
        send: "Send", sending: "Sending…",
        thanks: "Thank you! Your message reached us.", again: "Send another message",
        fail: "Couldn't send. Please try again in a moment.", required: "Please write a message."
      }
    },
    hi: {
      eyebrow: "नेपाल की कहानियाँ", heroTitle: "एक थियो… एक था…",
      heroLead: "नेपाल की भूतिया कहानियाँ, लोककथाएँ और पौराणिक कथाएँ: नेपाली, अंग्रेज़ी और हिन्दी में। वीडियो देखिए या कहानी पढ़िए।",
      subscribe: "सब्सक्राइब करें", playlist: "पूरी प्लेलिस्ट",
      watchNow: "अभी देखें", watchNowSub: "हिन्दी प्लेलिस्ट के नए वीडियो",
      all: "सारी कहानियाँ", allSub: "कोई भी कहानी खोलकर पढ़िए", allChip: "सभी",
      search: "कहानी खोजें…", noResults: "कोई कहानी नहीं मिली।",
      playlists: "तीन भाषाएँ, तीन प्लेलिस्ट", playlistsSub: "वही कहानियाँ, आपकी भाषा में",
      watch: "देखें", min: "मिनट", readMin: "मिनट पढ़ाई",
      soon: "वीडियो जल्द", soonOn: "वीडियो सार्वजनिक होने की तारीख़", noVideo: "इस कहानी का वीडियो जल्द आ रहा है। नीचे कहानी पढ़िए।",
      home: "होम", alsoIn: "यह कहानी दूसरी भाषाओं में", more: "और कहानियाँ",
      ghost: "भूतिया कहानी", folk: "लोककथा", legend: "पौराणिक कथा",
      textSize: "अक्षर का आकार", openYT: "YouTube पर देखें",
      foot: "एक थियो: नेपाल की कहानियाँ, नेपाली, अंग्रेज़ी और हिन्दी में।",
      notFound: "यह कहानी नहीं मिली।", videos: "वीडियो", stories: "कहानियाँ", loading: "कहानी खुल रही है…", loadFail: "कहानी नहीं खुल सकी। फिर से कोशिश करें।",
      prev: "पिछली कहानी", next: "अगली कहानी",
      followFb: "Facebook पर फ़ॉलो करें", share: "यह कहानी शेयर करें", shareBtn: "शेयर", copy: "लिंक कॉपी", copied: "लिंक कॉपी हो गया!",
      fb: {
        nav: "सुझाव / सुधार", title: "सुझाव और सुधार",
        lead: "कहानी में कोई ग़लती दिखी? कोई नाम, जगह या घटना अलग तरह से सुनी है? कोई नई कहानी सुझानी है? हमें लिखिए। हम हर संदेश पढ़ते हैं।",
        onStory: "इस कहानी में कोई ग़लती दिखी? सुधार सुझाइए",
        kind: "किस बारे में?", kinds: { correction: "ग़लती का सुधार", change: "कहानी में बदलाव का अनुरोध", idea: "नई कहानी का सुझाव", other: "कुछ और" },
        story: "कौन-सी कहानी?", general: "किसी एक कहानी के बारे में नहीं", language: "किस भाषा का पाठ?",
        paragraph: "कौन-सा अनुच्छेद? (वैकल्पिक)", paragraphHint: "जैसे: 5, या 'शुरुआत में'",
        quote: "जो वाक्य ग़लत लगा (वैकल्पिक)", quoteHint: "कहानी से वाक्य यहाँ चिपकाइए",
        message: "आपका संदेश", messageHint: "क्या बदलना चाहिए, या आपने यह कैसे सुना था?",
        name: "नाम (वैकल्पिक)", email: "ईमेल (वैकल्पिक, जवाब चाहिए तभी)",
        privacy: "आपका ईमेल कभी सार्वजनिक नहीं किया जाता।",
        send: "भेजें", sending: "भेज रहे हैं…",
        thanks: "धन्यवाद! आपका संदेश हम तक पहुँच गया।", again: "एक और संदेश भेजें",
        fail: "भेजा नहीं जा सका। थोड़ी देर बाद फिर कोशिश करें।", required: "कृपया संदेश लिखिए।"
      }
    }
  };

  const ICON_YT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.8 3.1-5.8 3.1Z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const ICON_LIST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h12v2H3zm0 5h12v2H3zm0 5h8v2H3zm14-5v8l6-4z"/></svg>';

  const ICON = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18 16.1c-.8 0-1.4.3-2 .8l-7.1-4.2c.1-.2.1-.5.1-.7s0-.5-.1-.7L16 7.2c.5.5 1.2.8 2 .8 1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3c0 .2 0 .5.1.7L8 9.8C7.5 9.3 6.8 9 6 9c-1.7 0-3 1.3-3 3s1.3 3 3 3c.8 0 1.5-.3 2-.8l7.1 4.2c-.1.2-.1.4-.1.6 0 1.6 1.3 2.9 2.9 2.9s2.9-1.3 2.9-2.9-1.2-2.9-2.8-2.9z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path fill="currentColor" d="M9.2 7.5c-.3 0-.7.1-.9.5-.3.4-.9 1-.9 2.3s1 2.7 1.1 2.8c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.4z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z"/></svg>',
    viber: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 20.5a4 4 0 0 1-2.8-6.8l2.1-2.1 1.4 1.4-2.1 2.1a2 2 0 0 0 2.8 2.8l2.1-2.1 1.4 1.4-2.1 2.1a4 4 0 0 1-2.8 1.2zm8.1-7.1-1.4-1.4 2.1-2.1a2 2 0 0 0-2.8-2.8l-2.1 2.1-1.4-1.4 2.1-2.1a4 4 0 0 1 5.7 5.7l-2.2 2z"/></svg>'
  };
  const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const main = document.getElementById("main");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const textCache = {};
  const ui = { genre: "all", q: "" };   // home filters, kept while browsing

  const isOut = (v) => !!v && !!v.release && new Date(v.release).getTime() <= Date.now();
  const fmtDate = (iso, lang) => {
    try { return new Date(iso).toLocaleDateString(LOCALE[lang], { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return String(iso).slice(0, 10); }
  };
  const num = (n, lang) => { try { return n.toLocaleString(LOCALE[lang]); } catch (e) { return String(n); } };
  const mins = (sec) => Math.max(1, Math.round(sec / 60));
  const readMin = (s, lang) => Math.max(1, Math.round((s.words[lang] || 0) / (lang === "en" ? 220 : 170)));
  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;
  const ytList = (pl) => `https://www.youtube.com/playlist?list=${pl}`;
  const coverOf = (s, lang) => s.cover[lang] || s.cover.ne || "/img/banner.jpg";

  const released = (lang) => DATA.stories
    .filter((s) => isOut(s.videos[lang]))
    .sort((a, b) => new Date(b.videos[lang].release) - new Date(a.videos[lang].release));
  // reading order for "all": stories with a live video first (newest first), then the rest by number
  const allOrdered = (lang) => {
    const live = released(lang);
    return live.concat(DATA.stories.filter((s) => !live.includes(s)));
  };

  function setLangUI(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll(".langs a").forEach((a) => {
      const on = a.dataset.lang === lang;
      a.classList.toggle("on", on);
      a.setAttribute("href", currentPathFor(a.dataset.lang));
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    document.getElementById("foot-text").textContent = T[lang].foot;
    const fbLink = document.getElementById("foot-feedback");
    fbLink.textContent = T[lang].fb.nav;
    fbLink.setAttribute("href", `/${lang}/feedback`);
    store.set("ekthiyo-lang", lang);
  }
  // language switch keeps you on the same story
  function currentPathFor(l) {
    const parts = location.pathname.split("/").filter(Boolean);
    return parts[1] ? `/${l}/${parts[1]}${parts[1] === "feedback" ? location.search : ""}` : `/${l}/`;
  }

  function setMeta(title, desc) {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m && desc) m.setAttribute("content", desc);
  }

  function card(s, lang) {
    const v = s.videos[lang], t = T[lang];
    const badge = isOut(v)
      ? `<span class="dur">▶${v.seconds ? ` ${mins(v.seconds)} ${t.min}` : ""}</span>`
      : `<span class="dur read">📖 ${readMin(s, lang)} ${t.readMin}</span>`;
    return `<a class="card" href="/${lang}/${s.slug}" data-link>
      <div class="thumb"><img src="${coverOf(s, lang)}" alt="" loading="lazy" width="640" height="360">${badge}</div>
      <div class="card-body">
        <span class="tag g-${s.genre}">${t[s.genre]}</span>
        <h3 lang="${lang}">${esc(s.title[lang])}</h3>
        <p lang="${lang}">${esc(s.blurb[lang])}</p>
        ${isOut(v) ? `<span class="meta">${fmtDate(v.release, lang)}</span>` : ""}
      </div>
    </a>`;
  }

  function playlistCards(active) {
    return LANGS.map((l) => {
      const n = released(l).length;
      const ico = { ne: "ने", en: "En", hi: "हि" }[l];
      return `<a class="pl${l === active ? " on" : ""}" href="${ytList(DATA.channel.playlists[l])}" target="_blank" rel="noopener">
        <span class="ico" lang="${l}">${ico}</span>
        <span><b lang="${l}">${LANG_NAME[l]}</b><span lang="${l}">${num(n, l)} ${T[l].videos} · YouTube ↗</span></span>
      </a>`;
    }).join("");
  }

  function matches(s, lang, q) {
    if (ui.genre !== "all" && s.genre !== ui.genre) return false;
    if (!q) return true;
    const hay = [s.title.ne, s.title.en, s.title.hi, s.blurb[lang], s.slug.replace(/-/g, " ")].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
  }

  function renderGrid(lang) {
    const list = allOrdered(lang).filter((s) => matches(s, lang, ui.q.trim()));
    const grid = document.getElementById("all-grid");
    if (!grid) return;
    grid.innerHTML = list.length ? list.map((s) => card(s, lang)).join("") : `<p class="empty">${T[lang].noResults}</p>`;
    document.getElementById("all-count").textContent = `${num(list.length, lang)} ${T[lang].stories}`;
  }

  function renderHome(lang) {
    const t = T[lang], ch = DATA.channel, live = released(lang);
    setLangUI(lang);
    setMeta(`${ch.name}: ${t.eyebrow}`, t.heroLead);
    const chips = ["all"].concat(GENRES).map((g) => {
      const n = g === "all" ? DATA.stories.length : DATA.stories.filter((s) => s.genre === g).length;
      return `<button type="button" class="chip${ui.genre === g ? " on" : ""}" data-genre="${g}" aria-pressed="${ui.genre === g}">${g === "all" ? t.allChip : t[g]} <span>${num(n, lang)}</span></button>`;
    }).join("");
    main.innerHTML = `
      <section class="hero">
        <div class="hero-bg" style="background-image:url(/img/banner.jpg)"></div>
        <div class="wrap hero-in" lang="${lang}">
          <p class="eyebrow">${t.eyebrow}</p>
          <h1>${t.heroTitle}</h1>
          <p class="lead">${t.heroLead}</p>
          <div class="btns">
            <a class="btn primary" href="${ch.url}?sub_confirmation=1" target="_blank" rel="noopener">${ICON_YT}${t.subscribe}</a>
            <a class="btn" href="${ytList(ch.playlists[lang])}" target="_blank" rel="noopener">${ICON_LIST}${t.playlist}: ${LANG_NAME[lang]}</a>
            ${ch.facebook ? `<a class="btn fb-btn" href="${ch.facebook}" target="_blank" rel="noopener">${ICON.fb}${t.followFb}</a>` : ""}
          </div>
        </div>
      </section>
      ${live.length ? `<section class="section wrap" aria-labelledby="h-watch">
        <div class="section-head" lang="${lang}">
          <div><h2 id="h-watch">${t.watchNow}</h2><p class="sub">${t.watchNowSub}</p></div>
          <a class="btn" href="${ytList(ch.playlists[lang])}" target="_blank" rel="noopener">${ICON_YT}${t.openYT}</a>
        </div>
        <div class="grid">${live.map((s) => card(s, lang)).join("")}</div>
      </section>` : ""}
      <section class="section wrap" aria-labelledby="h-all">
        <div class="section-head" lang="${lang}">
          <div><h2 id="h-all">${t.all}</h2><p class="sub">${t.allSub} · <span id="all-count"></span></p></div>
        </div>
        <div class="filters" lang="${lang}">
          <div class="chips" role="group" aria-label="${esc(t.all)}">${chips}</div>
          <input type="search" id="q" class="search" placeholder="${esc(t.search)}" aria-label="${esc(t.search)}" value="${esc(ui.q)}">
        </div>
        <div class="grid" id="all-grid"></div>
      </section>
      <section class="section wrap" aria-labelledby="h-pl" style="padding-bottom:56px">
        <div class="section-head" lang="${lang}">
          <div><h2 id="h-pl">${t.playlists}</h2><p class="sub">${t.playlistsSub}</p></div>
        </div>
        <div class="plist">${playlistCards(lang)}</div>
      </section>`;
    renderGrid(lang);
    document.getElementById("q").addEventListener("input", (e) => { ui.q = e.target.value; renderGrid(lang); });
  }

  // Share links point at the story's own page, which carries its own preview picture and title (made by build.py).
  function shareBar(s, lang, where) {
    const t = T[lang];
    const url = `${location.origin}/${lang}/${s.slug}`;
    const title = s.title[lang];
    const msg = `${title}: ${url}`;
    const e = encodeURIComponent;
    const item = (cls, href, icon, label) =>
      `<a class="sh ${cls}" href="${href}" target="_blank" rel="noopener" aria-label="${esc(label)}" title="${esc(label)}">${icon}</a>`;
    return `<div class="share share-${where}" lang="${lang}" data-url="${esc(url)}" data-title="${esc(title)}">
      <span class="share-label">${t.share}</span>
      <div class="share-btns">
        ${navigator.share ? `<button type="button" class="sh native" data-share-native>${ICON.share}<span>${t.shareBtn}</span></button>` : ""}
        ${item("wa", `https://wa.me/?text=${e(msg)}`, ICON.wa, "WhatsApp")}
        ${item("fb", `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`, ICON.fb, "Facebook")}
        ${IS_MOBILE ? item("vb", `viber://forward?text=${e(msg)}`, ICON.viber, "Viber") : ""}
        ${item("x", `https://x.com/intent/tweet?text=${e(title)}&url=${e(url)}`, ICON.x, "X")}
        <button type="button" class="sh copy" data-copy>${ICON.link}<span>${t.copy}</span></button>
      </div>
    </div>`;
  }

  async function loadText(slug) {
    if (textCache[slug]) return textCache[slug];
    const r = await fetch(`/data/text/${slug}.json`);
    if (!r.ok) throw new Error(r.status);
    return (textCache[slug] = await r.json());
  }

  function renderStory(lang, slug) {
    const s = DATA.stories.find((x) => x.slug === slug);
    const t = T[lang];
    setLangUI(lang);
    if (!s) return renderNotFound(lang);
    const v = s.videos[lang], out = isOut(v);
    setMeta(`${s.title[lang]} | ${DATA.channel.name}`, s.blurb[lang]);

    const order = allOrdered(lang), i = order.indexOf(s);
    const prev = order[i - 1], next = order[i + 1];
    const others = order.filter((x) => x !== s && x.genre === s.genre).slice(0, 3);
    const pills = LANGS.map((l) =>
      `<a href="/${l}/${s.slug}" data-link lang="${l}" class="${l === lang ? "on" : ""}"${l === lang ? ' aria-current="page"' : ""}>${LANG_NAME[l]}</a>`).join("");

    let player;
    if (out) {
      player = `<button type="button" data-play="${v.id}" aria-label="${esc(t.watch)}: ${esc(v.title)}">
           <img src="${coverOf(s, lang)}" alt="">
           <span class="play">${ICON_PLAY}</span>
         </button>`;
    } else {
      const when = v && v.release ? `${t.soonOn}: ${fmtDate(v.release, lang)}` : t.noVideo;
      player = `<img src="${coverOf(s, lang)}" alt=""><div class="soon-box" lang="${lang}"><span>${when}</span>
        <a class="btn primary" href="${DATA.channel.url}?sub_confirmation=1" target="_blank" rel="noopener">${ICON_YT}${t.subscribe}</a></div>`;
    }

    main.innerHTML = `
      <article class="story wrap">
        <div class="crumbs" lang="${lang}"><a href="/${lang}/" data-link>${t.home}</a> / ${t[s.genre]}</div>
        <div class="player" id="player">${player}</div>
        <header class="story-head" lang="${lang}">
          <span class="tag g-${s.genre}">${t[s.genre]}</span>
          <h1>${esc(s.title[lang])}</h1>
          ${out ? `<p class="yt-title">${esc(v.title)}</p>` : ""}
          <div class="story-meta">
            ${out ? `<span>${fmtDate(v.release, lang)}</span>${v.seconds ? `<span>▶ ${mins(v.seconds)} ${t.min}</span>` : ""}` : ""}
            <span>📖 ${readMin(s, lang)} ${t.readMin}</span>
            ${out ? `<a href="${ytWatch(v.id)}" target="_blank" rel="noopener">${t.openYT} ↗</a>` : ""}
          </div>
          <div class="pills" role="group" aria-label="${esc(t.alsoIn)}">${pills}</div>
          ${shareBar(s, lang, "top")}
        </header>
        <div class="text" id="text" lang="${lang}" aria-live="polite"><p class="muted">${t.loading}</p></div>
        <p class="fix-link" lang="${lang}"><a href="/${lang}/feedback?story=${s.slug}" data-link>✎ ${t.fb.onStory}</a></p>
        <div class="text-tools" lang="${lang}">
          <div class="fontsize"><span>${t.textSize}</span>
            <button type="button" data-fs="-1" aria-label="smaller">A−</button>
            <button type="button" data-fs="1" aria-label="larger">A+</button>
          </div>
          <a class="btn" href="${ytList(DATA.channel.playlists[lang])}" target="_blank" rel="noopener">${ICON_LIST}${t.playlist}</a>
        </div>
        <nav class="prevnext" lang="${lang}">
          ${prev ? `<a href="/${lang}/${prev.slug}" data-link><small>← ${t.prev}</small><b>${esc(prev.title[lang])}</b></a>` : "<span></span>"}
          ${next ? `<a class="nx" href="/${lang}/${next.slug}" data-link><small>${t.next} →</small><b>${esc(next.title[lang])}</b></a>` : "<span></span>"}
        </nav>
        ${others.length ? `<section class="more section" aria-labelledby="h-more">
          <div class="section-head" lang="${lang}"><h2 id="h-more">${t.more}: ${t[s.genre]}</h2></div>
          <div class="grid">${others.map((x) => card(x, lang)).join("")}</div>
        </section>` : ""}
      </article>`;
    applyFontSize();

    loadText(slug).then((text) => {
      const el = document.getElementById("text");
      if (!el || location.pathname !== `/${lang}/${slug}`) return;
      const paras = text[lang] || [];
      el.innerHTML = paras.map((p) => `<p>${p.map(esc).join(" ")}</p>`).join("") + `<div class="rule" aria-hidden="true">✦ ✦ ✦</div>` + shareBar(s, lang, "end");
    }).catch(() => {
      const el = document.getElementById("text");
      if (el) el.innerHTML = `<p class="muted">${t.loadFail}</p>`;
    });
  }

  // Viewer feedback form. Posts to Netlify Forms ("story-feedback", registered by the hidden copy in index.html).
  function renderFeedback(lang) {
    const t = T[lang], f = t.fb;
    setLangUI(lang);
    setMeta(`${f.title} | ${DATA.channel.name}`, f.lead);
    const params = new URLSearchParams(location.search);
    const pre = DATA.stories.find((s) => s.slug === params.get("story"));
    const storyOpts = [`<option value="general">${esc(f.general)}</option>`].concat(
      DATA.stories.slice().sort((a, b) => a.title[lang].localeCompare(b.title[lang], LOCALE[lang]))
        .map((s) => `<option value="${s.slug}"${pre === s ? " selected" : ""}>${esc(s.title[lang])}</option>`)
    ).join("");
    const kindOpts = Object.entries(f.kinds).map(([k, v]) => `<option value="${k}"${(pre ? k === "correction" : false) ? " selected" : ""}>${esc(v)}</option>`).join("");
    const langOpts = LANGS.map((l) => `<option value="${l}"${l === lang ? " selected" : ""}>${LANG_NAME[l]}</option>`).join("");

    main.innerHTML = `
      <section class="wrap fb" lang="${lang}">
        <div class="crumbs"><a href="/${lang}/" data-link>${t.home}</a>${pre ? ` / <a href="/${lang}/${pre.slug}" data-link>${esc(pre.title[lang])}</a>` : ""}</div>
        <h1>${f.title}</h1>
        <p class="lead">${f.lead}</p>
        <form id="fb-form" name="story-feedback" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>
          <input type="hidden" name="form-name" value="story-feedback">
          <p class="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
          <div class="row2">
            <label>${f.kind}<select name="kind">${kindOpts}</select></label>
            <label>${f.story}<select name="story">${storyOpts}</select></label>
          </div>
          <div class="row2">
            <label>${f.language}<select name="language">${langOpts}</select></label>
            <label>${f.paragraph}<input name="paragraph" maxlength="60" placeholder="${esc(f.paragraphHint)}"></label>
          </div>
          <label>${f.quote}<textarea name="quote" rows="2" maxlength="1000" placeholder="${esc(f.quoteHint)}"></textarea></label>
          <label>${f.message} *<textarea name="message" rows="6" maxlength="5000" required placeholder="${esc(f.messageHint)}"></textarea></label>
          <div class="row2">
            <label>${f.name}<input name="name" maxlength="100" autocomplete="name"></label>
            <label>${f.email}<input name="email" type="email" maxlength="200" autocomplete="email"></label>
          </div>
          <input type="hidden" name="page" value="">
          <p class="muted small">${f.privacy}</p>
          <p class="fb-status" id="fb-status" role="status"></p>
          <button class="btn primary" type="submit">${f.send}</button>
        </form>
        <div id="fb-done" class="fb-done" hidden>
          <p>✓ ${f.thanks}</p>
          <p><button type="button" class="btn" id="fb-again">${f.again}</button>
          ${pre ? `<a class="btn" href="/${lang}/${pre.slug}" data-link>← ${esc(pre.title[lang])}</a>` : ""}</p>
        </div>
      </section>`;

    const form = document.getElementById("fb-form"), status = document.getElementById("fb-status");
    form.page.value = pre ? `${location.origin}/${lang}/${pre.slug}` : location.href;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.message.value.trim()) { status.textContent = f.required; form.message.focus(); return; }
      if (form.email.value && !form.email.checkValidity()) { form.email.focus(); form.email.reportValidity(); return; }
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = f.sending; status.textContent = "";
      try {
        const r = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!r.ok) throw new Error(r.status);
        form.hidden = true;
        document.getElementById("fb-done").hidden = false;
        document.getElementById("fb-done").scrollIntoView({ block: "center" });
      } catch (err) {
        status.textContent = f.fail;
      } finally {
        btn.disabled = false; btn.textContent = f.send;
      }
    });
    document.getElementById("fb-again").addEventListener("click", () => {
      form.reset(); form.hidden = false; document.getElementById("fb-done").hidden = true;
      form.page.value = location.href; form.message.focus();
    });
  }

  function renderNotFound(lang) {
    setMeta(DATA.channel.name, "");
    main.innerHTML = `<div class="wrap notfound" lang="${lang}"><h1>${T[lang].notFound}</h1><p><a href="/${lang}/" data-link>${T[lang].home}</a></p></div>`;
  }

  function applyFontSize() {
    const el = document.getElementById("text");
    const step = parseInt(store.get("ekthiyo-fs") || "0", 10) || 0;
    if (el) el.style.fontSize = step ? `calc(1em * ${1 + step * 0.1})` : "";
  }

  function route() {
    const parts = location.pathname.split("/").filter(Boolean);
    const lang = parts[0];
    if (!LANGS.includes(lang)) {
      const saved = store.get("ekthiyo-lang");
      const l = LANGS.includes(saved) ? saved : "ne";
      if (parts.length === 0) { history.replaceState(null, "", `/${l}/`); return renderHome(l); }
      setLangUI(l);
      return renderNotFound(l);
    }
    if (parts[1] === "feedback") renderFeedback(lang);
    else if (parts[1]) renderStory(lang, decodeURIComponent(parts[1]));
    else renderHome(lang);
  }

  function go(href) {
    const wasHome = location.pathname.split("/").filter(Boolean).length < 2;
    const toHome = href.split("/").filter(Boolean).length < 2;
    history.pushState(null, "", href);
    route();
    // switching language on the same page keeps the scroll position
    if (!(wasHome && toHome)) window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-link]");
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      if (a.getAttribute("href") === "/") {
        const saved = store.get("ekthiyo-lang");
        return go(`/${LANGS.includes(saved) ? saved : "ne"}/`);
      }
      return go(a.getAttribute("href"));
    }
    const play = e.target.closest("[data-play]");
    if (play) {
      document.getElementById("player").innerHTML =
        `<iframe src="https://www.youtube-nocookie.com/embed/${play.dataset.play}?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      return;
    }
    const chip = e.target.closest("[data-genre]");
    if (chip) {
      ui.genre = chip.dataset.genre;
      document.querySelectorAll(".chip").forEach((c) => { const on = c === chip; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
      renderGrid(document.documentElement.lang);
      return;
    }
    const native = e.target.closest("[data-share-native]");
    if (native) {
      const box = native.closest(".share");
      navigator.share({ title: box.dataset.title, url: box.dataset.url }).catch(() => {});
      return;
    }
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      const box = copy.closest(".share"), label = copy.querySelector("span"), t = T[box.lang] || T.en;
      const done = () => {
        label.textContent = t.copied; copy.classList.add("ok");
        setTimeout(() => { label.textContent = t.copy; copy.classList.remove("ok"); }, 2000);
      };
      const fallback = () => {
        const ta = document.createElement("textarea");
        ta.value = box.dataset.url; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { window.prompt(t.copy, box.dataset.url); }
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(box.dataset.url).then(done, fallback);
      else fallback();
      return;
    }
    const fs = e.target.closest("[data-fs]");
    if (fs) {
      const cur = parseInt(store.get("ekthiyo-fs") || "0", 10) || 0;
      store.set("ekthiyo-fs", String(Math.min(4, Math.max(-2, cur + parseInt(fs.dataset.fs, 10)))));
      applyFontSize();
    }
  });
  window.addEventListener("popstate", route);
  route();
})();
