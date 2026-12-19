# Abhira Partner Network — website v2

A responsive, static website for Abhira. No build tools, framework, customer login, payment gateway or booking engine are required.

## Project structure

- `index.html` — page content and sections
- `styles.css` — responsive layout, typography and styling
- `script.js` — mobile navigation, property filters and WhatsApp enquiry forms
- `config.js` — official WhatsApp and social URLs
- `data/properties.json` — property inventory (the single place to add/edit/remove listings)
- `assets/` — reserved for locally stored approved photos if Abhira chooses to host them in GitHub

## Important before launch

1. Edit `config.js`: replace the placeholder WhatsApp number with Abhira's official number in international format, digits only (India: `91` + 10-digit mobile number). Update Instagram, Facebook and WhatsApp URLs.
2. Add only owner-approved, accurate properties to `data/properties.json`. The current file is intentionally empty. Do not publish demo testimonials, sample metrics or unverified claims.
3. Confirm the rights to use every property photograph. Current category/destination/hero images are the same Unsplash image references used by the supplied demo page; they are illustrative editorial images, not proof of a specific property.
4. Confirm the commercial model, property verification process, contact email, phone and office details with Abhira.

## Add a property

Add an object to `data/properties.json` using this format:

```json
[
  {
    "id": "ABH-001",
    "name": "Owner-approved property name",
    "type": "Villa",
    "city": "Lonavala",
    "state": "Maharashtra",
    "description": "Accurate short description approved by the owner.",
    "image": "assets/abh-001-main.jpg",
    "bedrooms": 3,
    "guests": 8
  }
]
```

Allowed `type` values: `Villa`, `Farmhouse`, `Apartment`, `Holiday Home`, `Resort`. Copy approved image files into `assets/` and use their relative path in `image`. Keep the JSON valid: double quotes, commas between objects, no comments, and no trailing comma.

## Preview locally

Open `index.html` in a browser. For a more reliable local preview, run this command from the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish through GitHub + Netlify

1. Create a new GitHub repository named `abhira-website` (Public is easiest for a public static website; do not put private owner phone numbers or sensitive documents in it).
2. Upload the *contents* of this folder to the repository root (so `index.html` is at the root, not nested in another folder).
3. In Netlify, choose **Add new project → Import an existing project → GitHub**, authorize Netlify, and select `abhira-website`.
4. Build command: leave blank. Publish directory: `.` (repository root).
5. Deploy. Netlify will publish the site and provide a URL.
6. For the existing demo Netlify site, if you want to keep its current URL, open that site's Project configuration → Developer settings → Continuous deployment → Repository and link it to this GitHub repository. Check the selected production branch and publish directory before confirming.

After linking, each commit/push to the production branch triggers a new deployment. See Netlify's official guide: https://docs.netlify.com/start/quickstarts/deploy-from-repository/

## Routine updates

- New property: add its approved photos to `assets/`, then add one JSON object to `data/properties.json`.
- Change details: edit the matching JSON object's name, description, city, guest capacity or image path.
- Remove a property: remove its JSON object. Keep an offline record if needed.
- Replace photos: upload the new owner-approved image into `assets/`, update the `image` path, and commit both changes.
- Change WhatsApp/social: edit `config.js`.
- Change page copy/layout: edit `index.html` or `styles.css`.
- Commit and push changes. Netlify deploys automatically; check the live page on mobile and desktop after each update.

## Git commands for later updates

```bash
git add .
git commit -m "Update Abhira property listings"
git push
```

Use a separate branch and Netlify Deploy Preview for major design changes before merging into the production branch.
