# To-do

Tick a box (`- [x]`) when it's done, and delete finished items now and then.
Bigger ideas and the growth calendar are in [docs/roadmap.md](docs/roadmap.md).

## App

- [ ] Premium card copy: 出発時刻 → 出る時刻 (出る is for the person, 発/出発 for trains).
- [ ] Expo patch updates (`npx expo install --fix`) once releases are a day old.

## App Store

- [ ] App Store description wording.

## Website

- [ ] Contact form: deploy `infra/contact-worker` (Turnstile key, `CONTACT_TO`).
- [ ] Smart App Banner on the invite pages (`/join`, `/group-join`), after testing how the app handles the banner's link.
- [ ] Delete the unused `site/night-scene.js` and `site/night-home.css` (no page loads them).

## Dated

- [ ] By 3/01: 歓送迎会 / 新歓 Featuring nomination.
- [ ] Mid-March, on ダイヤ改正 day: run the timetable refresh
      (`aws lambda invoke --function-name lastride-production-transit-refresh /dev/stdout`).
