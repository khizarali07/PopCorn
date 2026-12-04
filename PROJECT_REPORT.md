# usePopcorn

## Description

A React movie search and watchlist app using OMDb data, with movie details, personal ratings, and local persistence.

## Features

- Search OMDb after three or more query characters.
- View movie details and rate movies from 1 to 10 stars.
- Add/remove watched movies and retain the list in local storage.
- Show average IMDb rating, user rating, runtime, and watched count.
- Close selected details with Escape.

## Tech Stack

- React 18 and Create React App (`react-scripts`).
- OMDb API for search and movie metadata.
- Browser local storage for watched movies.
- Custom React hooks for fetching, key handling, local storage, and star ratings.
- Plain CSS, a Vercel serverless API route, and browser local storage.

## Run and Verification

- The old GitHub Pages deployment did not complete the app API flow. The API proxy passes mocked route tests for input validation, HTTPS URL construction, server-side key use, and returned data.
- Search and detail requests previously used plain HTTP from an HTTPS page, so browsers blocked them as mixed content. The app now uses a server-side API route over HTTPS.
- The OMDb key was hard-coded in React source and exposed to visitors. The frontend now calls a server-side API route; set OMDB_API_KEY in the deployment environment and rotate the exposed key before deploying.
- The app now handles an unavailable runtime by storing zero minutes rather than trying to split a missing value.

## Repository and README Review

- The configured public repository exists at [Khizarali07/PopCorn](https://github.com/Khizarali07/PopCorn); the visible structure matches the local app.
- The app uses Create React App and an in-page detail panel. Deploy it with a server-side API route rather than GitHub Pages.
- GitHub topics include Vite, while the project is Create React App. The About description is much closer to the actual features.
- React production build could not be run because dependencies were not installed and the offline npm cache was missing a package. GitHub sync also remains unchecked.
