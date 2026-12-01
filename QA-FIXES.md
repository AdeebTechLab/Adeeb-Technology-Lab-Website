# QA fixes – Website Issues Final Report

All issues from the testing report are fixed except the **Meet Our Team** section, which was left
untouched as requested (its HTML, styles, spacing and Google Sheet loading are unchanged).

CSS changes are in one block at the end of `css/style.css`, headed `QA FIXES`.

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
- Broken Photoshop, AutoCAD and Books images replaced with icons. The other 3 images now fall
  back to an icon if they ever fail to load.
- "AutoCad" changed to "AutoCAD".

**Course Videos**
- Title fixes: Illustrator, Photoshop, PowerPoint, YouTube, "for Beginners", consistent "Course".
- Removed the identical 4.7 star rating shown on every course.
- Meta text reads "7 Lessons · 30+ Students".
- The last row is centred.

**Mobile Apps**
- Removed the splash-screen-only screenshot, gave each screenshot a description, and made the loop seamless.

**Downloads**
- The four store cards are equal size in a 2 × 2 grid.

**Public Profiles**
- "Open Site" buttons line up at the bottom of each card.

**Projects**
- Renamed to "Department of Information Security" and "GCT BWP Women".
- The last row is centred, and titles line up across cards.
- Unavailable platforms (✘) are no longer clickable links.
- Fixed a missing closing `</div>` in the HTML.

**About**
- Grammar and tone rewrite: "Hello, I am Salman Adeeb!", "eight", "include", "BWP".
- Removed "Thank you for Paying Attention!" and added a WhatsApp Channel button.

**Company History**
- Cards are centred and use the full width. The section's class `logo` was accidentally
  inheriting the navbar logo's flex layout.

**Testimonials**
- Heading changed to "What Our Students Say".
- "Computer Course" in the description changed to "Adeeb Technology Lab".
- Reviewers are labelled "Student".
- Stock photos replaced with initials.

**Contact**
- Required fields are marked with *, and Message is marked optional.
- Name, phone and email are checked before WhatsApp opens. Phone numbers are accepted as
  0300 1234567, +92 300 1234567 or an international +number.
- Phone numbers are shown in one format, with city names, and can be tapped to call:
  - Bahawalpur +92 339 3900444
  - Islamabad +92 309 2333121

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
   - Real student photos can replace the initials in Testimonials, with the students' permission.
   - Proper Photoshop, AutoCAD and Books logos can replace the icons. Put the image files in
     `assets/` and swap the `<i>` back to an `<img>`.
4. **Meet Our Team** was not changed. The report's team items are role names, name spellings,
   photos, links and the centred last row. Most of them are edited in the team Google Sheet (tab gid=0).

`assets/phone_app_secreenshort/mobileapp.png` (the splash screen) is no longer used, but it is kept in the folder.
