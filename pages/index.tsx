import { useState } from 'react'

export default function Home() {
  const [artist, setArtist] = useState('')
  const [results, setResults] = useState<any>(null)

  async function searchSetlist(e: any) {
    e.preventDefault()
    const res = await fetch(`/api/setlist/fetch?artist=${encodeURIComponent(artist)}`)
    const data = await res.json()
    setResults(data)
  }

  return (
    <main style={{padding: 24}}>
      <h1>Spotify Setlist → Playlist</h1>
      <p>
        <a href="/api/auth/login">Sign in with Spotify</a>
      </p>

      <form onSubmit={searchSetlist} style={{marginTop:20}}>
        <input value={artist} onChange={e=>setArtist(e.target.value)} placeholder="Artist name"/>
        <button type="submit">Search setlist.fm</button>
      </form>

      <pre style={{whiteSpace:'pre-wrap', marginTop:20}}>{JSON.stringify(results, null, 2)}</pre>
    </main>
  )
}
