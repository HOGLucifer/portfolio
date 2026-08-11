# Pragyendu Dey - Drive Portfolio

A static Vite + React + TypeScript + Tailwind portfolio where the navigation is a small car on a neon map.

## Run locally

1. Install dependencies with `npm install`.
2. Start it with `npm run dev`.
3. Create an optimized deployable build with `npm run build`.

## Resume asset

Place the supplied SDE CV at `public/Pragyendu_Dey_SDE_cv.pdf`. The Resume station already opens and downloads that exact path. You can also change the two `/Pragyendu_Dey_SDE_cv.pdf` references in `src/components/ContentPanel.tsx` if you prefer another filename.

## Personalisation

- External social URLs are centrally defined in `src/data.ts`.
- Source-supported biography and skills copy lives in `src/components/ContentPanel.tsx`; expand it only from the verified resume.
- Station locations, labels, colors and actions are in `src/data.ts`.
- Movement tuning is in the animation loop in `src/App.tsx`: acceleration, friction, boundary limits, and docking radius are deliberately kept together.

## Controls and accessibility

- Drive with arrow keys or WASD; mobile users have on-screen controls and every station is also directly tappable.
- The menu in the upper-right provides a conventional accessible navigation path.
- The sound button controls lightweight generated docking tones.
- Enter the Konami code (up, up, down, down, left, right, left, right, B, A) for a secret lap.
- Reduced-motion preferences disable decorative animation.

The project has no server dependencies and can be deployed to Vercel, Netlify, GitHub Pages, or any static host.

## GitHub Pages

The included workflow at `.github/workflows/deploy.yml` publishes each `main` branch push to GitHub Pages. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the build source. The portfolio will then be available at `https://hoglucifer.github.io/portfolio/`.
