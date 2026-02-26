const mongoose=require('mongoose')

mongoose.connect(process.env.connectionString).then((res)=>{
    console.log("mongoDB connected");
})
.catch(err=>{
    console.log("mongoDB connection error");
    
})