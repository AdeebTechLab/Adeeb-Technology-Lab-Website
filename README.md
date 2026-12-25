# Adeeb-Technology-Hub-Website
Officeal Website


# QA fixes – Website Issues Final Report

All issues from the testing report are fixed except the content items of the **Meet Our Team**
section, which come from the team Google Sheet (see "Needs your action"). The team card design was
later updated on request.

These fixes were first added as a `QA FIXES` block at the end of `css/style.css`. The stylesheet has
since been rewritten for the new theme (navy + orange, Montserrat, matching the Adeeb Tech Lab video
editing portfolio), and every layout fix below is kept in the section it belongs to.

## What changed

**Header & hero**
- Location now reads "Bahawalpur & Islamabad".
- "Hard Workers" renamed to "Team Members".
- IoT and Cyber Security floating cards no longer go under the navbar or off the screen edge.
  Below 1280px the two side cards (Animation, Cyber Security) are hidden so they don't cover the logo.
- "Youtube" changed to "YouTube", and "Cyber Sec" to "Cyber Security".

**Navigation**
- The menu follows the page order and has two new items: **Apps** (Mobile Apps, Downloads,
  Public Profiles) and **Reviews** (Testimonials). Every section now highlights a menu item while scrolling.
- The slide-in menu is used below 1280px. Before, the menu was cut off at around 1024px.

**Services**
- Fixed "Management" spelling, "IoT Projects", and "Home Architecture Design".
- All service icons use one brand colour.
- The last row is centred.

**Free Services**
- The badge now reads "Free Services", matching the heading.
- Every card now has its own full-colour image, all the same size on a matching tile. The images
  are saved in `assets/free-services/`, so they no longer depend on other websites and can't break:
  - Photoshop, AutoCAD, Arduino and Microsoft Office use each product's own logo (from Wikimedia
    Commons, cropped to the icon only).
  - Software (a software box with an install disc) and Books (a stack of hardback books) use
    icons drawn for this site.
- "AutoCad" changed to "AutoCAD".

**Course Videos**
- Title fixes: Illustrator, Photoshop, PowerPoint, YouTube, "for Beginners", consistent "Course".
- Removed the identical 4.7 star rating shown on every course.
- The last row is centred.
- New card design:
  - The thumbnail has a "FREE" badge and a YouTube-style lesson count.
  - The play button only shows on hover, so the logos in the pictures stay visible. On phones it
    stays visible but smaller.
  - Each card shows a category label (App Development, Graphic Design, MS Office…) and the students
    and level under the title.
  - The footer shows the instructor and an arrow badge.

**Card design (all sections)**
- Every content card uses one design, taken from `team-cards-redesign.html`. That covers Services,
  Free Services, Course Videos, Downloads info, Public Profiles, Projects, Team,
  Testimonials and Contact:
  - 12px corners.
  - A short orange line on top that grows across the card on hover.
  - On hover the card lifts, gets an orange border and a soft orange glow.
  - A soft glow sits behind each card's photo or icon.
  - Photos, logos and icons have a gradient orange ring.
  - Labels (role, category, date) are small outlined chips.
  - Icon buttons are rounded squares.
- The contact form and the store badges only take the new corners.

**Meet Our Team**
- 5 cards per row on desktop and 2 per row on phones.
- The cards are compact: a 96px photo, the name, a small role label, and a plain GitHub icon
  (no box) at the bottom. The Email button was removed; the sheet's Email column is no longer shown.
- A LinkedIn icon appears automatically if a "LinkedIn" column is added to the team Google Sheet.
- Names and links from the Google Sheet are escaped before going into the page, and GitHub/LinkedIn
  links only show if they are web addresses.

**Mobile Apps**
- Removed the splash-screen-only screenshot, gave each screenshot a description, and made the loop seamless.

**Downloads**
- The four store cards are equal size in a 2 × 2 grid.

**Public Profiles**
- The buttons line up at the bottom of each card.
- The generic "Open Site" buttons here and in Free Services now say where they go ("View Apps",
  "Browse Photoshop Files" and so on), and they share one style: a soft orange button with a round
  arrow badge that fills solid orange on hover.

**Projects**
- Renamed to "Department of Information Security" and "GCT BWP Women".
- The last row is centred, and titles line up across cards.
- Unavailable platforms (✘) are no longer clickable links.
- Fixed a missing closing `</div>` in the HTML.

**Our Portfolios (new section)**
- New section after Projects Made, with one card for each portfolio website: Video Editing, Web
  Development and App Development.
- Each card has a browser-style preview of the site, a short description, tags and a
  "Visit Portfolio" button. On hover the preview slowly scrolls down the site.
- The preview images are screenshots saved in `assets/portfolios/`. Retake them if the sites change a lot.
- The "Projects" menu item is highlighted while this section is on screen.

**About**
- Grammar and tone rewrite: "Hello, I am Salman Adeeb!", "eight", "include", "BWP".
- Removed "Thank you for Paying Attention!" and added a WhatsApp Channel button.

**Company History**
- Shown as a timeline instead of cards: the logos sit in one row joined by a line, each with its
  years and name below. The newest logo has an orange outline. On phones the timeline runs
  top to bottom. The sheet's row order is the timeline order; the S.No column is no longer shown.
- The section's class `logo` was accidentally inheriting the navbar logo's flex layout.

**Testimonials**
- Heading changed to "What Our Students Say".
- "Computer Course" in the description changed to "Adeeb Technology Hub".
- Reviewers are labelled "Student".
- Stock photos replaced with initials.
- Tooba and Arham now show their real photos (from the old team photos, `assets/team/toba.jpg` and
  `assets/team/arham.jpg`).
- The other six students (Adil Asif, Hadiaa, Mahnoor Zahid, Hamza Usman, Sana Khan, Faisal Raza)
  show photos in `assets/testimonials/`, cropped to 160×160 squares around the face.

**Contact**
- Required fields are marked with *, and Message is marked optional.
- Name, phone and email are checked before WhatsApp opens. Phone numbers are accepted as
  0300 1234567, +92 300 1234567 or an international +number.
- Phone numbers are shown in one format, with city names, and can be tapped to call:
  - Bahawalpur +92 339 3900444
  - Islamabad +92 309 2333121
- The info cards and the form are the same height.
- "Connect with Us on Other Platforms" is a panel: a short intro on the left and a grid of
  labelled links (icon and platform name) on the right. On hover the icon takes the platform's
  own colour. The colour is set on each link as `style="--brand: …"`.

**Footer**
- Uses the real logo.
- Quick Links match the menu names.
- Cyber Security replaced with MS Office, because there is no Cyber Security course video.
- Both phone numbers are listed.
- Added Privacy Policy and Terms of Use links.
- "Connect with Us on Other Platforms" title casing fixed.

**Spacing**
- The large empty gaps between sections are gone. Gaps between white sections were 200px and are now 80px.

**New pages**
- `privacy.html` and `terms.html`.

## Needs your action

1. **Company History data (Google Sheet, tab gid=1067595971).**
   - Row 4 says "2014-2017", which overlaps row 3 ("2014-2016").
   - The timeline also stops at 2017. Change the current logo's date to something like "2017–Present".
   - The images shown come from the "Logo Ink" column.
2. **Privacy Policy and Terms of Use.** They were written from what the site actually does: the
   contact form hands off to WhatsApp, the theme is saved in the browser, and fonts, icons and
   images load from third parties. Please read them before publishing. They are not legal advice.
3. **Optional content.**
   - Real course ratings can be added back per course if you have them.
   - To change a Testimonials photo, save a square photo over the matching `.jpg` in
     `assets/testimonials/` (160×160 or larger). Use only photos the student agreed to share.
   - To change a Free Services image, replace the file with the same name in `assets/free-services/`.
     A square image with a transparent background works best.
4. **Meet Our Team content.** The report's team items are role names, name spellings, photos and
   links. They are edited in the team Google Sheet (tab gid=0). Only the card design was changed here.

`assets/phone_app_secreenshort/mobileapp.png` (the splash screen) is no longer used, but it is kept in the folder.

## Computer Courses page (added 2026-12-20)

- New separate page: `courses.html` — Computer Courses for Bahawalpur & Islamabad, with course cards, campuses, benefits, student project help, the supplied poster, and a WhatsApp enquiry form (no backend; the form opens WhatsApp with the details filled in).
- New banner graphic: `assets/banners/courses-banner.svg` (navy/orange, matching the site theme). It is shown as the hero graphic on `courses.html` and in a banner section on the home page (`index.html`), linking to `courses.html`.
- Supplied poster copied to `assets/banners/courses-poster.jpg` and shown on `courses.html`.
- `Courses` links were added to the main navigation and footer. The home hero "Computer courses" button now opens `courses.html`.
- Fees and course durations are not listed on the page (they were not supplied); the page asks visitors to contact the institute for fees and timing. The 60% OFF first-course offer is from the supplied poster.

### Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000/ and http://localhost:8000/courses.html
```


## Internship page (added 2026-12-20)

- New separate page: `internship.html` — 3-month Internship Program (monthly fee Rs.100, Remote + On-site, Bahawalpur & Islamabad), 12 internship fields, benefits, requirements, terms, selection process, supplied poster, and a WhatsApp enquiry / next-batch interest form (no backend; the form opens WhatsApp with details filled in, resume PDF is sent separately on WhatsApp/email).
- Status is shown accurately on the page and home banner: **Closed**, last date to apply was **31 October 2026**. The form is framed as enquiry / next-batch interest, not as a currently open application.
- New banner graphic: `assets/banners/internship-banner.svg` (navy/orange, matching the Courses banner). It is shown as the hero graphic on `internship.html` and beside the Courses banner on the home page (`index.html`), linking to `internship.html`.
- Supplied poster copied to `assets/banners/internship-poster.jpg` and shown on `internship.html`.
- `Internship` links were added to the main navigation and footer (home, Courses, Internship, Privacy and Terms pages).

### Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000/ , http://localhost:8000/courses.html
# and http://localhost:8000/internship.html and http://localhost:8000/services.html
```

## Services page (added 2026-12-20)

- New separate page: `services.html` — 15 services (Office IT Solutions, Graphic Design, Video Editing, Architectural Design, Social Media Management, Web Development, Digital Marketing, Cyber Security, E-Commerce, Computer Courses, IoT Projects, Freelancing, Software Projects, Internships, Job Placement), featured IoT & AI & Robotic Projects section with project examples, process/why-choose-us, both supplied posters, and a WhatsApp enquiry form (no backend).
- The 20% OFF shown on the page/banner is from the supplied IoT/AI/Robotic projects poster and is presented in that context. No other prices/packages are listed.
- New banner graphic: `assets/banners/services-banner.svg`. Supplied posters copied to `assets/banners/services-poster-1.jpg` and `assets/banners/services-poster-2.jpg` and shown on `services.html`.
- Home page (`index.html`) now has three small separate sections — Courses, Internship and Services — each with its banner graphic, short description and button linking to `courses.html`, `internship.html` and `services.html` respectively.
- `Services` links in navigation/footer now open `services.html` (previously they pointed to the home services showcase section, which is still on the home page).

### Run locally

```bash
python -m http.server 8000
# http://localhost:8000/ , /courses.html , /internship.html , /services.html
```
