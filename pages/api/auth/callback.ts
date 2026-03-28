import type { NextApiRequest, NextApiResponse } from 'next'
import SpotifyWebApi from 'spotify-web-api-node'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const code = req.query.code as string
  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/callback`
  })

  try {
    const data = await spotifyApi.authorizationCodeGrant(code)
    // For demo: return tokens (in production store securely, set cookies)
    res.status(200).json({
      accessToken: data.body['access_token'],
      refreshToken: data.body['refresh_token'],
      expiresIn: data.body['expires_in']
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}
