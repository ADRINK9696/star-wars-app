# Star Wars

React Native app for looking up Planets, Spaceships, and Films.

iOS and web use bottom tabs. Android uses a navigation drawer. Each screen is laid out with Flexbox and shows its name. A search box at the top of every screen opens a dialog with the term that was entered. Each list scrolls. Swiping a spaceship or film opens a dialog with that item's text. Swiping a planet to the left opens a detail page. Rows slide in from the left when they first appear. A galaxy photo at the top of every screen stays behind a placeholder until it finishes loading. If the device is offline, a message explains that the lists need a connection.

## Run

```bash
npm install
npx expo start
```

Then open the project in Expo Go, an emulator, or the browser.

## Expo Snack

https://snack.expo.dev/rDN-JK-Bo10zVkb-AeOkj

Use the Web or iOS preview for the bottom tabs. Switch the preview to Android for the drawer.
