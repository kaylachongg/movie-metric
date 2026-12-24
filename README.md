# Movie Metric

Search for movies and compare up to 5 side by side by their IMDb, Rotten Tomatoes and Metacritic scores.

The front page also has featured comparisons that open in one click, and a day and night version. The site follows the visitor's device setting until they press the switch, then remembers their choice.

## How the scores work

The best average and the best score from each source is marked **Best**. Ties are all marked, and nothing is marked until at least two movies have one to compare.

The **average** is out of 100. The IMDb score is multiplied by 10 so all three use the same scale, then the scores are averaged with equal weight. A missing score is left out, and a movie needs at least 2 scores to get an average.

## Suggestions and search

Once a movie is in the line-up, the next empty slot suggests another one from the same series. OMDb has no list of series, so the app matches titles: Rise of the Planet of the Apes leads to Dawn, but Batman Begins can't lead to The Dark Knight.

OMDb matches whole words. When a search finds little, the app treats the last word as unfinished and looks again. A search uses one to three OMDb lookups, and each new series uses one. Answers are reused for a day.

## 1. Get a free OMDb key

OMDb is the movie database the app reads from. A key is like a password that lets the app use it.

1. Go to [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx), choose **FREE** and enter your email.
2. Open the email OMDb sends you and **click the activation link**. The key doesn't work until you do.

Keep the key private. Don't paste it into any file that goes to GitHub.

## 2. Put the app online with Vercel

Vercel is the service that turns this code into a live website.

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Find `movie-metric` in the list and import it. If it isn't listed, allow Vercel to see the repository when it asks.
3. Before deploying, open **Environment Variables** and add one:
   - Name: `OMDB_API_KEY`
   - Value: your key
4. Click **Deploy**. After a minute or so you get a link to your live site.

From then on, Vercel updates the site by itself whenever the `main` branch on GitHub changes. If you change the key later, redeploy the site so it picks up the new one.

## Run it on your own computer (optional)

You need [Node.js](https://nodejs.org) 22 or newer. In a terminal, inside the project folder:

```bash
npm install
cp .env.example .env.local
```

Open `.env.local`, paste your key after `OMDB_API_KEY=`, and save. Git ignores this file, so it stays on your computer. Then run:

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000) in your browser.

## Where things are

| Folder | What it holds |
| --- | --- |
| `app/` | The page, its colours, and the API routes that talk to OMDb |
| `components/` | The parts you see: front page, artwork, grid, movie card, search bar |
| `lib/` | OMDb calls, score logic, series suggestions, featured comparisons, day and night |
| `public/` | The black and white logos, and the film reel in the footer |

## Change the featured comparisons

They are listed in `lib/featured.ts`. Each movie needs its title, year and IMDb id, which is the `tt…` part of its IMDb address. Every movie there uses about one OMDb lookup a day, and the free key allows 1,000 a day in total.

## Good to know

- The front page artwork (`components/HeroArt.tsx` and `components/Scene.tsx`) and the score icons (`components/ScoreIcon.tsx`) were drawn for this site. They don't use film stills or the review sites' logos.

- Refreshing the page clears the comparison. Nothing is saved yet.
- Movie data comes from [OMDb](https://www.omdbapi.com) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), which doesn't allow commercial use.
