import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, orderBy, query, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const restaurantId = new URLSearchParams(window.location.search).get("restaurant");
const reviewList = document.querySelector("#reviewList");
const reviewEmpty = document.querySelector("#reviewEmpty");
const reviewForm = document.querySelector("#reviewForm");
const reviewMessage = document.querySelector("#reviewMessage");
let restaurant;

function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character])); }
function applyTheme() { const dark = document.documentElement.dataset.theme === "dark"; const button = document.querySelector("#themeButton"); button.setAttribute("aria-pressed", String(dark)); button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"); button.querySelector(".theme-icon").textContent = dark ? "☀" : "☾"; button.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode"; }
let isDarkMode = (localStorage.getItem("rexburg-bites-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
document.documentElement.dataset.theme = isDarkMode ? "dark" : "light"; applyTheme();
document.querySelector("#themeButton").addEventListener("click", () => { isDarkMode = !isDarkMode; localStorage.setItem("rexburg-bites-theme", isDarkMode ? "dark" : "light"); document.documentElement.dataset.theme = isDarkMode ? "dark" : "light"; applyTheme(); });

async function loadRestaurant() {
  if (!restaurantId) throw new Error("Missing restaurant.");
  let match = await getDoc(doc(db, "restaurantPreviews", restaurantId));
  if (!match.exists() && auth.currentUser) match = await getDoc(doc(db, "restaurants", restaurantId));
  restaurant = match.exists() ? { id: match.id, ...match.data() } : { id: restaurantId, name: "Restaurant reviews", label: "Community notes" };
  document.querySelector("#restaurantName").textContent = restaurant.name;
  document.querySelector("#restaurantLabel").textContent = restaurant.label;
}

async function loadReviews() {
  const snapshot = await getDocs(query(collection(db, "restaurants", restaurantId, "reviews"), orderBy("createdAt", "desc")));
  document.querySelector("#reviewCount").textContent = snapshot.size;
  reviewEmpty.hidden = snapshot.size !== 0;
  reviewList.innerHTML = snapshot.docs.map((item) => { const review = item.data(); return `<article class="review-item"><div class="review-item-heading"><strong>${escapeHtml(review.authorName)}</strong><span class="review-stars" aria-label="${review.rating} out of 5 stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span></div><p>${escapeHtml(review.text)}</p></article>`; }).join("");
}

document.querySelector("#reviewForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const user = auth.currentUser;
  if (!user || !restaurant) return;
  const submit = document.querySelector("#reviewSubmit");
  submit.disabled = true; reviewMessage.textContent = "Publishing review…";
  try {
    await addDoc(collection(db, "restaurants", restaurantId, "reviews"), { uid: user.uid, authorName: user.displayName || user.email?.split("@")[0] || "Rexburg Bites member", authorEmail: user.email || "", rating: Number(document.querySelector("#reviewRating").value), text: document.querySelector("#reviewText").value.trim(), createdAt: serverTimestamp() });
    reviewForm.reset(); reviewMessage.textContent = "Your review is live."; await loadReviews();
  } catch (error) { console.error("Unable to publish review", error); reviewMessage.textContent = "Unable to publish the review. Please try again."; } finally { submit.disabled = false; }
});

onAuthStateChanged(auth, async (user) => { const message = document.querySelector("#reviewAuthMessage"); const signIn = document.querySelector("#reviewSignIn"); if (user) { reviewForm.hidden = false; signIn.hidden = true; message.textContent = `Signed in as ${user.email || "a Rexburg Bites member"}.`; await loadRestaurant(); } else { reviewForm.hidden = true; signIn.hidden = false; } });

try { await loadRestaurant(); await loadReviews(); } catch (error) { document.querySelector("#restaurantName").textContent = "Restaurant unavailable"; reviewEmpty.textContent = "This restaurant could not be loaded."; }
