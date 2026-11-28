# Richmond Explore

A mobile-first web app for **Richmond, BC**: find opportunities on a live satellite map and report local issues in a few taps.

## Features

- **Satellite map (3D tilt)** of Richmond with glass-style filter chips: All, Live, Quests, Volunteer, Jobs, Events, Youth, Sports, Arts, Outdoors, Seniors and Safety.
- **Opportunities:** 54 sample listings at real Richmond places, plus community events once City staff approve them.
- **Private reporting** (the **+** button → Report an issue):
  1. Pick the type of issue.
  2. Fill in the required details: when it happened, questions specific to that type, and the location (GPS, pick on map, or type an address). A description and photo are optional, and you can report anonymously or leave contact details.
  3. Review and submit.

  Reports are stored privately. Other users never see them.
- **Area safety scores:** 15 Richmond neighbourhoods get a 0–100 score with report counts by type for the last 30 days. Only totals are shown, never individual reports or locations.
- **Event requests** (the **+** button → Create an event): anyone can submit an event. It stays off the map until City staff approve it.
- **Staff portal** (`/staff`, passcode protected): staff approve events, request changes or decline them, and update report statuses. Notes they add show up in the person's app.
- **Activity / Quests / Profile:** status updates, your reports, area safety, your event requests, XP and badges.
- **Installable PWA.**

## Architecture

- A static front end (`index.html`, `css/`, `js/`) and Vercel Functions in `api/`.
- Data lives in a **private Vercel Blob store** (Montreal region):
  - `reports/` holds the full reports and photos. Only the staff API can read them.
  - `stats/` holds empty marker files named `area__type__id`, which `/api/safety` counts. Report contents are never read for the public score.
  - `events/` holds every event request. `approved/` holds the public copies of approved events.
- `js/areas.js` holds the neighbourhood boundaries (approximate, following the road grid) and the scoring. Both the browser and the API use it. Scores include a baseline of sample counts so the map isn't empty before real reports build up.
- Environment variables:
  - `BLOB_READ_WRITE_TOKEN`: added automatically when the Blob store is connected.
  - `STAFF_PASSCODE`: the passcode for the staff portal.

## Notes

- The built-in listings and people in `js/data.js` are sample data.
- Map imagery © Esri, Maxar, Earthstar Geographics. Address lookup uses OpenStreetMap Nominatim.

## Run locally

The front end runs as a static site. The `/api` features need `vercel dev` with the Blob token:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Vercel deploys it as a static site. Each push to `main` deploys to production.
