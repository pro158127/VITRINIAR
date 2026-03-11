const express=require('express')
const router=express.Router()
const timelog=(req,res,next)=>{
     console.log('Time: ', Date.now())
  next()
}
router.use(timelog)


router.get('/',(req,res)=>{
  res.send("listado de clientes")
})
router.get('/detalles',(req,res)=>{
  res.send("detalles de los clinetes")
})
module.exports=router
