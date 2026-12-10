# Hariharan M Portfolio

Static portfolio built with HTML, CSS, and vanilla JavaScript. No build command or project dependencies are required.

## Deploy to Vercel

### Before importing to Vercel

- Push the **contents of this folder** to the root of your GitHub repository. The repository root must contain `index.html`, `styles.css`, `script.js`, and `vercel.json`.
- Do not put these files inside an extra `hariportfolio` subfolder in GitHub.
- This is a static site: it has no `package.json`, npm dependencies, or compile step. `vercel.json` sets Vercel to **Other**, skips dependency installation, uses a harmless static build command, and publishes the repository root.

### Vercel dashboard

1. Import the GitHub repository into Vercel.
2. Set **Root Directory** to the repository root (leave the default; do not choose a nested folder).
3. Use the **Other** framework preset. The checked-in `vercel.json` also specifies this.
4. Keep the output directory as `.`. Do not enter `public`, `dist`, or `build`.
5. Deploy. Do not set the build command to `npm run build`; this project has no `package.json`.

### Vercel CLI (optional)

```powershell
npx vercel
npx vercel --prod
```

Run these commands from this folder. Vercel will use the settings in `vercel.json`.

## Portfolio links

- SpendSmart live preview: https://spend-smart-frontend-seven.vercel.app/
- SpendSmart source: https://github.com/hariharanm2025laiml-tech/spend-smart-expense-tracker
- Delivery & Logistics source: https://github.com/hariharanm2025laiml-tech/java-mini-project
- GitHub profile: https://github.com/hariharanm2025laiml-tech
