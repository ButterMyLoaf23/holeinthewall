const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

const restaurants = [
  ["blisters-bbq", { name: "Blister's BBQ", cuisine: "american", label: "Barbecue, brisket & house-made fries", address: "26 E Main St, Rexburg, ID 83440", rating: 4.5, distance: "0.1 mi", letter: "B", lat: 43.8234, lng: -111.7917 }],
  ["junes-place", { name: "June's Place", cuisine: "coffee", label: "Coffee, drinks & snacks", address: "36 E Main St, Rexburg, ID 83440", rating: 4.7, distance: "0.2 mi", letter: "J", lat: 43.8234, lng: -111.7915 }],
  ["kingdom-of-pho", { name: "Kingdom of Pho", cuisine: "asian", label: "Pho, banh mi & Vietnamese dishes", address: "250 W Main St, Rexburg, ID 83440", rating: 4.8, distance: "0.5 mi", letter: "K", lat: 43.8234, lng: -111.7955 }],
  ["original-thai", { name: "Original Thai", cuisine: "asian", label: "Thai classics with custom spice levels", address: "10 E Main St, Rexburg, ID 83440", rating: 4.6, distance: "0.1 mi", letter: "O", lat: 43.8234, lng: -111.7919 }],
  ["righteous-slice", { name: "Righteous Slice", cuisine: "pizza", label: "Artisan pizza & New York-style slices", address: "175 W 2nd S, Rexburg, ID 83440", rating: 4.7, distance: "0.5 mi", letter: "R", lat: 43.8206, lng: -111.7950 }],
  ["kainoa-s", { name: "Kainoa's", cuisine: "american", label: "Hawaiian plates & Ono fries", address: "115 S 2nd W, Rexburg, ID 83440", rating: 4.6, distance: "0.4 mi", letter: "K", lat: 43.8210, lng: -111.7951 }],
  ["curry-pizza", { name: "Curry Pizza", cuisine: "pizza", label: "Indian-inspired pizza & traditional dishes", address: "505 N 2nd E, Rexburg, ID 83440", rating: 4.8, distance: "0.9 mi", letter: "C", lat: 43.8303, lng: -111.7887 }],
  ["mac-shack", { name: "The Mac Shack", cuisine: "american", label: "Mac and cheese & grilled cheese", address: "505 N 2nd E Ste 203, Rexburg, ID 83440", rating: 4.5, distance: "0.9 mi", letter: "M", lat: 43.8303, lng: -111.7887 }],
  ["fresco-kitchen", { name: "Fresco Kitchen & Grill", cuisine: "american", label: "Pizza, salads, sandwiches & breakfast", address: "1181 S Yellowstone Hwy, Rexburg, ID 83440", rating: 4.4, distance: "2.0 mi", letter: "F", lat: 43.8058, lng: -111.7897 }],
  ["trofi", { name: "Trofi", cuisine: "mediterranean", label: "Mediterranean food & Sunny Side Up Cafe", address: "352 S 2nd W, Rexburg, ID 83440", rating: 4.6, distance: "0.9 mi", letter: "T", lat: 43.8179, lng: -111.7951 }],
  ["tropical-smoothie", { name: "Tropical Smoothie Cafe", cuisine: "american", label: "Smoothies, sandwiches & wraps", address: "113 S 2nd W, Rexburg, ID 83440", rating: 4.3, distance: "0.4 mi", letter: "T", lat: 43.8210, lng: -111.7951 }],
  ["crispy-cones", { name: "Crispy Cones", cuisine: "dessert", label: "Hand-rolled cones & soft serve", address: "163 W Main St Ste 102, Rexburg, ID 83440", rating: 4.3, distance: "0.4 mi", letter: "C", lat: 43.8234, lng: -111.7942 }],
  ["dutch-bros", { name: "Dutch Bros Coffee", cuisine: "coffee", label: "Coffee, energy drinks & freezes", address: "905 W Main St, Rexburg, ID 83440", rating: 4.5, distance: "1.8 mi", letter: "D", lat: 43.8234, lng: -111.8068 }],
  ["bakers-dozen", { name: "Baker's Dozen", cuisine: "dessert", label: "Fresh donuts & ice cream", address: "16 S Center St, Rexburg, ID 83440", rating: 4.6, distance: "0.2 mi", letter: "B", lat: 43.8229, lng: -111.7924 }],
  ["zeppe-s", { name: "Zeppe's Italian Ice & Frozen Custard", cuisine: "dessert", label: "Italian ice & frozen custard", address: "1055 Tamana Dr #101, Rexburg, ID 83440", rating: 4.4, distance: "2.0 mi", letter: "Z", lat: 43.8038, lng: -111.8060 }],
  ["costa-vida", { name: "Costa Vida", cuisine: "mexican", label: "Fresh Mexican grill", address: "485 N 2nd E Ste 108, Rexburg, ID 83440", rating: 4.3, distance: "0.9 mi", letter: "C", lat: 43.8300, lng: -111.7887 }],
  ["cafe-rio", { name: "Café Rio", cuisine: "mexican", label: "Fresh modern Mexican", address: "76 W 2nd S, Rexburg, ID 83440", rating: 4.2, distance: "0.3 mi", letter: "C", lat: 43.8206, lng: -111.7939 }],
  ["el-tequila", { name: "El Tequila Family Mexican Restaurant", cuisine: "mexican", label: "Family-style Mexican dishes", address: "27 W Main St, Rexburg, ID 83440", rating: 4.8, distance: "0.2 mi", letter: "E", lat: 43.8234, lng: -111.7930 }]
];

const previews = restaurants.slice(0, 6);
const legacyIds = ["hickory", "cucina-fresca", "the-grind", "taqueria-la-costa", "mama-inez", "bonsai", "chipotle"];

async function seed() {
  const batch = db.batch();
  legacyIds.forEach((id) => {
    batch.delete(db.collection("restaurants").doc(id));
    batch.delete(db.collection("restaurantPreviews").doc(id));
  });
  restaurants.forEach(([id, data]) => batch.set(db.collection("restaurants").doc(id), data));
  previews.forEach(([id, data]) => batch.set(db.collection("restaurantPreviews").doc(id), data));
  await batch.commit();
  console.log(`Seeded ${restaurants.length} private restaurant records and ${previews.length} public preview records.`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
