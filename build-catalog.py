import csv
import json
import re
from pathlib import Path

source = Path("imdb_top_1000_source.csv")
destination = Path("movies-data.js")

genre_names = {
    "Action": "Aksiyon", "Adventure": "Macera", "Animation": "Animasyon",
    "Biography": "Biyografi", "Comedy": "Komedi", "Crime": "Suç",
    "Drama": "Dram", "Family": "Aile", "Fantasy": "Fantastik",
    "Film-Noir": "Kara film", "History": "Tarih", "Horror": "Korku",
    "Music": "Müzik", "Musical": "Müzikal", "Mystery": "Gizem",
    "Romance": "Romantik", "Sci-Fi": "Bilim kurgu", "Sport": "Spor",
    "Thriller": "Gerilim", "War": "Savaş", "Western": "Western",
}

def moods_for(genres, year):
    names = set(genres)
    moods = []
    rules = [
        ({"Horror"}, ["korku", "heyecan"]),
        ({"Thriller"}, ["heyecan", "merak", "terskose"]),
        ({"Mystery"}, ["merak", "terskose"]),
        ({"Comedy"}, ["guldur"]),
        ({"Romance"}, ["isit"]),
        ({"Action"}, ["heyecan"]),
        ({"Adventure"}, ["heyecan", "merak"]),
        ({"Sci-Fi"}, ["merak", "dusun"]),
        ({"Drama"}, ["duygu", "dusun"]),
        ({"Family", "Animation"}, ["hafif", "isit"]),
        ({"Biography", "History", "Sport"}, ["ilham"]),
    ]
    for triggers, additions in rules:
        if names & triggers:
            moods.extend(additions)
    if "Romance" in names:
        moods.append("romantik")
    if names & {"Biography", "History"}:
        moods.append("gercek-hikaye")
    if year <= 1990:
        moods.append("nostalji")
    return list(dict.fromkeys(moods or ["merak"]))

movies = []
skipped = []
with source.open("r", encoding="utf-8-sig", newline="") as file:
    for row in csv.DictReader(file):
        title = (row.get("Series_Title") or "").strip()
        overview = (row.get("Overview") or "").strip()
        poster = (row.get("Poster_Link") or "").strip()
        year_text = (row.get("Released_Year") or "").strip()
        runtime_text = (row.get("Runtime") or "").strip()
        if title == "Apollo 13" and not re.search(r"^\d{4}$", year_text):
            year_text = "1995"
        if not title or not overview or not re.search(r"^\d{4}$", year_text):
            skipped.append((title, year_text, overview[:50]))
            continue
        runtime_match = re.search(r"\d+", runtime_text)
        if not runtime_match:
            skipped.append((title, year_text, runtime_text))
            continue
        raw_genres = [value.strip() for value in (row.get("Genre") or "").split(",") if value.strip()]
        genres = [genre_names.get(value, value) for value in raw_genres]
        if not poster.startswith("https://"):
            poster = ""
        content = []
        if "Horror" in raw_genres:
            content.append("korku")
        if "Thriller" in raw_genres:
            content.append("yoğun gerilim")
        if "Action" in raw_genres:
            content.append("şiddet")
        movies.append({
            "title": title,
            "year": int(year_text),
            "minutes": int(runtime_match.group()),
            "genres": genres,
            "moods": moods_for(raw_genres, int(year_text)),
            "content": content,
            "why": overview,
            "poster": poster,
        })

payload = "window.movieCatalog = " + json.dumps(movies, ensure_ascii=False, separators=(",", ":")) + ";\n"
destination.write_text(payload, encoding="utf-8")
print(f"Created {destination}: {len(movies)} films, {sum(bool(movie['poster']) for movie in movies)} posters; skipped={skipped}")
