CARPET PRO CASABLANCA - NETLIFY + SHARED DATABASE

This version uses:
- Netlify Functions
- Netlify Blobs

What changes:
- public pages read data from /.netlify/functions/site-data
- admin saves data into Netlify Blobs
- updates are shared across devices and browsers

Before deploying on Netlify:
1. Upload the whole folder / ZIP to a Git repo or deploy with Netlify CLI / Git-based deploy.
2. In Netlify Project configuration > Environment variables, add:
   ADMIN_PASSWORD = choose-your-secret-password
3. Deploy the site.
4. Open /admin.html and log in with that password.

Included files:
- index.html
- services.html
- admin.html
- netlify/functions/site-data.js
- package.json
- netlify.toml

Notes:
- Gallery images are saved as data URLs inside the site data. This is fine for a small brochure site with a limited number of images.
- If you later want many large images, it would be better to store files separately and keep only references in the JSON.

Suggested next improvement:
- add proper user auth instead of a shared password
- add separate image upload storage
- add SEO files once the final domain is known


SEO / NETLIFY FILES INCLUDED:
- robots.txt
- sitemap.xml
- _headers
- netlify.toml

IMPORTANT BEFORE PUBLISHING:
1. Upload the full project to GitHub or deploy it as a full Netlify project.
2. In Netlify, add this environment variable:
   ADMIN_PASSWORD = your-secret-password
3. Redeploy the site.
4. Replace https://your-site.netlify.app in:
   - index.html
   - services.html
   - robots.txt
   - sitemap.xml
   with your real Netlify URL or custom domain.
5. admin.html is intentionally set to noindex.

This is the complete version:
- shared database with Netlify Blobs
- admin page
- services page
- homepage with gallery and client opinions
- SEO files
