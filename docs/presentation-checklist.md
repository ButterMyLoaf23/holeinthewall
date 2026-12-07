# Rexburg Bites presentation checklist

## Before presenting

- Confirm Firebase Authentication has Email/Password enabled.
- Confirm Google authentication is enabled.
- Confirm the `restaurants` and `restaurantPreviews` collections are seeded.
- Run the local server with `python -m http.server 5501 --directory src`, or use the deployed Firebase Hosting URL.
- Create a disposable demo account if the audience should see the signed-in flow.
- Keep the deployed URL and this repository open in separate tabs.
- Test the map, one search, one cuisine filter, sort, dark mode, favorite, account page, sign out, and share button.
- Open a restaurant’s Reviews link, sign in with Google, and publish a review.
- Have a screenshot or the deployed URL ready if network access or map tiles fail.

## Recommended live flow

1. Start on the logged-out home page and explain the product goal: quickly discover local Rexburg restaurants.
2. Show the public preview markers, then search and filter the list.
3. Select a restaurant card to connect the list and map; show sorting and re-centering.
4. Switch to dark mode and mention the map layer changes with the theme.
5. Sign in or register, then point out that the full guide is now available.
6. Add a favorite and open Account to show the saved-restaurant view.
7. Sign out and explain the security boundary: preview data remains public, full restaurant data requires authentication, and browser writes to restaurant collections are denied.
8. Explain that reviews require authentication before they can be published.

## Technical talking points

- Static frontend deployed with Firebase Hosting.
- Firebase Authentication handles email/password access.
- Cloud Firestore separates public preview data from protected restaurant data.
- Leaflet provides the interactive map and OpenStreetMap/Esri tile layers.
- Favorites are scoped per signed-in user in browser storage.
- Accessibility work includes skip links, keyboard-operable cards, live status messages, visible focus states, touch-sized controls, and reduced-motion support.

## Honest limitations to mention if asked

- Restaurant content is seeded demo data rather than a live business directory.
- Favorites are stored in local browser storage, not synced across devices.
- The older CRUD demo pages remain in the repository but are outside the current product flow.
