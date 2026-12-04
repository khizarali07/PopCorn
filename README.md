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

Deploy this repository to Vercel and add OMDB_API_KEY to the project's server environment variables. The `vercel.json` file sets the Create React App build output; `/api/movies` is served by the server function. GitHub Pages cannot run that server-side API function.

The OMDb key that was previously in the React source has been exposed. Replace it before deploying. Do not put the replacement key in frontend code; browser bundles are public.

## Notes

The watched list stays in the current browser's local storage. It is not synced between devices or accounts.
