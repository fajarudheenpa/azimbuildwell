AZIM BUILDWELL — WEBSITE (HTML version)
=======================================

1. PHOTOS — already included (assets/img). Re-download originals only if needed:
   Windows: right-click "download-images.ps1" > Run with PowerShell
   Mac/Linux: run ./download-images.sh
   This copies the logo and project photos from the current azimbuildwell.com into assets/img.
   Until then, every image shows a soft blue placeholder so the layout still holds.

2. PREVIEW
   Double-click index.html. All pages, animations, filters, the EMI calculator and the forms work offline.

3. PAGES (16)
   index, about, buy, sell, rent, build, projects, locations,
   real-estate-kakkanad / -palarivattom / -pachalam / -ernakulam-north,
   blog, blog-build-or-buy-kochi, contact, 404
   Plus sitemap.xml, robots.txt and .htaccess (HTTPS + caching for Apache/cPanel hosting).

4. EDITING
   Shared header, footer, SEO tags and all page text live in _source/build.js.
   Edit there and run:  node _source/build.js   (regenerates every page).
   Styles: css/style.css   Interactions + sample listings: js/main.js

5. BEFORE GOING LIVE
   - Buy/Rent listings are SAMPLE data (js/main.js, array "L") — replace with real listings or connect the CMS.
   - Forms send the enquiry to WhatsApp (+91 94971 89212). Swap for a form backend/CMS later if preferred.
   - Submit sitemap.xml in Google Search Console and update the Google Business Profile with the new URLs.
