# Kanishk Portfolio

A modern React + Vite portfolio inspired by the broad section structure of DeveloperFolio, rebuilt with an original responsive UI and custom CSS illustrations.

## Included sections

- Responsive header and mobile menu
- Light/dark theme toggle with saved preference
- Illustrated introduction section
- Skills and capabilities
- Work experience
- Project portfolio
- Contact section
- GitHub Pages-compatible asset paths

## Customize your information

All portfolio content is centralized in:

```text
src/data/portfolioData.js
```

Update these values before publishing:

- `profile.email`
- `profile.github`
- `profile.linkedin`
- Project source/demo links
- Work dates and descriptions

Place your PDF at:

```text
public/resume.pdf
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

The project is currently configured for a repository named `portfolio`:

```js
// vite.config.js
base: '/portfolio/'
```

Update `homepage` in `package.json`, then run:

```bash
npm run deploy
```

For a repository named `YOUR_USERNAME.github.io`, change `base` to `/`.
