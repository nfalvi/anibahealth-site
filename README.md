# anibahealth.com

Static website for the Elliptica™ Oxygen Mask by Aniba Health Solutions, LLC. Hosted on GitHub Pages.

## Files

- `index.html`: all page text. Edit the wording here.
- `assets/css/styles.css`: colors, fonts, and layout. Brand colors are at the top, in `:root`.
- `assets/js/main.js`: mobile menu, scroll effects, and order form submission.
- `assets/img/`: logos and photos.
- `CNAME`: the custom domain for GitHub Pages.

## Connect the order form (Formspree)

1. In your Formspree account, create a new form and copy its ID. In `https://formspree.io/f/abcdwxyz`, the ID is `abcdwxyz`.
2. In `index.html`, find `https://formspree.io/f/YOUR_FORM_ID` and replace `YOUR_FORM_ID` with that ID.
3. Commit and push. Then send a test order from the live site and confirm the submission in Formspree.

The form sends these fields: name, role, email, phone, facility, quantity, shipping_street, shipping_city, shipping_state, shipping_zip, and message.

## Publish on GitHub Pages

1. In the repo, go to **Settings → Pages**. Under Source, choose **Deploy from a branch**, then select `main` / `(root)`.
2. Under **Custom domain**, enter `anibahealth.com` and save. After DNS is set up (below), turn on **Enforce HTTPS**.

## Point the domain at GitHub (DNS)

These records go wherever the domain's DNS is managed. If the domain is on Squarespace, that's **Domains → anibahealth.com → DNS**.

Delete the existing Squarespace A, AAAA, and `www` CNAME records first. Then add these:

| Type  | Host | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | `<your-github-username>.github.io` |

DNS changes can take a few hours to spread. Keep the Squarespace site subscription active until the new site is live.

## After changing the CSS or JS

`index.html` loads `styles.css?v=2` and `main.js?v=2`. Whenever you change either file, raise that number (`?v=3`, `?v=4`, …) so visitors' browsers download the new version instead of a cached copy.

## Archived sections

- **Comparison table** ("How Elliptica compares"): still in `index.html` but commented out, so it doesn't show on the site. Search for `COMPARISON (ARCHIVED)`. To restore, delete the opening `<!-- ... COMPARISON (ARCHIVED)` comment lines and the closing `END ARCHIVED COMPARISON -->` line, and put back the `Compare` link in the nav (search for `ARCHIVED: <a href="#compare">`).
- **From idea to product** (4 prototype photos): commented out the same way. Search for `IDEA TO PRODUCT (ARCHIVED)`.
