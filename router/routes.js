const express=require('express')

const recipeController=require('../controller/recipeController')
const userController=require('../controller/userController')
const savedRecipeController=require('../controller/savedRecipeController')
const downloadController=require('../controller/downloadController')
const testimonyController=require('../controller/testimonyController')
const jwtMiddleware=require('../middleware/jwtMiddleware')

const route=express.Router()

route.get('/api/allrecipe',recipeController.getRecipes)
route.post('/api/register',userController.userRegister)
route.post('/api/login',userController.userLogin)
route.get('/api/viewRecipe/:id',jwtMiddleware,recipeController.viewRecipe)
route.get('/api/relatedRecipe',jwtMiddleware,recipeController.getRelatedRecipe)
route.post('/api/savedRecipe/:id',jwtMiddleware,savedRecipeController.addSavedRecipe)
route.get('/api/get/savedRecipe',jwtMiddleware,savedRecipeController.getSavedRecipe)
route.delete('/api/delete/recipe/:id',jwtMiddleware,savedRecipeController.deleteSavedRecipe)
route.post('/api/addDownload/:id',jwtMiddleware,downloadController.addDownloadRecipe)
route.get('/api/get/downloads',jwtMiddleware,downloadController.getDownloads)
route.get('/api/get-users',userController.getAllUsers)
route.get('/api/get/downloads-count',downloadController.getDownloadsCount)
route.post('/api/add-testimony',jwtMiddleware,testimonyController.addTestimony)
route.get('/api/get-testimony',testimonyController.getTestimony)
route.put('/api/update-testimony/:id',testimonyController.updateTestimony)
route.get('/api/accepted-testimony',testimonyController.getAcceptedTestimony)
route.post('/api/addRecipe',recipeController.addRecipe)
route.put('/api/updateRecipe/:id',recipeController.updateRecipe)
route.delete('/api/deleteRecipe/:id',recipeController.deleteRecipe)




module.exports=route