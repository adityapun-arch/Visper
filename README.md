Visper (Personal Movie Watchlist + Film Diary)

What is it?

Visper is a web app for tracking movie watchlists using HTML, CSS and JS (no framework, no build tool, no backend server). Basically you can arrange movies that you're planning to watch, as well as movies you've already seen. You can add half-star ratings, and add multiple genre. Also can keep film diary in the browser.

All your movies watchlists/ratings, posters, diaries, etc are saved locally (in browser through localStorage) - so you can use it immediately offline or on local development server.

Main Features:

+ Watchlist & Activity Diary
+ Switch between "Films", "To Watch", "Watched", "Activity" using Pill Tabs with items counters
+ Change any movie (movie-poster cards or in Film Detail modal) from 'To Watch' to 'Watched' and vice-versa (with real time Totals & Avr. Rating stats in Hero Header).
+ Half-Star (0.5) Rating
+ You can set film rating from 0.5 to 5 stars and in 0.5 increments. You can do it either on movie cards, in Film Detail view or in Add/Edit form (by using Star-Picker or −0.5/+0.5 Stepper buttons or Arrows on keyboard).
+ Multi-Genre and filtering.
Movie Genres (pick one or more genres per movie using interactive genre chips inside Add/Edit modal.

Action, Adventure, Animation, Comedy, Crime, Documentary, Drama, Family, Fantasy,
Horror, Mystery, Romance, Sci-Fi, Thriller).
Filter grid by genre, min rating (5/ 4.5+ / 4+ / 3+ / Unrated), Keyword Search (title, director, genres, notes, release year), Sort (Recent/ Highest Rated / Release Year / Title A-Z)
Poster support. Film details. Undo delete.

Add posters from direct image url (live preview with fallback for referer), local upload image file (resize on canvas before save).

Look up poster by title (via wikipedia API - online only). Show poster (or generic genre themed cards) for movies with no poster.

Click any poster/title to open Film Detail (with blurred background header, full genre list, synopsis/notes, rating controls.

Edit/Delete buttons (with UNDO toast after delete)).

**Folder structure**

All files for project under one directory - movie-watchlist

movie-watchlist/
 index.html (main watchlist, hero header, detail modal, add/edit form)
 styles.css (dark theme, responsive 2:3 poster grid, star picker, modal styling)
 app.js (watchlist state, multi-genre filter, 1/2 star ratings, posters, persistance)
 README.md (doc, setup guide)
To run locally - Visper uses standard browser APIs so you don't have any dependencies or have to compile anything. There are two ways to do this.
#### Option 1.
1. Download or find movie-watchlist folder with index.html, styles.css and app.js files in it.
2. Just double click or "Open with" index.html (your favorite browser - Chrome, Edge, Firefox, Safari)
#### Option 2.
1. Open movie-watchlist folder in Visual Studio Code.
2. If you don't have one already, install the Live Server extension.
3. In Explorer right-click on index.html.
4. Select "Open with Live Server".
5. Your browser will open your app with local URL like http://127.0.0.1:5500/index.html
