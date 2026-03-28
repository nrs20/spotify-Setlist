import type { NextApiRequest, NextApiResponse } from 'next'

const scopes = [
  'playlist-modify-public',
  'playlist-modify-private',
  'user-read-private'
].join(' ')

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const redirectUri = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/callback`

  const params = new URLSearchParams({
    client_id: clientId || '',
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: scopes
  })

  res.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`)
}
