const db = require('../conn');
const middleRouter = require('./middleware/middleware')
const packageRouter = require('express').Router()




packageRouter.post('/package',middleRouter, async(req,res)=>{
    const{PackageName,PackageDescription,PackagePrice}=req.body

    try {
        if(!PackageName || !PackageDescription || !PackagePrice){
            return res.status(400).json({error:"all field are required!!!!!"})
        }
        
        const sql= "INSERT INTO `package`(`PackageName`, `PackageDescription`, `PackagePrice`) VALUES (?,?,?)";
        await db.query(sql,[PackageName,PackageDescription,PackagePrice])
        res.status(200).json({message:"package are create success!!!!!"})
    } catch (error) {

        res.status(500).json(error)
        
    }
})


packageRouter.get('/package',middleRouter, async(req,res)=>{
    const[result]= await db.query("SELECT * FROM Package");
    res.status(201).json(result)
})






module.exports= packageRouter;