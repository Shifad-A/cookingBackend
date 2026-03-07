const Recipes=require('../model/recipeModel')

exports.getRecipes=async(req,res)=>{
    try {
        const recipe=await Recipes.find()
        res.status(200).json({message:"success",recipe})
        
    } catch (error) {
        res.status(500).json(error)

    }

}

exports.viewRecipe=async(req,res)=>{
    try {
        const {id}=req.params

        const recipe=await Recipes.findById({_id:id})
        res.status(200).json(recipe)
        
    } catch (error) {
        req.status(500).json(error)
    }
}

exports.getRelatedRecipe=async(req,res)=>{
    const cuisine=req.query.cuisine

    try {
        const relatedRecipe=await Recipes.find({cuisine})
        res.status(200).json(relatedRecipe)
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.addRecipe=async(req,res)=>{
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try {
        const existingRecipe=await Recipes.findOne({name})
        console.log(existingRecipe);
        
        if(existingRecipe){
            res.status(400).json("recipe already exist ")
        }else{
            const newRecipe= new Recipes({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType})
            await newRecipe.save()
            res.status(200).json({message:"Recipe added successfully",newRecipe})
        }
        
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.updateRecipe=async(req,res)=>{
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    const {id}=req.params
    try {
        const updatedRecipe=await Recipes.findOneAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
        res.status(200).json({message:"Updated successfully", updatedRecipe})
        
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.deleteRecipe=async(req,res)=>{
    const {id}=req.params
    try{
        await Recipes.findByIdAndDelete({_id:id})
        res.status(200).json({message:"Deleted Successfully"})

    }catch(err){
        res.status(500).json(err)
    }
}