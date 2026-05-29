const middleRouter = (req, res, next)=>{
    if(!req.session.users){
        return res.status(401).json({error:"don't have account , please login"})
    }
    next()
}

module.exports=middleRouter;