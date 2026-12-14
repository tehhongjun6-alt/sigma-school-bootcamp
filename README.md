# Sigma School Software Engineering Bootcamp

The exercises and projects I built while learning software engineering at Sigma School, from my first HTML page to full-stack apps with databases, authentication, tests and CI. Each folder keeps the commit history of the repository it came from.

The capstone project is in its own repository: **[sigma-school-weset](https://github.com/tehhongjun6-alt/sigma-school-weset)**, a full-stack fitness social platform ([live](https://weset.vercel.app)).

## Stage 1 — HTML, CSS and JavaScript (Aug 2026)

| # | Project | What it is | Tech |
|---|---|---|---|
| 01 | [Portfolio Page](01-portfolio-page) | My first personal portfolio page: about me, skills and experience | HTML, CSS, JavaScript |
| 02 | [SoundShelf](02-soundshelf) | A personal music collection page with a form to add songs | HTML, CSS, JavaScript |
| 03 | [Ledger Balance System](03-ledger-balance-system) | A balance ledger with a currency converter | HTML, CSS, JavaScript |
| 04 | [Multi-Page Site](04-multi-page-site) | A two-page site with shared styles and navigation | HTML, CSS, JavaScript |
| 05 | [Screens Layout](05-screens-layout) | Page layout practice | HTML, CSS |
| 06 | [Activity Finder](06-activity-finder) | Log in, get a random activity idea and save it | HTML, CSS, JavaScript, public API |
| 07 | [Activity Album](07-activity-album) | An improved activity finder with login and a saved-activities album | HTML, CSS, JavaScript, public API |

## Stage 2 — React (Sep 2026)

| # | Project | What it is | Tech |
|---|---|---|---|
| 08 | [HoopVault](08-hoopvault-nba-players) | NBA player collection dashboard with a team filter | React, Vite |
| 09 | [DeviceNest](09-devicenest-dashboard) | Device status dashboard with login and protected routes | React, React Router, Bootstrap |
| 10 | [Uncut Movie Search](10-uncut-movie-search) | Movie search that filters results as you type, using data from a public API | React, Bootstrap |

## Stage 3 — Back end and full stack (Sep–Nov 2026)

| # | Project | What it is | Tech |
|---|---|---|---|
| 11 | [Express API on Railway](11-express-api-railway) | My first Express API, deployed to Railway | Node.js, Express |
| 12 | [ABC (All-Blog-Center)](12-abc-blog) | A blog with sign-up, log-in and posts: React front end + Express back end | React, Express, PostgreSQL |
| 13 | [KitchenBase API](13-kitchenbase-api) | REST API for recipes, users and categories | Express, PostgreSQL |
| 14 | [HiBro API](14-hibro-api) | Social media API: accounts, friend requests, public and friends-only posts | Express, PostgreSQL, Supabase Auth |
| 15 | [Parkulator](15-parkulator) | Parking fee calculator with unit tests and a GitHub Actions CI workflow | React, Vitest, GitHub Actions |
| 16 | [Runora](16-runora) | Running social app: sign-up, profile, feed and friends | React, Supabase, Vitest |
| 17 | [Class Schedule (refactoring)](17-class-schedule-refactor) | Refactoring practice on a class schedule app, one behaviour-preserving change at a time | React, Express, PostgreSQL, Vitest |

## Running a project

Each folder is a separate project. Open it and follow its own README or `package.json`, for example:

```bash
cd 10-uncut-movie-search
npm install
npm run dev
```

Projects 15 and 16 had GitHub Actions workflows in their own repositories; inside this collection those workflows are kept for reference but do not run, because GitHub only runs workflows from the root `.github` folder.
