# Birthday-Wishes

A premium, modern, fully responsive one-page web app with a hidden entry phase that transforms into a birthday surprise only after valid Cloudinary image URLs are submitted.

## Project Structure

- `index.html` – semantic page structure for hidden entry, reveal sections, and placeholders.
- `style.css` – dark theme, glassmorphism cards, animated gradients, responsiveness, and effects.
- `script.js` – validation, reveal transition, dynamic gallery rendering, timeline, music controls, and confetti.

## Setup Guide

### 1) Upload images to Cloudinary
1. Create/login to your Cloudinary account.
2. Upload the images you want in your gallery.
3. For each image, copy the **secure URL** (`https://res.cloudinary.com/...`).
4. Ensure the URL points to an image file (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`).

### 2) Customize placeholders

#### Friend name
- Open `script.js`.
- Update:
  ```js
  const FRIEND_NAME = "[Friend Name]";
  ```

#### Music URL
- Open `script.js`.
- Update:
  ```js
  const MUSIC_URL = "";
  ```
- Paste a direct `.mp3` (or valid hosted audio) link.

#### Timeline details
- Open `script.js` and edit the `timelineData` array:
  ```js
  const timelineData = [
    { year: "2019", title: "First Big Hello", description: "..." }
  ];
  ```

#### Gallery input usage
- Run the app, then on the first screen paste comma-separated Cloudinary image URLs in the input field.
- Example:
  ```
  https://res.cloudinary.com/demo/image/upload/v1/photo1.jpg, https://res.cloudinary.com/demo/image/upload/v1/photo2.jpg
  ```

#### Optional 3D decorative embed
- Open `index.html`.
- Locate the `embed-placeholder` section and paste your Spline/Three.js embed code there.

### 3) Run locally
- Open `index.html` directly in browser, or run a static server:
  - VS Code Live Server extension, or
  - `python -m http.server 5500`

## Deployment Guide

### Option A: Netlify
1. Push this project to GitHub.
2. Go to Netlify → **Add new site** → **Import an existing project**.
3. Connect your GitHub repo and pick this project.
4. Build settings:
   - Build command: *(leave empty for static site)*
   - Publish directory: `.`
5. Click **Deploy site**.
6. Netlify provides a live link (e.g., `https://your-site.netlify.app`).

### Option B: Vercel
1. Push this project to GitHub.
2. Go to Vercel → **Add New...** → **Project**.
3. Import your repository.
4. Framework preset: **Other** (or static).
5. Build command: *(none)*, Output directory: `.`
6. Click **Deploy**.
7. Vercel provides a public link (e.g., `https://your-site.vercel.app`).

## Privacy & Security Notes

- No personal image URLs are hardcoded in source files.
- Images are accepted at runtime via user input.
- Safe for public GitHub upload as long as you avoid committing private URLs and secrets.
- Avoid adding personal API keys or private credentials in any frontend file.
