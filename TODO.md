# To-do

Everything planned or being considered, in one checklist. Tick a box (`- [x]`)
when it's done and delete finished items now and then. Details and reasoning
for the bigger items are in [docs/roadmap.md](docs/roadmap.md).

## Marketing and growth

- [ ] Short videos and photo slides every week (TikTok, Reels, Shorts, X). Quiz episodes use real app screenshots only.
- [ ] Apple Ads in peak weeks: exact match 終電 keywords, ¥1–2k a day, Thu–Sat.
- [ ] Press pitches 1–2 weeks before each peak: iPhone Mania, ITmedia Mobile, ASCII, k-tai Watch, Appliv.
- [ ] By 3/01: 歓送迎会 / 新歓 Featuring nomination (3+ weeks before the peak).
- [ ] In-App Event tied to a real update (1.1), since Apple rejects events with no new content.
- [ ] Later formats once filming is possible: あるある skit, missed-train guide, live "does it get me home" test.
- [ ] LinkedIn company banner: new look (no home station in public images).

## App: small fixes

- [ ] Premium card copy: 出発時刻 → 出る時刻 (出る is for the person, 発/出発 for trains).
- [ ] Expo patch updates (`npx expo install --fix`) once releases are a day old.
- [ ] Go through the open Dependabot pull requests (several have failing checks).

## App: check on a real phone

- [ ] Widgets: timeline rail layout and the white themes.
- [ ] Live Activity: Dynamic Island timer, 終電 label at the rail's edge, lock-screen balance.
- [ ] 1本前 / 2本前 times on a real evening.

## App: features (v1.1 and after)

- [ ] **Several home stations per place** (two lines within walking distance; use the one that lets you leave latest). Design in the roadmap.
- [ ] **帰宅連絡**: send a partner or parent your leave and arrival times automatically (times only).
- [ ] **Delay alerts** for tonight's route, linking to the 1本前 switch (needs a disruption data source beyond ODPT).
- [ ] **自動スタート**: night tracking on a schedule (e.g. Fridays 20:00) or by location.
- [ ] **着せ替え**: alternate app icons.
- [ ] **Station entrances** (OpenStreetMap): walk to the nearest entrance, optionally 「A2出口まで徒歩4分」.
- [ ] **Paywall timing**: ask after a first good night; seasonal offer codes (忘年会).
- [ ] **Business**: company seats with a website admin (`docs/enterprise-deployment.md`).
- [ ] Android release (Google Play).

Safety features stay free: alarms, 1本前, early leave time, 乗れなかったら.

## App Store

- [ ] App Store description wording.

## Website

- [ ] Contact form: deploy `infra/contact-worker` (Turnstile key, `CONTACT_TO`).
- [ ] Smart App Banner on the invite pages (`/join`, `/group-join`), after testing how the app handles the banner's link.
- [ ] Delete the unused `site/night-scene.js` and `site/night-home.css` (no page loads them).

## Dated

- [ ] Mid-March, on ダイヤ改正 day: run the timetable refresh
      (`aws lambda invoke --function-name lastride-production-transit-refresh /dev/stdout`).
