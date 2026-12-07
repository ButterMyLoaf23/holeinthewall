# Rexburg Bites

Rexburg Bites is a static Firebase-hosted restaurant finder for Rexburg, Idaho. The presentation path is the restaurant finder at `src/index.html`, with email/password and Google authentication, a protected full restaurant guide, a public three-marker preview, favorites, search, cuisine filters, sorting, dark mode, an interactive Leaflet map, and member reviews.

## Run locally

The frontend uses ES modules, so serve the `src` directory over HTTP rather than opening HTML files directly:

```powershell
python -m http.server 5501 --directory src
```

Then open `http://localhost:5501`. The Firebase project is configured in `src/public/config.js` and `.firebaserc` as `holeinthewall-13f6a`.

## Firebase setup and deploy

In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and **Google**, and add your local/deployed domains under authorized domains. Seed data only from an environment with Google Application Default Credentials or a service-account credential:

```powershell
npm ci --prefix functions
npm run seed:restaurants --prefix functions
```

Do not commit service-account keys. Deploy the rules and hosting site from the repository root:

```powershell
firebase deploy --only firestore:rules,hosting
```

The Firestore rules intentionally allow public reads only from `restaurantPreviews` and reviews, authenticated reads from `restaurants`, and review creation only for signed-in users. The `projects` collection and the older `projects.html`, `cr.html`, `crd.html`, and `crud.html` pages are retained as the original class CRUD demonstration; they are not part of the Rexburg Bites presentation flow.

## Verification

```powershell
node --check functions/index.js
node --check functions/seed-restaurants.js
npm run security:check --prefix functions
```

The optional `functions/` folder contains an Express/Cloud Functions API for a future Blaze-plan deployment; the current presentation uses the browser Firebase SDK and Firebase Hosting.
