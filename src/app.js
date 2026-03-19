const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')

//middlewares
app.use(express.json())
app.use(cookieParser())

//imports
const authRoutes = require('./routes/auth.route')
const musicRoutes = require('./routes/music.route')

//api
app.use('/api/auth', authRoutes)
app.use('/api/music', musicRoutes)


module.exports = app