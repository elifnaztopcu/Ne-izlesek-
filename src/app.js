const films = window.movieCatalog;
const palettes = ["linear-gradient(140deg,#fa8b6b,#ffbf70 52%,#ee6e88)", "linear-gradient(145deg,#6a58d6,#c56cb5 55%,#ffa96c)", "linear-gradient(140deg,#6949df,#ff9c78 54%,#ffd66e)"];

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
let currentPicks = null;
let currentMatchCount = 0;
const translatedPlots = new Map();
const plotStorageKey = "neizlesek.translatedPlots.v1";
try {
  const savedPlots = JSON.parse(localStorage.getItem(plotStorageKey) || "{}");
  Object.entries(savedPlots).forEach(([key, value]) => translatedPlots.set(key, value));
} catch { /* Local translation cache is optional. */ }

runtime.addEventListener("input", () => { runtimeOutput.value = runtime.value + " " + t("minutes"); });

document.querySelectorAll('input[name="mood"]').forEach(input => {
  input.addEventListener("change", () => {
    const selected = selectedValues("mood");
    const hint = document.querySelector("#mood-hint");
    if (selected.length > 3) {
      input.checked = false;
      hint.textContent = t("maxMoods");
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
  { value: "nostalji", phrases: ["nostalji", "klasik film", "eski zaman"] }
];

const promptGenreRules = [
  ["Aile", ["aile filmi", "cocuklarla"]], ["Aksiyon", ["aksiyon"]], ["Animasyon", ["animasyon", "cizgi film"]],
  ["Bilim kurgu", ["bilim kurgu", "sci fi", "uzay"]], ["Biyografi", ["biyografi", "gercek hikaye", "gercek olay"]], ["Dram", ["dram"]],
  ["Fantastik", ["fantastik", "buyu"]], ["Gerilim", ["gerilim", "thriller"]], ["Gizem", ["gizem", "bilmece"]],
  ["Kara film", ["kara film", "film noir"]], ["Komedi", ["komedi", "komik"]], ["Korku", ["korku", "horror"]],
  ["Macera", ["macera"]], ["Müzik", ["muzik"]], ["Müzikal", ["muzikal"]], ["Romantik", ["romantik", "romance"]],
  ["Savaş", ["savas"]], ["Spor", ["spor"]], ["Suç", ["suc", "polisiye"]], ["Tarih", ["tarih"]], ["Western", ["western", "kovboy"]],
  ["Romantik", ["ask", "ask filmi", "ask hikayesi"]]
];
const englishMoodPhrases = {
  guldur:["funny","comedy","laugh"], isit:["heartwarming","cozy","comforting"], merak:["mystery","curious"],
  heyecan:["exciting","action","adrenaline"], duygu:["emotional","sad","moving"], hafif:["lighthearted","easy watching"],
  korku:["scary","horror","spooky"], terskose:["plot twist","twist ending"], dusun:["thought provoking","mind bending"],
  ilham:["inspiring","inspirational"], romantik:["romantic","romance"], nostalji:["nostalgic","classic"]
};
promptMoodRules.forEach(rule => rule.phrases.push(...englishMoodPhrases[rule.value]));
const englishGenrePhrases = {
  "Aile":["family"],"Aksiyon":["action"],"Animasyon":["animation","animated"],"Bilim kurgu":["science fiction","sci fi"],
  "Biyografi":["biography","biographical"],"Dram":["drama"],"Fantastik":["fantasy"],"Gerilim":["thriller"],
  "Gizem":["mystery"],"Kara film":["film noir"],"Komedi":["comedy","funny"],"Korku":["horror"],
  "Macera":["adventure"],"Müzik":["music"],"Müzikal":["musical"],"Romantik":["romance","romantic"],
  "Savaş":["war"],"Spor":["sport"],"Suç":["crime"],"Tarih":["history","historical"],"Western":["western"]
};
promptGenreRules.forEach(([genre, phrases]) => phrases.push(...(englishGenrePhrases[genre] || [])));

function applyPrompt() {
  const raw = filmPrompt.value.trim();
  const query = normalizePrompt(raw);
  activePromptCriteria = null;
  if (!raw) {
    promptStatus.textContent = t("promptEmpty");
    promptStatus.dataset.state = "error";
    return;
  }

  const moods = promptMoodRules.filter(rule => rule.phrases.some(phrase => hasPromptPhrase(query, phrase))).map(rule => rule.value).slice(0, 3);
  const genres = promptGenreRules.filter(([, phrases]) => phrases.some(phrase => hasPromptPhrase(query, phrase))).map(([genre]) => genre);
  const yearMatch = query.match(/\b(19\d{2}|20\d{2})\b/);
  const runtimeMatch = query.match(/\b(\d{1,3})\s*(dk|dakika\w*|sa\w*|minutes?|mins?|hours?|hrs?)\b/);
  const unsupported = /\b(belgesel|documentary)\b/.test(query);
  const type = /\b(dizi\w*|series|tv show\w*)\b/.test(query) ? "series" : /\b(film\w*|movie\w*)\b/.test(query) ? "movie" : "any";
  const platform = /netflix/.test(query) ? "Netflix" : /prime video|amazon/.test(query) ? "Prime Video" : /disney/.test(query) ? "Disney+" : /hbo|max platform/.test(query) ? "HBO Max" : "any";
  const era = /klasik|nostalji|classic/.test(query) ? "classic" : "recent";
  const young = /genclik|genc\b|teen|young adult|lise|universite/.test(query);
  if (!moods.length && !genres.length && !yearMatch && !runtimeMatch && type === "any" && platform === "any" && !young && !/guncel|yeni|recent|new|klasik|classic/.test(query)) {
    promptStatus.textContent = unsupported
      ? t("promptUnsupported") : t("promptUnknown");
    promptStatus.dataset.state = "error";
    return;
  }

  if (unsupported) { promptStatus.textContent = language === "en" ? "Documentaries are not yet supported." : "Belgeseller henüz desteklenmiyor."; promptStatus.dataset.state = "error"; return; }
  const duration = runtimeMatch ? Number(runtimeMatch[1]) * (/^(sa|hour|hr)/.test(runtimeMatch[2]) ? 60 : 1) : 240;
  activePromptCriteria = { moods, genres, minYear: yearMatch ? Number(yearMatch[1]) : 0, maxMinutes: duration, avoids: [], type, platform, era, young };
  shownTitles.clear();
  previousPicks.clear();
  const matchingCount = getMatches(activePromptCriteria).matches.length;
  promptStatus.textContent = matchingCount
    ? t("found") + " " + matchingCount + " " + t("foundEnd") + (unsupported ? t("unsupportedNote") : "")
    : t("noPromptMatch");
  promptStatus.dataset.state = matchingCount ? "success" : "error";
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
  if (language === "en") {
    paragraph.textContent = film.why;
    paragraph.dataset.state = "ready";
    return;
  }
  if (film.whyTr) { paragraph.textContent = film.whyTr; paragraph.dataset.state = "ready"; return; }
  if (translatedPlots.has(key)) {
    paragraph.textContent = translatedPlots.get(key);
    paragraph.dataset.state = "ready";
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
    if (language === "tr" && current?.dataset.filmKey === key) {
      current.textContent = translated;
      current.dataset.state = "ready";
    }
  } catch {
    const current = document.querySelector(`#plot-${index}`);
    if (language === "tr" && current?.dataset.filmKey === key) {
      current.textContent = film.why ? `${t("plotFallback")} ${film.why}` : t("plotError");
      current.dataset.state = film.why ? "fallback" : "error";
    }
  }
}

function getMatches(promptCriteria = null) {
  const moods = promptCriteria ? promptCriteria.moods : selectedValues("mood");
  const genres = promptCriteria ? promptCriteria.genres : selectedValues("genre");
  const avoids = promptCriteria ? promptCriteria.avoids : selectedValues("avoid");
  const maxMinutes = promptCriteria ? promptCriteria.maxMinutes : Number(runtime.value);
  const minYear = promptCriteria ? promptCriteria.minYear : Number(yearFilter.value);
  const type = promptCriteria?.type || document.querySelector("#media-type")?.value || "any";
  const platform = promptCriteria?.platform || document.querySelector("#platform-filter")?.value || "any";
  const era = promptCriteria?.era || document.querySelector("#era-filter")?.value || "recent";
  const young = !!promptCriteria?.young;
  if (!moods.length && !genres.length && !promptCriteria && type === "any" && platform === "any" && !minYear && era !== "classic") return { error: "mood" };

  const matches = films
    .filter(film => (!document.querySelector("#exclude-watched").checked || !watchedFilms.has(filmKey(film))) && film.minutes <= maxMinutes && film.year >= minYear && (type === "any" || (film.type || "movie") === type) && (platform === "any" || (film.platforms || []).includes(platform)) && (era !== "classic" || film.year < 2000) && (!young || (film.tags || []).includes("young-adult")) && (!moods.length || moods.some(mood => film.moods.includes(mood))) && (!genres.length || genres.some(genre => film.genres.includes(genre))) && !avoids.some(tag => (film.content || []).includes(tag)))
    .map(film => {
      const genreHits = genres.filter(genre => film.genres.includes(genre)).length;
      const moodHits = moods.filter(mood => film.moods.includes(mood)).length;
      // Put films whose main genre matches the request ahead of cross-genre titles.
      const leadGenreHit = genres.includes(film.genres[0]) ? 10 : 0;
      // Recency is a preference, not a replacement for mood and genre matching.
      const recency = era === "recent" ? (film.year >= 2024 ? 8 : film.year >= 2021 ? 6 : film.year >= 2015 ? 2 : 0) : 0;
      const score = 4 + moodHits * 4 + genreHits * 5 + leadGenreHit + recency + (young ? 3 : 0);
      return { film, score, genreHits };
    })
    .sort((a, b) => b.score - a.score || a.film.minutes - b.film.minutes);
  return { matches };
}

function selectRecommendationPicks(matches, seen, previous, random = Math.random) {
  const keyFor = match => `${match.film.title} (${match.film.year})`;
  const needed = Math.min(3, matches.length);
  const byScore = group => {
    const scores = new Map();
    group.forEach(match => scores.set(match.score, [...(scores.get(match.score) || []), match]));
    return [...scores.keys()].sort((a, b) => b - a).flatMap(score => {
      const bucket = scores.get(score);
      for (let j = bucket.length - 1; j > 0; j--) {
        const k = Math.floor(random() * (j + 1));
        [bucket[j], bucket[k]] = [bucket[k], bucket[j]];
      }
      return bucket;
    });
  };
  // Relevance remains the ordering within each group; diversity takes priority across groups.
  const unseen = matches.filter(match => !previous.has(keyFor(match)) && !seen.has(keyFor(match)));
  const older = matches.filter(match => !previous.has(keyFor(match)) && seen.has(keyFor(match)));
  const repeated = matches.filter(match => previous.has(keyFor(match)));
  return [...byScore(unseen), ...byScore(older), ...byScore(repeated)].slice(0, needed);
}

function renderRecommendation(promptCriteria = null) {
  currentPicks = null;
  const result = getMatches(promptCriteria);
  if (result.error === "mood") {
    resultCount.textContent = t("noChoice");
    resultContent.innerHTML = '<div class="no-match"><h2>' + t("feeling") + '</h2><p>' + t("chooseHelp") + '</p></div>';
    return;
  }

  const { matches } = result;
  if (!matches.length) {
    resultCount.textContent = t("noMatch");
    resultContent.innerHTML = '<div class="no-match"><h2>' + t("noMatchTitle") + '</h2><p>' + t("noMatchHelp") + '</p><button class="clear-button reset-filters" type="button">' + t("reset") + '</button></div>';
    document.querySelector(".reset-filters").addEventListener("click", () => {
      document.querySelectorAll('input[name="avoid"],input[name="genre"]').forEach(input => { input.checked = false; });
      document.querySelector("#exclude-watched").checked = false;
      runtime.value = "145"; runtimeOutput.value = "145 " + t("minutes"); yearFilter.value = "0"; document.querySelector("#media-type").value = "any"; document.querySelector("#platform-filter").value = "any"; document.querySelector("#era-filter").value = "any"; activePromptCriteria = null; renderRecommendation();
    });
    return;
  }

  const keyFor = match => `${match.film.title} (${match.film.year})`;
  const picks = selectRecommendationPicks(matches, shownTitles, previousPicks);
  picks.forEach(match => shownTitles.add(keyFor(match)));
  previousPicks = new Set(picks.map(keyFor));
  currentPicks = picks;
  currentMatchCount = matches.length;
  redrawCurrentResults();
}

function redrawCurrentResults() {
  if (!currentPicks) return;
  const picks = currentPicks;
  const matchCount = currentMatchCount;
  resultCount.textContent = matchCount + " " + t("matches");
  resultContent.innerHTML = `<div class="recommendation-list">${picks.map(({ film }, index) => `
    <article class="recommendation-card">
      <div class="match-art" style="background:${palettes[index % palettes.length]}"><img class="poster-image" id="poster-${index}" ${posterSource(film) ? `src="${escapeHtml(posterSource(film))}"` : "hidden"} data-original="${escapeHtml(film.poster)}" alt="${escapeHtml(film.title)} film kapağı" loading="lazy" /><span class="art-symbol" aria-hidden="true">${escapeHtml(film.title.slice(0, 2).toUpperCase())}</span><span class="art-year" aria-hidden="true">${film.year}</span></div>
      <div class="film-details"><div class="film-tags">${film.genres.slice(0, 2).map(tag => `<span class="film-tag">${escapeHtml(genreName(tag))}</span>`).join("")}</div>
        <h2 class="film-title">${escapeHtml(film.title)}</h2><div class="film-meta">${film.minutes} ${t(film.type === "series" ? "episode" : "minutes")} <span aria-hidden="true">·</span> ${t(film.type === "series" ? "series" : "movie")} ${film.platforms?.length ? " · " + escapeHtml(film.platforms.join(" / ")) : ""}</div><a class="imdb-link" href="https://www.imdb.com/find/?q=${encodeURIComponent(film.title)}" target="_blank" rel="noopener noreferrer">${t("imdb")} ↗</a>${film.source ? `<a class="imdb-link source-link" href="${escapeHtml(film.source)}" target="_blank" rel="noopener noreferrer">${t("source")} ↗</a>` : ""}
        <p class="film-why" id="plot-${index}" data-state="loading" data-film-key="${escapeHtml(filmKey(film))}" aria-live="polite">${t("loading")}</p>
        <button class="watch-toggle" type="button" data-index="${index}" aria-pressed="${watchedFilms.has(filmKey(film))}">${t("watched")}</button></div>
    </article>`).join("")}</div>${matchCount < 6 ? `<p class="repeat-note">${t("repeat")} ${matchCount} ${t("repeatEnd")}</p>` : ""}<button class="another-button refresh-list" type="button">${t("refresh")} <span aria-hidden="true">↻</span></button>`;
  resultContent.querySelectorAll(".poster-image").forEach((image, index) => {
    const film = picks[index].film;
    image.onerror = () => posterFallback(image, image.dataset.original, film.title, film.year);
    if (film.type === "series" && !image.dataset.original) loadSeriesPoster(image, film);
    else if (!image.dataset.original && !posterOverrides[filmKey(film)]) { image.hidden = false; posterFallback(image, "", film.title, film.year); }
  });
  picks.forEach(({ film }, index) => translatePlot(film, index));
  document.querySelector(".refresh-list").addEventListener("click", () => renderRecommendation(activePromptCriteria));
  resultContent.querySelectorAll(".watch-toggle").forEach(button => button.addEventListener("click", () => {
    const film = picks[Number(button.dataset.index)].film;
    const key = filmKey(film);
    setWatched(key, !watchedFilms.has(key));
    if (document.querySelector("#exclude-watched").checked) renderRecommendation(activePromptCriteria);
    else redrawCurrentResults();
  }));
}

form.addEventListener("submit", event => { event.preventDefault(); activePromptCriteria = null; shownTitles.clear(); previousPicks.clear(); renderRecommendation(); });

initializeUI();

