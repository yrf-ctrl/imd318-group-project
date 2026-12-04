# Kita Tolong Kita

A student laundry and ironing service for UiTM Rembau, built for **IMD318 (Group Website Project)**.
Students book laundry or ironing from fellow verified students, choosing the **pickup** and **delivery** date and hour.

**Live site:** `https://<your-github-username>.github.io/imd318-group-project/`

## What is inside

| Part | What it does |
| --- | --- |
| Website | Full-page luxury landing page with a scroll-driven washing machine, services, team and org chart |
| Languages | English, Bahasa Melayu and Mandarin on the website **and** in the portal (one choice, remembered) |
| Themes | White luxury by default, UiTM purple dark mode (round button in the header and in the portal) |
| Student portal | Sign in to your own dashboard, book, pay, edit or cancel, with a confirmation popup before every important step |
| Admin area | `admin.html`: every transaction, the user database, sign-up counts and revenue, locked behind a secret code |
| Call your provider | A Call button on the provider list and on every booking opens a popup with the number, a Call now button and Copy |
| Time picker | Pickup and delivery use a date plus a clock-style hour grid, no minutes |

## Folder structure

```
imd318-group-project/
├── index.html        the website and the portal shell
├── admin.html        admin area (separate page)
├── css/
│   ├── style.css     website styles (palette, type scale, scroll scene)
│   ├── app.css       portal styles (scoped, so they never touch the website)
│   └── admin.css     admin styles
├── js/
│   ├── script.js     language, theme, menu, scroll animation, tilt
│   ├── app.js        student portal (accounts, bookings, providers)
│   └── admin.js      admin area
├── images/           photos (see images/IMAGES.md for the exact list)
└── README.md
```

## Run it on your computer

No build step and no installs. Open `index.html` in a browser.
For the most accurate result, serve the folder instead, for example `python3 -m http.server` and open `http://localhost:8000`.

## Put it on GitHub Pages

1. Open the repo in GitHub Desktop, commit with a short summary, then click **Push origin**.
2. On GitHub, open the repo, then **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After about a minute the live link appears at the top of that page.
5. To let teammates push, go to **Settings → Collaborators** and add them.

## How the portal works

The portal is a demo. Accounts and bookings are stored in the browser (`localStorage`), so no database is needed and nothing leaves the device.

- Sign in with a student ID. A new ID takes you to a short sign-up form.
- Seeded demo accounts are listed at the top of `js/app.js`.
- Booking flow: service → provider → pickup and delivery → payment → the provider accepts and marks it done → you confirm.
- Delivery must be after pickup.
- To reset the demo, clear this site's data in the browser.

## Admin area

- The **Admin area** card appears on the dashboard of student ID `2024269854` only. It opens `admin.html`.
- It asks for a secret code, then shows an overview, every transaction, the full user database, providers and the raw data. It can export JSON or CSV and reset the demo.
- **Important:** this is a front-end demo. The code and the data both live in the browser, so it keeps casual visitors out but is not real security. A real system needs a server and a database.

## Marking sheet checklist

| Requirement | Where |
| --- | --- |
| Author and contact | Footer and Contact section |
| Last-updated date | Footer |
| Site map | Footer links |
| Working links | Header menu and footer |
| Accessibility | Keyboard focus styles, labels, `aria-` attributes, reduced-motion support, light and dark themes |
| Responsive layout | Mobile menu, stacked sections, bottom tab bar in the portal |
| Interactivity | Booking form, hour picker, language and theme switches |
| JavaScript features | Scroll animation, tilt effect, mobile menu, portal |
| Multimedia | Scroll-driven washing machine animation (add a video or audio clip if your lecturer requires one) |
| Hosting bonus | GitHub Pages (see above) |

## Performance notes

- No frameworks and no libraries. Animation uses `transform` and `opacity` only, driven by one passive scroll listener and `requestAnimationFrame`.
- Below-the-fold sections use `content-visibility` so they render when needed.
- `prefers-reduced-motion` turns the washing machine scene into a plain, readable layout.

## Team

| Name | Role |
| --- | --- |
| Asyraf | Chief Executive Officer (CEO) |
| Sazaril | Chief Technology Officer (CTO) |
| Syukri | Chief Operations Officer (COO) |
| Idzwan | Chief Financial Officer (CFO) |
| Amirul | Chief Design Officer (CDO) |

Course: IMD318, Universiti Teknologi MARA (UiTM) Rembau, 2026.

For a plain-English explanation of every file, read `CODE-GUIDE.md`.
