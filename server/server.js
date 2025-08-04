const express = require('express')
const app = express()
const cors = require('cors')
const PORT = 5000

app.use(express.json())
app.use(express.urlencoded())
app.use(cors())

require('./config/db')()

const productRoute = require('./router/product.router')

app.use('/api/book',productRoute)

app.get('/',(req,res)=>{
    res.send("hello all")
})

app.listen(PORT,()=>console.log(`listen port number http://localhost:${PORT}`))