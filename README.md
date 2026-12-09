# yws0322.github.io

Personal site of Yeonwoo Seo. React + TypeScript + MUI, built with Vite, deployed to GitHub Pages.

## Updating content

Almost everything you'd want to change is in **`src/data/profile.tsx`**: bio, news, papers,
research, service, honors, activities and skills. Pages only decide how that content looks.

- **New paper:** add an entry to `publications`. Put its figure in `public/papers/` (a WebP about
  1400px wide works well) and point `image` at it. Mark equal contribution with a trailing `*` on
  the author name; your own name is highlighted automatically.
- **News:** add an item at the top of `news`. The home page shows the latest six.
- **Photo:** replace `public/profile.jpg` (portrait, about 4:5).
- **Colors and fonts:** `src/theme.ts`.

## Running locally

```sh
npm install
npm run dev        # http://localhost:5173, reloads on save
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

Node 22.12 or newer.

## Structure

```
src/
  data/profile.tsx   content
  theme.ts           colors, fonts, type scale
  components/        building blocks (Section, PageHero, PaperPin, ...)
  pages/             Main (home), CV, NotFound
  layout.tsx         header + page + footer
  route.tsx          routes
public/              static files: photo, paper figures, icons
```

## Deploying

Every push to `main` builds the site and deploys it with GitHub Actions
(`.github/workflows/ci.yml`). In the repository's **Settings → Pages**, **Source** must be set to
**GitHub Actions**.

The build also writes `dist/404.html` (a copy of `index.html`) so links such as `/cv` work on
GitHub Pages.

## Dependency updates

Dependabot (`.github/dependabot.yml`) opens one grouped pull request a week. The workflow builds
it, and if the build passes and the update is a minor or patch version, merges it and redeploys.
Major version updates are left open for a manual look.
