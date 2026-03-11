// #1

const express=require('express')
const app=express()
const fs=require('node:fs')


app.get('/error-sync',(req,res)=>{
    throw new Error("error sicronico");
})

app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).send("algo salio mal error 500");
})



// resivir a y b si b== 0 lanzar un lanzar un error


app.get('/divide',(req,res)=>{
    const {a,b}=req.query //consulta en la req de a y b hace un consulta
    if(parseInt(b)==0){
        throw new Error("Algo sali mal error",{cause:'Valor invalido en varible b'})    
    }
    else{
        const divison=parseInt(a)/parseInt(b)
        console.log(divison)
        res.json({division:divison})
    }
})

app.get('/',(req,res,next)=>{
    const documento=fs.readFile('txt.txt',(err,data)=>{
        console.log(err)
        if(err){
            next(err)
        }
        else{
            res.send(data.buffer)
        console.log("si se abrio el archivo")}
    })
})




app.listen(2000,(req,res)=>{
    console.log("entro ")
})
