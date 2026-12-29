(() => {
  const storageKey = "streamflix.my-list.v1";
  const heroSlides = [
    {
      id: "nightfall-protocol",
      title: "Nightfall Protocol",
      year: "2025",
      rating: "16+",
      duration: "2h 08m",
      genre: "Thriller · Sci-Fi",
      match: "98% Match",
      quality: "4K UHD",
      synopsis: "When the world's defense network goes dark, one analyst discovers the signal came from inside. With a city on the edge and time running out, trust is the most dangerous thing of all."
    },
    {
      id: "last-orbit",
      title: "Last Orbit",
      year: "2025",
      rating: "13+",
      duration: "1h 48m",
      genre: "Sci-Fi",
      match: "96% Match",
      quality: "4K UHD",
      synopsis: "Alone beyond the edge of mapped space, a pilot follows a fading signal that could lead the crew home—or reveal why their mission was abandoned."
    },
    {
      id: "below-zero",
      title: "Below Zero",
      year: "2024",
      rating: "16+",
      duration: "1h 52m",
      genre: "Thriller",
      match: "94% Match",
      quality: "4K UHD",
      synopsis: "A remote winter crossing becomes a fight for survival when a rescue team finds evidence that someone has been tracking them through the storm."
    },
    {
      id: "wild-meridian",
      title: "Wild Meridian",
      year: "2025",
      rating: "13+",
      duration: "2h 04m",
      genre: "Adventure",
      match: "97% Match",
      quality: "4K UHD",
      synopsis: "A cartographer and a local guide set out across uncharted country to find a missing expedition before the season's last safe passage closes."
    }
  ];

  const titleDetails = {
    "the-ember-line": { year: "2025", rating: "13+", synopsis: "A family returns to its hometown after a factory closure, only to find that the town's old rivalries still burn beneath the surface." },
    "below-zero": { year: "2024", rating: "16+", synopsis: "A remote winter crossing becomes a fight for survival when a rescue team finds evidence that someone has been tracking them through the storm." },
    "glass-city": { year: "2025", rating: "16+", synopsis: "A patient investigator follows a trail of small deceptions through a city where every polished surface hides another story." },
    "wild-meridian": { year: "2025", rating: "13+", synopsis: "A cartographer and a local guide set out across uncharted country to find a missing expedition before the season's last safe passage closes." },
    "last-orbit": { year: "2025", rating: "13+", synopsis: "Alone beyond the edge of mapped space, a pilot follows a fading signal that could lead the crew home—or reveal why their mission was abandoned." },
    "the-last-pursuit": { year: "2024", rating: "16+", synopsis: "A former field agent has one night to cross the city and protect the witness whose testimony could end a powerful criminal network." },
    "no-safe-harbor": { year: "2025", rating: "16+", synopsis: "A harbor dispatcher recognizes a voice on an emergency channel and begins to suspect the night's storm is covering up a planned escape." },
    "district-9pm": { year: "2025", rating: "16+", synopsis: "On a single night shift, a neighborhood detective connects a string of unrelated calls to one disappearance no one wants investigated." },
    "blackout-protocol": { year: "2024", rating: "16+", synopsis: "When a citywide power failure triggers a chain of locked-down systems, an engineer races to find the one safeguard that still works." },
    "the-witness-room": { year: "2025", rating: "13+", synopsis: "A court-appointed interviewer notices that every witness remembers the same detail differently—and that someone is listening outside the room." },
    "event-horizon": { year: "2025", rating: "13+", synopsis: "A research crew at the edge of a new frontier receives a transmission that appears to answer questions they have not yet asked." },
    "the-signal-room": { year: "2024", rating: "13+", synopsis: "A small team monitoring remote transmissions uncovers a repeating pattern that points to a source much closer than anyone expected." },
    "memory-index": { year: "2025", rating: "13+", synopsis: "A software archivist discovers fragments of a private memory inside a public dataset and follows the clues to its missing owner." },
    "a-quiet-planet": { year: "2025", rating: "13+", synopsis: "The first settlers on a distant world build a new home while trying to understand the strange rhythms of the planet around them." },
    "tomorrow-inc": { year: "2024", rating: "13+", synopsis: "An ambitious product team promises to make daily life effortless, until one employee finds the cost hidden in the fine print." }
  };

  const hero = document.querySelector(".hero");
  const heroTitle = document.querySelector("#hero-title");
  const heroMeta = document.querySelector(".hero-meta");
  const heroDescription = document.querySelector(".hero-description");
  const heroImage = document.querySelector(".hero-image");
  const heroCount = document.querySelector("[data-hero-count]");
  const heroListButton = document.querySelector("[data-hero-list-toggle]");
  const detailsModal = document.querySelector("#title-details");
  const supportModal = document.querySelector("#support-modal");
  const listGrid = document.querySelector("[data-my-list-grid]");
  const listEmpty = document.querySelector(".list-empty");
  const noResults = document.querySelector(".no-results");
  const searchInput = document.querySelector("#site-search");
  const mainCards = Array.from(document.querySelectorAll(".content-section:not(.my-list-section) .poster-card"));
  const sourceCards = new Map();
  const records = new Map();
  let savedIds = new Set();
  let activeGenre = "all";
  let currentSlide = 0;
  let activeDetails = null;
  let lastFocusedElement = null;

  function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function categoriesFor(genre) {
    const value = genre.toLowerCase();
    const categories = [];
    if (value.includes("action") || value.includes("adventure")) categories.push("action");
    if (value.includes("sci-fi") || value.includes("tech")) categories.push("sci-fi");
    if (value.includes("thriller")) categories.push("thriller");
    if (value.includes("drama")) categories.push("drama");
    if (value.includes("mystery") || value.includes("crime")) categories.push("mystery");
    return categories;
  }

  function setButtonIcon(button, isSaved) {
    const path = button.querySelector("svg path");
    if (path) path.setAttribute("d", isSaved ? "m5 12 4 4L19 6" : "M12 5v14M5 12h14");
  }

  function toggleLabel(button, isSaved, isHero) {
    const label = isSaved ? "✓ In My List" : "Add to My List";
    if (isHero) {
      const span = button.querySelector("span");
      if (span) span.textContent = label;
      setButtonIcon(button, isSaved);
    } else {
      button.textContent = isSaved ? "✓ In My List" : "+ Add to My List";
    }
    button.setAttribute("aria-pressed", String(isSaved));
  }

  function makeCardToggle(id) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "list-toggle";
    button.dataset.listToggle = id;
    return button;
  }

  function createRecord(card) {
    const title = card.querySelector(".poster-info h3")?.textContent.trim();
    const metadata = card.querySelector(".poster-info p")?.textContent.trim() || "";
    if (!title) return null;

    const id = slugify(title);
    const parts = metadata.split("·").map(part => part.trim());
    const genre = parts.shift() || "";
    let duration = parts.join(" · ") || card.querySelector(".poster-meta")?.textContent.trim() || "";
    const season = card.querySelector(".poster-meta")?.textContent.trim().match(/^S(\d+)$/);
    if (season) duration = `Season ${season[1]} · ${duration}`;
    const details = titleDetails[id];
    if (!details) throw new Error(`Missing details for catalog title "${title}".`);
    const record = {
      id,
      title,
      year: details.year,
      rating: details.rating,
      duration,
      genre,
      categories: categoriesFor(genre),
      synopsis: details.synopsis
    };

    card.dataset.title = title;
    card.dataset.id = id;
    card.dataset.genre = genre;
    card.dataset.categories = record.categories.join(" ");
    const toggle = makeCardToggle(id);
    card.append(toggle);
    sourceCards.set(id, sourceCards.get(id) || card);
    records.set(id, record);
    return record;
  }

  function makeHeroRecordCard(record) {
    const card = document.createElement("article");
    card.className = "poster-card poster-nightfall";
    card.dataset.id = record.id;
    card.dataset.title = record.title;
    card.dataset.genre = record.genre;
    card.dataset.categories = categoriesFor(record.genre).join(" ");

    const art = document.createElement("a");
    art.className = "poster-art";
    art.href = "#title-details";
    art.setAttribute("aria-label", `View ${record.title}`);
    const play = document.createElement("span");
    play.className = "poster-play";
    play.setAttribute("aria-hidden", "true");
    play.textContent = "▶";
    art.append(play);

    const info = document.createElement("div");
    info.className = "poster-info";
    const copy = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = record.title;
    const metadata = document.createElement("p");
    metadata.textContent = `${record.genre} · ${record.duration}`;
    copy.append(title, metadata);
    const quality = document.createElement("span");
    quality.className = "poster-meta";
    quality.textContent = "4K";
    info.append(copy, quality);
    card.append(art, info, makeCardToggle(record.id));
    sourceCards.set(record.id, card);
    records.set(record.id, record);
    return card;
  }

  mainCards.forEach(createRecord);
  const featuredRecord = {
    ...heroSlides[0],
    categories: categoriesFor(heroSlides[0].genre)
  };
  makeHeroRecordCard(featuredRecord);

  function readSavedIds() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === null) return new Set();
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new TypeError("Saved list must be an array.");
      return new Set(parsed.filter(id => typeof id === "string" && records.has(id)));
    } catch (error) {
      console.error("Could not read the saved STREAMFLIX list.", error);
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(savedIds)));
    } catch (error) {
      console.error("Could not save the STREAMFLIX list.", error);
    }
  }

  function toggleSaved(id) {
    if (!records.has(id)) return;
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    persistSavedIds();
    renderMyList();
    updateListButtons();
    applyFilters();
  }

  function updateListButtons() {
    document.querySelectorAll("[data-list-toggle]").forEach(button => {
      const isSaved = savedIds.has(button.dataset.listToggle);
      toggleLabel(button, isSaved, false);
    });
    const isHeroSaved = savedIds.has(heroSlides[currentSlide].id);
    toggleLabel(heroListButton, isHeroSaved, true);

    const detailsButton = document.querySelector("[data-details-list-toggle]");
    if (detailsButton && activeDetails) {
      detailsButton.textContent = savedIds.has(activeDetails.id) ? "✓ In My List" : "+ Add to My List";
      detailsButton.setAttribute("aria-pressed", String(savedIds.has(activeDetails.id)));
    }
  }

  function renderMyList() {
    listGrid.replaceChildren();
    Array.from(savedIds).forEach(id => {
      const source = sourceCards.get(id);
      if (source) listGrid.append(source.cloneNode(true));
    });
    listEmpty.hidden = savedIds.size > 0;
  }

  function matchesFilters(card, query, genre) {
    const searchable = `${card.dataset.title} ${card.dataset.genre}`.toLowerCase();
    const matchesText = !query || searchable.includes(query);
    const categories = (card.dataset.categories || "").split(" ");
    const matchesGenre = genre === "all" || categories.includes(genre);
    return matchesText && matchesGenre;
  }

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleMainCount = 0;
    document.querySelectorAll(".content-section").forEach(section => {
      const cards = Array.from(section.querySelectorAll(".poster-card"));
      let visibleCount = 0;
      cards.forEach(card => {
        const visible = matchesFilters(card, query, activeGenre);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (section.classList.contains("my-list-section")) {
        const emptyList = savedIds.size === 0;
        listEmpty.hidden = !emptyList || Boolean(query) || activeGenre !== "all";
        section.hidden = !emptyList && visibleCount === 0;
      } else {
        section.hidden = visibleCount === 0;
        visibleMainCount += visibleCount;
      }
    });
    noResults.hidden = visibleMainCount > 0;
  }

  function setHeroSlide(index) {
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[currentSlide];
    hero.dataset.slide = String(currentSlide);
    const words = slide.title.split(" ");
    heroTitle.replaceChildren(document.createTextNode(words.shift()));
    if (words.length) {
      heroTitle.append(document.createElement("br"), document.createTextNode(words.join(" ")));
    }

    heroMeta.replaceChildren();
    [
      { text: slide.match, className: "match-score" },
      { text: slide.year },
      { text: slide.rating, className: "rating" },
      { text: slide.duration },
      { text: slide.quality, className: "quality" }
    ].forEach(item => {
      const element = document.createElement("span");
      if (item.className) element.className = item.className;
      element.textContent = item.text;
      heroMeta.append(element);
    });
    heroDescription.textContent = slide.synopsis;
    heroImage.setAttribute("aria-label", `Featured title: ${slide.title}`);
    heroCount.textContent = String(currentSlide + 1).padStart(2, "0");
    updateListButtons();
  }

  function openModal(modal) {
    if (activeDetails && modal !== detailsModal) activeDetails = null;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (modal === detailsModal) {
      activeDetails = null;
      const player = modal.querySelector(".mock-player");
      player.dataset.playerState = "paused";
      modal.querySelector("[data-player-toggle]").textContent = "Play";
      modal.querySelector("[data-player-toggle]").setAttribute("aria-pressed", "false");
      modal.querySelector("[data-player-status]").textContent = "Preview ready";
    }
    if (detailsModal.hidden && supportModal.hidden) document.body.classList.remove("modal-open");
    if (lastFocusedElement && lastFocusedElement.isConnected) lastFocusedElement.focus();
  }

  function openDetails(record) {
    if (!record) return;
    activeDetails = record;
    document.querySelector("[data-details-title]").textContent = record.title;
    document.querySelector("[data-details-year]").textContent = record.year;
    document.querySelector("[data-details-rating]").textContent = record.rating;
    document.querySelector("[data-details-duration]").textContent = record.duration;
    document.querySelector("[data-details-synopsis]").textContent = record.synopsis;
    const detailsButton = document.querySelector("[data-details-list-toggle]");
    detailsButton.textContent = savedIds.has(record.id) ? "✓ In My List" : "+ Add to My List";
    detailsButton.setAttribute("aria-pressed", String(savedIds.has(record.id)));
    const player = detailsModal.querySelector(".mock-player");
    player.dataset.playerState = "paused";
    detailsModal.querySelector("[data-player-toggle]").textContent = "Play";
    detailsModal.querySelector("[data-player-toggle]").setAttribute("aria-pressed", "false");
    detailsModal.querySelector("[data-player-status]").textContent = "Preview ready";
    openModal(detailsModal);
  }

  function currentHeroRecord() {
    const slide = heroSlides[currentSlide];
    return records.get(slide.id) || { ...slide, categories: categoriesFor(slide.genre) };
  }

  function setupSupportForm() {
    const form = document.querySelector("[data-support-form]");
    const confirmation = document.querySelector("[data-support-confirmation]");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const fields = Array.from(form.querySelectorAll("input, textarea"));
      fields.forEach(field => field.setCustomValidity(field.value.trim() ? "" : "Please complete this field."));
      if (!form.reportValidity()) return;

      const name = form.querySelector("#support-name").value.trim();
      const email = form.querySelector("#support-email").value.trim();
      form.hidden = true;
      confirmation.textContent = `Thanks, ${name}. Your message has been recorded in this session. We will follow up at ${email}.`;
      confirmation.hidden = false;
      confirmation.focus();
    });
  }

  savedIds = readSavedIds();
  renderMyList();
  updateListButtons();
  applyFilters();
  setHeroSlide(0);
  setupSupportForm();

  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const filterButton = target.closest("[data-genre-filter]");
    if (filterButton) {
      activeGenre = filterButton.dataset.genreFilter;
      document.querySelectorAll("[data-genre-filter]").forEach(button => {
        const active = button === filterButton;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
      return;
    }

    const listButton = target.closest("[data-list-toggle]");
    if (listButton) {
      toggleSaved(listButton.dataset.listToggle);
      return;
    }

    if (target.closest("[data-hero-list-toggle]")) {
      event.preventDefault();
      toggleSaved(heroSlides[currentSlide].id);
      return;
    }

    if (target.closest("[data-hero-play]")) {
      event.preventDefault();
      openDetails(currentHeroRecord());
      return;
    }

    const supportLink = target.closest("[data-support-open]");
    if (supportLink) {
      event.preventDefault();
      openModal(supportModal);
      return;
    }

    const previous = target.closest("[data-hero-previous]");
    if (previous) {
      setHeroSlide(currentSlide - 1);
      return;
    }

    const next = target.closest("[data-hero-next]");
    if (next) {
      setHeroSlide(currentSlide + 1);
      return;
    }

    const card = target.closest(".poster-card");
    if (card && !target.closest("button")) {
      event.preventDefault();
      openDetails(records.get(card.dataset.id));
      return;
    }

    const closeButton = target.closest("[data-modal-close]");
    if (closeButton) {
      closeModal(closeButton.closest(".modal-backdrop"));
      return;
    }

    if (target.matches(".modal-backdrop")) {
      closeModal(target);
      return;
    }

    if (target.closest("[data-details-list-toggle]") && activeDetails) {
      toggleSaved(activeDetails.id);
      return;
    }

    if (target.closest("[data-player-toggle]")) {
      const player = detailsModal.querySelector(".mock-player");
      const button = detailsModal.querySelector("[data-player-toggle]");
      const isPlaying = player.dataset.playerState !== "playing";
      player.dataset.playerState = isPlaying ? "playing" : "paused";
      button.textContent = isPlaying ? "Pause" : "Play";
      button.setAttribute("aria-pressed", String(isPlaying));
      detailsModal.querySelector("[data-player-status]").textContent = isPlaying ? "Preview playing" : "Preview paused";
    }
  });

  searchInput.addEventListener("input", applyFilters);
  document.querySelector(".search-form").addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#trending").scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", event => {
    const openModalElement = [detailsModal, supportModal].find(modal => !modal.hidden);
    if (!openModalElement) return;
    if (event.key === "Escape") {
      closeModal(openModalElement);
      return;
    }
    if (event.key === "Tab") {
      const focusable = Array.from(openModalElement.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])"))
        .filter(element => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("storage", event => {
    if (event.key !== storageKey) return;
    if (event.newValue === null) savedIds = new Set();
    else {
      try {
        const parsed = JSON.parse(event.newValue);
        if (!Array.isArray(parsed)) throw new TypeError("Saved list must be an array.");
        savedIds = new Set(parsed.filter(id => typeof id === "string" && records.has(id)));
      } catch (error) {
        console.error("Could not update the STREAMFLIX list from another tab.", error);
        return;
      }
    }
    renderMyList();
    updateListButtons();
    applyFilters();
  });
})();
