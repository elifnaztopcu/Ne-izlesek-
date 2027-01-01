const uiText = {
  tr: {
    mediaType:"Ne izlemek istersin?", anyMedia:"Film veya dizi", movie:"Film", series:"Dizi", era:"Yapım tercihi", recent:"Güncel yapımlara öncelik ver", classic:"Zamansız klasikler (2000 öncesi)", anyEra:"Fark etmez", platform:"Yayın platformu (kaynak bilgisi)", anyPlatform:"Tüm platformlar", platformNote:"Platform bilgisi kaynakta belirtilen yayıncıdır; Türkiye’deki erişim değişebilir.", episode:"dk/bölüm (yaklaşık)", source:"Kaynağı incele",
    archiveButton: "Arşiv", messageButton: "Geri bildirim", excludeWatched: "İzlediklerimi önerme",
    yourLibrary: "FİLM KÜTÜPHANEN", archiveTitle: "İzlediklerim", backToSuggestions: "Önerilere dön",
    watched: "İzledim", unwatch: "Kaldır", emptyArchive: "Henüz film işaretlemedin. Önerilerde ‘İzledim’ düğmesini kullanabilirsin.",
    minutes: "dk", imdb: "IMDb'de incele", loading: "Konu özeti hazırlanıyor…", plotError: "Konu özeti şu anda yüklenemedi.", plotFallback: "Türkçe çeviri şu anda kullanılamıyor. Orijinal İngilizce özet:",
    results: "FİLM & DİZİ ÖNERİLERİ", choose: "MODUNU SEÇ", matches: "YAPIM UYUYOR", refresh: "Yeni 3 öneri göster",
    maxMoods: "En fazla üç mod seçebilirsin.", noChoice: "ÖNCE BİR TERCİHİNİ ANLAT",
    feeling: "Bu akşam nasıl hissediyorsun?", chooseHelp: "Bir mod seç ya da yukarıdaki kutuya nasıl bir film aradığını yaz.",
    noMatch: "BU KEZ EŞLEŞME YOK", noMatchTitle: "Bu filtrelerle film bulamadım.",
    noMatchHelp: "Süreyi artırmayı ya da seçtiğin türlerden birini kaldırmayı dene.", reset: "Filtreleri gevşet",
    repeat: "Bu seçimlerle yalnızca", repeatEnd: "film eşleşti; liste yenilenince filmler tekrar görünebilir.",
    promptEmpty: "Önce nasıl bir film aradığını yaz.", promptUnsupported: "Belgeseller henüz katalogda yok. Film veya dizi için tür, mod, yıl veya süre yazabilirsin.",
    promptUnknown: "Tarifinden bir filtre yakalayamadım. Örn. “2010 sonrası, komik ve 100 dakikadan kısa”.",
    found: "Tarifine uygun", foundEnd: "yapım buldum.", noPromptMatch: "Bu tarifle eşleşen film bulamadım. Türünü ya da süresini değiştirip dene.",
    unsupportedNote: " Belgeseller henüz katalogda yok.",
    sending: "Gönderiliyor…", sendingStatus: "Geri bildirimin gönderiliyor…", sent: "Geldi, teşekkürler! Geri bildirimin anonim olarak iletildi.",
    sendError: "Gönderilemedi. İnternet bağlantını ve erişim anahtarını kontrol et.", send: "Anonim gönder"
  },
  en: {
    mediaType:"What would you like to watch?", anyMedia:"Movie or series", movie:"Movie", series:"Series", era:"Release preference", recent:"Prioritize recent titles", classic:"Timeless classics (before 2000)", anyEra:"No preference", platform:"Original / listed platform", anyPlatform:"All platforms", platformNote:"Platform is the listed broadcaster; availability varies by country.", episode:"min/episode (approx.)", source:"View source",
    archiveButton: "Archive", messageButton: "Feedback", excludeWatched: "Exclude watched films",
    yourLibrary: "YOUR FILM LIBRARY", archiveTitle: "Watched films", backToSuggestions: "Back to suggestions",
    watched: "Watched", unwatch: "Remove", emptyArchive: "No films saved yet. Use the Watched button on a suggestion.",
    minutes: "min", imdb: "View on IMDb", loading: "Loading the synopsis…", plotError: "The synopsis could not be loaded.", plotFallback: "Translation is currently unavailable. Original English synopsis:",
    results: "MOVIE & SERIES SUGGESTIONS", choose: "CHOOSE A MOOD", matches: "MATCHES", refresh: "Suggest 3 more",
    maxMoods: "You can choose up to three moods.", noChoice: "CHOOSE A PREFERENCE FIRST",
    feeling: "How are you feeling tonight?", chooseHelp: "Choose a mood or describe your film in the box above.",
    noMatch: "NO MATCHES", noMatchTitle: "No films match these filters.",
    noMatchHelp: "Try allowing more time or removing a genre.", reset: "Relax filters",
    repeat: "Only", repeatEnd: "films match these choices, so they may appear again.",
    promptEmpty: "Describe the film you are looking for first.", promptUnsupported: "Documentaries are not in the catalog yet. Try a movie or series genre, mood, year or duration.",
    promptUnknown: "I couldn't identify a filter. Try “a funny film after 2010 under 100 minutes”.",
    found: "Found", foundEnd: "titles matching your description.", noPromptMatch: "No films match this description. Try changing the genre or duration.",
    unsupportedNote: " Documentaries are not in the catalog yet.",
    sending: "Sending…", sendingStatus: "Sending your feedback…", sent: "Thank you! Your anonymous feedback was sent.",
    sendError: "Couldn't send. Check your connection and access key.", send: "Send anonymously"
  }
};
const genreEnglish = {
  "Komedi":"Comedy","Romantik":"Romance","Gizem":"Mystery","Macera":"Adventure","Bilim kurgu":"Sci-fi",
  "Animasyon":"Animation","Korku":"Horror","Gerilim":"Thriller","Aksiyon":"Action","Dram":"Drama",
  "Fantastik":"Fantasy","Suç":"Crime","Aile":"Family","Biyografi":"Biography","Kara film":"Film noir",
  "Müzik":"Music","Müzikal":"Musical","Savaş":"War","Spor":"Sport","Tarih":"History","Western":"Western"
};
const staticEnglish = {
  ".eyebrow":"Karar uzadıysa filmi birlikte bulalım.",
  ".hero-text":"Describe a film or choose a mood. We'll find three titles for you.",
  ".prompt-copy .step-label":"SEARCH BY DESCRIPTION", "#prompt-title":"Describe a movie or series",
  ".prompt-copy > p:last-child":"Tell us what you want to watch without selecting a mood.",
  ".prompt-search .sr-only":"What kind of film are you looking for?", "#apply-prompt":"Find suggestions ↗",
  "#prompt-status":"Describe a film to find matches. Your text stays on this device.",
  ".section-heading .step-label":"OR CHOOSE A MOOD", ".section-heading h2":"Choose your preferences",
  ".year-group label[for=year-filter]":"Release year", ".range-labels span:first-child":"Short watch",
  ".range-labels span:last-child":"A long evening", ".find-button > span:nth-child(2)":"Find a suggestion",
  ".privacy-note":"Your preferences stay on this device. Only the film synopsis is sent for translation.",
  ".feedback-section .step-label":"TELL US", "#feedback-title":"Did the suggestion work?",
  ".feedback-copy":"Tell us what you watched and what we could improve. No name or email needed.",
  ".feedback-form .sr-only":"Your anonymous feedback", ".feedback-button":"Send anonymously",
  "#feedback-status":"Your anonymous feedback is sent by email.", ".site-footer > span":"Enjoy your evening.",
  ".footer-link":"About the app", ".result-label":"FILM SUGGESTIONS",
  ".result-content > h2":"What should we watch tonight?", ".result-content > p":"Choose a mood and we'll suggest three films.",
  ".result-footer > span:last-child":"We match IMDb classics and sourced recent movies and series. Platform and runtime information may vary."
};
const moodEnglish = {
  guldur:"Make me laugh", isit:"Warm and comforting", merak:"Spark my curiosity", heyecan:"Get my heart racing",
  duygu:"Move me", hafif:"Easy watching", korku:"Something spooky", terskose:"Surprise me",
  dusun:"Make me think", ilham:"Inspire me", romantik:"Something romantic", nostalji:"Nostalgic"
};
const storageRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const storageWrite = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled. */ } };
let language = storageRead("neizlesek.language.v1", "tr") === "en" ? "en" : "tr";
const savedWatched = storageRead("neizlesek.watched.v1", []);
const watchedFilms = new Set(Array.isArray(savedWatched) ? savedWatched.filter(item => typeof item === "string") : []);
const filmKey = film => film.title + " (" + film.year + ")";
function highResolutionPoster(url) {
  if (!url) return "";
  try {
    const source = new URL(url);
    if (!/(^|\.)((media-)?amazon\.com|ssl-images-amazon\.com|images-amazon\.com)$/.test(source.hostname)) return url;
    if (!/\._V1_[^/]*\.(jpe?g|png)$/i.test(source.pathname)) return url;
    source.pathname = source.pathname.replace(/\._V1_[^/]*\.(jpe?g|png)$/i, "._V1_QL85_UX600_.$1");
    return source.href;
  } catch { return url; }
}
const posterOverrides = {
  "Hachi: A Dog's Tale (2009)": "https://upload.wikimedia.org/wikipedia/en/b/be/Hachi_poster.jpg"
};
function posterSource(film) {
  return posterOverrides[filmKey(film)] || window.filmPosterOverrides?.[filmKey(film)] || highResolutionPoster(film.poster);
}
async function posterFallback(image, original, title, year) {
  if (image.dataset.posterLoading === "true") return;
  if (original && image.getAttribute("src") !== original && !image.dataset.triedOriginal && !posterOverrides[title + " (" + year + ")"]) {
    image.dataset.triedOriginal = "true";
    image.src = original;
    return;
  }
  if (!title || image.dataset.triedWiki) { image.hidden = true; return; }
  image.dataset.triedWiki = "true";
  image.dataset.posterLoading = "true";
  try {
    for (const page of [title + " (" + year + " film)", title]) {
      try {
        const response = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(page), { signal: AbortSignal.timeout(8000) });
        if (!response.ok) continue;
        const data = await response.json();
        const description = (data.description || "").toLowerCase();
        if (!description.includes("film") || !description.includes(String(year)) || !data.thumbnail?.source) continue;
        image.dataset.posterLoading = "false";
        image.src = data.thumbnail.source;
        return;
      } catch { /* Try the next title. */ }
    }
  } finally { image.dataset.posterLoading = "false"; }
  image.hidden = true;
}
async function loadSeriesPoster(image, film) {
  const id = film.source?.match(/tvmaze\.com\/shows\/(\d+)\//)?.[1];
  if (!id) { image.hidden = true; return; }
  try {
    const response = await fetch(`https://api.tvmaze.com/shows/${id}`, {signal: AbortSignal.timeout(8000)});
    if (!response.ok) throw new Error('Poster unavailable');
    const data = await response.json();
    if (String(data.id) !== id || !data.image?.original?.startsWith('https://')) throw new Error('Poster missing');
    image.src = data.image.original; image.hidden = false;
  } catch { image.hidden = true; }
}
const t = key => uiText[language][key] || key;
const genreName = name => language === "en" ? (genreEnglish[name] || name) : name;
let originalText = new Map();
let originalLegends = new Map();
function initializeUI() {
  document.querySelectorAll("[data-i18n]").forEach(el => originalText.set(el, el.textContent));
  Object.keys(staticEnglish).forEach(selector => {
    document.querySelectorAll(selector).forEach(el => originalText.set(el, el.textContent));
  });
  document.querySelectorAll(".control-group legend:not(.time-legend)").forEach(el => originalLegends.set(el, el.innerHTML));
  document.querySelectorAll(".mood-option input, .choice-chip input, #year-filter option, .art-ticket span, .art-caption, .time-legend > span").forEach(el => {
    const target = el.matches("input") ? el.nextElementSibling?.nextElementSibling || el.nextElementSibling : el;
    if (target) originalText.set(target, target.textContent);
  });
  document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => {
    language = button.dataset.language;
    storageWrite("neizlesek.language.v1", language);
    applyLanguage();
    renderArchive();
    if (typeof redrawCurrentResults === "function") redrawCurrentResults();
  }));
  const dialog = document.querySelector("#feedback-dialog");
  document.querySelector("#feedback-toggle").addEventListener("click", () => dialog.showModal());
  document.querySelector("#feedback-close").addEventListener("click", () => dialog.close());
  applyLanguage();
  renderArchive();
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.title = language === "en" ? "Ne İzlesek? — Tonight’s film" : "Ne İzlesek? — Bu akşamın filmi";
  document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  originalText.forEach((value, el) => { if (el.isConnected) el.textContent = value; });
  originalLegends.forEach((value, el) => { el.innerHTML = value; });
  if (language === "en") {
    Object.entries(staticEnglish).forEach(([selector, value]) => document.querySelectorAll(selector).forEach(el => { if (value) el.textContent = value; }));
    document.querySelectorAll(".mood-option input").forEach(input => { input.parentElement.lastElementChild.textContent = moodEnglish[input.value]; });
    document.querySelectorAll(".choice-chip input").forEach(input => {
      const names = {"yoğun gerilim":"Intense tension","korku":"Horror","üzücü ton":"Sad tone","şiddet":"Violence"};
      input.parentElement.lastElementChild.textContent = input.name === "genre" ? genreName(input.value) : names[input.value];
    });
    const legends = document.querySelectorAll(".control-group > legend");
    if (legends[0]) legends[0].textContent = "Your mood · choose up to 3";
    if (legends[1]) legends[1].textContent = "Genre · optional";
    if (legends[2]) legends[2].textContent = "Avoid tonight · optional";
    document.querySelector("#year-filter").options[0].textContent = "All years";
    [...document.querySelector("#year-filter").options].slice(1).forEach(option => { option.textContent = option.value + " onwards"; });
    document.querySelector(".time-legend > span").textContent = "How much time do you have?";
    document.querySelector(".eyebrow").innerHTML = '<span class="eyebrow-spark">✳</span> Let’s find a film for tonight.';
    document.querySelector("#hero-title").innerHTML = "What to watch<br><span>tonight?</span>";
    document.querySelector(".art-ticket span").textContent = "TONIGHT";
    document.querySelector(".art-caption").innerHTML = "take<br>some time<br>for yourself";
    document.querySelector("#film-prompt").placeholder = "E.g. a funny film after 2010, under 100 minutes";
    document.querySelector("#feedback-message").placeholder = "Did the suggestion work? What was missing?";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  } else {
    document.querySelector("#hero-title").innerHTML = "Ne izlesek<br><span>bu akşam?</span>";
    document.querySelector(".eyebrow").innerHTML = '<span class="eyebrow-spark">✳</span> Karar uzadıysa filmi birlikte bulalım.';
    document.querySelector(".art-caption").innerHTML = "biraz<br>kendine<br>zaman ayır";
    document.querySelector("#film-prompt").placeholder = "Örn. 2010 sonrası, komik ve 100 dakikadan kısa bir film";
    document.querySelector("#feedback-message").placeholder = "Öneri tuttu mu? Ne eksikti?";
  }
  document.querySelector("#runtime-output").value = document.querySelector("#runtime").value + " " + t("minutes");
  const sticker = document.querySelector(".empty-sticker");
  if (sticker) sticker.innerHTML = language === "en" ? "<span>✦</span> Choose a mood<br>See 3 films" : "<span>✦</span> Modunu seç<br>3 film gör";
  if (!document.querySelector(".recommendation-list")) document.querySelector("#result-count").textContent = t("choose");
}
function setWatched(key, value) {
  if (value) watchedFilms.add(key); else watchedFilms.delete(key);
  storageWrite("neizlesek.watched.v1", [...watchedFilms]);
  renderArchive();
}
function renderArchive() {
  document.querySelector("#archive-count").textContent = watchedFilms.size;
  const list = document.querySelector("#archive-list");
  if (!list) return;
  const entries = [...watchedFilms].map(key => window.movieCatalog.find(film => filmKey(film) === key)).filter(Boolean);
  list.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement("div"); empty.className = "archive-empty";
    const p = document.createElement("p"); p.textContent = t("emptyArchive");
    const link = document.createElement("a"); link.className = "top-action message-action"; link.href = "index.html"; link.textContent = t("backToSuggestions");
    empty.append(p, link); list.append(empty); return;
  }
  entries.forEach(film => {
    const row = document.createElement("article"); row.className = "archive-row";
    const cover = document.createElement("div"); cover.className = "archive-cover";
    const fallback = document.createElement("span"); fallback.className = "archive-cover-fallback"; fallback.textContent = film.title.slice(0, 2).toUpperCase();
    const poster = document.createElement("img");
    poster.className = "archive-poster";
    if (posterSource(film)) poster.src = posterSource(film); else poster.hidden = true;
    poster.alt = "";
    poster.loading = "lazy";
    poster.addEventListener("error", () => posterFallback(poster, film.poster, film.title, film.year));
    if (!posterSource(film) && film.type === "series") loadSeriesPoster(poster, film);
    cover.append(fallback, poster);
    const details = document.createElement("div"); details.className = "archive-details";
    const title = document.createElement("strong"); title.textContent = film.title;
    const meta = document.createElement("small"); meta.textContent = film.year + " · " + t(film.type === "series" ? "series" : "movie") + " · " + film.genres.map(genreName).join(" / ");
    details.append(title, meta);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "clear-button"; remove.textContent = t("unwatch");
    remove.addEventListener("click", () => { setWatched(filmKey(film), false); if (typeof redrawCurrentResults === "function") redrawCurrentResults(); });
    row.append(cover, details, remove); list.append(row);
  });
}
function syncSavedPreferences() {
  const saved = storageRead("neizlesek.watched.v1", []);
  watchedFilms.clear();
  if (Array.isArray(saved)) saved.filter(key => typeof key === "string").forEach(key => watchedFilms.add(key));
  language = storageRead("neizlesek.language.v1", "tr") === "en" ? "en" : "tr";
  if (document.querySelector("#preferences") && typeof applyLanguage === "function") {
    applyLanguage();
    if (typeof redrawCurrentResults === "function") redrawCurrentResults();
  } else if (typeof updateArchiveLanguage === "function") updateArchiveLanguage();
  renderArchive();
}
window.addEventListener("pageshow", event => { if (event.persisted) syncSavedPreferences(); });
window.addEventListener("storage", event => {
  if (event.key === "neizlesek.watched.v1" || event.key === "neizlesek.language.v1") syncSavedPreferences();
});
