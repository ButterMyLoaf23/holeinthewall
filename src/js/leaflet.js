import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-auth.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let restaurants = [];

const previewRestaurants = [
  { id: "blisters-bbq", name: "Blister's BBQ", cuisine: "american", label: "Barbecue, brisket & house-made fries", address: "26 E Main St, Rexburg, ID 83440", rating: 4.5, distance: "0.1 mi", letter: "B", lat: 43.825736, lng: -111.782781 },
  { id: "junes-place", name: "June's Place", cuisine: "coffee", label: "Coffee, drinks & snacks", address: "36 E Main St, Rexburg, ID 83440", rating: 4.7, distance: "0.2 mi", letter: "J", lat: 43.825872, lng: -111.782560 },
  { id: "kingdom-of-pho", name: "Kingdom of Pho", cuisine: "asian", label: "Pho, banh mi & Vietnamese dishes", address: "250 W Main St, Rexburg, ID 83440", rating: 4.8, distance: "0.5 mi", letter: "K", lat: 43.826538, lng: -111.791115 },
  { id: "original-thai", name: "Original Thai", cuisine: "asian", label: "Thai classics with custom spice levels", address: "10 E Main St, Rexburg, ID 83440", rating: 4.6, distance: "0.1 mi", letter: "O", lat: 43.825784, lng: -111.783394 },
  { id: "righteous-slice", name: "Righteous Slice", cuisine: "pizza", label: "Artisan pizza & New York-style slices", address: "175 W 2nd S, Rexburg, ID 83440", rating: 4.7, distance: "0.5 mi", letter: "R", lat: 43.821689, lng: -111.788750 },
  { id: "kainoa-s", name: "Kainoa's", cuisine: "american", label: "Hawaiian plates & Ono fries", address: "115 S 2nd W, Rexburg, ID 83440", rating: 4.6, distance: "0.4 mi", letter: "K", lat: 43.823360, lng: -111.789186 },
  { id: "curry-pizza", name: "Curry Pizza", cuisine: "pizza", label: "Indian-inspired pizza & traditional dishes", address: "505 N 2nd E, Rexburg, ID 83440", rating: 4.8, distance: "0.9 mi", letter: "C", lat: 43.8367, lng: -111.7785 },
  { id: "mac-shack", name: "The Mac Shack", cuisine: "american", label: "Mac and cheese & grilled cheese", address: "505 N 2nd E Ste 203, Rexburg, ID 83440", rating: 4.5, distance: "0.9 mi", letter: "M", lat: 43.8367, lng: -111.7785 },
  { id: "fresco-kitchen", name: "Fresco Kitchen & Grill", cuisine: "american", label: "Pizza, salads, sandwiches & breakfast", address: "1181 S Yellowstone Hwy, Rexburg, ID 83440", rating: 4.4, distance: "2.0 mi", letter: "F", lat: 43.801530, lng: -111.809945 },
  { id: "trofi", name: "Trofi", cuisine: "mediterranean", label: "Mediterranean food & Sunny Side Up Cafe", address: "352 S 2nd W, Rexburg, ID 83440", rating: 4.6, distance: "0.9 mi", letter: "T", lat: 43.818423, lng: -111.790035 },
  { id: "tropical-smoothie", name: "Tropical Smoothie Cafe", cuisine: "american", label: "Smoothies, sandwiches & wraps", address: "113 S 2nd W, Rexburg, ID 83440", rating: 4.3, distance: "0.4 mi", letter: "T", lat: 43.823590, lng: -111.789321 },
  { id: "crispy-cones", name: "Crispy Cones", cuisine: "dessert", label: "Hand-rolled cones & soft serve", address: "163 W Main St Ste 102, Rexburg, ID 83440", rating: 4.3, distance: "0.4 mi", letter: "C", lat: 43.825718, lng: -111.788851 },
  { id: "dutch-bros", name: "Dutch Bros Coffee", cuisine: "coffee", label: "Coffee, energy drinks & freezes", address: "905 W Main St, Rexburg, ID 83440", rating: 4.5, distance: "1.8 mi", letter: "D", lat: 43.825733, lng: -111.809452 },
  { id: "bakers-dozen", name: "Baker's Dozen", cuisine: "dessert", label: "Fresh donuts & ice cream", address: "16 S Center St, Rexburg, ID 83440", rating: 4.6, distance: "0.2 mi", letter: "B", lat: 43.825581, lng: -111.784061 },
  { id: "zeppe-s", name: "Zeppe's Italian Ice & Frozen Custard", cuisine: "dessert", label: "Italian ice & frozen custard", address: "1055 Tamana Dr #101, Rexburg, ID 83440", rating: 4.4, distance: "2.0 mi", letter: "Z", lat: 43.803868, lng: -111.805580 },
  { id: "costa-vida", name: "Costa Vida", cuisine: "mexican", label: "Fresh Mexican grill", address: "485 N 2nd E Ste 108, Rexburg, ID 83440", rating: 4.3, distance: "0.9 mi", letter: "C", lat: 43.836329, lng: -111.778799 },
  { id: "cafe-rio", name: "Café Rio", cuisine: "mexican", label: "Fresh modern Mexican", address: "76 W 2nd S, Rexburg, ID 83440", rating: 4.2, distance: "0.3 mi", letter: "C", lat: 43.822026, lng: -111.786250 },
  { id: "el-tequila", name: "El Tequila Family Mexican Restaurant", cuisine: "mexican", label: "Family-style Mexican dishes", address: "27 W Main St, Rexburg, ID 83440", rating: 4.8, distance: "0.2 mi", letter: "E", lat: 43.825854, lng: -111.784694 }
];

const map = L.map("map", { zoomControl: false });
map.fitBounds(
  L.latLngBounds(previewRestaurants.map(({ lat, lng }) => [lat, lng])),
  { padding: [24, 24], maxZoom: 14 }
);
L.control.zoom({ position: "bottomright" }).addTo(map);
const lightTiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors",
  maxZoom: 19
});
lightTiles.addTo(map);

const themeButton = document.querySelector("#themeButton");
const menuButton = document.querySelector("#menuButton");
const mobileMenuPanel = document.querySelector("#mobileMenuPanel");
const mainNavigation = document.querySelector("#mainNavigation");
const savedTheme = localStorage.getItem("rexburg-bites-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let isDarkMode = savedTheme ? savedTheme === "dark" : prefersDark;

function applyTheme() {
  document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
  document.body.classList.toggle("dark", isDarkMode);
  themeButton.setAttribute("aria-label", isDarkMode ? "Switch to light mode" : "Switch to dark mode");
  themeButton.setAttribute("aria-pressed", String(isDarkMode));
  themeButton.title = isDarkMode ? "Switch to light mode" : "Switch to dark mode";
  themeButton.querySelector(".theme-icon").textContent = isDarkMode ? "☀" : "☾";
  themeButton.querySelector(".theme-label").textContent = isDarkMode ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", () => {
  isDarkMode = !isDarkMode;
  localStorage.setItem("rexburg-bites-theme", isDarkMode ? "dark" : "light");
  applyTheme();
});
applyTheme();

menuButton.addEventListener("click", () => {
  const isOpen = mobileMenuPanel.classList.toggle("is-open");
  menuButton.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});
mainNavigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mobileMenuPanel.classList.remove("is-open");
  menuButton.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}));

const markerLayer = L.layerGroup().addTo(map);
const markerById = new Map();
let activeFilter = "all";
let searchTerm = "";
let sortDescending = true;
const favorites = new Set();
let favoritesStorageKey = "";

function loadSavedFavorites(user) {
  favorites.clear();
  favoritesStorageKey = user ? `rexburg-bites-favorites:${user.uid}` : "";
  if (!favoritesStorageKey) return;
  try {
    JSON.parse(localStorage.getItem(favoritesStorageKey) || "[]").forEach((id) => favorites.add(String(id)));
  } catch (error) {
    console.warn("Unable to load saved favorites", error);
  }
}

function saveFavorites() {
  if (!favoritesStorageKey) return;
  localStorage.setItem(favoritesStorageKey, JSON.stringify([...favorites]));
  localStorage.setItem(`${favoritesStorageKey}:details`, JSON.stringify(
    restaurants.filter((restaurant) => favorites.has(String(restaurant.id)))
  ));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
}

function createMarker(restaurant) {
  const icon = L.divIcon({
    className: "",
    html: `<div class="custom-marker"><span>${escapeHtml(restaurant.letter)}</span></div>`,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -38]
  });
  const marker = L.marker([restaurant.lat, restaurant.lng], { icon })
    .bindPopup(`<strong>${escapeHtml(restaurant.name)}</strong><br><span>${escapeHtml(restaurant.label)}</span>`);
  marker.on("click", () => selectCard(restaurant.id));
  markerById.set(restaurant.id, marker);
  return marker;
}

function visibleRestaurants() {
  return restaurants
    .filter((restaurant) => activeFilter === "all" || restaurant.cuisine === activeFilter)
    .filter((restaurant) => `${restaurant.name} ${restaurant.label} ${restaurant.address}`.toLowerCase().includes(searchTerm))
    .sort((first, second) => sortDescending ? Number(second.rating) - Number(first.rating) : Number(first.rating) - Number(second.rating));
}

function render() {
  const visible = visibleRestaurants();
  const list = document.querySelector("#restaurantList");
  const emptyState = document.querySelector("#emptyState");
  document.querySelector("#resultCount").textContent = visible.length;
  emptyState.hidden = visible.length !== 0;
  list.innerHTML = visible.map((restaurant) => `
    <article class="restaurant-card" data-id="${restaurant.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(restaurant.name)} on the map">
    <div class="restaurant-image" aria-hidden="true">${escapeHtml(restaurant.letter)}</div>
      <div class="card-info">
        <h3>${escapeHtml(restaurant.name)}</h3>
        <p class="card-meta">${escapeHtml(restaurant.label)}</p>
        <div class="card-rating"><span class="star">&#9733;</span> ${escapeHtml(restaurant.rating)}<span class="distance">${escapeHtml(restaurant.distance)}</span></div>
        <a class="review-link" href="review.html?restaurant=${encodeURIComponent(restaurant.id)}" onclick="event.stopPropagation()">Reviews</a>
      </div>
      <button class="favorite-button ${favorites.has(restaurant.id) ? "is-favorite" : ""}" type="button" data-favorite="${restaurant.id}" aria-label="${favorites.has(restaurant.id) ? "Remove" : "Add"} ${escapeHtml(restaurant.name)} ${favorites.has(restaurant.id) ? "from" : "to"} favorites">${favorites.has(restaurant.id) ? "&#9829;" : "&#9825;"}</button>
    </article>
  `).join("");
  markerLayer.clearLayers();
  visible.forEach((restaurant) => markerLayer.addLayer(markerById.get(restaurant.id)));
  list.querySelectorAll(".restaurant-card").forEach((card) => {
    card.addEventListener("click", () => selectCard(card.dataset.id));
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); selectCard(card.dataset.id); } });
  });
  list.querySelectorAll("[data-favorite]").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    const id = String(button.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFavorites();
    document.querySelector(".favorite-count").textContent = favorites.size;
    document.querySelector("#statusMessage").textContent = favorites.has(id) ? "Added to your favorites." : "Removed from favorites.";
    render();
  }));
}

function selectCard(id) {
  document.querySelectorAll(".restaurant-card").forEach((card) => card.classList.toggle("is-selected", card.dataset.id === String(id)));
  const restaurant = restaurants.find((item) => item.id === id);
  if (!restaurant || !markerById.has(id)) return;
  map.flyTo([restaurant.lat, restaurant.lng], 16, { duration: 0.6 });
  markerById.get(id).openPopup();
}

document.querySelector("#searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  render();
});
document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
  render();
}));
document.querySelector("#sortButton").addEventListener("click", (event) => {
  sortDescending = !sortDescending;
  event.currentTarget.innerHTML = `${sortDescending ? "Top rated" : "Rating"} <span aria-hidden="true">&#8595;</span>`;
  render();
});
document.querySelector("#locateButton").addEventListener("click", () => map.flyTo([43.8231, -111.7924], 14, { duration: 0.7 }));
document.querySelector("#shareButton").addEventListener("click", async () => {
  const shareData = { title: "Rexburg Bites", text: "Find your next favorite restaurant in Rexburg.", url: window.location.href };
  if (navigator.share) await navigator.share(shareData);
  else { await navigator.clipboard.writeText(window.location.href); document.querySelector("#statusMessage").textContent = "Link copied to your clipboard."; }
});

const authButton = document.querySelector("#accountButton");
async function loadRestaurants(user) {
  const fallbackRestaurants = previewRestaurants;
  if (!restaurants.length) {
    restaurants = fallbackRestaurants;
    restaurants.forEach((restaurant) => createMarker(restaurant));
    render();
  }
  try {
    const snapshot = await getDocs(collection(db, user ? "restaurants" : "restaurantPreviews"));
    const firestoreRestaurants = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }));
    const hasCurrentRestaurantSet = previewRestaurants.every((preview) => firestoreRestaurants.some((restaurant) => restaurant.id === preview.id));
    const nextRestaurants = hasCurrentRestaurantSet ? firestoreRestaurants : fallbackRestaurants;
    markerLayer.clearLayers();
    markerById.clear();
    restaurants = nextRestaurants;
    restaurants.forEach((restaurant) => createMarker(restaurant));
    render();
    document.querySelector("#statusMessage").textContent = user
      ? "You are viewing the full restaurant guide and private marker details."
      : "This preview shows public Rexburg restaurant spots. Sign in to unlock the full restaurant guide.";
  } catch (error) {
    restaurants = fallbackRestaurants;
    markerLayer.clearLayers();
    markerById.clear();
    restaurants.forEach((restaurant) => createMarker(restaurant));
    render();
    document.querySelector("#statusMessage").textContent = user ? "Your account is signed in, but restaurant data could not be loaded." : "Showing a sample preview while restaurant data reconnects.";
    console.error("Unable to load restaurant data", error);
  }
}

onAuthStateChanged(auth, async (user) => {
  authButton.textContent = user ? "Sign out" : "Sign in";
  const accountLink = document.querySelector("#accountLink");
  accountLink.hidden = !user;
  loadSavedFavorites(user);
  document.querySelector(".favorite-count").textContent = favorites.size;
  if (user) {
    authButton.onclick = (event) => { event.preventDefault(); signOut(auth); };
  } else {
    authButton.onclick = null;
  }
  await loadRestaurants(user);
});

restaurants = previewRestaurants;
restaurants.forEach((restaurant) => createMarker(restaurant));
render();
