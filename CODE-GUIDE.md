# Code guide (for your report)

Plain-English notes on every file, so you can explain the project section by section.
Each code file also starts with a comment map and has small notes above its main parts.

## 1. The big picture

| Part | File(s) | What it is |
| --- | --- | --- |
| Public website | `index.html`, `css/style.css`, `js/script.js` | The company site: hero, how it works (washing machine), services, about, team, contact |
| Student portal | `css/app.css`, `js/app.js` | The app students use: sign in, book, pay, provider dashboard, profile |
| Admin area | `admin.html`, `css/admin.css`, `js/admin.js` | Transactions, user database, sign-up counts, revenue (secret code) |
| Photos | `images/` | Service photos and team photos (see `images/IMAGES.md`) |

Languages used: **HTML** (structure), **CSS** (look), **JavaScript** (behaviour). No frameworks, no libraries.

## 2. File by file

### `index.html` (structure)
Sections in order, each marked with a comment: Header, 1 Hero, 2 How it works, 3 Services, 4 About, 5 Team, 6 Contact, Footer, Student portal shell.
- `data-t="key"` on an element means "put the translated text for this key here" (script.js fills it in).
- `class="rv"` means "fade this in when it scrolls into view".
- The washing machine is plain HTML and SVG inside `<section class="scene">`: a front face, a side face, a top face, a drum with clothes and a water layer.
- `<div id="portal">` is an empty shell. `js/app.js` draws every portal screen into `#app`. `#md` holds popups.

### `css/style.css` (website look)
Organised in numbered sections (see the top of the file).
- **Design tokens** (`:root`): all colours, fonts and text sizes live here. Change a token and the whole site updates.
- **Dark mode**: `[data-theme=dark]` swaps the tokens to the UiTM purple palette.
- **Washing machine**: built with CSS 3D (`transform-style: preserve-3d`). JavaScript only sets a few variables while you scroll: `--z` zoom, `--u` tilt, `--r` drum spin, `--wl` water level, `--c1..c3` captions.
- **Water**: an SVG wave drawn twice and moved sideways forever with a CSS animation. Bubbles rise with another animation.
- **Grain**: a tiny SVG noise picture (`--grain`) laid over the glass and caption cards so text stays readable.
- **Responsive**: the `@media (max-width: 900px)` block is the phone layout. `prefers-reduced-motion` turns animation off for people who need it.

### `js/script.js` (website behaviour)
Seven numbered sections:
1. **Setup**: shortcuts, saved language and theme (`localStorage`).
2. **Language**: `T` holds all English, Malay and Mandarin text. `apply()` writes the chosen language everywhere.
3. **Theme**: `setTheme()` sets `data-theme` on `<html>`.
4. **Sign in and menu**: the header button opens the portal; the phone menu opens and closes.
5. **Team cards**: the `TEAM` list makes five cards (photo, name, short title, full corporate title).
6. **Reveal and tilt**: `IntersectionObserver` fades items in; pointer movement tilts cards.
7. **Scroll scene**: one scroll listener works out how far through the machine section you are (`p`, 0 to 1) and sets the CSS variables. It uses `requestAnimationFrame` so it stays smooth.

### `js/app.js` (the student portal)
Eight numbered sections (also listed at the top of the file):
1. **Setup and data**: demo accounts and the database object `D` with three lists: `users`, `provs` (providers), `books` (bookings). Saved with `save()`.
2. **Language**: `I` holds English, Malay and Mandarin text. `t("key")` returns the line in the current language.
3. **Date and hour helpers**: `tp()` draws the date box plus the clock-style hour grid (no minutes). `fd()` formats dates.
4. **Small UI helpers**: `toast()`, `modal()` (are-you-sure popup), `succ()` (success popup), `callBox()` (call popup), `bc()` (booking card).
5. **Views**: one function per screen: `login`, `signup`, `dash`, `book`, `pay`, `prov`, `regprov`, `profile`, `edit`.
6. **Router**: `go()` reads the address (`#dash`, `#book` ...) and draws that screen. Signed-in students always land on their own dashboard.
7. **Actions**: `act()` is a list of everything a button can do (book, cancel, accept, call, change language ...).
8. **Events**: one click listener and one submit listener for the whole app. The `CF` table decides which buttons show an "are you sure" popup first.

**Call feature:** the provider list and every booking card have a **Call** button. It opens `callBox()`, which shows the number, a **Call now** button (a `tel:` link that dials on a phone) and a **Copy number** button.

**Booking life cycle:** `pending` (student booked) -> `processing` (provider accepted) -> `done` (provider finished) -> `completed` (student confirmed). A booking can also become `cancelled`.

### `js/admin.js` (admin area)
- `blocked()` shows a lock screen unless the signed-in account is the main admin (student ID `2024269854`).
- `gate()` asks for the secret code. Wrong codes shake the box; 5 wrong tries lock it for 30 seconds.
- `app()` draws five tabs: Overview (sign-ups, revenue, charts), Transactions (search and filter), Users (the database), Providers, Raw data. It can export JSON or CSV and reset the demo (two confirm popups).
- The code is checked in the browser, so this is a demo of access control, not real security.

## 3. Data model (good for a report diagram)

```
users  : id, sid (student ID), name, email, phone, room, gender, created
provs  : id, uid -> users.id, name, phone, service (laundry / ironing / both), on (active)
books  : id, uid -> users.id (customer), pid -> provs.id, service, qty,
         pickup, delivery (date + hour), status, paid, payment method, created
```

## 4. Suggested report outline

1. Introduction: the problem (students need laundry help) and the company.
2. Design: palette, typography, why a scroll story (washing machine) was used.
3. System overview: website, portal, admin (use the table in section 1).
4. Features: languages, dark mode, booking with pickup and delivery hours, call provider, confirm popups.
5. Implementation: one paragraph per file using section 2 above.
6. Data model: the diagram in section 3.
7. Testing: sign in as each student, book, pay, accept, complete, call, switch language, dark mode, phone width.
8. Accessibility and performance: keyboard focus, labels, reduced motion, no libraries.
9. Limitations: demo data lives in the browser; a real system needs a server.
