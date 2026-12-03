# CareerPulse — Job Portal Landing Page

A clean, responsive static job marketplace landing page where **companies post job openings** and **everyday job seekers apply** directly — ready to import into Netlify, Vercel, Cloudflare Pages, or GitHub Pages.

## Integrated Adsterra Ad Units (`jobbhop.netlify.app`)

| Ad Unit Format | Unit ID | Status | Placement |
| :--- | :--- | :--- | :--- |
| **Popunder** (`Popunder_1`) | `32634504` | **Live** | Before `</head>` in `index.html` |
| **Native Banner** (`NativeBanner_1`) | `32634505` | **Live** | In-feed inside the job board in `index.html` |
| **Smartlink** (`Smartlink_1`) | `32634506` | **Live** | Featured Partner CTA card in `index.html` |
| **Social Bar** (`SocialBar_1`) | `32634507` | **Live** | Before `</body>` in `index.html` |
| **Banner 468×60** (`468x60_1`) | `32634508` | **`atOptions` added** | Mid-page banner (`#adsterra-468x60-mid`) — add the 2nd `<script src=".../invoke.js"></script>` line |
| **Banner 160×300** (`160x300_1`) | `32634509` | **`atOptions` added** | Sidebar vertical banner (`#adsterra-160x300`) — add the 2nd `<script src=".../invoke.js"></script>` line |
| **Banner 320×50** (`320x50_1`) | `32634510` | **`atOptions` added** | Mobile top banner (`#adsterra-320x50-top`) — add the 2nd `<script src=".../invoke.js"></script>` line |
| **Banner 728×90** (`728x90_1`) | `32634511` | **`atOptions` added** | Desktop top leaderboard (`#adsterra-728x90-top`) — add the 2nd `<script src=".../invoke.js"></script>` line |
| **Banner 160×600** (`160x600_1`) | `32634512` | **`atOptions` added** | Sidebar wide skyscraper (`#adsterra-160x600`) — add the 2nd `<script src=".../invoke.js"></script>` line |
| **Banner 300×250** (`300x250_1`) | `32634513` | **`atOptions` added** | Sidebar medium rectangle (`#adsterra-300x250`) — add the 2nd `<script src=".../invoke.js"></script>` line |

## Deploy / Import to Netlify or Other Hosting
- **Netlify / Vercel / Cloudflare Pages**: Connect `shadow99-np/careerpulse-jobs`, leave Build Command empty, and set Publish / Output Directory to `.` (root).
- **GitHub Pages**: Go to **Settings → Pages → Build and deployment → Deploy from a branch**, select `main` and `/ (root)`.
