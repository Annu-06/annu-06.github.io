# Annu Singh — Portfolio

A clean, light-editorial portfolio showcasing enterprise automation and .NET Fusion development work.

## How to Add Sanitized Screenshots
1. Build a **dummy-data version** of the screen in your free Power Apps Developer environment (never use real UN staff names, emails, ID numbers, or internal URLs).
2. Save the PNG/JPG images inside an `assets/` folder here (e.g., `assets/gst-portal-demo.png`).
3. In `index.html`, replace the `.preview-placeholder` block inside a `.preview-slot` with:
   ```html
   <img src="assets/gst-portal-demo.png" alt="Sanitized GST approval portal demo" style="width:100%; display:block;" />
   ```

## How to Publish Free on GitHub Pages
1. Create a GitHub account and a new public repository named `<your-username>.github.io`.
2. Update the GitHub link in `index.html` (search for `github-link-placeholder`).
3. Upload `index.html`, `styles.css`, `script.js`, and `assets/` to that repository.
4. Go to **Settings -> Pages -> Deploy from branch (`main`)**. Your site will go live at `https://<your-username>.github.io`.
