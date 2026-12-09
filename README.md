# Group Digital Directory

A mobile-first, static seven-institution directory built with HTML, CSS and vanilla JavaScript. It can be hosted free on Netlify and maintained through GitHub.

## 1. Add your real information

Open `data.js` and replace:
- `groupName` with your group name.
- Each institution's `name`, `initials`, `category`, and `tagline`.
- `logo` with the relative path to its logo file, for example `assets/logos/company-1.png`.
- `phones` with one or more phone numbers.
- `address` and `mapUrl` with the correct address and Google Maps link.
- `website` and social profile URLs.

Use complete URLs beginning with `https://`. If a field is not applicable, leave it as an empty string. Keep the `institutions` list at seven entries unless you intend to change the design.

## 2. Add logos

Copy each logo into `assets/logos/`. Recommended: transparent PNG or SVG, square canvas, good contrast. Then set the matching `logo` field in `data.js`. If no logo is supplied, the site displays the institution initials.

## 3. Preview on your computer

Simply open `index.html` in a modern browser. For a local development server, you can use the VS Code Live Server extension.

## 4. Upload to GitHub

1. Sign in to GitHub and create a new repository, e.g. `group-digital-directory`.
2. Upload all project files and the `assets` folder to the repository root.
3. Commit the files to the `main` branch.

## 5. Deploy with Netlify

1. Sign in to Netlify.
2. Choose **Add new site → Import an existing project**.
3. Connect GitHub and select your repository.
4. Build command: leave blank.
5. Publish directory: `.` (a single dot).
6. Select **Deploy**. Netlify will provide a live URL.
7. Whenever you push changes to GitHub, Netlify will automatically redeploy.

## 6. Create the QR code

After confirming the live URL works on a phone:
1. Copy the final Netlify URL (or your custom domain).
2. Create a QR code using that exact URL.
3. Test it with multiple phones before printing.
4. Keep the URL stable. If you later connect a custom domain, you can point the QR code to that domain from the start.

## Notes

- This is a static website; it does not need a database, PHP, or server-side configuration.
- Do not put private information in `data.js`; all content on this site is public.
- Test every phone, social, website and map link before publishing.
# next_group
