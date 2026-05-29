const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/user')
const newsRoutes = require('./routes/news')
const coingeckoRoutes = require('./routes/coingecko')

const app = express()
const PORT = process.env.PORT || 3001

 app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}))
app.use(express.json())

 app.use('/auth', authRoutes)
app.use('/user', userRoutes)
app.use('/news', newsRoutes)
app.use('/coingecko', coingeckoRoutes)
 

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
