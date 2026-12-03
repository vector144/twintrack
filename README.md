# Twintrack: find your Spotify Wrapped Audio Twin

Your Wrapped **Audio Twin** card describes a real person. Post what your card says plus your own details; when your twin posts theirs, the two cards line up.

- **Two-way matching**: your card is checked against them *and* their card against you. Age may be a year off; place matches on city, then country.
- **Private by design**: no public list of cards. Optional socials (Instagram, Snapchat, X, TikTok, Spotify, Discord) are only revealed to matches at 80%+. No email or phone collected.
- **No accounts**: posting returns a private token (kept in the browser, plus a private link for other devices) to edit or remove the card.
- **Fast at scale**: candidate lookups use MongoDB indexes on city and (sign, age), then score in memory.
- **Abuse limits**: per-IP rate limits stored in MongoDB (TTL-expired).
- **Coming back**: a welcome-back banner shows the match count; a private link restores the card on any device.

Stack: Next.js 16 (App Router) + TypeScript + MongoDB. Fan-made, not affiliated with Spotify.

## Run locally

```bash
cp .env.example .env.local   # add MONGODB_URI
npm install
npm run dev
```

## Deploy (Netlify or Vercel)

Set these environment variables, then deploy (Netlify auto-detects Next.js):

| Variable | Required | Notes |
| --- | --- | --- |
| `MONGODB_URI` | yes | MongoDB Atlas connection string. In Atlas > Network Access, allow `0.0.0.0/0` (serverless IPs change). |
| `MONGODB_DB` | no | Defaults to `twintrack`. |
| `APP_URL` | no | Public URL, used in metadata, sitemap and share links. |

Indexes are created automatically on first request.

## API

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/api/entries` | none (5/hour/IP) | Post a card; returns `token`, entry, matches |
| GET | `/api/entries` | `Bearer <token>` | Your card + matches |
| PATCH | `/api/entries` | `Bearer <token>` | Update your card |
| DELETE | `/api/entries` | `Bearer <token>` | Remove your card |
| GET | `/api/stats` | none | Card count (cached 60s) |

## Tests

```bash
npm test        # matching logic
npm run typecheck
```

## Roadmap

- Read the card from a screenshot in the browser (Tesseract.js OCR, no server cost).
