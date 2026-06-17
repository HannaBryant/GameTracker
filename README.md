# GameTracker

A personal game collection tracker built with React and Supabase. Add games, rate them, and manage your library.

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 4
- React Router DOM 7
- Supabase (PostgreSQL backend)

## Features

- View all saved games in a responsive card grid
- Add games with title, genre, rating (1-5), and cover image URL
- Delete games from your collection
- Data persisted in Supabase

## Setup

1. Clone the repo
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co/rest/v1/games
   VITE_SUPABASE_KEY=your-anon-public-key
   ```
4. Start the dev server:
   ```
   npm run dev
   ```

## Supabase Table

Create a `games` table with these columns:

| Column    | Type | Notes               |
|-----------|------|---------------------|
| id        | int8 | Primary key, auto   |
| title     | text | Game title          |
| genre     | text | e.g. RPG, FPS       |
| rating    | int4 | 1 to 5              |
| image_url | text | URL to cover image  |

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Project Structure

```
src/
  components/
    Navbar.jsx       - top navigation
    GameCard.jsx     - game display card
    GameForm.jsx     - form to add a game
  pages/
    HomePage.jsx     - main page with game grid
    AddGamePage.jsx  - add game page
  services/
    gameService.js   - Supabase API calls
```
