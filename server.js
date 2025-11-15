const express = require('express')
const cors=require('cors')
const mongoose=require('mongoose')
require('dotenv').config()
const app = express()
app.use(cors())
app.use(express.json())
mongoose.connect(process.env.URL)
.then(()=>console.log("Mongodb connected"))
.catch((err)=>console.log(err))
app.use('/api',require('./route/userRoutes'))
const PORT=process.env.PORT||5500
app.listen(PORT,()=>console.log('server running on the port 5500'));