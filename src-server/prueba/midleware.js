const express=require('express')
const app=express()

// middleware global (Incializacion en cada petencion a la ruta)
 const log_method=(req,res,next)=>{
    console.log(`Esta es la hora que aparece ${Date.now()}`)
    console.log(`${req.method}`)
    next()
}

const login=
app.use(log_method)

app.get('/test',(req,res)=>{
    res.send("Ok")
})
// ruta montada 







app.listen(2000,(req,res)=>{
    console.log("se inicializo el servidor")
})