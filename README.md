# Creative Flame by Tanya — Studio Storefront

A cozy, artist-studio-at-night link-in-bio & curated Amazon storefront built with **React + Vite**, ready to deploy free on **Render Static Site** and sync live from **Google Sheets**.

## Quick Start (Local)
```bash
npm install
npm run dev
```

## Live Google Sheet Sync (No Coding Required)
1. Create a new Google Sheet and click **File → Import → Upload**.
2. Upload **`google-sheet-starter.csv`** (already pre-filled with 64 products across your storefront categories).
3. In Google Sheets, click **File → Share → Publish to web**:
   - Choose the sheet tab (e.g. `Sheet1`)
   - Choose format: **Comma-separated values (.csv)**
   - Click **Publish** and copy the generated link.
4. Paste that CSV URL into `GOOGLE_SHEET_CSV_URL` inside `src/config.js`.
5. Commit/push to GitHub (Render auto-redeploys once). After that, **every new row you add in Google Sheets appears live on the website automatically!**

### Columns in the Google Sheet
| Column | Purpose |
| :--- | :--- |
| `category` | Exact category name (e.g. `Art Brushes`, `Paints`, `Adult Money Finds`, `PipeCleaners`, or any brand-new category!) |
| `title` | Product title |
| `brand` | Brand name |
| `price` | e.g. `₹499.00` (optional) |
| `url` | Your Amazon affiliate product link |
| `image` | Direct image URL (`m.media-amazon.com/...`) |
| `subtitle` | Short 1-line description (optional) |
| `note` | Adds a **"✨ Tanya's note"** overlay inside the card (optional) |
| `isNew` | `TRUE` to show a burgundy **`NEW`** badge |

## Deploy on Render (Free Static Site)
1. Push this folder to a GitHub repository.
2. In Render Dashboard → **New → Static Site** → connect your GitHub repo.
3. Render reads `render.yaml` automatically (or set Build Command: `npm install && npm run build`, Publish Directory: `dist`).
4. Pick your preferred subdomain (e.g. `creativeflamebytanya.onrender.com`) and deploy!
