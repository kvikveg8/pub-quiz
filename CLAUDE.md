# CLAUDE.md — Pub Quiz

## Project Overview

**Pub Quiz** is a Serbian-language trivia/reference PWA. It covers 8 thematic rounds: Film, Geography, Literature, History, Sport, and more. The app is a **fully static site** — no server, no build tools, no package manager, no external dependencies. Hosted on GitHub Pages at `https://kvikveg8.github.io/pub-quiz/`.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (embedded `<style>` blocks, no external stylesheets) |
| Logic | Vanilla JavaScript (embedded `<script>` blocks) |
| Offline | Service Worker (`sw.js`) |
| PWA | `manifest.json` |
| Build | **None** — edit files directly |
| Language | Serbian (`lang="sr"`, Latin script) |

There is **no `package.json`**, no `node_modules`, no TypeScript, no linting. Never introduce npm or a build step.

---

## Repository Structure

```
pub-quiz/
├── index.html                    # Home page — 8 rounds, all topic cards
├── manifest.json                 # PWA manifest
├── sw.js                         # Service worker (offline caching)
├── icon.svg                      # App icon (dark PQ on yellow)
├── CLAUDE.md                     # This file
│
├── assets/
│   ├── font/                     # Libre Franklin, self-hosted (OFL)
│   └── img/
│       ├── icon-180/192/512.png  # PWA icons, rendered from icon.svg
│       ├── crtezi/              # One drawing per round (SVG)
│       ├── kviz/                 # Photos for picture questions
│       ├── mape/                 # Continent maps (SVG), loaded by geografija/zastave
│       ├── zastave/              # One flag per country, <ISO code>.webp
│       ├── egipat/ grcka/ rim/ kina/ indija/
│       └── mesopotamija/         # Locally hosted images (avoid Wikimedia hotlinking)
│           ├── mapa.svg
│           ├── klinasto.jpg
│           ├── gilgames.jpg
│           ├── hamurabi.jpg
│           ├── asirci.jpg
│           ├── gradovi.jpg
│           ├── vrtovi.jpg
│           └── kir.jpg
│
├── kviz/
│   └── index.html                # Interactive quiz game
│
├── plan/
│   └── index.html                # Practice plan before the quiz, 15 minutes a day
│
├── film/
│   ├── oskarovci/index.html      # Oscar winners reference table
│   ├── sitkomi/                  # Sitcoms, topic for 30 December 2026: DATA cards, plus SERIJE on top
│   ├── reditelji/                # Directors
│   ├── detalji/                 # Small details from films and series
│   ├── cari/                     # Series „Čari“ (Charmed), quiz of 30 December 2026: DATA cards, plus SESTRE and SEZONE on top
│   ├── citati/                   # Guess the film by its quote
│   ├── doomsday/                 # Avengers: Doomsday, topic for 30 December 2026
│   └── hajdeDaSeVolimo/          # The team's topic for the quiz on 30 December 2026
│
├── geografija/
│   ├── planineReke/              # Peaks, rivers, lakes
│   ├── zastave/index.html        # Flags on continent maps
│   ├── slepeMape/index.html      # Practice: find the country on a blank map
│   ├── okruzi/index.html         # Districts of Serbia and their seats, on a map
│   └── suncevSistem/index.html   # Solar system data
│
├── knjizevnost/
│   ├── nobelovci/ nin/           # Nobel and NIN prize winners
│   ├── srpskiPisci/
│   └── stilskeFigure/ glasovnePromene/
│
├── istorija/
│   ├── predsednici/              # US presidents: short lists, question cards, all 47 in order
│   ├── nemanjici/                # Nemanjić dynasty tree
│   ├── jugoslavija/ wwii/        # Savremeno
│   ├── prvisvetski/ hladnirat/   # Savremeno, ista vremenska linija kao starivek
│   ├── srednjivek/svet/
│   ├── novivek/svet/ novivek/srbija/
│   ├── praistorija/
│   │   ├── paleolitik/index.html
│   │   ├── mezolitik/index.html
│   │   ├── neolitik/index.html
│   │   └── bronzano/index.html
│   └── starivek/
│       ├── mesopotamija/index.html   ✅ implemented
│       ├── egipat/index.html         ✅ implemented
│       ├── grcka/index.html          ✅ implemented
│       ├── rim/index.html            ✅ implemented
│       ├── kina/index.html           ✅ implemented
│       └── indija/index.html         ✅ implemented
│
├── muzika/
│   ├── dizni/                    # Songs from Disney films, with links to listen
│   ├── clash/                    # The Clash: albums, songs to recognise, cards (quiz of 30 December 2026)
│   ├── evrovizija/               # Winners, our entries, records
│   ├── kompozitori/
│   └── domaciRok/                # Yugoslav rock of the 1980s, songs with links to listen
├── svastara1/
│   ├── elementi/                 # Periodic table
│   ├── zivotinje/                # Animal records
│   ├── hrana/ brendovi/ rekordi/
│   ├── mitologija/               # Norse, Egyptian, Slavic, Greek heroes (gods are in svastara2/bogovi)
│   └── jezici/                   # Languages, scripts, word origins, currencies
├── svastara2/
│   ├── pronalasci/ bogovi/
│
└── sport/
    ├── nba/ kosarkaske/ fiba/ nasi/ medalje/
    ├── sportovi/ fudbalskelegende/ ligasampiona/
    ├── svetskikup/ evropskelige/ domacini/
    ├── evropskoprvenstvo/ tenis/ formula1/
    ├── zlatneekipe/              # Odbojka, vaterpolo, rukomet...
    └── pravila/                  # Broj igrača, mere, poeni
```

---

## Design System

**Pastelne velike karte.** Every round has its own pastel page colour and its own drawing. On top of it: white cards with very large, dark titles. Text, buttons and active states are always dark ink. No other colours. Exceptions: flags, chemical element groups, the dark sky in `suncevSistem`.

### Round colours

| Round | `--bg` | `--tint` | `--tamnija` |
|---|---|---|---|
| film | `#ffc9b8` | `#fff0eb` | `#f29c82` |
| geografija | `#b9dcf7` | `#eaf5fd` | `#86bfe8` |
| knjizevnost | `#fbe08a` | `#fdf6d9` | `#e9bf3f` |
| svastara1 | `#d6c6fa` | `#f2edfd` | `#b49cf0` |
| sport | `#b8e6c1` | `#eaf7ed` | `#8fcf9d` |
| istorija | `#f3cfa4` | `#fcf1e4` | `#e0a866` |
| muzika | `#c3cdfb` | `#eef1fe` | `#98a8f2` |
| svastara2 | `#f9c3dc` | `#fdeef5` | `#ee94bd` |
| aktuelnosti (samo kviz) | `#b3e4df` | `#e8f7f5` | `#7fcac3` |

- Topic pages set the three variables in `:root`, and the same `--bg` in `meta name="theme-color"`.
- `index.html` and `kviz/index.html` hold all rounds as `[data-round="..."]`, and JS sets `data-round` on `body`. Without a round the page is yellow (`#fbe08a`).
- `assets/img/crtezi/<round>.svg` is the drawing: only `#2b2340` and white, viewBox 120x120. `mix.svg` is for all rounds together.

### CSS Custom Properties

Always use variables, never hardcode hex:

```css
:root {
  --bg: #b9dcf7;          /* page, colour of the round */
  --tint: #eaf5fd;        /* fun-fact box, tags, hover */
  --tamnija: #86bfe8;     /* quiz answers, map countries */
  --surface: #ffffff;     /* cards, inputs, filter buttons */
  --accent: #2b2340;      /* ink: titles, active buttons, main button */
  --accent-dark: #15102a; /* hover on accent */
  --text: #1f1830;
  --muted: #564e66;       /* questions, helper text */
  --border: rgba(43, 35, 64, 0.14);
  --border2: rgba(43, 35, 64, 0.26);
  --sirina: 1180px;       /* content width: 1180px for grids and wide tables, 1000px for reading */
}
```

### Typography and shapes

- Font: `'Libre Franklin', system-ui, sans-serif`, loaded with two `@font-face` rules (latin, latin-ext) from `assets/font/`. Never from Google Fonts.
- Page `h1`: 60px on desktop, 36px on phone, weight 800, tight letter-spacing.
- The answer (name, title, winner, number) is always the biggest thing on a card: 28–48px, weight 800. On `.item` cards, titles longer than 12 characters get the class `duze` and a smaller size.
- Sentence case. No uppercase, no wide letter-spacing, no italics.
- Corners: 28–32px on cards and tables, 20px on boxes inside cards, full pill on buttons, filters and search. No gradients.
- Phone and desktop are designed separately: cards go 3 per row on desktop, 1 on phone. On the home page the rounds are stacked bands: full width on phone, a column next to the daily question on desktop. Check both 390px and 1280px.

### Page header (all pages except `index.html`)

```html
<nav class="topbar" aria-label="Navigacija">
  <a href="../../index.html" class="header-back">&#8592; Pub Quiz</a>
  <a href="../../index.html#sport">Sport</a>
</nav>
<header class="page-head">
  <div>
    <h1>Naslov</h1>
    <p>Kratak opis</p>
  </div>
  <img src="../../assets/img/crtezi/sport.svg" alt="" width="124" height="124">
</header>
```

---

## Home Page Filter Bar Pattern

The home page (`index.html`) uses **filter bars** to show/hide topic cards within a round. Sport and Istorija rounds both use this pattern.

### Filter Bar HTML

```html
<div class="sport-filter-bar" id="istorijaFilterBar">
  <button class="sf-btn active" data-sc="all">Sve</button>
  <button class="sf-btn" data-sc="praistorija">Praistorija</button>
  <button class="sf-btn" data-sc="starivek">Stari vek</button>
  <button class="sf-btn" data-sc="srednjivek">Srednji vek</button>
  <button class="sf-btn" data-sc="novivek">Novi vek</button>
  <button class="sf-btn" data-sc="savremeno">Savremeno</button>
</div>
```

### Topic Card with Filter Attribute

Topic cards are real links. A topic that does not exist yet is a `<div class="topic-card disabled">` with the note "Uskoro."

```html
<a href="istorija/praistorija/paleolitik/index.html" class="topic-card" data-sc="praistorija">
```

### Search, rounds and the daily question

- Search reads the topic cards from the page, so a new card is searchable without extra work. It ignores diacritics.
- Rounds open by hash: `index.html#sport`, `#istorija`...
- The daily question and its streak are kept in `localStorage` under `pq-dan`.

### Filter JS (identical pattern for Sport and Istorija)

```js
(function() {
  var bar = document.getElementById('istorijaFilterBar');
  var grid = document.getElementById('istorijaTopicsGrid');
  if (!bar || !grid) return;
  bar.addEventListener('click', function(e) {
    var btn = e.target.closest('.sf-btn');
    if (!btn) return;
    bar.querySelectorAll('.sf-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var sc = btn.dataset.sc;
    grid.querySelectorAll('.topic-card').forEach(function(c) {
      c.style.display = (sc === 'all' || c.dataset.sc === sc) ? '' : 'none';
    });
  });
})();
```

---

## Kviz

`kviz/index.html` holds all questions in `var QB`, one list per round:
`film`, `geografija`, `knjizevnost`, `svastara1`, `sport`, `istorija`, `muzika`, `svastara2`.

```js
{q: 'Pitanje?', a: 'Tačan odgovor', w: ['Netačan 1', 'Netačan 2', 'Netačan 3']}
```

- Exactly one answer may be correct, and all four must differ.
- `kviz/index.html?k=sport` opens with that round selected.
- Best results are kept in `localStorage` under `pq-najbolji`.
- **Aktuelnosti** (`?k=aktuelnosti`): pitanja iz poslednjih nedelja, u listi `aktuelnosti`, sa datumom događaja u polju `d`. Pri svakoj dopuni: nova pitanja na vrh, činjenice iz izvora na mreži (ne po sećanju), promeniti `AKTUELNO_DO`, izbaciti pitanja starija od tri meseca i ona čiji se odgovor promenio. Što vredi trajno, prebaciti u svoju rundu bez `d`. U kvizu za ekipu ova lista nije unapred izabrana.
- **Moje greške** (`?k=greske`): a missed question goes to `pq-greske`, keyed by its text, and leaves after two correct answers. Up to a third of every regular quiz is missed questions from the same round. Rewording a question drops it from the list.
- **Kviz za ekipu** (`?k=ekipa`): one person reads, taps who got it right, 1 point each. Answers are not offered by default, so a question must make sense without its options. The running game is in `pq-ekipa`, questions already read are in `pq-ekipa-bilo`.
- **Teme kviza** (`TEME_KVIZA`): topics the teams picked for one quiz, each with its own list in `QB` (`id`), colour and drawing (`runda`) and page (`stranica`). `?k=<id>` opens one, `?k=teme` mixes all of them. A topic with an empty list is hidden. They stay out of "Sve runde pomešano" and are not preselected in team mode. `tema` is our own team's topic; it is also `NASA_TEMA` in `plan/index.html`, which puts it on the day before that one quiz. For a new quiz replace the lists, `TEME_KVIZA`, the heading "Teme za kviz 30. decembra" and `NASA_TEMA`.

### Pitanja sa prošlih kvizova

Stoje u `var PROSLI` u `kviz/index.html`: rekonstrukcija po listićima koje je ekipa predala. Sama se dodaju svojoj rundi (`r`) i čine posebnu rundu `?k=prosli`.

- `l: [kviz, broj]` je mesto na listiću, `opis` rečenica posle odgovora. `bilo` je pogrešan odgovor ekipe (prazno ako nisu ništa napisali), `pola: true` znači pola poena. Iz toga `saListica()` pravi napomenu šta je pouzdano, a šta pretpostavka.
- Kad je odgovor na listiću pogrešan, tačan se traži u izvoru. Ako se pitanje ne može pogoditi, izostaviti ga, ne izmišljati.
- Muziku ne dodavati: na kvizu puste pesmu, a pogađaju se izvođač i naslov.
- Novi listić: dodati pitanja sa sledećim brojem kviza i dopuniti `saListica()`.

### Pitanja sa slikom

Stoje u `var SLIKE` u `kviz/index.html`, odvojeno od `QB`, i sama se dodaju svojoj rundi (`r`). Uz to čine posebnu rundu `?k=slike`, koja se nudi i ekipi.

```js
{r: 'geografija', img: 'petra', q: 'Pitanje?', a: 'Tačno', w: ['...', '...', '...'], opis: 'Rečenica posle odgovora.', foto: 'Foto: Autor, CC BY-SA 4.0', izvor: 'Ime fajla na Commons.jpg'}
```

- Slika je `assets/img/kviz/<img>.jpg`, najviše 960x800, i ne sme da sadrži natpis sa odgovorom. Ne ide u `PRECACHE`: čuva se kad se prvi put prikaže, a bez interneta obične runde preskaču ova pitanja.
- `foto` i `izvor` su obavezni. Autora i licencu prepisati sa strane fajla na Wikimedia Commons (`prop=imageinfo&iiprop=extmetadata`), nikad po sećanju.
- Ista rečenica („Ko je na ovoj fotografiji?“) sme da se ponovi, jer se greške pamte po tekstu i imenu slike (`oznaka()`).

## Plan pred kviz

`plan/index.html`: the pub quiz is every other Wednesday. Each day has one topic to read and 20 questions (`kviz/index.html?k=plan&n=20`). The day before the quiz the topic is Svaštara II, on quiz day there are only 10 questions.

- Topics are in `TEME`, only sport and history. **A new page in those rounds must be added there too.** Topics never read come first, in list order, then the ones read longest ago. A missed day shifts the plan, nothing is lost.
- `pq-plan` holds `sreda` (one quiz day, the others are every 14 days), `procitano` and `preskoceno` (path: day) and `kviz` (last result). Days are numbers, days since 1970-01-01.
- Questions already asked are in `pq-plan-bilo`. Up to 40% are missed questions, 20% other rounds, the rest half sport, half history.

## Zastave na mapi

`geografija/zastave/index.html` loads one map at a time from `assets/img/mape/<id>.svg` and puts flags over it as HTML buttons.

- The ISO code (`kod`) ties together the data in `KONTINENTI`, the flag `assets/img/zastave/<kod>.webp` and the shape `data-iso` in the SVG. A new country needs all three, plus the code in `ZASTAVE` in `sw.js`.
- Territories (Francuska Gvajana, Grenland, Portoriko...) are in `teritorije`, with `pripada`. `zastava: 'fr'` uses another country's flag, `'-'` means no flag.
- `data-x`/`data-y` is where the flag stands, `data-r` is the radius of the largest circle that fits in the country, `data-a` its area.
- Borders: Natural Earth 1:10m, `ne_10m_admin_0_countries_deu` (public domain; Crimea is shown in Ukraine, Northern Cyprus in Cyprus). Serbia–Kosovo and Morocco–Western Sahara are drawn dashed (`.sporna`).
- Flags: `hjnilsson/country-flags` (public domain), true proportions. Population: World Bank 2025.

## Slepe mape

`geografija/slepeMape/index.html` uses the same maps and flags as `zastave`, for practice: a country name, flag or capital is shown and the player taps the country. `#africa-zastava` or `#svet-grad` opens a given choice.

- It has its own short list of countries (`kod`, `ime`, `grad`). A change of name, capital or country in `zastave` must be made here too. No `grad` means the capital is not asked: it has the same name as the country, or is disputed.
- Territories are not asked and are drawn pale.
- `pq-mape` in `localStorage` keeps the last result per kind and country. Missed countries come back first, up to half of a round.
- Countries too small to see get a dot. A finger tap that covers several small countries zooms in first and does not count as an answer.

## Okruzi Srbije

`geografija/okruzi/index.html`: a map (`assets/img/mape/srbija.svg`) and cards from the same `DATA`. `id` in `DATA` is `data-okrug` in the SVG; `data-x`/`data-y` is where the seat stands, and `NATPIS` moves a label so that names don't overlap.

- 29 districts by the decree on administrative districts ("Sl. glasnik RS" 15/2006), five of them in Kosovo. Beograd is not a district and stands apart as `BEOGRAD`.
- Borders: Natural Earth 1:10m admin 1, simplified; the five Kosovo districts are put together from its municipalities. The line towards Kosovo is dashed (`.sporna`), as on the other maps.
- Population: 2022 census, not carried out in Kosovo, so those districts have no numbers.

## Stranice sa karticama

`film/reditelji`, `film/citati`, `film/detalji`, `film/hajdeDaSeVolimo` (uz to i `FILMOVI` na vrhu), `film/doomsday`, `muzika/clash` (uz to `ALBUMI` i `PESME` na vrhu), `knjizevnost/srpskiPisci`, `muzika/kompozitori`, `svastara1/zivotinje`, `svastara1/hrana`, `svastara1/mitologija`, `svastara1/brendovi`, `svastara1/rekordi`, `svastara1/jezici`, `svastara2/pronalasci`, `svastara2/bogovi`, `sport/tenis`, `sport/formula1`, `sport/evropskoprvenstvo`, `sport/zlatneekipe` i `sport/pravila` imaju isti kod: `DATA` sa poljima `q` (pitanje), `tag`, `title` (odgovor), `sub`, `f` (filter), `info`, `desc`, `fact`, a prikaz je `<details>`. Nova stavka je samo nov objekat u `DATA`. Kartica izgleda kao pitanje i odgovor: `q` je manje i sivo, `title` najveći, ispod je `sub`. Pitanje ne sme da sadrži odgovor i mora imati samo jedan tačan. U `film/detalji` su ista pitanja kao na početku liste `film` u kvizu, pa ispravku uneti na oba mesta. U `film/citati` nema `q`, jer je naslov sam citat. U `film/citati` film sme da stoji samo u `info`, `desc` i `fact`, jer se oni vide tek kad se kartica otvori.

`istorija/predsednici` je ista takva stranica, uz `SPISKOVI` na vrhu i `PREDSEDNICI` (svih 47 redom) na dnu. Najstariji i živi predsednici zastarevaju.

`muzika/dizni` ima svoj oblik: `t` (naslov), `sr` (srpski naslov, samo ako je potvrđen u izvoru), `film`, `q` (po čemu se prepoznaje), `peva`, `pop`, `bezSrpske` (nema srpske verzije na YouTube-u, pa nema ni dugmeta). Dugmad za slušanje su pretraga na YouTube-u, sastavljena od tih polja.

U `film/doomsday` kartice sa `f: 'osnovno'` ne smeju da otkriju radnju: samo one se vide dok se ne pritisne „Prikaži radnju i kraj“. Radnja je u `RADNJA`, a likovi po univerzumu u `SVETOVI`. `POJMOVI` i `LIKOVI` su za one koji ne prate superheroje i stoje iznad, pa ni oni ne smeju da otkriju radnju. `#radnja` u adresi odmah otvara radnju.

U `muzika/evrovizija` posle svakog takmičenja dodati red u `POBEDNICI` i `NASI` i proveriti karticu Rekordi.

`muzika/domaciRok` ima spisak pesama `PESME` (`[naslov, izvođač, godina, najverovatnije, napomena]`) i kartice `DATA`. Godina ostaje prazna ako nije potvrđena u izvoru. „Pusti“ vodi na YouTube pretragu, a ne na jedan snimak, jer snimci nestaju. Pitanja su u listi `domacirok` u kvizu.

## Service Worker

When you add a page, add it to `PRECACHE` in `sw.js` and raise the version in `CACHE`. All paths are relative, because the site lives under `/pub-quiz/`. Images are cache-first: a changed image needs a version bump too.

---

## Era Page Pattern (Timeline)

All Praistorija and Stari vek pages follow the **same template**. Key elements:

### File Location & Back Navigation

Era pages are always **3 levels deep**:
```
istorija/[epoha]/[tema]/index.html
```

Back link always points to home:
```html
<a href="../../../index.html" class="header-back">&#8592; Pub Quiz</a>
```

PWA manifest and icon also 3 levels up:
```html
<link rel="manifest" href="../../../manifest.json">
<link rel="apple-touch-icon" href="../../../icon.svg">
```

### Page Structure

Order: `topbar`, `page-head` (see Design System), `.intro-wrap` with 2–4 sentences, optional `.map-wrap`, `.stats-bar` with `#eventCount`, `.main-wrap` with `<div class="timeline" id="timeline">`, `footer`. Copy an existing page, e.g. `istorija/starivek/rim/index.html`.

### Event Data Structure

```js
var EVENTS = [
  {
    displayYear: '~3200 p.n.e.',   // approximate dates use ~
    q: 'Pitanje na koje je naslov odgovor?',
    title: 'Naslov događaja',          // "Naslov — dodatak": dodatak ide u poseban, manji red
    img: '../../../assets/img/[tema]/slika.jpg',   // optional, local path
    imgCaption: 'Opis slike, izvor, muzej',          // optional
    desc: 'Narativni opis u 4-6 rečenica...',        // see Tone section
    place: 'Grad, danas [zemlja]',
    figures: 'Ime1, Ime2',
    fact: 'Zapanjujući detalj koji menja perspektivu...'  // ★ zanimljivo
  }
];
```

### buildEvent & toggleEvent Functions

Identical on era pages (small differences for `figures` and thumbnails). Copy them, together with the CSS under `.timeline`, from `istorija/starivek/rim/index.html`. A card shows the question (`q`), the answer (`title`) and the date.

---

## Content Tone — "Pametan prijatelj"

**Never** write bullet-point PowerPoint style. Write like a knowledgeable friend explaining history at a table — accurate, enthusiastic, conversational.

### Rules

1. **desc** field = 4–6 sentence narrative paragraph
   - Šta se desilo + zašto je bitno + kako se odrazilo na buduće generacije
   - Jedno konkretno pitanje koje je ta civilizacija rešavala (isto kao mi danas)
   - Moderna analogija kada pomaže razumevanju
2. **fact** field = jedan zapanjujući detalj koji menja perspektivu
   - Počinje sa "Niko vam nije rekao..." ili iznenađujućim kontrastom
   - Ne sme biti ono što bi svako pretpostavio
3. Svi datumi su precizni. Sva imena su tačna. Sve činjenice proverene u izvoru, ne po sećanju. Legendu nazovi legendom, a spornu tvrdnju spornom.
4. Ton je za odrasle, nije udžbenik, nije Wikipedia.

### Primer dobrog desc-a (Hamurabijev zakonik)

> "Hamurabi je shvatio da carstvo bez pravila nije carstvo, nego samo puno naoružanih ljudi koji se svađaju. Zato je dao da se 282 odredbe uklešu u kamenu stelu visoku preko dva metra. Zakoni su konkretni do detalja: ako graditelj napravi kuću koja se sruši i ubije vlasnika, graditelja čeka smrt. Pred tim zakonom ljudi nisu bili jednaki. Ko slobodnom čoveku izbije oko, ostaje bez svog oka, a za oko čoveka nižeg staleža plaća se samo kazna u srebru. Ali ideja da kralj javno napiše pravila kojih se svi drže traje do danas."

### Primer dobrog fact-a

> "Stela je danas u Luvru, a nađena je u Iranu, 1901. godine. Elamiti su je u 12. veku p.n.e. odneli iz Mesopotamije kao ratni plen. A nije ni najstariji zakonik: onaj kralja Ur-Namua stariji je više od 300 godina."

---

## Images — Lokalno Hostovanje

**Nikada** ne koristiti Wikimedia hotlink direktno u HTML — vraća 429 (rate limit).

### Workflow za slike

1. Nađi sliku na Wikimedia Commons
2. Proveri tačan URL pomoću API-ja:
   ```
   https://commons.wikimedia.org/w/api.php?action=query&titles=File:FILENAME.jpg&prop=imageinfo&iiprop=url&format=json
   ```
3. Preuzmi lokalno:
   ```bash
   curl -L -A "Mozilla/5.0" -o naziv.jpg "https://upload.wikimedia.org/wikipedia/commons/..."
   ```
   Wikimedia odbija originale (429). Koristiti umanjene slike standardne širine: `commons/thumb/a/ab/File.jpg/960px-File.jpg`, sa pauzom između preuzimanja i u skladu sa njihovim pravilima za robote.
4. Resize ako je veće od 1MB:
   ```bash
   sips -Z 800 slika.jpg --out slika.jpg
   ```
5. Sačuvaj u: `assets/img/[tema]/naziv.jpg`
6. U HTML-u koristi relativnu putanju: `../../../assets/img/[tema]/naziv.jpg`

### Napomene za URL-ove

- SVG mape: skinuti kao `.svg` (ne `.svg.png`)
- Proveriti da fajl nije manji od ~50KB (4KB = HTML greška, ne slika)

---

## Back Navigation Depths

| Lokacija fajla | Back link href |
|---|---|
| `kategorija/tema/index.html` | `../../index.html` |
| `istorija/epoha/tema/index.html` | `../../../index.html` |
| `kviz/index.html` | `../index.html` |

Dugme uvek glasi: **`← Pub Quiz`** (ne "← Istorija", ne "← Sport")

---

## Stari vek — Plan

6 civilizacija, sve `data-sc="starivek"` u index.html. Implementacioni redosled:

| # | Civilizacija | Fajl | Status |
|---|---|---|---|
| 1 | Mesopotamija | `istorija/starivek/mesopotamija/index.html` | ✅ done |
| 2 | Stari Egipat | `istorija/starivek/egipat/index.html` | ✅ done |
| 3 | Stara Grčka | `istorija/starivek/grcka/index.html` | ✅ done |
| 4 | Rimsko carstvo | `istorija/starivek/rim/index.html` | ✅ done |
| 5 | Stara Kina | `istorija/starivek/kina/index.html` | ✅ done |
| 6 | Stara Indija | `istorija/starivek/indija/index.html` | ✅ done |

Za svaku: ~10–13 događaja, lokalno hostovane slike, mapa na vrhu, "pametan prijatelj" ton.

---

## Podaci koji zastarevaju

Proveriti jednom godišnje: NBA, Liga šampiona, evropske lige, FIBA, Nobel, NIN, Oskari (i u `film/reditelji`), Evrovizija, `sport/tenis` i `sport/formula1` (i spisak šampiona na dnu), `sport/zlatneekipe`, olimpijske medalje (`medalje`, `nasi`), broj meseca u `suncevSistem`, `svastara1/rekordi`, broj govornika i evrozona u `svastara1/jezici`, stanovništvo, glavni gradovi, valute i zastave u `zastave`. Poslednja provera: decembar 2026. Rezultate uvek potvrditi u izvoru, nikad po sećanju.

---

## Key Constraints

- **No npm / no build tools**
- **No external CSS frameworks** (no Tailwind, Bootstrap)
- **No external JS libraries** (no React, Vue, jQuery)
- **No TypeScript**
- **No separate CSS/JS files** (except `sw.js` and `nemanjici.js`)
- **Always use CSS custom properties** from established palette
- **Always use the self-hosted Libre Franklin font**
- **All text in Serbian** (Latin script, diacritics: š ć č ž đ)
- **Never hotlink Wikimedia images** — download and host locally
- **Back button always says "← Pub Quiz"**
