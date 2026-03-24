# Deploy Your Site

## Your GitHub Info
- Username: CreativeCoder2511
- Repo: scottsdale-elite-roofing
- Live URL (after deploy): https://CreativeCoder2511.github.io/scottsdale-elite-roofing/

## Deployment Steps (copy and paste these commands into Replit shell one by one)

### 1. Push code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Scottsdale Elite Roofing"
git branch -M main
git remote add origin https://github.com/CreativeCoder2511/scottsdale-elite-roofing.git
git push -u origin main
```

### 2. Update your package.json homepage (already set)

The `homepage` field in `package.json` is already configured:
```json
"homepage": "https://CreativeCoder2511.github.io/scottsdale-elite-roofing"
```

### 3. Deploy to GitHub Pages

```bash
cd artifacts/scottsdale-roofing
npm run deploy
```

Or using pnpm from the workspace root:
```bash
pnpm --filter @workspace/scottsdale-roofing run deploy
```

### 4. Add your OpenWeatherMap API key (optional but recommended)

1. Sign up at https://openweathermap.org/appid (free tier)
2. Create a `.env.local` file in `artifacts/scottsdale-roofing/`:
   ```
   VITE_WEATHER_API_KEY=your_actual_api_key_here
   ```
3. Rebuild and redeploy

### 5. Add Analytics (optional)

Replace placeholder IDs in `index.html`:
- Google Analytics 4: Replace `G-XXXXXXXXXX` with your GA4 Measurement ID
- Microsoft Clarity: Replace `XXXXXXXXXX` with your Clarity Project ID

Then uncomment the analytics blocks in `index.html`.

## After Deployment

Your site will be live at:
**https://CreativeCoder2511.github.io/scottsdale-elite-roofing/**

GitHub Pages can take 1–5 minutes to publish after the first deploy.
Subsequent deploys are usually faster (30–60 seconds).

## Troubleshooting

**Blank page after deploy?**
- Make sure `vite.config.ts` base is `/scottsdale-elite-roofing/` (already configured)
- Verify the `gh-pages` branch was created in your GitHub repo

**Weather not working?**
- Add `VITE_WEATHER_API_KEY` to your environment
- The site gracefully shows a placeholder widget without the key

**Need to update the site?**
Make your changes, then run `npm run deploy` again from the `artifacts/scottsdale-roofing` folder.
