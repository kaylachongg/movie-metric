# Movie Metric

Search for movies and compare up to 5 side by side by their IMDb, Rotten Tomatoes and Metacritic scores.

The best score from each source is marked **Best**. Ties are all marked, and nothing is marked until at least two movies have a score from that source.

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
| `app/` | The page, its colours, and the two API routes that talk to OMDb |
| `components/` | The parts you see: grid, movie card, score row, search bar |
| `lib/` | OMDb calls, score logic and shared types |

## Good to know

- Refreshing the page clears the comparison. Nothing is saved yet.
- Movie data comes from [OMDb](https://www.omdbapi.com) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), which doesn't allow commercial use.
