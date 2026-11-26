# STAR TALKIES - Movie Review App

A movie browsing and review web application built with React. Users can explore trending and popular movies, search, filter by genre/year/rating, and view detailed information.

## Features

- Home page loads Trending + Popular movies from TMDB API
- Live search with debounce
- Filter by Genre, Year, Minimum Rating
- Sort by Popularity, Rating, Newest
- Movie Detail page with overview, rating, release date
- Responsive design for mobile and desktop

## Tech Stack

- React (Vite)
- Tailwind CSS
- TMDB API

## Project Structure

- src/App.jsx - Main app and home page logic
- src/services/tmdb.js - All API calls
- src/components/ - MovieCard, MovieDetail, SearchBar, FilterBar

## How to Run Locally

1. Clone repo: git clone https://github.com/Stephendev121/StarTalkies
2. Install: npm install
3. Create .env file in root and add: VITE_TMDB_API_KEY=fc01129dc6efd5f581c14aefa296b6c3
4. Run: npm run dev
5. Open http://localhost:5173

## API Used

TMDB API - https://api.themoviedb.org/3

## Author

Stephen K
