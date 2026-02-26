const Download=require('../model/downloadModel')

exports.addDownloadRecipe=async(req,res)=>{
    console.log("inside add download recipe");
    

    const {userId}=req.payload
    const {id}=req.params
    const {name,ingredients,instructions,cuisine,image}=req.body
    // console.log(userId,id,req.body);
    

    try {
        console.log("inside try");
        
        const recipe =await Download.findOne({recipeId:id})
        if(recipe){
            recipe.count++
            await recipe.save()
            res.status(200).json({message:"count incremented",recipe})
        }
        else{
            
            const newRecipe=new Download({recipeId:id,name,ingredients,instructions,cuisine,image,count:1,userId})
            console.log("newRecipe : ",newRecipe);
            
            await newRecipe.save()
            res.status(200).json({message:"Download ",newRecipe})
        }
    } catch (err) {
        res.status(500).json(err)
    }

}

exports.getDownloads=async(req,res)=>{
    const {userId}=req.payload
    try{
        const downloads=await Download.find({userId})
        if(downloads){
            res.status(200).json({message:'Downloaded recipes',downloads})
        }
    }catch (err) {
        res.status(500).json(err)
    }
    
}

exports.getDownloadsCount=async(req,res)=>{
    try{
        const downloads=await Download.find()
        res.status(200).json({message:'Downloaded recipes',downloads})
    }catch (err) {
        res.status(500).json(err)
    }
    
}