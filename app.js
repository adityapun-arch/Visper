(() => {
  const STORAGE_KEY = "visper.movies.v1";
  const LEGACY_KEYS = ["visper.movies.v1.guest", "cinelog.movies.v1"];

  const STARTER_MOVIES = [
    {
      id: "seed-1",
      title: "Spirited Away",
      year: 2001,
      genre: "Animation",
      genres: ["Animation", "Fantasy", "Adventure"],
      director: "Hayao Miyazaki",
      status: "watched",
      rating: 5,
      posterUrl: "",
      notes: "Rewatch for the bathhouse world-building and Joe Hisaishi score.",
      createdAt: 1700000001000,
    },
    {
      id: "seed-2",
      title: "Arrival",
      year: 2016,
      genre: "Sci-Fi",
      genres: ["Sci-Fi", "Drama", "Mystery"],
      director: "Denis Villeneuve",
      status: "watched",
      rating: 4.5,
      posterUrl: "",
      notes: "Emotional sci-fi centered on linguistics and time.",
      createdAt: 1700000002000,
    },
    {
      id: "seed-3",
      title: "Past Lives",
      year: 2023,
      genre: "Drama",
      genres: ["Drama", "Romance"],
      director: "Celine Song",
      status: "unwatched",
      rating: 0,
      posterUrl: "",
      notes: "Saved for a quiet weekend evening.",
      createdAt: 1700000003000,
    },
    {
      id: "seed-4",
      title: "Spider-Man: Across the Spider-Verse",
      year: 2023,
      genre: "Animation",
      genres: ["Animation", "Action", "Adventure"],
      director: "Joaquim Dos Santos",
      status: "unwatched",
      rating: 0,
      posterUrl: "",
      notes: "Watch with good speakers for the soundtrack.",
      createdAt: 1700000004000,
    },
    {
      id: "seed-5",
      title: "Knives Out",
      year: 2019,
      genre: "Mystery",
      genres: ["Mystery", "Crime", "Comedy"],
      director: "Rian Johnson",
      status: "watched",
      rating: 4,
      posterUrl: "",
      notes: "Sharp whodunit with a great ensemble cast.",
      createdAt: 1700000005000,
    },
  ];

  const AVAILABLE_GENRES = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
  ];

  const GENRE_PALETTES = {
    Action: ["#4a1c1c", "#18131d"],
    Adventure: ["#1b4332", "#0f1c24"],
    Animation: ["#3b2a6e", "#141a33"],
    Comedy: ["#664415", "#1c1816"],
    Crime: ["#2d2a32", "#111217"],
    Documentary: ["#1e3a4c", "#111922"],
    Drama: ["#45273a", "#171420"],
    Family: ["#1c4d45", "#111b1e"],
    Fantasy: ["#2a3166", "#13172b"],
    Horror: ["#3d141c", "#110d12"],
    Mystery: ["#1f3340", "#11161f"],
    Romance: ["#592238", "#1c131d"],
    "Sci-Fi": ["#133b4d", "#0f1726"],
    Thriller: ["#2e233b", "#11131b"],
  };

  const STAR_PATH =
    "M12 2.2l2.92 6.26 6.88.88-5.05 4.78 1.29 6.84L12 17.64l-6.04 3.32 1.29-6.84L2.2 9.34l6.88-.88L12 2.2z";

  // Application State
  const state = {
    movies: loadMovies(),
    statusFilter: "all",
    searchQuery: "",
    genreFilter: "all",
    ratingFilter: "all",
    sortBy: "newest",
    modalRating: 0,
    modalGenres: ["Drama"],
    modalUploadedPoster: "",
    posterLoadFailed: false,
    activeDetailId: null,
    lastDeleted: null,
  };

  // DOM References
  const el = {
    heroCollage: document.getElementById("heroCollage"),

    movieGrid: document.getElementById("movieGrid"),
    activityFeed: document.getElementById("activityFeed"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyMessage: document.getElementById("emptyMessage"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    emptyAddBtn: document.getElementById("emptyAddBtn"),

    statTotal: document.getElementById("statTotal"),
    statUnwatched: document.getElementById("statUnwatched"),
    statWatched: document.getElementById("statWatched"),
    statAvgRating: document.getElementById("statAvgRating"),

    countAll: document.getElementById("countAll"),
    countUnwatched: document.getElementById("countUnwatched"),
    countWatched: document.getElementById("countWatched"),
    countActivity: document.getElementById("countActivity"),

    tabButtons: Array.from(document.querySelectorAll(".tab-btn")),
    searchInput: document.getElementById("searchInput"),
    genreFilter: document.getElementById("genreFilter"),
    ratingFilter: document.getElementById("ratingFilter"),
    sortSelect: document.getElementById("sortSelect"),

    detailModal: document.getElementById("detailModal"),
    detailBackdropImg: document.getElementById("detailBackdropImg"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    detailEditBtn: document.getElementById("detailEditBtn"),
    detailDeleteBtn: document.getElementById("detailDeleteBtn"),
    detailTitle: document.getElementById("detailTitle"),
    detailMetaLine: document.getElementById("detailMetaLine"),
    detailStarsHost: document.getElementById("detailStarsHost"),
    detailRatingValue: document.getElementById("detailRatingValue"),
    detailToggleStatusBtn: document.getElementById("detailToggleStatusBtn"),
    detailGenresHost: document.getElementById("detailGenresHost"),
    detailPosterWrap: document.getElementById("detailPosterWrap"),
    detailNotes: document.getElementById("detailNotes"),

    openAddModalBtn: document.getElementById("openAddModalBtn"),
    movieModal: document.getElementById("movieModal"),
    modalTitle: document.getElementById("modalTitle"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    cancelModalBtn: document.getElementById("cancelModalBtn"),
    movieForm: document.getElementById("movieForm"),

    movieIdInput: document.getElementById("movieIdInput"),
    titleInput: document.getElementById("titleInput"),
    titleError: document.getElementById("titleError"),
    yearInput: document.getElementById("yearInput"),
    genrePicker: document.getElementById("genrePicker"),
    genreError: document.getElementById("genreError"),
    directorInput: document.getElementById("directorInput"),
    statusInput: document.getElementById("statusInput"),
    posterInput: document.getElementById("posterInput"),
    findPosterBtn: document.getElementById("findPosterBtn"),
    posterFileInput: document.getElementById("posterFileInput"),
    posterPreviewBox: document.getElementById("posterPreviewBox"),
    posterPreviewImg: document.getElementById("posterPreviewImg"),
    posterPreviewStatus: document.getElementById("posterPreviewStatus"),
    clearPosterBtn: document.getElementById("clearPosterBtn"),
    posterError: document.getElementById("posterError"),
    notesInput: document.getElementById("notesInput"),

    modalStarsHost: document.getElementById("modalStarsHost"),
    modalRatingLabel: document.getElementById("modalRatingLabel"),
    ratingMinusBtn: document.getElementById("ratingMinusBtn"),
    ratingPlusBtn: document.getElementById("ratingPlusBtn"),
    clearModalRatingBtn: document.getElementById("clearModalRatingBtn"),
    toastContainer: document.getElementById("toastContainer"),
  };

  // Storage Helpers
  function loadMovies() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }

      for (const legacyKey of LEGACY_KEYS) {
        const legacyRaw = localStorage.getItem(legacyKey);
        if (legacyRaw !== null) {
          const legacyParsed = JSON.parse(legacyRaw);
          if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(legacyParsed));
            return legacyParsed;
          }
        }
      }

      const seeded = STARTER_MOVIES.map((m) => ({ ...m }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    } catch {
      return STARTER_MOVIES.map((m) => ({ ...m }));
    }
  }

  function saveMovies() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.movies));
    } catch {
      showToast("Could not save changes to local storage.");
    }
  }

  function generateId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function getMovieGenres(movie) {
    if (!movie) return ["Drama"];
    if (Array.isArray(movie.genres) && movie.genres.length > 0) {
      const cleaned = Array.from(new Set(movie.genres.map((g) => String(g).trim()).filter(Boolean)));
      if (cleaned.length > 0) return cleaned;
    }
    if (typeof movie.genre === "string" && movie.genre.trim()) {
      return [movie.genre.trim()];
    }
    return ["Drama"];
  }

  // Filtering & Sorting
  function getFilteredMovies() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.movies.filter((movie) => {
      const movieGenres = getMovieGenres(movie);

      if (state.statusFilter === "activity") {
        if (movie.status !== "watched" && !(movie.rating > 0)) {
          return false;
        }
      } else if (state.statusFilter !== "all" && movie.status !== state.statusFilter) {
        return false;
      }

      if (state.genreFilter !== "all" && !movieGenres.includes(state.genreFilter)) {
        return false;
      }

      if (state.ratingFilter === "unrated" && movie.rating > 0) {
        return false;
      } else if (
        state.ratingFilter !== "all" &&
        state.ratingFilter !== "unrated" &&
        movie.rating < Number(state.ratingFilter)
      ) {
        return false;
      }

      if (query) {
        const haystack = [
          movie.title,
          movie.director,
          movie.notes,
          movieGenres.join(" "),
          String(movie.year || ""),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      switch (state.sortBy) {
        case "rating-desc":
          return (b.rating || 0) - (a.rating || 0) || b.createdAt - a.createdAt;
        case "year-desc":
          return (Number(b.year) || 0) - (Number(a.year) || 0) || a.title.localeCompare(b.title);
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "newest":
        default:
          return b.createdAt - a.createdAt;
      }
    });

    return sorted;
  }

  function hasActiveFilters() {
    return (
      state.statusFilter !== "all" ||
      state.searchQuery.trim() !== "" ||
      state.genreFilter !== "all" ||
      state.ratingFilter !== "all"
    );
  }

  function renderHeroCollage() {
    // Hero mosaic collage from top 5 films
    el.heroCollage.replaceChildren();
    const featured = state.movies.slice(0, 5);
    for (let i = 0; i < 5; i += 1) {
      const movie = featured[i];
      const posterSrc = movie ? normalizePosterSrc(movie.posterUrl) : "";
      if (posterSrc) {
        const img = document.createElement("img");
        img.className = "hero-collage-tile";
        img.alt = "";
        img.referrerPolicy = "no-referrer";
        img.addEventListener("error", () => {
          const fallback = document.createElement("div");
          fallback.className = "hero-collage-fallback";
          const primaryGenre = movie ? getMovieGenres(movie)[0] : "";
          const [c1, c2] = (primaryGenre && GENRE_PALETTES[primaryGenre]) || ["#212b38", "#141920"];
          fallback.style.setProperty("--tile-a", c1);
          fallback.style.setProperty("--tile-b", c2);
          img.replaceWith(fallback);
        });
        img.src = posterSrc;
        el.heroCollage.appendChild(img);
      } else {
        const fallback = document.createElement("div");
        fallback.className = "hero-collage-fallback";
        const primaryGenre = movie ? getMovieGenres(movie)[0] : "";
        const [c1, c2] = (primaryGenre && GENRE_PALETTES[primaryGenre]) || ["#212b38", "#141920"];
        fallback.style.setProperty("--tile-a", c1);
        fallback.style.setProperty("--tile-b", c2);
        el.heroCollage.appendChild(fallback);
      }
    }
  }

  // Rendering
  function render() {
    renderHeroCollage();
    renderStatsAndCounts();
    renderGenreOptions();
    renderMainContent();
    if (state.activeDetailId) {
      const detailMovie = state.movies.find((m) => m.id === state.activeDetailId);
      if (detailMovie) {
        populateDetailModal(detailMovie);
      } else {
        closeDetailModal();
      }
    }
  }

  function renderStatsAndCounts() {
    const total = state.movies.length;
    const watchedCount = state.movies.filter((m) => m.status === "watched").length;
    const unwatchedCount = total - watchedCount;
    const activityCount = state.movies.filter((m) => m.status === "watched" || m.rating > 0).length;

    const rated = state.movies.filter((m) => m.rating > 0);
    const avg =
      rated.length > 0
        ? (rated.reduce((sum, m) => sum + m.rating, 0) / rated.length).toFixed(1)
        : "—";

    el.statTotal.textContent = String(total);
    el.statUnwatched.textContent = String(unwatchedCount);
    el.statWatched.textContent = String(watchedCount);
    el.statAvgRating.textContent = avg === "—" ? "—" : `${avg} ★`;

    el.countAll.textContent = String(total);
    el.countUnwatched.textContent = String(unwatchedCount);
    el.countWatched.textContent = String(watchedCount);
    el.countActivity.textContent = String(activityCount);
  }

  function renderGenreOptions() {
    const current = state.genreFilter;
    const genres = Array.from(
      new Set(state.movies.flatMap((m) => getMovieGenres(m)).filter(Boolean))
    ).sort();

    el.genreFilter.replaceChildren();
    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All Genres";
    el.genreFilter.appendChild(allOption);

    genres.forEach((genre) => {
      const opt = document.createElement("option");
      opt.value = genre;
      opt.textContent = genre;
      el.genreFilter.appendChild(opt);
    });

    el.genreFilter.value = genres.includes(current) ? current : "all";
    state.genreFilter = el.genreFilter.value;
  }

  function renderMainContent() {
    const visibleMovies = getFilteredMovies();
    const isActivity = state.statusFilter === "activity";

    el.movieGrid.replaceChildren();
    el.activityFeed.replaceChildren();

    if (visibleMovies.length === 0) {
      el.movieGrid.classList.add("hidden");
      el.activityFeed.classList.add("hidden");
      el.emptyState.classList.remove("hidden");

      const filtering = hasActiveFilters();
      el.clearFiltersBtn.classList.toggle("hidden", !filtering);

      if (state.movies.length === 0) {
        el.emptyTitle.textContent = "Your watchlist is empty";
        el.emptyMessage.textContent = "Add your first film to start tracking what you want to watch.";
      } else if (isActivity) {
        el.emptyTitle.textContent = "No activity logged yet";
        el.emptyMessage.textContent = "Mark a film as watched or rate one to see it in your diary.";
      } else {
        el.emptyTitle.textContent = "No films match your filters";
        el.emptyMessage.textContent = "Try clearing a filter or adjusting your search query.";
      }
      return;
    }

    el.emptyState.classList.add("hidden");

    if (isActivity) {
      el.movieGrid.classList.add("hidden");
      el.activityFeed.classList.remove("hidden");
      const fragment = document.createDocumentFragment();
      visibleMovies.forEach((movie) => {
        fragment.appendChild(createActivityItem(movie));
      });
      el.activityFeed.appendChild(fragment);
      return;
    }

    el.activityFeed.classList.add("hidden");
    el.movieGrid.classList.remove("hidden");
    const fragment = document.createDocumentFragment();
    visibleMovies.forEach((movie) => {
      fragment.appendChild(createMovieCard(movie));
    });
    el.movieGrid.appendChild(fragment);
  }

  function createPosterFallback(movie) {
    const fallback = document.createElement("div");
    fallback.className = "poster-fallback";
    const genres = getMovieGenres(movie);
    const [c1, c2] = GENRE_PALETTES[genres[0]] || ["#263147", "#141824"];
    fallback.style.setProperty("--poster-a", c1);
    fallback.style.setProperty("--poster-b", c2);

    const genreSpan = document.createElement("span");
    genreSpan.className = "poster-fallback-genre";
    genreSpan.textContent = genres.slice(0, 2).join(" · ");

    const titleSpan = document.createElement("span");
    titleSpan.className = "poster-fallback-title";
    titleSpan.textContent = movie.title;

    fallback.append(genreSpan, titleSpan);
    return fallback;
  }

  function attachPosterImg(container, movie, className) {
    const normalizedPoster = normalizePosterSrc(movie.posterUrl);
    if (!normalizedPoster) {
      container.appendChild(createPosterFallback(movie));
      return;
    }

    const img = document.createElement("img");
    img.className = className;
    img.alt = `${movie.title} poster`;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";

    let retried = false;
    img.addEventListener("error", () => {
      if (!retried) {
        retried = true;
        img.referrerPolicy = "strict-origin-when-cross-origin";
        img.src = normalizedPoster;
        return;
      }
      img.replaceWith(createPosterFallback(movie));
    });

    img.src = normalizedPoster;
    container.appendChild(img);
  }

  function createPosterElement(movie) {
    const wrap = document.createElement("div");
    wrap.className = "poster-wrap";
    wrap.setAttribute("role", "button");
    wrap.setAttribute("tabindex", "0");
    wrap.setAttribute("aria-label", `View details for ${movie.title}`);

    attachPosterImg(wrap, movie, "poster-img");

    const badge = document.createElement("span");
    badge.className = `status-badge ${movie.status === "watched" ? "watched" : "unwatched"}`;
    badge.textContent = movie.status === "watched" ? "Watched" : "To Watch";
    wrap.appendChild(badge);

    const openDetails = () => openDetailModal(movie.id);
    wrap.addEventListener("click", openDetails);
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetails();
      }
    });

    return wrap;
  }

  function formatRating(rating) {
    if (!rating || rating <= 0) return "Unrated";
    return Number.isInteger(rating) ? String(rating) : rating.toFixed(1);
  }

  function createStarSvg(className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", className);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", STAR_PATH);
    svg.appendChild(path);
    return svg;
  }

  function createStarPicker(currentRating, onSelect, onHover) {
    const picker = document.createElement("div");
    picker.className = "star-picker";
    picker.setAttribute("role", "group");
    picker.setAttribute("aria-label", "Rate film");

    const slots = [];

    const applyVisualRating = (displayRating) => {
      slots.forEach((slot, idx) => {
        const starNum = idx + 1;
        if (displayRating >= starNum) {
          slot.dataset.fill = "full";
        } else if (displayRating >= starNum - 0.5) {
          slot.dataset.fill = "half";
        } else {
          slot.dataset.fill = "empty";
        }
      });
    };

    for (let i = 1; i <= 5; i += 1) {
      const slot = document.createElement("div");
      slot.className = "star-slot";

      const baseSvg = createStarSvg("star-svg star-base");
      const clip = document.createElement("span");
      clip.className = "star-fill-clip";
      clip.appendChild(createStarSvg("star-svg"));

      const halfValues = [
        { cls: "star-hit star-hit-left", val: i - 0.5 },
        { cls: "star-hit star-hit-right", val: i },
      ];

      slot.append(baseSvg, clip);

      halfValues.forEach(({ cls, val }) => {
        const hit = document.createElement("button");
        hit.type = "button";
        hit.className = cls;
        hit.dataset.value = String(val);
        hit.setAttribute("aria-label", `Rate ${val} star${val === 1 ? "" : "s"}`);

        const preview = () => {
          applyVisualRating(val);
          if (onHover) onHover(val);
        };

        hit.addEventListener("mouseenter", preview);
        hit.addEventListener("focus", preview);
        hit.addEventListener("click", (e) => {
          e.stopPropagation();
          const nextRating = currentRating === val ? 0 : val;
          onSelect(nextRating);
        });

        slot.appendChild(hit);
      });

      slots.push(slot);
      picker.appendChild(slot);
    }

    const resetPreview = () => {
      applyVisualRating(currentRating);
      if (onHover) onHover(currentRating);
    };

    picker.addEventListener("mouseleave", resetPreview);
    picker.addEventListener("focusout", (e) => {
      if (!picker.contains(e.relatedTarget)) {
        resetPreview();
      }
    });

    applyVisualRating(currentRating);
    return picker;
  }

  function createMovieCard(movie) {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.dataset.id = movie.id;

    card.appendChild(createPosterElement(movie));

    const body = document.createElement("div");
    body.className = "card-body";

    const header = document.createElement("div");
    header.className = "card-header";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "card-title-btn";
    titleBtn.textContent = movie.title;
    titleBtn.addEventListener("click", () => openDetailModal(movie.id));
    header.appendChild(titleBtn);

    if (movie.year) {
      const year = document.createElement("span");
      year.className = "card-year";
      year.textContent = String(movie.year);
      header.appendChild(year);
    }
    body.appendChild(header);

    const meta = document.createElement("div");
    meta.className = "card-meta";
    const genres = getMovieGenres(movie);
    const maxCardGenres = 3;
    genres.slice(0, maxCardGenres).forEach((genreName) => {
      const genrePill = document.createElement("span");
      genrePill.className = "genre-pill";
      genrePill.textContent = genreName;
      meta.appendChild(genrePill);
    });
    if (genres.length > maxCardGenres) {
      const extraPill = document.createElement("span");
      extraPill.className = "genre-pill";
      extraPill.textContent = `+${genres.length - maxCardGenres}`;
      meta.appendChild(extraPill);
    }

    if (movie.director) {
      const directorSpan = document.createElement("span");
      directorSpan.textContent = movie.director;
      meta.appendChild(directorSpan);
    }
    body.appendChild(meta);

    const ratingRow = document.createElement("div");
    ratingRow.className = "card-rating-row";
    const ratingLabel = document.createElement("span");
    ratingLabel.className = "rating-label";
    ratingLabel.textContent = movie.rating > 0 ? `${formatRating(movie.rating)}/5` : "Unrated";

    const stars = createStarPicker(
      movie.rating || 0,
      (newRating) => updateMovieRating(movie.id, newRating),
      (previewRating) => {
        ratingLabel.textContent =
          previewRating > 0 ? `${formatRating(previewRating)}/5` : "Unrated";
      }
    );
    ratingRow.append(stars, ratingLabel);
    body.appendChild(ratingRow);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = `toggle-status-btn${movie.status === "watched" ? " is-watched" : ""}`;
    toggleBtn.textContent = movie.status === "watched" ? "✓ Watched" : "Watchlist";
    toggleBtn.addEventListener("click", () => toggleMovieStatus(movie.id));

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "card-action-icon";
    editBtn.title = "Edit film";
    editBtn.setAttribute("aria-label", `Edit ${movie.title}`);
    editBtn.textContent = "✎";
    editBtn.addEventListener("click", () => openModalForEdit(movie));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "card-action-icon delete";
    deleteBtn.title = "Remove film";
    deleteBtn.setAttribute("aria-label", `Remove ${movie.title}`);
    deleteBtn.textContent = "🗑";
    deleteBtn.addEventListener("click", () => removeMovie(movie.id));

    actions.append(toggleBtn, editBtn, deleteBtn);
    body.appendChild(actions);

    card.appendChild(body);
    return card;
  }

  function createActivityItem(movie) {
    const item = document.createElement("article");
    item.className = "activity-item";
    item.addEventListener("click", () => openDetailModal(movie.id));

    const posterSrc = normalizePosterSrc(movie.posterUrl);
    if (posterSrc) {
      const thumb = document.createElement("img");
      thumb.className = "activity-thumb";
      thumb.alt = `${movie.title} poster`;
      thumb.referrerPolicy = "no-referrer";
      thumb.addEventListener("error", () => {
        const fb = document.createElement("div");
        fb.className = "activity-thumb-fallback";
        fb.textContent = "🎬";
        thumb.replaceWith(fb);
      });
      thumb.src = posterSrc;
      item.appendChild(thumb);
    } else {
      const fb = document.createElement("div");
      fb.className = "activity-thumb-fallback";
      fb.textContent = "🎬";
      item.appendChild(fb);
    }

    const content = document.createElement("div");
    content.className = "activity-content";

    const top = document.createElement("div");
    top.className = "activity-top";
    const actionLabel =
      movie.status === "watched"
        ? movie.rating > 0
          ? "Watched and rated"
          : "Watched"
        : "Rated";

    const actionSpan = document.createElement("span");
    actionSpan.textContent = actionLabel;

    const dateSpan = document.createElement("span");
    dateSpan.textContent = new Date(movie.createdAt || Date.now()).toLocaleDateString();
    top.append(actionSpan, dateSpan);
    content.appendChild(top);

    const box = document.createElement("div");
    box.className = "activity-box";

    const titleRow = document.createElement("div");
    const titleSpan = document.createElement("span");
    titleSpan.className = "activity-movie-title";
    titleSpan.textContent = movie.title;
    titleRow.appendChild(titleSpan);

    if (movie.year) {
      const yearSpan = document.createElement("span");
      yearSpan.className = "activity-movie-year";
      yearSpan.textContent = String(movie.year);
      titleRow.appendChild(yearSpan);
    }
    box.appendChild(titleRow);

    if (movie.rating > 0) {
      const rRow = document.createElement("div");
      rRow.className = "activity-rating-row";
      const stars = createStarPicker(movie.rating, (newRating) => {
        updateMovieRating(movie.id, newRating);
      });
      const score = document.createElement("span");
      score.className = "rating-label";
      score.textContent = formatRating(movie.rating);
      rRow.append(stars, score);
      box.appendChild(rRow);
    }

    if (movie.notes) {
      const notes = document.createElement("p");
      notes.className = "activity-notes";
      notes.textContent = movie.notes;
      box.appendChild(notes);
    }

    content.appendChild(box);
    item.appendChild(content);
    return item;
  }

  // Detail Modal
  function populateDetailModal(movie) {
    el.detailTitle.textContent = movie.title;
    const metaParts = [];
    if (movie.year) metaParts.push(String(movie.year));
    if (movie.director) metaParts.push(`Directed by ${movie.director}`);
    el.detailMetaLine.textContent = metaParts.join(" · ") || "Film details";

    const normalizedPoster = normalizePosterSrc(movie.posterUrl);
    if (normalizedPoster) {
      el.detailBackdropImg.classList.remove("hidden");
      el.detailBackdropImg.referrerPolicy = "no-referrer";
      el.detailBackdropImg.onerror = () => {
        el.detailBackdropImg.classList.add("hidden");
      };
      el.detailBackdropImg.src = normalizedPoster;
    } else {
      el.detailBackdropImg.classList.add("hidden");
      el.detailBackdropImg.removeAttribute("src");
    }

    el.detailPosterWrap.replaceChildren();
    attachPosterImg(el.detailPosterWrap, movie, "poster-img");

    el.detailRatingValue.textContent =
      movie.rating > 0 ? `${formatRating(movie.rating)} / 5` : "Unrated";

    el.detailStarsHost.replaceChildren(
      createStarPicker(
        movie.rating || 0,
        (newRating) => updateMovieRating(movie.id, newRating),
        (previewRating) => {
          el.detailRatingValue.textContent =
            previewRating > 0 ? `${formatRating(previewRating)} / 5` : "Unrated";
        }
      )
    );

    const watched = movie.status === "watched";
    el.detailToggleStatusBtn.className = `btn btn-sm detail-status-btn${watched ? " is-watched" : ""}`;
    el.detailToggleStatusBtn.textContent = watched ? "✓ Watched" : "+ To Watch";
    el.detailGenresHost.replaceChildren();
    getMovieGenres(movie).forEach((genreName) => {
      const pill = document.createElement("span");
      pill.className = "genre-pill";
      pill.textContent = genreName;
      el.detailGenresHost.appendChild(pill);
    });

    el.detailNotes.textContent = movie.notes || "No notes added yet. Click edit to add your thoughts.";
  }

  function openDetailModal(id) {
    const movie = state.movies.find((m) => m.id === id);
    if (!movie) return;
    state.activeDetailId = id;
    populateDetailModal(movie);
    el.detailModal.classList.remove("hidden");
  }

  function closeDetailModal() {
    state.activeDetailId = null;
    el.detailModal.classList.add("hidden");
  }

  // Poster URL & File Helpers
  function normalizePosterSrc(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    let trimmed = rawUrl.trim();
    if (!trimmed) return "";

    if (/^data:image\/[a-z0-9.+-]+(?:;[^;,]+)*;base64,/i.test(trimmed)) {
      return trimmed.replace(/\s+/g, "");
    }

    if (trimmed.startsWith("//")) {
      trimmed = `https:${trimmed}`;
    } else if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) && /^[\w-]+(\.[\w-]+)+/.test(trimmed)) {
      trimmed = `https://${trimmed}`;
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return "";
      }

      if (/google\./i.test(parsed.hostname)) {
        if (parsed.pathname.includes("/imgres")) {
          const inner = parsed.searchParams.get("imgurl");
          if (inner) return normalizePosterSrc(inner);
        }
        if (parsed.pathname === "/url") {
          const inner = parsed.searchParams.get("url") || parsed.searchParams.get("q");
          if (inner) return normalizePosterSrc(inner);
        }
      }

      if (/drive\.google\.com$/i.test(parsed.hostname)) {
        const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
        const driveId = (fileMatch && fileMatch[1]) || parsed.searchParams.get("id");
        if (driveId) {
          return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w800`;
        }
      }

      if (/dropbox\.com$/i.test(parsed.hostname)) {
        parsed.searchParams.delete("dl");
        parsed.searchParams.set("raw", "1");
        return parsed.href;
      }

      return parsed.href;
    } catch {
      return "";
    }
  }

  async function findPosterByTitle(title, year) {
    const query = [title.trim(), year ? String(year).trim() : "", "film"]
      .filter(Boolean)
      .join(" ");
    const endpoint =
      `https://en.wikipedia.org/w/api.php?action=query&generator=search` +
      `&gsrsearch=${encodeURIComponent(query)}&gsrlimit=5` +
      `&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;

    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error("Poster search request failed.");
    }
    const data = await response.json();
    const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
    pages.sort((a, b) => (a.index || 0) - (b.index || 0));
    const match = pages.find((p) => p.thumbnail && p.thumbnail.source);
    return match ? match.thumbnail.source : "";
  }

  function readAndResizePosterFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("File is not a valid image."));
        img.onload = () => {
          const maxWidth = 480;
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.84));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  // Mutations
  function toggleMovieStatus(id) {
    const movie = state.movies.find((m) => m.id === id);
    if (!movie) return;

    movie.status = movie.status === "watched" ? "unwatched" : "watched";
    saveMovies();
    render();
    showToast(
      movie.status === "watched"
        ? `Marked "${movie.title}" as watched.`
        : `Moved "${movie.title}" back to To Watch.`
    );
  }

  function updateMovieRating(id, rating) {
    const movie = state.movies.find((m) => m.id === id);
    if (!movie) return;

    movie.rating = rating;
    saveMovies();
    render();
  }

  function removeMovie(id) {
    const index = state.movies.findIndex((m) => m.id === id);
    if (index === -1) return;

    const [removed] = state.movies.splice(index, 1);
    state.lastDeleted = { movie: removed, index };
    if (state.activeDetailId === id) {
      closeDetailModal();
    }
    saveMovies();
    render();

    showToast(`Removed "${removed.title}".`, () => {
      if (!state.lastDeleted) return;
      const { movie: restoreMovie, index: restoreIndex } = state.lastDeleted;
      state.movies.splice(Math.min(restoreIndex, state.movies.length), 0, restoreMovie);
      state.lastDeleted = null;
      saveMovies();
      render();
    });
  }

  // Add / Edit Modal Management
  function setModalRating(rating) {
    state.modalRating = rating;
    el.modalRatingLabel.textContent = rating > 0 ? `${formatRating(rating)} / 5` : "Unrated";
    el.modalStarsHost.replaceChildren(
      createStarPicker(
        rating,
        (nextRating) => setModalRating(nextRating),
        (previewRating) => {
          el.modalRatingLabel.textContent =
            previewRating > 0 ? `${formatRating(previewRating)} / 5` : "Unrated";
        }
      )
    );
  }

  function updatePosterPreview(rawSrc) {
    const trimmed = (rawSrc || "").trim();
    el.posterError.textContent = "";
    state.posterLoadFailed = false;

    if (!trimmed) {
      el.posterPreviewBox.classList.add("hidden");
      el.posterPreviewImg.removeAttribute("src");
      el.posterPreviewStatus.textContent = "";
      el.posterPreviewStatus.className = "poster-preview-status";
      return;
    }

    const normalized = normalizePosterSrc(trimmed);
    if (!normalized) {
      el.posterPreviewBox.classList.add("hidden");
      el.posterPreviewImg.removeAttribute("src");
      state.posterLoadFailed = true;
      el.posterError.textContent = "Enter a valid http/https image URL, or upload an image file.";
      return;
    }

    el.posterPreviewBox.classList.remove("hidden");
    el.posterPreviewStatus.className = "poster-preview-status";
    el.posterPreviewStatus.textContent = "Loading poster preview...";
    el.posterPreviewImg.dataset.retried = "0";
    el.posterPreviewImg.referrerPolicy = "no-referrer";
    el.posterPreviewImg.src = normalized;

    if (el.posterPreviewImg.complete && el.posterPreviewImg.naturalWidth > 0) {
      state.posterLoadFailed = false;
      el.posterError.textContent = "";
      el.posterPreviewStatus.className = "poster-preview-status ok";
      el.posterPreviewStatus.textContent = state.modalUploadedPoster
        ? "Uploaded poster ready"
        : "Poster preview loaded";
    }
  }

  function renderModalGenrePicker() {
    el.genrePicker.replaceChildren();
    const allOptions = Array.from(new Set([...AVAILABLE_GENRES, ...state.modalGenres]));

    allOptions.forEach((genreName) => {
      const selected = state.modalGenres.includes(genreName);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `genre-chip${selected ? " selected" : ""}`;
      chip.textContent = genreName;
      chip.setAttribute("aria-pressed", String(selected));

      chip.addEventListener("click", () => {
        if (state.modalGenres.includes(genreName)) {
          state.modalGenres = state.modalGenres.filter((g) => g !== genreName);
        } else {
          state.modalGenres = [...state.modalGenres, genreName];
        }
        if (state.modalGenres.length > 0) {
          el.genreError.textContent = "";
        }
        renderModalGenrePicker();
      });

      el.genrePicker.appendChild(chip);
    });
  }

  function openModalForAdd() {
    el.modalTitle.textContent = "Add Film";
    el.movieForm.reset();
    el.movieIdInput.value = "";
    el.titleError.textContent = "";
    el.genreError.textContent = "";
    el.posterError.textContent = "";
    state.modalGenres = ["Drama"];
    renderModalGenrePicker();
    el.statusInput.value = state.statusFilter === "watched" ? "watched" : "unwatched";
    state.modalUploadedPoster = "";
    updatePosterPreview("");
    setModalRating(0);
    el.movieModal.classList.remove("hidden");
    el.titleInput.focus();
  }

  function openModalForEdit(movie) {
    closeDetailModal();
    el.modalTitle.textContent = "Edit Film";
    el.movieIdInput.value = movie.id;
    el.titleInput.value = movie.title;
    el.yearInput.value = movie.year || "";
    state.modalGenres = getMovieGenres(movie);
    renderModalGenrePicker();
    el.directorInput.value = movie.director || "";
    el.statusInput.value = movie.status || "unwatched";
    el.notesInput.value = movie.notes || "";
    el.titleError.textContent = "";
    el.genreError.textContent = "";
    el.posterError.textContent = "";

    const existingPoster = movie.posterUrl || "";
    if (existingPoster.startsWith("data:image/")) {
      state.modalUploadedPoster = existingPoster;
      el.posterInput.value = "";
      updatePosterPreview(existingPoster);
    } else {
      state.modalUploadedPoster = "";
      el.posterInput.value = existingPoster;
      updatePosterPreview(existingPoster);
    }

    setModalRating(movie.rating || 0);
    el.movieModal.classList.remove("hidden");
    el.titleInput.focus();
  }

  function closeModal() {
    el.movieModal.classList.add("hidden");
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const title = el.titleInput.value.trim();

    if (!title) {
      el.titleError.textContent = "Please enter a film title.";
      el.titleInput.focus();
      return;
    }

    el.titleError.textContent = "";

    if (state.modalGenres.length === 0) {
      el.genreError.textContent = "Select at least one genre.";
      return;
    }
    el.genreError.textContent = "";

    let finalPoster = "";
    if (state.modalUploadedPoster) {
      finalPoster = state.modalUploadedPoster;
    } else {
      const rawPoster = el.posterInput.value.trim();
      if (rawPoster) {
        const normalized = normalizePosterSrc(rawPoster);
        if (!normalized || state.posterLoadFailed) {
          el.posterError.textContent =
            "Could not load an image from that URL. Use a direct image link (.jpg/.png), Find, or Upload.";
          el.posterInput.focus();
          return;
        }
        finalPoster = normalized;
      }
    }

    const rawYear = el.yearInput.value.trim();
    const parsedYear = rawYear ? Number(rawYear) : null;
    const selectedGenres = [...state.modalGenres];

    const payload = {
      title,
      year: parsedYear && Number.isFinite(parsedYear) ? parsedYear : null,
      genre: selectedGenres[0],
      genres: selectedGenres,
      director: el.directorInput.value.trim(),
      status: el.statusInput.value,
      rating: state.modalRating,
      posterUrl: finalPoster,
      notes: el.notesInput.value.trim(),
    };

    const existingId = el.movieIdInput.value;
    if (existingId) {
      const target = state.movies.find((m) => m.id === existingId);
      if (target) {
        Object.assign(target, payload);
        showToast(`Updated "${target.title}".`);
      }
    } else {
      state.movies.unshift({
        id: generateId(),
        ...payload,
        createdAt: Date.now(),
      });
      showToast(`Added "${payload.title}" to Visper.`);
    }

    saveMovies();
    closeModal();
    render();
  }

  // Toast Notifications
  function showToast(message, onUndo) {
    const toast = document.createElement("div");
    toast.className = "toast";

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    if (onUndo) {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "toast-undo";
      undoBtn.textContent = "Undo";
      undoBtn.addEventListener("click", () => {
        onUndo();
        toast.remove();
      });
      toast.appendChild(undoBtn);
    }

    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4500);
  }

  // Event Listeners
  function bindEvents() {
    el.tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        el.tabButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        state.statusFilter = btn.dataset.status;
        renderMainContent();
      });
    });

    el.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderMainContent();
    });

    el.genreFilter.addEventListener("change", (e) => {
      state.genreFilter = e.target.value;
      renderMainContent();
    });

    el.ratingFilter.addEventListener("change", (e) => {
      state.ratingFilter = e.target.value;
      renderMainContent();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderMainContent();
    });

    el.clearFiltersBtn.addEventListener("click", () => {
      state.statusFilter = "all";
      state.searchQuery = "";
      state.genreFilter = "all";
      state.ratingFilter = "all";
      el.searchInput.value = "";
      el.genreFilter.value = "all";
      el.ratingFilter.value = "all";

      el.tabButtons.forEach((b) => {
        const isAll = b.dataset.status === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });

      renderMainContent();
    });

    // Detail modal events
    el.closeDetailBtn.addEventListener("click", closeDetailModal);
    el.detailModal.addEventListener("click", (e) => {
      if (e.target === el.detailModal) {
        closeDetailModal();
      }
    });
    el.detailToggleStatusBtn.addEventListener("click", () => {
      if (state.activeDetailId) {
        toggleMovieStatus(state.activeDetailId);
      }
    });
    el.detailEditBtn.addEventListener("click", () => {
      const movie = state.movies.find((m) => m.id === state.activeDetailId);
      if (movie) openModalForEdit(movie);
    });
    el.detailDeleteBtn.addEventListener("click", () => {
      if (state.activeDetailId) {
        removeMovie(state.activeDetailId);
      }
    });

    // Add / Edit modal events
    el.openAddModalBtn.addEventListener("click", openModalForAdd);
    el.emptyAddBtn.addEventListener("click", openModalForAdd);
    el.closeModalBtn.addEventListener("click", closeModal);
    el.cancelModalBtn.addEventListener("click", closeModal);

    el.movieModal.addEventListener("click", (e) => {
      if (e.target === el.movieModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.movieModal.classList.contains("hidden")) {
          closeModal();
        } else if (!el.detailModal.classList.contains("hidden")) {
          closeDetailModal();
        }
      }
    });

    el.titleInput.addEventListener("input", () => {
      if (el.titleError.textContent && el.titleInput.value.trim()) {
        el.titleError.textContent = "";
      }
    });

    let previewTimer = null;
    el.posterInput.addEventListener("input", () => {
      state.modalUploadedPoster = "";
      state.posterLoadFailed = false;
      clearTimeout(previewTimer);
      previewTimer = setTimeout(() => {
        updatePosterPreview(el.posterInput.value);
      }, 220);
    });

    el.findPosterBtn.addEventListener("click", async () => {
      const title = el.titleInput.value.trim();
      if (!title) {
        el.titleError.textContent = "Enter a film title first so we can search its poster.";
        el.titleInput.focus();
        return;
      }
      el.posterError.textContent = "";
      el.findPosterBtn.disabled = true;
      el.findPosterBtn.textContent = "...";
      try {
        const foundUrl = await findPosterByTitle(title, el.yearInput.value.trim());
        if (!foundUrl) {
          el.posterError.textContent =
            "No poster found automatically. Paste a direct image URL or click Upload.";
          return;
        }
        state.modalUploadedPoster = "";
        el.posterInput.value = foundUrl;
        updatePosterPreview(foundUrl);
      } catch {
        el.posterError.textContent =
          "Poster search is unavailable offline. Paste an image URL or click Upload.";
      } finally {
        el.findPosterBtn.disabled = false;
        el.findPosterBtn.textContent = "Find";
      }
    });

    el.posterFileInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await readAndResizePosterFile(file);
        state.modalUploadedPoster = dataUrl;
        el.posterInput.value = "";
        updatePosterPreview(dataUrl);
      } catch {
        el.posterError.textContent = "Could not load that image file.";
      } finally {
        el.posterFileInput.value = "";
      }
    });

    el.posterPreviewImg.addEventListener("load", () => {
      if (!el.posterPreviewImg.getAttribute("src")) return;
      state.posterLoadFailed = false;
      el.posterError.textContent = "";
      el.posterPreviewStatus.className = "poster-preview-status ok";
      el.posterPreviewStatus.textContent = state.modalUploadedPoster
        ? "Uploaded poster ready"
        : "Poster preview loaded";
    });

    el.posterPreviewImg.addEventListener("error", () => {
      const currentSrc = el.posterPreviewImg.getAttribute("src");
      if (!currentSrc) return;
      if (el.posterPreviewImg.dataset.retried !== "1") {
        el.posterPreviewImg.dataset.retried = "1";
        el.posterPreviewImg.referrerPolicy = "strict-origin-when-cross-origin";
        el.posterPreviewImg.src = currentSrc;
        return;
      }
      state.posterLoadFailed = true;
      el.posterPreviewBox.classList.add("hidden");
      el.posterError.textContent =
        "Could not load image from this URL. Make sure it's a direct image link (not a webpage), or click Find / Upload.";
    });

    el.clearPosterBtn.addEventListener("click", () => {
      state.modalUploadedPoster = "";
      el.posterInput.value = "";
      updatePosterPreview("");
    });

    el.ratingMinusBtn.addEventListener("click", () => {
      const next = Math.max(0, Math.round((state.modalRating - 0.5) * 2) / 2);
      setModalRating(next);
    });

    el.ratingPlusBtn.addEventListener("click", () => {
      const next = Math.min(5, Math.round((state.modalRating + 0.5) * 2) / 2);
      setModalRating(next);
    });

    el.modalStarsHost.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setModalRating(Math.min(5, Math.round((state.modalRating + 0.5) * 2) / 2));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setModalRating(Math.max(0, Math.round((state.modalRating - 0.5) * 2) / 2));
      }
    });

    el.clearModalRatingBtn.addEventListener("click", () => setModalRating(0));
    el.movieForm.addEventListener("submit", handleFormSubmit);
  }

  // Initialize
  bindEvents();
  render();
})();
