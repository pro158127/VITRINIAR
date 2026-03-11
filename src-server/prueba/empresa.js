const express=require('express')
const router =express.Router({mergeParams:true})

const verification=(req,res,next)=>{
    console.log("verification ...")
    next()
}

router.use(verification)

router.get('/:empresa_ID/empleados',(req,res)=>{
    res.send(`empresa ID : ${req.params.empresa_ID}`)
})


module.exports=router
