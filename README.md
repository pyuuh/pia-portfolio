# Pia C. Pacana — Portfolio

Cyberpunk-themed personal web portfolio built with React, Vite, and plain CSS for IT / Software Engineering internship (OJT) applications.

## Edit Content

All portfolio text, project details, skills, certifications, and links live in one file:

- `src/data/content.js`

Add your resume PDF at `public/resume.pdf` so the **Download Resume** button works.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import the repository.
3. Keep the default Vite settings (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
