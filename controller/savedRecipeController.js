const savedRecipe=require('../model/savedModel')

exports.addSavedRecipe=async(req,res)=>{
    console.log("Inside saved");
    try {
        const {id}=req.params
        const {userId}=req.payload
        const {name,image}=req.body

        const existingRecipe=await savedRecipe.findOne({recipeId:id})
        console.log(existingRecipe);
        
        if(existingRecipe){
            res.status(401).json({message:"Already saved"})
        }
        else{
            const newRecipe=new savedRecipe({
                recipeId:id,
                name,
                image,
                userId
            })
            await newRecipe.save()
            res.status(200).json({message:"Add to Collection",newRecipe})
        }

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getSavedRecipe=async(req,res)=>{
    try {
        const {userId}=req.payload

        const savedRecipies=await savedRecipe.find({userId})
        res.status(200).json(savedRecipies)
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.deleteSavedRecipe=async (req,res)=>{
    try {
        const {id}=req.params

        const newSavedRecipe=await savedRecipe.findByIdAndDelete({_id:id})
        res.status(200).json("Recipe deleted succesfully")

    } catch (error) {
        res.status(500).json(error)
    }


}