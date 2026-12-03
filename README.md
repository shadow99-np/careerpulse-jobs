# CareerPulse — Job Portal Landing Page

A clean, responsive static job marketplace landing page where **companies post job openings** and **everyday job seekers apply** directly — ready to import into any static hosting provider with **dedicated Adsterra Ad Unit slots**.

## Features
- **Live Job Search & Filtering**: Filter by keyword, location, Remote, Full-Time, Part-Time, Entry Level, and sort by newest or highest salary.
- **Apply Now Modal**: Simple, human-friendly application form for job seekers with instant confirmation.
- **Post a Job Modal**: Companies can publish a new job listing that immediately appears on the board.
- **Zero Build Step**: Pure `HTML`, `CSS`, and `JavaScript` — works out of the box on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

## Adsterra Ad Unit Locations
All ad formats from the Adsterra publisher dashboard have dedicated, clearly commented slots:

| Ad Unit Format | Where to Paste Your Code |
| :--- | :--- |
| **Popunder** | `index.html` (`<!-- ADSTERRA: POPUNDER SCRIPT START -->` before `</body>` or in `<head>`) |
| **Social Bar** | `index.html` (`<!-- ADSTERRA: SOCIAL BAR SCRIPT START -->` before `</body>`) |
| **Native Banner** | `app.js` inside `<div id="adsterra-native-banner">` |
| **Smartlink** | `app.js` replace `#smartlink-url` on `<a id="adsterra-smartlink-btn">` |
| **Banner 728×90** | `index.html` inside `<div id="adsterra-728x90-top">` (Desktop Leaderboard) |
| **Banner 468×60** | `index.html` inside `<div id="adsterra-468x60-top">` & `<div id="adsterra-468x60-mid">` |
| **Banner 320×50** | `index.html` inside `<div id="adsterra-320x50-top">` & `<div id="adsterra-320x50-sticky">` |
| **Banner 300×250** | `index.html` inside `<div id="adsterra-300x250">` (Sidebar Medium Rectangle) |
| **Banner 160×600** | `index.html` inside `<div id="adsterra-160x600">` (Sidebar Wide Skyscraper) |
| **Banner 160×300** | `index.html` inside `<div id="adsterra-160x300">` (Sidebar Vertical Banner) |

## Deploy / Import to Hosting
- **Vercel / Netlify / Cloudflare Pages**: Connect this GitHub repository, leave Build Command empty, and set Output / Publish Directory to `.` (root).
- **GitHub Pages**: Go to **Settings → Pages → Build and deployment → Deploy from a branch**, select `main` and `/ (root)`.
