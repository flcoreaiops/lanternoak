# Lantern Oak website (draft)

A single-page static site for GitHub Pages. Free hosting; you only pay for the domain.

## Files
- index.html : the whole site (text, styles, script)
- videos/    : drop sample videos here, named exactly as below (MP4, H.264, 720p or 480p, under ~15 MB each)
- images/    : a cover still for each video (JPG), same names, plus hero.jpg if you swap the drawn hero

Free library (library.js): one entry per story. To add a story, put videos/<id>.mp4 (vertical),
videos/<id>-wide.mp4 (16:9) and images/<id>.jpg (caption-free frame from the video) in the site,
then copy an entry in library.js and set status "ready". Status "soon" shows it as coming soon.
Search and the theme filter build themselves from the entries. Each entry has a style ("2D" or "3D");
the style filter appears once both exist and starts on 2D.

Email before download (MailerLite): watching is open; the download buttons ask for an email once per browser.
In index.html, search for MAILERLITE and paste your MailerLite form's action address between the quotes.
While it is empty, no email is sent or stored anywhere and the file just downloads.

Video quality: free downloads are the 480p files (standard quality, corner mark). Paid copies are clean and upscaled to HD.

Contact: set CONTACT_EMAIL near the end of index.html once you have a Lantern Oak address.
Prices: edit the `tiers` list near the end of index.html.

## Put it on GitHub Pages (website only, no tools to install)
1. Unzip lantern-oak-site.zip.
2. Sign in at github.com.
3. Click + at the top right, then New repository.
4. Name it lanternoak, choose Public, leave the rest, click Create repository.
5. On the empty repository page, click the link "uploading an existing file".
6. Open the unzipped folder, select everything inside it (index.html, library.js, README.md and the brand, images and videos folders) and drag it into the browser window.
7. Wait until every file shows in the list, then click Commit changes.
8. Click Settings, then Pages in the left menu.
9. Under Build and deployment, set Source to Deploy from a branch, Branch to main and folder to / (root), click Save.
10. Wait a minute or two and refresh. The address appears at the top: https://<your-username>.github.io/lanternoak/
To change a file later: open it in the repository and use Add file > Upload files to drop in the new version.

## Custom domain (after you buy it)
6. At your registrar's DNS, add four A records for the bare domain (@):
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   and a CNAME record: www -> <username>.github.io
7. Settings > Pages > Custom domain: type the domain, Save (this writes a CNAME file into the repo).
8. When the DNS check passes, tick Enforce HTTPS.
9. Account Settings > Pages > Add a verified domain, so nobody else can claim it on GitHub.

## Limits to keep in mind
GitHub files max 100 MB each, site ~1 GB total, ~100 GB bandwidth a month. Small MP4s are fine for six samples;
for a larger library, host videos on YouTube or Vimeo and embed them.

## Art (Dec 19)
- images/hero.jpg            : main image (oak, lantern, village). Swap the file to change it.
- images/sunday-aisle.jpg    : "Made for Sunday's big screen" section (illustration)
- images/og-preview.jpg      : 1200x630 link preview. Once the domain is live, make the og:image tag in index.html a full https address.
- images/logo-96.png, images/favicon.png : site logo and browser icon
- brand/instagram-profile-1080.jpg : Instagram profile picture, safe for the circle crop
- brand/logo-lantern-navy-512.png  : logo for other uses
- images/spares/             : unused alternates (autumn oak preview, church shots, cream branch logo)
Video covers are frames grabbed from the videos themselves (caption-free), not generated art.
