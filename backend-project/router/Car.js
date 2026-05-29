const db = require('../conn');
const middleRouter = require('./middleware/middleware')

const carRouter = require('express').Router()



carRouter.post('/car',middleRouter,async(req,res)=>{
    const{CarType,CarSize,DriverName,PhoneNumber}=req.body

    try {
        if(	!CarType || !CarSize || !DriverName || !PhoneNumber){
            return res.status(400).json({error:"all field are required!!!"})
        }
        const sql ="INSERT INTO `car`(`CarType`, `CarSize`, `DriverName`, `PhoneNumber`) VALUES (?,?,?,?)";
        await db.query(sql, [CarType,CarSize,DriverName,PhoneNumber])
        res.status(200).json({message:"car are create success!!!!!!!"})
    } catch (error) {

        res.status(500).json(error)
        
    }
})

carRouter.get('/car',middleRouter, async (req,res)=>{
    const [result]= await db.query("SELECT * FROM Car")
    res.status(201).json(result)
})





module.exports=carRouter;