const STORAGE_KEY = "biteboard-session-state-v1";

const demoRestaurants = [
  {
    id: "golden-hour-ramen",
    name: "Golden Hour Ramen",
    cuisine: "Japanese",
    neighborhood: "Arts District",
    price: "$$",
    emoji: "🍜",
    accentA: "#ffcf70",
    accentB: "#f65b3d",
    description: "A neon noodle bar serving silky broths, smoky tare, and tiny plates that disappear fast.",
    tags: ["ramen", "date night", "late bites"],
    reviews: [
      {
        id: "rev-ramen-1",
        author: "Maya",
        rating: 5,
        visit: "Dinner",
        dish: "Spicy miso ramen",
        emoji: "🌶️",
        body: "The broth had real depth and the chili crisp made every spoonful pop. Service was fast without feeling rushed.",
        helpful: 18,
        createdAt: daysAgo(1),
        comments: [
          {
            id: "comment-ramen-1",
            author: "Jon",
            body: "That chili crisp is elite.",
            createdAt: daysAgo(1, 2),
          },
        ],
      },
      {
        id: "rev-ramen-2",
        author: "Leo",
        rating: 4,
        visit: "Takeout",
        dish: "Karaage bao",
        emoji: "🥢",
        body: "Crunchy, juicy, and packed well enough to survive the ride home. I would add extra pickles next time.",
        helpful: 9,
        createdAt: daysAgo(4),
        comments: [],
      },
    ],
  },
  {
    id: "mesa-verde",
    name: "Mesa Verde Taqueria",
    cuisine: "Mexican",
    neighborhood: "Mission Row",
    price: "$",
    emoji: "🌮",
    accentA: "#7bd88f",
    accentB: "#ff9f1c",
    description: "Street-style tacos, bright salsas, and a patio that turns every lunch into a mini vacation.",
    tags: ["tacos", "patio", "quick lunch"],
    reviews: [
      {
        id: "rev-mesa-1",
        author: "Priya",
        rating: 5,
        visit: "Lunch",
        dish: "Al pastor tacos",
        emoji: "🍍",
        body: "Charred edges, sweet pineapple, and a salsa verde that I wanted to put on everything.",
        helpful: 24,
        createdAt: daysAgo(2),
        comments: [
          {
            id: "comment-mesa-1",
            author: "Rafi",
            body: "The mushroom taco is also worth ordering.",
            createdAt: daysAgo(1, 6),
          },
        ],
      },
    ],
  },
  {
    id: "olive-and-ash",
    name: "Olive & Ash",
    cuisine: "Mediterranean",
    neighborhood: "North Market",
    price: "$$$",
    emoji: "🍽️",
    accentA: "#9fd5c9",
    accentB: "#377d5a",
    description: "A warm mezze house with wood-fired flatbreads, whipped feta, and herb-heavy cocktails.",
    tags: ["mezze", "cocktails", "group dinner"],
    reviews: [
      {
        id: "rev-olive-1",
        author: "Sam",
        rating: 4,
        visit: "Date night",
        dish: "Whipped feta",
        emoji: "🫒",
        body: "The dips were the star and the room felt buzzy without getting too loud. Save space for the honey cake.",
        helpful: 13,
        createdAt: daysAgo(3),
        comments: [],
      },
    ],
  },
  {
    id: "cloud-nine-bakery",
    name: "Cloud Nine Bakery",
    cuisine: "Bakery",
    neighborhood: "Old Town",
    price: "$",
    emoji: "🥐",
    accentA: "#fbd7a2",
    accentB: "#d76f30",
    description: "Buttery pastry stacks, seasonal jam pockets, and coffee strong enough to reboot your day.",
    tags: ["pastries", "coffee", "breakfast"],
    reviews: [
      {
        id: "rev-cloud-1",
        author: "Nico",
        rating: 5,
        visit: "Brunch",
        dish: "Pistachio croissant",
        emoji: "🥐",
        body: "Flaky, nutty, and not too sweet. I bought a second one before leaving because future me deserved it.",
        helpful: 31,
        createdAt: daysAgo(0, 8),
        comments: [
          {
            id: "comment-cloud-1",
            author: "Jess",
            body: "Try the yuzu morning bun next.",
            createdAt: daysAgo(0, 4),
          },
        ],
      },
    ],
  },
  {
    id: "salt-and-sizzle",
    name: "Salt & Sizzle",
    cuisine: "American",
    neighborhood: "Warehouse Pier",
    price: "$$",
    emoji: "🍔",
    accentA: "#ffd166",
    accentB: "#ef476f",
    description: "Smash burgers, loaded fries, and milkshakes built for people who believe in extra sauce.",
    tags: ["burgers", "comfort food", "casual"],
    reviews: [
      {
        id: "rev-salt-1",
        author: "Elliot",
        rating: 4,
        visit: "Dinner",
        dish: "Double smash burger",
        emoji: "🍟",
        body: "Crispy edges, tangy sauce, and a bun that held up. The fries could use more salt, but the burger carried.",
        helpful: 16,
        createdAt: daysAgo(5),
        comments: [],
      },
    ],
  },
  {
    id: "luna-sushi-club",
    name: "Luna Sushi Club",
    cuisine: "Japanese",
    neighborhood: "Riverfront",
    price: "$$$",
    emoji: "🍣",
    accentA: "#b8d0ff",
    accentB: "#6a4c93",
    description: "Moody lighting, crisp hand rolls, and chef specials that lean playful without getting fussy.",
    tags: ["sushi", "omakase", "celebration"],
    reviews: [
      {
        id: "rev-luna-1",
        author: "Harper",
        rating: 5,
        visit: "Dinner",
        dish: "Tuna flight",
        emoji: "🍣",
        body: "Every piece was clean, balanced, and beautifully paced. The yuzu kosho bite was the one I kept thinking about.",
        helpful: 22,
        createdAt: daysAgo(6),
        comments: [
          {
            id: "comment-luna-1",
            author: "Alex",
            body: "Did you reserve or walk in?",
            createdAt: daysAgo(5, 3),
          },
        ],
      },
    ],
  },
];

let state = loadState();

const elements = {
  activityFeed: document.querySelector("#activity-feed"),
  cuisineFilter: document.querySelector("#cuisine-filter"),
  detailPanel: document.querySelector("#detail-panel"),
  heroFeatureCopy: document.querySelector("#hero-feature-copy"),
  heroFeatureName: document.querySelector("#hero-feature-name"),
  heroFeatureRating: document.querySelector("#hero-feature-rating"),
  restaurantList: document.querySelector("#restaurant-list"),
  resultCount: document.querySelector("#result-count"),
  reviewForm: document.querySelector("#review-form"),
  reviewRestaurant: document.querySelector("#review-restaurant"),
  search: document.querySelector("#search"),
  sortFilter: document.querySelector("#sort-filter"),
  statAverage: document.querySelector("#stat-average"),
  statComments: document.querySelector("#stat-comments"),
  statReviews: document.querySelector("#stat-reviews"),
  statSpots: document.querySelector("#stat-spots"),
  resetDemo: document.querySelector("#reset-demo"),
};

const cardTemplate = document.querySelector("#restaurant-card-template");
const commentFormTemplate = document.querySelector("#comment-form-template");

init();

function init() {
  hydrateControls();
  bindEvents();
  render();
}

function bindEvents() {
  elements.search.addEventListener("input", (event) => {
    state.filters.search = event.target.value;
    persist();
    renderRestaurants();
  });

  elements.cuisineFilter.addEventListener("change", (event) => {
    state.filters.cuisine = event.target.value;
    persist();
    renderRestaurants();
  });

  elements.sortFilter.addEventListener("change", (event) => {
    state.filters.sort = event.target.value;
    persist();
    renderRestaurants();
  });

  elements.reviewForm.addEventListener("submit", handleReviewSubmit);

  elements.resetDemo.addEventListener("click", () => {
    sessionStorage.removeItem(STORAGE_KEY);
    state = createInitialState();
    hydrateControls();
    persist();
    render();
  });
}

function hydrateControls() {
  const cuisines = [...new Set(state.restaurants.map((restaurant) => restaurant.cuisine))].sort();

  elements.cuisineFilter.innerHTML = '<option value="all">All cuisines</option>';
  cuisines.forEach((cuisine) => {
    elements.cuisineFilter.add(new Option(cuisine, cuisine));
  });

  elements.reviewRestaurant.innerHTML = "";
  state.restaurants
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((restaurant) => {
      elements.reviewRestaurant.add(new Option(restaurant.name, restaurant.id));
    });

  elements.search.value = state.filters.search;
  elements.cuisineFilter.value = state.filters.cuisine;
  elements.sortFilter.value = state.filters.sort;
  elements.reviewRestaurant.value = state.selectedRestaurantId;
}

function render() {
  renderStats();
  renderHeroFeature();
  renderRestaurants();
  renderReviewFormRestaurant();
  renderActivity();
}

function renderStats() {
  const reviewCount = state.restaurants.reduce((sum, restaurant) => sum + restaurant.reviews.length, 0);
  const commentCount = state.restaurants.reduce(
    (sum, restaurant) =>
      sum + restaurant.reviews.reduce((reviewSum, review) => reviewSum + review.comments.length, 0),
    0,
  );
  const ratingTotal = state.restaurants.reduce(
    (sum, restaurant) =>
      sum + restaurant.reviews.reduce((reviewSum, review) => reviewSum + review.rating, 0),
    0,
  );
  const average = reviewCount ? ratingTotal / reviewCount : 0;

  elements.statSpots.textContent = state.restaurants.length;
  elements.statReviews.textContent = reviewCount;
  elements.statComments.textContent = commentCount;
  elements.statAverage.textContent = average.toFixed(1);
}

function renderHeroFeature() {
  const [featured] = state.restaurants.slice().sort((a, b) => getAverageRating(b) - getAverageRating(a));
  if (!featured) return;

  const topReview = featured.reviews.slice().sort((a, b) => b.rating - a.rating)[0];
  elements.heroFeatureName.textContent = featured.name;
  elements.heroFeatureCopy.textContent = topReview ? `${topReview.dish}: ${topReview.body}` : featured.description;
  elements.heroFeatureRating.textContent = `${formatRating(getAverageRating(featured))} · ${featured.reviews.length} reviews`;
}

function renderRestaurants() {
  const restaurants = getVisibleRestaurants();
  elements.restaurantList.innerHTML = "";
  elements.resultCount.textContent =
    restaurants.length === state.restaurants.length
      ? "Showing all spots"
      : `Showing ${restaurants.length} of ${state.restaurants.length} spots`;

  if (restaurants.length === 0) {
    elements.restaurantList.innerHTML =
      '<div class="empty-results">No restaurants match that craving yet. Try a different search or cuisine.</div>';
    elements.detailPanel.innerHTML = `
      <div class="empty-state">
        <span>🔎</span>
        <h2>No matching spot</h2>
        <p>Adjust filters to bring restaurants back into view.</p>
      </div>
    `;
    return;
  }

  if (!restaurants.some((restaurant) => restaurant.id === state.selectedRestaurantId)) {
    state.selectedRestaurantId = restaurants[0].id;
    persist();
  }

  restaurants.forEach((restaurant) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const favorite = isFavorite(restaurant.id);
    card.classList.toggle("is-active", restaurant.id === state.selectedRestaurantId);
    card.style.setProperty("--accent-a", restaurant.accentA);
    card.style.setProperty("--accent-b", restaurant.accentB);

    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.classList.toggle("is-favorite", favorite);
    favoriteButton.textContent = favorite ? "♥" : "♡";
    favoriteButton.setAttribute("aria-label", `${favorite ? "Remove" : "Add"} ${restaurant.name} ${favorite ? "from" : "to"} favorites`);
    favoriteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(restaurant.id);
    });

    card.querySelector(".restaurant-photo").textContent = restaurant.emoji;
    card.querySelector(".card-meta").textContent = `${restaurant.cuisine} · ${restaurant.neighborhood} · ${restaurant.price}`;
    card.querySelector("h3").textContent = restaurant.name;
    card.querySelector(".rating-pill").textContent = formatRating(getAverageRating(restaurant));
    card.querySelector(".card-description").textContent = restaurant.description;

    const tagList = card.querySelector(".tag-list");
    restaurant.tags.forEach((tag) => {
      const tagElement = document.createElement("span");
      tagElement.className = "tag";
      tagElement.textContent = tag;
      tagList.append(tagElement);
    });

    card.querySelector(".view-button").addEventListener("click", () => selectRestaurant(restaurant.id));
    card.addEventListener("click", () => selectRestaurant(restaurant.id));
    elements.restaurantList.append(card);
  });

  renderDetail();
}

function renderDetail() {
  const selected = state.restaurants.find((restaurant) => restaurant.id === state.selectedRestaurantId);
  if (!selected) {
    elements.detailPanel.innerHTML = `
      <div class="empty-state">
        <span>🔎</span>
        <h2>No matching spot</h2>
        <p>Adjust filters to bring restaurants back into view.</p>
      </div>
    `;
    return;
  }

  elements.detailPanel.style.setProperty("--accent-a", selected.accentA);
  elements.detailPanel.style.setProperty("--accent-b", selected.accentB);
  elements.detailPanel.innerHTML = `
    <div class="detail-cover">${escapeHtml(selected.emoji)}</div>
    <div class="detail-body">
      <div class="detail-meta">
        <span class="status-pill">Open for demo</span>
        <span class="rating-pill">${formatRating(getAverageRating(selected))}</span>
      </div>
      <h2>${escapeHtml(selected.name)}</h2>
      <p>${escapeHtml(selected.description)}</p>
      <div class="tag-list">
        ${selected.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="detail-actions">
        <button type="button" data-action="favorite">${isFavorite(selected.id) ? "Remove favorite" : "Favorite spot"}</button>
        <button type="button" data-action="review">Review this spot</button>
      </div>
      <div class="review-list" id="selected-review-list"></div>
    </div>
  `;

  elements.detailPanel.querySelector('[data-action="favorite"]').addEventListener("click", () => {
    toggleFavorite(selected.id);
  });
  elements.detailPanel.querySelector('[data-action="review"]').addEventListener("click", () => {
    elements.reviewRestaurant.value = selected.id;
    document.querySelector("#add-review").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const reviewList = elements.detailPanel.querySelector("#selected-review-list");
  selected.reviews
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((review) => {
      reviewList.append(createReviewCard(selected.id, review));
    });
}

function createReviewCard(restaurantId, review) {
  const card = document.createElement("article");
  card.className = "review-card";
  card.innerHTML = `
    <div class="review-header">
      <div class="review-author">
        <span class="avatar">${escapeHtml(review.emoji || "🍴")}</span>
        <div>
          <strong>${escapeHtml(review.author)}</strong>
          <span>${escapeHtml(review.visit)} · ${timeAgo(review.createdAt)}</span>
        </div>
      </div>
      <span class="stars" aria-label="${review.rating} out of 5 stars">${stars(review.rating)}</span>
    </div>
    <p><strong>Must order:</strong> ${escapeHtml(review.dish)}</p>
    <p>${escapeHtml(review.body)}</p>
    <div class="review-actions">
      <button type="button" data-action="helpful">Helpful · ${review.helpful}</button>
    </div>
    <div class="comments"></div>
  `;

  card.querySelector('[data-action="helpful"]').addEventListener("click", () => {
    review.helpful += 1;
    persist();
    render();
  });

  const comments = card.querySelector(".comments");
  review.comments
    .slice()
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .forEach((comment) => {
      const commentElement = document.createElement("p");
      commentElement.className = "comment";
      commentElement.innerHTML = `<strong>${escapeHtml(comment.author)}:</strong> ${escapeHtml(comment.body)}`;
      comments.append(commentElement);
    });

  const form = commentFormTemplate.content.firstElementChild.cloneNode(true);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const author = String(formData.get("author") || "").trim();
    const body = String(formData.get("comment") || "").trim();
    if (!author || !body) return;

    review.comments.push({
      id: createId("comment"),
      author,
      body,
      createdAt: new Date().toISOString(),
    });
    persist();
    render();
  });
  comments.append(form);

  return card;
}

function renderReviewFormRestaurant() {
  if (state.selectedRestaurantId) {
    elements.reviewRestaurant.value = state.selectedRestaurantId;
  }
}

function renderActivity() {
  const activityItems = getActivityItems().slice(0, 6);
  elements.activityFeed.innerHTML = "";

  activityItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "activity-card";
    card.innerHTML = `
      <div class="activity-item">
        <span class="activity-icon">${escapeHtml(item.icon)}</span>
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.restaurant)} · ${timeAgo(item.createdAt)}</span>
          <p>${escapeHtml(item.body)}</p>
        </div>
      </div>
    `;
    elements.activityFeed.append(card);
  });
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const restaurant = state.restaurants.find((item) => item.id === elements.reviewRestaurant.value);
  if (!restaurant) return;

  const review = {
    id: createId("review"),
    author: document.querySelector("#review-name").value.trim(),
    rating: Number(document.querySelector("#review-rating").value),
    visit: document.querySelector("#review-visit").value,
    dish: document.querySelector("#review-dish").value.trim(),
    emoji: document.querySelector("#review-emoji").value.trim() || "🍴",
    body: document.querySelector("#review-body").value.trim(),
    helpful: 0,
    createdAt: new Date().toISOString(),
    comments: [],
  };

  if (!review.author || !review.dish || !review.body) return;

  restaurant.reviews.unshift(review);
  state.selectedRestaurantId = restaurant.id;
  persist();
  elements.reviewForm.reset();
  elements.reviewRestaurant.value = restaurant.id;
  render();
  elements.detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectRestaurant(id) {
  state.selectedRestaurantId = id;
  persist();
  renderRestaurants();
  renderReviewFormRestaurant();
}

function toggleFavorite(id) {
  state.favorites = isFavorite(id)
    ? state.favorites.filter((favoriteId) => favoriteId !== id)
    : [...state.favorites, id];
  persist();
  render();
}

function getVisibleRestaurants() {
  const query = state.filters.search.trim().toLowerCase();
  const filtered = state.restaurants.filter((restaurant) => {
    const matchesCuisine = state.filters.cuisine === "all" || restaurant.cuisine === state.filters.cuisine;
    const searchableText = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.neighborhood,
      restaurant.description,
      ...restaurant.tags,
      ...restaurant.reviews.map((review) => `${review.dish} ${review.body}`),
    ]
      .join(" ")
      .toLowerCase();
    return matchesCuisine && (!query || searchableText.includes(query));
  });

  return filtered.sort((a, b) => {
    if (state.filters.sort === "most-reviewed") return b.reviews.length - a.reviews.length;
    if (state.filters.sort === "newest") return newestReviewTime(b) - newestReviewTime(a);
    if (state.filters.sort === "favorites") {
      const favoriteDelta = Number(isFavorite(b.id)) - Number(isFavorite(a.id));
      return favoriteDelta || getAverageRating(b) - getAverageRating(a);
    }
    return getAverageRating(b) - getAverageRating(a);
  });
}

function getActivityItems() {
  return state.restaurants
    .flatMap((restaurant) => {
      const reviews = restaurant.reviews.map((review) => ({
        icon: review.emoji || "🍴",
        title: `${review.author} reviewed ${review.dish}`,
        restaurant: restaurant.name,
        body: review.body,
        createdAt: review.createdAt,
      }));
      const comments = restaurant.reviews.flatMap((review) =>
        review.comments.map((comment) => ({
          icon: "💬",
          title: `${comment.author} commented on ${review.dish}`,
          restaurant: restaurant.name,
          body: comment.body,
          createdAt: comment.createdAt,
        })),
      );
      return [...reviews, ...comments];
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getAverageRating(restaurant) {
  if (!restaurant.reviews.length) return 0;
  const total = restaurant.reviews.reduce((sum, review) => sum + review.rating, 0);
  return total / restaurant.reviews.length;
}

function newestReviewTime(restaurant) {
  return Math.max(...restaurant.reviews.map((review) => new Date(review.createdAt).getTime()), 0);
}

function isFavorite(id) {
  return state.favorites.includes(id);
}

function formatRating(rating) {
  return `${rating.toFixed(1)} ★`;
}

function stars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function timeAgo(value) {
  const elapsed = Date.now() - new Date(value).getTime();
  const minutes = Math.max(1, Math.floor(elapsed / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function createId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function persist() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return createInitialState();
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed.restaurants)) return createInitialState();
    return {
      restaurants: parsed.restaurants,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      selectedRestaurantId: parsed.selectedRestaurantId || parsed.restaurants[0]?.id || "",
      filters: {
        search: parsed.filters?.search || "",
        cuisine: parsed.filters?.cuisine || "all",
        sort: parsed.filters?.sort || "top-rated",
      },
    };
  } catch (error) {
    console.warn("Unable to restore demo session state.", error);
    return createInitialState();
  }
}

function createInitialState() {
  return {
    restaurants: JSON.parse(JSON.stringify(demoRestaurants)),
    favorites: ["cloud-nine-bakery"],
    selectedRestaurantId: "cloud-nine-bakery",
    filters: {
      search: "",
      cuisine: "all",
      sort: "top-rated",
    },
  };
}

function daysAgo(days, hours = 0) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hours);
  return date.toISOString();
}
