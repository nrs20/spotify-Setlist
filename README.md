# Spotify Setlist → Playlist (starter)

Quick scaffold for a Next.js + TypeScript app that uses Spotify OAuth and setlist.fm.

Getting started (Windows / PowerShell):

1. Install Node.js (16+)
2. Copy env file and add credentials:

```powershell
copy .env.local.example .env.local
# edit .env.local and fill values
```

3. Install dependencies and run dev:

```powershell
npm install
npm run dev
```

Routes:
- `/api/auth/login` — redirects to Spotify authorize
- `/api/auth/callback` — exchanges code for tokens (demo JSON response)
- `/api/setlist/fetch?artist=NAME` — queries setlist.fm (requires `SETLIST_API_KEY`)

Next steps: implement secure token storage, Spotify search/matching, playlist creation, and a nicer frontend.
