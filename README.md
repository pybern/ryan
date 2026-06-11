# BiteBoard

A db-less food review demo app with a modern foodie vibe. It ships as a static
HTML/CSS/JavaScript app and stores all demo interactions in `sessionStorage`.

## Features

- Mock restaurant and review content for a polished first-run experience
- Restaurant search, cuisine filtering, sorting, and favorites
- Restaurant detail panels with ratings, tags, reviews, comments, and helpful votes
- Add new reviews with reviewer name, rating, visit type, must-order dish, emoji, and notes
- Add comments to individual reviews
- Session-only reset button for demos

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static
file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Because this is intentionally database-free, changes persist only in the current
browser tab session and can be cleared with **Reset demo**.
