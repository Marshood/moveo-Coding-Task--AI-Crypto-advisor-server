const express = require('express')
const authenticate = require('../middleware/auth')

const router = express.Router()

 

const FALLBACK_NEWS = [
  {
    title: 'Crypto Market Selloffs: Why Are Bitcoin, ETH, SOL, XRP, ZEC, NEAR Falling Today?',
    url: 'https://coingape.com/crypto-market-selloffs-why-are-bitcoin-eth-sol-xrp-zec-near-falling-today/',
    source: 'CoinGape',
    published_at: '2026-05-27T07:32:56Z',
  },
  {
    title: 'Capital preservation in practice: how major players use high-LTV crypto-backed loans',
    url: 'https://cryptoslate.com/guides/buy-borrow-die-high-ltv-crypto-loans/',
    source: 'CryptoSlate',
    published_at: '2026-05-27T07:30:18Z',
  },
  {
    title: 'Russell 3000 preliminary list features Gemini, Galaxy and Bitmine',
    url: 'https://crypto.news/russell-3000-preliminary-list-features-gemini-galaxy-and-bitmine/',
    source: 'Crypto News',
    published_at: '2026-05-27T06:59:46Z',
  },
  {
    title: 'Crypto PACs spend $9 million in Texas and score wins in both parties',
    url: 'https://www.coindesk.com/policy/2026/05/27/crypto-pacs-spend-usd9-million-in-texas-and-score-wins-in-both-parties',
    source: 'CoinDesk',
    published_at: '2026-05-27T06:12:49Z',
  },
  {
    title: "Crypto Billionaire Justin Sun Promises 'Full Compliance' After Crypto Exchange He Backs Sanctioned",
    url: 'https://www.benzinga.com/crypto/cryptocurrency/26/05/52799113/justin-sun-full-compliance-crypto-exchange-russia-ties',
    source: 'Benzinga',
    published_at: '2026-05-27T06:11:53Z',
  },
  {
    title: 'BitGo tests quantum-safe MPC wallet signing with Silence Labs',
    url: 'https://crypto.news/bitgo-tests-quantum-safe-mpc-wallet-signing-with-silence-labs/',
    source: 'Crypto News',
    published_at: '2026-05-27T06:09:12Z',
  }
 
]

 router.get('/', authenticate, async (_req, res) => {
  try {
    
    const apiKey = process.env.GNEWS_API_KEY
    const url = `https://gnews.io/api/v4/search?q=crypto&lang=en&max=10&apikey=${apiKey}`

    const response = await fetch(url)
    if (!response.ok) throw new Error('GNews error')

    const data = await response.json()
    const news = (data.articles || []).map((item) => ({
      title: item.title,
      url: item.url,
      source: item.source.name,
      published_at: item.publishedAt,
    }))

  
    res.json({ news })
  } catch (err) {
    console.error('News error — using fallback:', err.message)
    res.json({ news: FALLBACK_NEWS })
  }
})

module.exports = router
