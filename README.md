# Richmond Explore

A mobile-first web app for **Richmond, BC**: find opportunities on a live satellite map and report local issues in a few taps.

## Features

- **Satellite map (3D tilt)** of Richmond, with glass-style filter chips: All, Live, Quests, Volunteer, Jobs, Events, Youth, Sports, Arts, Outdoors, Seniors and Reports.
- **54 sample opportunities** at real Richmond places (Minoru, Steveston, the Oval, Garden City Lands, Iona and more). Each one has XP and Gold rewards, who's going, the time, the distance from you, directions and sharing.
- **Quick Report** (the **+** button): pick what's happening. Your GPS location and street address fill in automatically, and you can also pick the spot on the map or type an address. A photo, quick-detail tags and a note are optional, and you can report anonymously. Overdose / drug use, needles, suspicious activity, vandalism, dumping, road hazards, streetlights, noise and animals are covered, with a 911 button always at the top.
- **Activity:** updates, your reports with their status, and recent community reports nearby.
- **Quests:** a searchable list of opportunities, with the ones you joined and finished at the top.
- **Profile:** level and XP, badges, settings, important phone numbers and add-to-home-screen help.
- **Installable PWA** with an offline app shell and cached map tiles.

## Notes

- Listings, people and community reports are **sample data** (`js/data.js`).
- Reports you submit are saved on your device (localStorage). To send them to City staff, connect a backend (for example a Vercel function plus a database) in `submitReport()` in `js/app.js`.
- Map imagery © Esri, Maxar, Earthstar Geographics. Address lookup uses OpenStreetMap Nominatim.

## Run locally

It's a static site, so there's no build step:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Vercel deploys it as a static site. Each push to `main` deploys to production.
