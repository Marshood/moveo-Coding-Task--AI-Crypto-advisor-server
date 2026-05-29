const express = require('express')
const authenticate = require('../middleware/auth')

const router = express.Router()

const DEFAULT_IDS = 'bitcoin,ethereum,solana,cardano,dogecoin'

 

 router.get('/top', authenticate, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 50
    const apiKey = process.env.COINGECKO_API_KEY
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=${page}&sparkline=false${apiKey ? `&x_cg_demo_api_key=${apiKey}` : ''}`

    const response = await fetch(url)
    if (!response.ok) throw new Error('CoinGecko top error')

    const data = await response.json()
    const coins = data.map(c => ({ id: c.id, name: c.name, symbol: c.symbol }))

    res.json({ coins, hasMore: coins.length === limit })
  } catch (err) {
    console.error('Top coins error:', err)
    res.status(500).json({ error: 'Failed to fetch top coins' })
  }
})

 router.get('/search', authenticate, async (req, res) => {
  try {
    const q = req.query.q
    if (!q || q.length < 1) return res.json({ coins: [] })

    const apiKey = process.env.COINGECKO_API_KEY
    const url = `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(q)}${apiKey ? `&x_cg_demo_api_key=${apiKey}` : ''}`

    const response = await fetch(url)
    if (!response.ok) throw new Error('CoinGecko search error')

    const data = await response.json()
    const coins = (data.coins || []).slice(0, 20).map(c => ({
      id: c.id,
      name: c.name,
      symbol: c.symbol,
    }))

    res.json({ coins })
  } catch (err) {
    console.error('Search error:', err)
    res.status(500).json({ error: 'Failed to search coins' })
  }
})

 router.get('/prices', authenticate, async (req, res) => {
  try {
    const ids = req.query.ids || DEFAULT_IDS
    const apiKey = process.env.COINGECKO_API_KEY
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=50&page=1&sparkline=false${apiKey ? `&x_cg_demo_api_key=${apiKey}` : ''}`

    const response = await fetch(url)
    if (!response.ok) throw new Error('CoinGecko prices error')

    const data = await response.json()
    res.json({ coins: data })
  } catch (err) {
    console.error('Prices error:', err)
    res.status(500).json({ error: 'Failed to fetch prices' })
  }
})

module.exports = router
