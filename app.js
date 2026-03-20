const express = require('express')
const dotenv = require('dotenv')
const morgan = require('morgan')
const connectDb = require('./db/connect')
const productRouter = require('./routers/router')


dotenv.config()
const app = express()


app.use(morgan('tiny'))
app.use('/api/products',productRouter)

app.listen(8000,async ()=>{
    try {
        await connectDb()
        console.log('Server is running @8000')
    } catch (error) {
        console.log(error)   
    }  
})