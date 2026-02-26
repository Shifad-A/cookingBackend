require('dotenv').config()
const express= require('express')
require('./config/db')
const route=require('./router/routes')
const cors=require('cors')

const cookingServer=express()
cookingServer.use(cors())
cookingServer.use(express.json())
cookingServer.use(route)
const PORT=3000 || process.env.PORT

cookingServer.listen(PORT,()=>{
    console.log("server running on the port"+PORT);
})
cookingServer.get('/',(req,res)=>{
    res.send("welcome to cooking website")
})