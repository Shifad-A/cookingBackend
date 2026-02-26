const Testimony=require('../model/testimonyModel')

exports.addTestimony=async(req,res)=>{
        const {userId}=req.payload
        const {username,email,proffession,message}=req.body
        console.log(username,email,proffession,message);
        
        try {
            const existingTestimony=await Testimony.findOne({email})
            console.log(existingTestimony);
            
            if(existingTestimony){
                res.status(401).json({message:"cannot add twise"})
            }else{
                const newTestimony =new Testimony({
                    username,
                    email,
                    proffession,
                    message
                })
                await newTestimony.save()
                res.status(200).json({message:"sended successfully",newTestimony})
            }
        } catch (error) {
            res.status(500).json(error)
        }
}
exports.getTestimony=async(req,res)=>{
    try{
        const testimony=await Testimony.find()
        res.status(200).json(testimony)

    }catch (error) {
            res.status(500).json(error)
    }
}
exports.updateTestimony=async(req,res)=>{
    const {id}=req.params
    const {status}=req.query
    console.log(req.query);
    
    try {
        const updatedData=await Testimony.findByIdAndUpdate(id,{status},{new:true})
        res.status(200).json({message:"updated",updatedData})
        
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAcceptedTestimony=async(req,res)=>{
    try {
        const acceptedTestimony=await Testimony.find({status:'accepted'})
        res.status(200).json({message:"fetched successfully",acceptedTestimony})
        
    } catch (error) {
        res.status(500).json(error)
    }
}