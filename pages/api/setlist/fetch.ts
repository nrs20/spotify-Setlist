import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const artist = String(req.query.artist || '')
  if (!artist) return res.status(400).json({ error: 'artist required' })

  try {
    const url = `https://api.setlist.fm/rest/1.0/search/artists?artistName=${encodeURIComponent(artist)}`
    const r = await axios.get(url, {
      headers: {
        'x-api-key': process.env.SETLIST_API_KEY || '',
        Accept: 'application/json'
      }
    })
    res.status(200).json(r.data)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}
