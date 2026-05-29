const db = require('../conn')
const middleRouter = require('./middleware/middleware')

const paymentRouter = require('express').Router()



paymentRouter.post('/payment',middleRouter, async(req,res)=>{
    const{AmountPaid,PaymentDate,RecordNumber}=req.body

    try {
        
        if(!AmountPaid || !PaymentDate || !RecordNumber){
            return res.status(400).json({error:"all field are required"})
        }
        const sql ="INSERT INTO `payment`( `AmountPaid`, `PaymentDate`, `RecordNumber`) VALUES (?,?,?)";
        await db.query(sql, [AmountPaid,PaymentDate,RecordNumber])

        res.status(200).json({message:"payment are created success!!"})
    } catch (error) {
        res.status(500).json(error)
        
    }
})

paymentRouter.get('/payment',middleRouter, async(req,res)=>{
    const [result]= await db.query("SELECT * FROM payment");
    res.status(201).json(result)
})





module.exports=paymentRouter
