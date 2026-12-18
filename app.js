const films = window.movieCatalog;
const palettes = ["linear-gradient(140deg,#fa8b6b,#ffbf70 52%,#ee6e88)", "linear-gradient(145deg,#6a58d6,#c56cb5 55%,#ffa96c)", "linear-gradient(140deg,#2e8a91,#72b9a1 50%,#e4b86e)"];

const form = document.querySelector("#preferences");
const runtime = document.querySelector("#runtime");
const runtimeOutput = document.querySelector("#runtime-output");
const yearFilter = document.querySelector("#year-filter");
const filmPrompt = document.querySelector("#film-prompt");
const promptStatus = document.querySelector("#prompt-status");
const resultContent = document.querySelector("#result-content");
const resultCount = document.querySelector("#result-count");
let shownTitles = new Set();
let previousPicks = new Set();
let activePromptCriteria = null;
const translatedPlots = new Map();
const plotStorageKey = "neizlesek.translatedPlots.v1";
try {
  const savedPlots = JSON.parse(localStorage.getItem(plotStorageKey) || "{}");
  Object.entries(savedPlots).forEach(([key, value]) => translatedPlots.set(key, value));
} catch { /* Local translation cache is optional. */ }

runtime.addEventListener("input", () => { runtimeOutput.value = `${runtime.value} dk`; });

document.querySelectorAll('input[name="mood"]').forEach(input => {
  input.addEventListener("change", () => {
    const selected = selectedValues("mood");
    const hint = document.querySelector("#mood-hint");
    if (selected.length > 3) {
      input.checked = false;
      hint.textContent = "En fazla üç mod seçebilirsin.";
    } else {
      hint.textContent = "";
    }
  });
});

function selectedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
}

function normalizePrompt(value) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u");
}

function hasPromptPhrase(query, phrase) {
  if (phrase.includes(" ")) return query.includes(phrase);
  return query.split(/[^a-z0-9]+/).some(word => word === phrase || word.startsWith(phrase));
}

const promptMoodRules = [
  { value: "guldur", phrases: ["komedi", "komik", "guldur", "guleyim", "kahkaha"] },
  { value: "isit", phrases: ["icimi isit", "sicacik", "ic acici", "samimi"] },
  { value: "merak", phrases: ["merak", "gizem", "bilmece"] },
  { value: "heyecan", phrases: ["heyecan", "adrenalin", "aksiyon", "tempolu"] },
  { value: "duygu", phrases: ["duygusal", "aglat", "huzun", "kalbime dokun", "dram"] },
  { value: "hafif", phrases: ["kafa dagit", "yormasin", "hafif", "rahat"] },
  { value: "korku", phrases: ["korku", "urpert", "korkut"] },
  { value: "terskose", phrases: ["ters kose", "surpriz son", "sasirt"] },
  { value: "dusun", phrases: ["dusundur", "dusun", "beynimi calistir", "zeki"] },
  { value: "ilham", phrases: ["ilham", "motivasyon"] },
  { value: "romantik", phrases: ["romantik", "ask", "ask filmi", "ask hikayesi"] },
  { value: "gercek-hikaye", phrases: ["gercek hikaye", "gercek olay", "biyografi"] },
  { value: "nostalji", phrases: ["nostalji", "klasik film", "eski zaman"] }
];

const promptGenreRules = [
  ["Aile", ["aile filmi", "cocuklarla"]], ["Aksiyon", ["aksiyon"]], ["Animasyon", ["animasyon", "cizgi film"]],
  ["Bilim kurgu", ["bilim kurgu", "sci fi", "uzay"]], ["Biyografi", ["biyografi"]], ["Dram", ["dram"]],
  ["Fantastik", ["fantastik", "buyu"]], ["Gerilim", ["gerilim", "thriller"]], ["Gizem", ["gizem", "bilmece"]],
  ["Kara film", ["kara film", "film noir"]], ["Komedi", ["komedi", "komik"]], ["Korku", ["korku", "horror"]],
  ["Macera", ["macera"]], ["Müzik", ["muzik"]], ["Müzikal", ["muzikal"]], ["Romantik", ["romantik", "romance"]],
  ["Savaş", ["savas"]], ["Spor", ["spor"]], ["Suç", ["suc", "polisiye"]], ["Tarih", ["tarih"]], ["Western", ["western", "kovboy"]],
  ["Romantik", ["ask", "ask filmi", "ask hikayesi"]]
];

function applyPrompt() {
  const raw = filmPrompt.value.trim();
  const query = normalizePrompt(raw);
  activePromptCriteria = null;
  if (!raw) {
    promptStatus.textContent = "Önce nasıl bir film aradığını yaz.";
    return;
  }

  const moods = promptMoodRules.filter(rule => rule.phrases.some(phrase => hasPromptPhrase(query, phrase))).map(rule => rule.value).slice(0, 3);
  const genres = promptGenreRules.filter(([, phrases]) => phrases.some(phrase => hasPromptPhrase(query, phrase))).map(([genre]) => genre);
  const yearMatch = query.match(/\b(19\d{2}|20\d{2})\b/);
  const runtimeMatch = query.match(/\b(\d{1,3})\s*(dk|dakika\w*|sa\w*|saat\w*)\b/);
  const unsupported = /\b(dizi|belgesel)\b/.test(query);
  if (!moods.length && !genres.length && !yearMatch && !runtimeMatch) {
    promptStatus.textContent = unsupported
      ? "Dizi ve belgesel henüz film kataloğumuzda yok. Filmler için tür, mod, yıl veya süre yazabilirsin."
      : "Tarifinden bir filtre yakalayamadım. Örn. “2010 sonrası, komik ve 100 dakikadan kısa”.";
    return;
  }

  const duration = runtimeMatch ? Number(runtimeMatch[1]) * (runtimeMatch[2].startsWith("sa") ? 60 : 1) : 240;
  activePromptCriteria = { moods, genres, minYear: yearMatch ? Number(yearMatch[1]) : 0, maxMinutes: duration, avoids: [] };
  shownTitles.clear();
  previousPicks.clear();
  promptStatus.textContent = `Tarifine göre önerileri getiriyorum${unsupported ? ". Dizi ve belgesel henüz film kataloğumuzda yok." : "."}`;
  renderRecommendation(activePromptCriteria);
}

document.querySelector("#apply-prompt").addEventListener("click", applyPrompt);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

async function translatePlot(film, index) {
  const key = `${film.title} (${film.year})`;
  const paragraph = document.querySelector(`#plot-${index}`);
  if (!paragraph || paragraph.dataset.filmKey !== key) return;
  if (translatedPlots.has(key)) {
    paragraph.textContent = translatedPlots.get(key);
    return;
  }
  try {
    const query = new URLSearchParams({ q: film.why, langpair: "en|tr", mt: "1" });
    const response = await fetch(`https://api.mymemory.translated.net/get?${query}`, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error("Translation failed");
    const data = await response.json();
    const translated = Number(data.responseStatus) === 200 ? data.responseData?.translatedText?.trim() : "";
    if (!translated) throw new Error("Translation missing");
    translatedPlots.set(key, translated);
    try { localStorage.setItem(plotStorageKey, JSON.stringify(Object.fromEntries(translatedPlots))); } catch { /* Browser storage can be disabled. */ }
    const current = document.querySelector(`#plot-${index}`);
    if (current?.dataset.filmKey === key) current.textContent = translated;
  } catch {
    const current = document.querySelector(`#plot-${index}`);
    if (current?.dataset.filmKey === key) current.textContent = "Türkçe konu özeti şu anda yüklenemedi.";
  }
}

function getMatches(promptCriteria = null) {
  const moods = promptCriteria ? promptCriteria.moods : selectedValues("mood");
  const genres = promptCriteria ? promptCriteria.genres : selectedValues("genre");
  const avoids = promptCriteria ? promptCriteria.avoids : selectedValues("avoid");
  const maxMinutes = promptCriteria ? promptCriteria.maxMinutes : Number(runtime.value);
  const minYear = promptCriteria ? promptCriteria.minYear : Number(yearFilter.value);
  if (!moods.length && !promptCriteria) return { error: "mood" };

  const matches = films
    .filter(film => film.minutes <= maxMinutes && film.year >= minYear && (!moods.length || moods.some(mood => film.moods.includes(mood))) && (!genres.length || genres.some(genre => film.genres.includes(genre))) && !avoids.some(tag => (film.content || []).includes(tag)))
    .map(film => {
      const genreHits = genres.filter(genre => film.genres.includes(genre)).length;
      const moodHits = moods.filter(mood => film.moods.includes(mood)).length;
      // Put films whose main genre matches the request ahead of cross-genre titles.
      const leadGenreHit = genres.includes(film.genres[0]) ? 10 : 0;
      const score = 4 + moodHits * 2 + genreHits * 3 + leadGenreHit + (film.minutes <= maxMinutes - 20 ? 1 : 0);
      return { film, score, genreHits };
    })
    .sort((a, b) => b.score - a.score || a.film.minutes - b.film.minutes);
  return { matches };
}

function renderRecommendation(promptCriteria = null) {
  const result = getMatches(promptCriteria);
  if (result.error === "mood") {
    resultCount.textContent = "ÖNCE BİR TERCİHİNİ ANLAT";
    resultContent.innerHTML = `<div class="no-match"><div class="no-match-icon">☻</div><h2>Bu akşam nasıl hissediyorsun?</h2><p>Bir mod seç ya da yukarıdaki kutuya nasıl bir film aradığını yaz.</p></div>`;
    document.querySelector(".mood-grid").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const { matches } = result;
  if (!matches.length) {
    resultCount.textContent = "BU KEZ EŞLEŞME YOK";
    resultContent.innerHTML = `<div class="no-match"><div class="no-match-icon">✳</div><h2>Bu filtrelerle film bulamadım.</h2><p>Süreyi artırmayı ya da seçtiğin türlerden birini kaldırmayı dene.</p><button class="clear-button reset-filters" type="button">Filtreleri gevşet</button></div>`;
    document.querySelector(".reset-filters").addEventListener("click", () => {
      document.querySelectorAll('input[name="avoid"],input[name="genre"]').forEach(input => { input.checked = false; });
      runtime.value = "145"; runtimeOutput.value = "145 dk"; yearFilter.value = "0"; renderRecommendation();
    });
    return;
  }

  const keyFor = match => `${match.film.title} (${match.film.year})`;
  const needed = Math.min(3, matches.length);
  let fresh = matches.filter(match => !shownTitles.has(keyFor(match)));
  if (fresh.length < needed) {
    const notInPrevious = matches.filter(match => !previousPicks.has(keyFor(match)) && !fresh.some(item => keyFor(item) === keyFor(match)));
    fresh = [...fresh, ...notInPrevious];
  }
  if (fresh.length < needed) {
    const fill = matches.filter(match => !fresh.some(item => keyFor(item) === keyFor(match)));
    fresh = [...fresh, ...fill];
  }
  if (fresh.length < needed) { shownTitles.clear(); fresh = matches; }
  const byScore = new Map();
  fresh.forEach(match => byScore.set(match.score, [...(byScore.get(match.score) || []), match]));
  const ordered = [...byScore.keys()].sort((a, b) => b - a).flatMap(score => byScore.get(score).sort(() => Math.random() - 0.5));
  const picks = ordered.slice(0, needed);
  if (matches.length > needed && picks.every(match => previousPicks.has(keyFor(match)))) {
    const replacement = matches.find(match => !previousPicks.has(keyFor(match)) && !picks.some(item => keyFor(item) === keyFor(match)));
    if (replacement) picks[picks.length - 1] = replacement;
  }
  picks.forEach(match => shownTitles.add(keyFor(match)));
  previousPicks = new Set(picks.map(keyFor));
  resultCount.textContent = `${matches.length} FİLM UYUYOR`;
  resultContent.innerHTML = `<div class="recommendation-list">${picks.map(({ film }, index) => `
    <article class="recommendation-card">
      <div class="match-art" style="background:${palettes[index % palettes.length]}"><img class="poster-image" id="poster-${index}" src="${escapeHtml(film.poster)}" alt="${escapeHtml(film.title)} film kapağı" loading="lazy" /><span class="art-symbol" aria-hidden="true">${escapeHtml(film.title.slice(0, 2).toUpperCase())}</span><span class="art-year" aria-hidden="true">${film.year}</span></div>
      <div class="film-details"><div class="film-tags">${film.genres.slice(0, 2).map(tag => `<span class="film-tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <h2 class="film-title">${escapeHtml(film.title)}</h2><div class="film-meta">${film.minutes} dk <span aria-hidden="true">·</span> ${film.genres.map(escapeHtml).join(" / ")}</div><a class="imdb-link" href="https://www.imdb.com/find/?q=${encodeURIComponent(film.title)}" target="_blank" rel="noopener noreferrer">IMDb'de incele ↗</a>
        <p class="film-why" id="plot-${index}" data-film-key="${escapeHtml(`${film.title} (${film.year})`)}">Türkçe konu özeti hazırlanıyor…</p></div>
    </article>`).join("")}</div>${matches.length <= 3 ? `<p class="repeat-note">Bu seçimlerle yalnızca ${matches.length} film eşleşti; liste yenilenince filmler tekrar görünebilir.</p>` : ""}<button class="another-button refresh-list" type="button">Yeni 3 film öner <span aria-hidden="true">↻</span></button>`;
  resultContent.querySelectorAll(".poster-image").forEach(image => { image.onerror = () => { image.hidden = true; }; });
  picks.forEach(({ film }, index) => translatePlot(film, index));
  document.querySelector(".refresh-list").addEventListener("click", () => renderRecommendation(activePromptCriteria));
  document.querySelector(".results-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

form.addEventListener("submit", event => { event.preventDefault(); activePromptCriteria = null; shownTitles.clear(); previousPicks.clear(); renderRecommendation(); });

const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
feedbackForm.addEventListener("submit", async event => {
  event.preventDefault();
  const accessKey = feedbackForm.elements.access_key.value.trim();
  if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
    feedbackStatus.textContent = "Anonim gönderimi açmak için Web3Forms erişim anahtarı eklenmeli.";
    feedbackStatus.classList.add("status-warning");
    return;
  }
  const button = feedbackForm.querySelector("button");
  button.disabled = true; button.textContent = "Gönderiliyor…";
  try {
    const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(feedbackForm) });
    const data = await response.json();
    if (!data.success) throw new Error(data.message || "Gönderim başarısız.");
    feedbackForm.reset();
    feedbackStatus.textContent = "Geldi, teşekkürler! Geri bildirimin anonim olarak iletildi.";
    feedbackStatus.classList.remove("status-warning");
  } catch {
    feedbackStatus.textContent = "Gönderilemedi. İnternet bağlantını ve erişim anahtarını kontrol et.";
    feedbackStatus.classList.add("status-warning");
  } finally { button.disabled = false; button.innerHTML = 'Anonim gönder <span aria-hidden="true">↗</span>'; }
});

