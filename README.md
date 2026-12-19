# Navidrome Wrapped

| 🚨 **DISCLAIMER** |
|---|
| **This project is 100% AI coded.** Every line of code in this repository was written by an AI assistant, and the author has not manually reviewed or audited it. It is provided as is, with no warranty. It may contain bugs or security flaws, so review the code before trusting it with your server credentials, and use it at your own risk. |

A Spotify Wrapped style story built from your own Navidrome library. It is a static site: everything runs in your browser, and your server address, username and password go only to your own Navidrome server.

## Redesign branch

This `redesign` branch reworks the story to feel closer to Spotify Wrapped. It still uses only your Navidrome data, with no extra accounts.

- One Wrapped look per year (six looks that rotate), with a motif matched to each slide. It is the default style; the older styles are still in the menu.
- Your top songs count down from #5 to #1, one reveal per slide.
- A "Who was your top artist?" question with three choices comes right before the answer.
- A summary card leads the share carousel. On phones, Share card opens the share sheet; elsewhere it downloads the PNG.
- Twelve listener clubs instead of six.
- Tighter pacing: no album list or decade slide (the decade lives in the club's Era trait), a shorter intro, and three bonus slides per year. Debug options has a checkbox to show them all.
- New this year and comeback artist slides. These need snapshots from earlier years saved in this browser, so they stay hidden in the demo.
- Debug options has "Original story layout" to switch back to the old order.

GitHub Pages serves `main`, so run this branch locally (see below) to try it.

## Deploy on GitHub Pages

1. Fork or copy this repository to your GitHub account (a public repository works on the free plan).
2. Open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then save.
4. Wait for the deployment to finish (the Actions tab shows progress). Your site will be at `https://<your-username>.github.io/<repository-name>/`.
5. Optional: add a custom domain in the same Pages settings, then tick **Enforce HTTPS** once it unlocks (it can take up to a day after DNS is set).

No build step is needed. Pages serves `index.html` and the scripts as they are.

## Run it locally instead

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Browsers generally treat localhost as a trustworthy origin, which avoids most mixed-content problems with a plain http Navidrome on your network.

## Does it need HTTPS?

The page itself is HTTPS on GitHub Pages. Your Navidrome server does not strictly need HTTPS, but browsers may block an HTTPS page from calling a plain http server (mixed content).

| Navidrome address | What to expect |
|---|---|
| `https://...` with a valid certificate | Works everywhere. Recommended. |
| `http://` on your local network (192.168.x.x, 10.x.x.x, hostname.local) | Chrome 142 and later asks for a Local network access permission. Choose Allow, and mixed content is relaxed for those requests. Other browsers may still block it. |
| `http://` on a public address | Usually blocked. Use an HTTPS reverse proxy (Caddy, Nginx Proxy Manager, Traefik, Tailscale HTTPS) or run the page from localhost. |

If you stay on plain http, remember the Subsonic login parameters travel in the request URL. Keep that to a network you trust, or use HTTPS.

### CORS

Navidrome allows all origins on its Subsonic API by default, so you normally do not need to configure anything. If your reverse proxy strips those headers, add them at the proxy. If both the proxy and Navidrome set `Access-Control-Allow-Origin` with different values, browsers reject both, so set it in only one place.

Enter the server address as the full base URL with nothing after it, for example `https://music.example.com`.

## Using it

1. Enter your server address, username and password, then choose Connect (or Try demo).
2. Pick play-count range, music, effects and the visual options.
3. Build your Wrapped and press Play.

### Notes on the numbers

- Navidrome stores lifetime play counts and the last-played date, not a full listening history. **This year only** therefore filters by each track's last-played year.
- Every build saves a yearly snapshot of lifetime play counts in this browser. Once a snapshot from last year exists (taken in October or later), **This year only** uses exact counts and a Time Machine slide appears. Snapshots can be exported and imported from Visual options. Clearing browser data deletes them.

### Features

- Classic glow and particles, Poster shapes, or Space scenes. Space has a low-power option that reduces motion, particle counts and live redraws.
- Top Genres as bubbles, rainbow arcs or a sandwich stack. Choose a design or let the app surprise you.
- Optional random music on list slides chooses a matching track when you visit a list. Demo mode shows the selection without streaming audio.

- Story slides with animated, cover-art-tinted backgrounds, optional beat-synced visuals and a kinetic number-one title.
- Top list panel (songs, artists, albums, top 25 or 100) with filter, tap-to-play and a button that saves your top 100 as a playlist on your server.
- Volume slider, style-matched share-card carousel with PNG download, and silent MP4 export in Full HD or 4K (needs a browser with WebCodecs, such as current Chrome, Edge or Safari).
- Clubs slide, optional Year as a book slide, and the Time Machine slide.

## Troubleshooting

- **Could not reach the server:** check the address, then see the HTTPS table above. In Chrome, open the lock icon, choose Site settings and set Local network access (or Insecure content) to Allow, then reload.
- **No music but slides work:** the audio request is blocked or the server is unreachable. Beat sync turns itself off automatically if CORS blocks audio analysis.
- **Changes not showing after an update:** hard refresh, or bump the `?v=` numbers on the script tags in `index.html`.
- **Playlist button fails:** the Navidrome user needs permission to create playlists.

## Files

- `index.html` markup and styles
- `app.js` data loading, slides, playback and the home flow
- `fx.js` background effects library
- `cards.js` share cards
- `video.js` MP4 export
- `ui.js` top list panel, volume and cover-art colors
- `stories.js` clubs, year as a book, time machine and playlist
- Home-screen install files (manifest, icon, service worker)
