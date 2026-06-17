# LabSaarthi Corporate Website

High-performance responsive React website for LabSaarthi, built with Vite, Tailwind CSS, Framer Motion, and local assets.

## Pages

- Home
- About
- Why LabSaarthi
- Capabilities
- Book a Demo

## Local Development

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and import the repository.
3. Use these settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Install dependencies and build locally:

```bash
npm install
npm run build
```

3. Publish the `dist/` folder with a GitHub Pages workflow or the `gh-pages` package.
4. The Vite config uses `base: "./"` so the site works from repository subpaths.

## Asset Notes

All referenced images are stored in `public/assets/`, including the LabSaarthi logo, design mockups, and leadership images.
# files-mentioned-by-the-user-labsaarthi
