# usePopcorn

usePopcorn is a React movie search and watchlist app. Search OMDb, open a movie to read its details, rate it, and save it to a watchlist kept in the browser.

## Features

- Search after entering at least three characters.
- View a movie's plot, cast, director, genre, runtime, and IMDb rating.
- Rate movies and keep a watched list in local storage.
- See watchlist statistics and remove saved movies.

## Run locally

The app uses a Vercel API function to call OMDb over HTTPS.

1. Create an OMDb API key.
2. Install the project dependencies with npm install.
3. Install the Vercel CLI if it is not already available.
4. Copy `.env.example` to `.env.local` and set OMDB_API_KEY to a newly issued key. The project ignores this file so the key stays out of Git.
5. Run the project with vercel dev.

## Deploy

Production site: [usePopcorn on Vercel](https://popcorn-flax-three.vercel.app). The project is connected to this GitHub repository. Its server-only `OMDB_API_KEY` is set in Vercel; a live search for Batman returned movie results. The `vercel.json` file sets the Create React App build output; `/api/movies` is served by the server function. GitHub Pages cannot run that server-side API function.

Keep the OMDb key in Vercel Environment Variables or local `.env.local`. Do not put it in React source; browser bundles are public.

## Notes

The watched list stays in the current browser's local storage. It is not synced between devices or accounts.
