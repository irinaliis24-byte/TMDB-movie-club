# 🎬 Movie Club

**Movie Club** is a movie discovery application built with React and TypeScript. It allows users to explore movies, search for titles, filter movies by different criteria, and save their favorites.

The application uses [The Movie Database (TMDB) API](https://www.themoviedb.org/) to fetch movie data.

## ✨ Features

- **Movie Categories** — browse popular, upcoming, top-rated, and now-playing movies.
- **Movie Search** — find movies by title.
- **Movie Filtering** — filter movies by genre, rating, and sorting options.
- **Movie Details** — view detailed information about a selected movie.
- **Favorites** — add movies to your favorites list and access them later.
- **URL Synchronization** — keep filter settings in the URL for easy sharing and navigation.
- **Responsive Design** — enjoy the application on different screen sizes.

## 🛠️ Technologies

- **React** — building user interfaces.
- **TypeScript** — static typing and improved code reliability.
- **Redux Toolkit** — state management.
- **RTK Query** — API requests and server state management.
- **React Router** — client-side routing and navigation.
- **CSS Modules** — component styling.
- **TMDB API** — movie data and information.
- **Vite** — development environment and build tool.
- **Local Storage** — persisting favorite movies.
- **Git** — version control.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/irinaliis24-byte/TMDB-movie-club.git
   ```

2. Navigate to the project directory:

   ```bash
   cd TMDB-movie-club
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your TMDB API configuration:

   ```env
   VITE_BASE_URL=https://api.themoviedb.org/3
   VITE_API_TOKEN=your_tmdb_api_token
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the application in your browser at the URL provided by Vite.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint (if configured) |

## 🔑 API

Movie Club uses [TMDB API](https://developer.themoviedb.org/docs) to retrieve movie information.

To use the application, you need to obtain an API access token from your TMDB account and configure it in the `.env` file.

## 🌐 Live Demo

[View Movie Club](https://tmdb-movie-club.vercel.app/)

## 📌 About the Project

Movie Club is a personal learning project created to practice modern frontend development.

The main goals were to improve skills in React and TypeScript, work with external APIs, manage application state, implement routing, and build responsive user interfaces.

