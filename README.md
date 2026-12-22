# Nihat Aliyev | Portfolio

My personal portfolio for Project 4. It introduces me, tells my story so far, and shows my course projects. It is also a small game: visitors can explore my life through quests, combos and levels. The game is optional, and every fact on the site can be read without playing.

Live site: https://nihataliyev09.github.io
Source: https://github.com/nihataliyev09/nihataliyev09.github.io

## How I built it

I developed this site in **Visual Studio Code**, with the **Claude Code extension** as my AI agent. I used it to rebuild the whole site from scratch, test it in the browser and publish it. Before that rebuild, the starter folder structure was set up in Cursor and a first draft was made with GitHub Copilot in VS Code; both still show in the commit history.

Version control is **git**, the code is on **GitHub**, and the site is hosted on **GitHub Pages**.

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Photo, short intro, highlights, links to the other pages, how the game works |
| About | `about.html` | Eight chapters: university, work, wins and leadership, Model UN, volunteering, music, sport, languages. Two mini-games |
| Projects | `projects.html` | The four SITE 1101 projects: transistor logic gates, an Hour of Code lesson, a line-following LEGO robot, and this site |

Every page shares the same navigation bar (the current page is highlighted) and footer (GitHub link).

## The game layer

- **Memory shards:** 15 gold diamonds are hidden across the three pages. Each one unlocks a real fact about me.
- **Combos:** collecting shards within 6 seconds of each other chains a combo, up to ×5 XP. Some pickups land a random critical hit for double XP.
- **Levels:** XP unlocks six levels. Each one is a chapter of my life, from the 2021 Informatics Olympiad to studying at ADA now.
- **Quests:** seven of them, listed in the quest log (click the level badge in the header, or press Q).
- **Mini-games:** an F1 start-lights reaction test and a piano that teaches you a melody, both on the About page.
- **Final unlock:** finishing every quest reveals a full player card and turns on a gold colour theme.

Progress is saved in the browser with `localStorage`. The quest log can switch sound off, switch the game layer off, or reset progress.

## Built with

- HTML5, CSS3 and vanilla JavaScript. No frameworks, libraries or build step
- Canvas 2D for the background and particle effects
- Web Audio API for sound effects and the piano (generated in code, no audio files)
- Google Fonts: Unbounded, Manrope, JetBrains Mono
- Hosted on GitHub Pages

The site works on phones, with a keyboard, and with "reduce motion" turned on in the operating system.

## Folder structure

```text
.
├── index.html          Home
├── about.html          About
├── projects.html       Projects
├── css/
│   └── style.css       All styles
├── js/
│   ├── main.js         Motion, page transitions, background, image slots
│   ├── game.js         Shards, XP, levels, quests, quest log, final unlock
│   └── minigames.js    Lights out and the piano (About page)
├── images/
│   ├── favicon.svg
│   ├── profile.jpg     My photo
│   ├── about/          Photos on the About page
│   └── projects/       Project pictures and the robotics video clip
└── README.md
```

## Pictures and video

- `images/profile.jpg`: my photo on the Home page
- `images/about/`: photos on the About page (volunteering, school, sport, study notes)
- `images/projects/`: `projectN-1.jpg` is each project's main picture, and `projectN-2.jpg` / `projectN-3.jpg` are optional thumbnails. A missing picture shows a styled placeholder, and new files with these names appear automatically (`.jpg` or `.png`).
- `images/projects/project3-robotics.mp4`: the short robotics clip, which plays muted on a loop with a sound button

Click any picture on the site to open it full size.

## Running locally

Open `index.html` in a browser, or start a local server from the project folder:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000.

## Other pages on this site

Each project has its own folder. To update one, change the source on the laptop, copy it into its folder here, and leave the other folders alone.

| Address | Folder here | Source folder on the laptop |
| --- | --- | --- |
| `/` | root, `css/`, `js/`, `images/` | this repository |
| `/precalc/` | `precalc/` | `ADA uni/Precalc/StudyGuide` |
| `/musiqi/` | `musiqi/` | `ADA uni/Music A/Musiqi game live copy` |
| `/infosys/` | `infosys/` | `ADA uni/Principles of Infosystems/StudyGuide` |

Rules for a new page: use a new folder, never reuse a folder name from this list, use only relative links inside it, give its saved data and offline cache their own names, and add it to this table. Keep big videos and copies of files out: GitHub Pages allows about 1 GB for the whole site and 100 MB per file.
