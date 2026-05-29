const db = require('../conn');
const middleRouter = require('./middleware/middleware');

const serviceRouter = require('express').Router()



serviceRouter.post('/servicePackage',async(req,res)=>{
    const{ServiceDate,PlateNumber,PackageNumber}=req.body
    try {
        if(!ServiceDate || !PlateNumber || !PackageNumber){
              return res.status(500).json({error:"all field are required!!!!!"})
        }

        const sql ="INSERT INTO `servicepackage`( `ServiceDate`, `PlateNumber`, `PackageNumber`) VALUES(?,?,?)";
        await db.query(sql, [ServiceDate,PlateNumber,PackageNumber])
        res.status(200).json({message:"service package are create success!!!"})
    } catch (error) {
        res.status(500).json(error)
        
    }
})

serviceRouter.get('/servicePackage', async(req,res)=>{
    const [result]= await db.query("SELECT * FROM servicepackage")
    res.status(201).json(result)
})


serviceRouter.put('/servicePackage/:id', async(req,res)=>{
    const {id}=req.params
     const{ServiceDate,PlateNumber,PackageNumber}=req.body
     try {
          if(!ServiceDate || !PlateNumber || !PackageNumber){
              return res.status(500).json({error:"all field are required!!!!!"})
        }
        const sql = "UPDATE `servicepackage` SET `ServiceDate`=?,`PlateNumber`=?,`PackageNumber`=? WHERE RecordNumber=?";
        await db.query(sql, [ServiceDate,PlateNumber,PackageNumber, id])

        res.status(201).json({message:"servicePackage are updated!!!!!!"})
     } catch (error) {
        res.status(500).json(error)
        
     }
})

serviceRouter.delete('/servicePackage/:id',middleRouter, async(req,res)=>{
    const {id} = req.params
    const sql ="DELETE FROM servicepackage WHERE RecordNumber=?"
    await db.query(sql,[id])
    res.status(201).json({message:"servicePackage are deleted!!!!!!!!"})
})

module.exports=serviceRouter;