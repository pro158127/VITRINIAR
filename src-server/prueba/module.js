const clientes=require('./clientes')
const empresa=require('./empresa')
const express=require('express')

const app=express()
const port=2000

app.use('/clentes',clientes)

app.use('/empresas',empresa)

app.listen(port,()=>{
      console.log(`Example app listening on port ${port}`)
})