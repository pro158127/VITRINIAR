
// create expresion for acceso to express objects
const express = require('express')
//assign and varible the instance express()
const app = express()
// estableshment port
const port = 3000
//method get (param req and res)
app.get('/', (req, res) => {
  //res ( using  to give a respond to the get route)
  res.send('Bienvenido  a mi API')
})

app.route('/usuario/:id')
.get((req,res,next)=>{
 const autentification_num=/^\d+$/.test(req.params.id);
 if(autentification_num==true){
  if(req.params.id==2){
   return next()
  }
  console.log("no es el usuario el ID")
  res.send("Erro usuario no se encuentra")
 }
 else{
  res.status(400).send(`Este no es un digito ${400}`)
 }
},(req,res)=>{
  res.send("Bienvenido usuario numero 2")
})
.post((req,res)=>{
  res.send("Usuario creado")
})
.put( (req,res)=>{
  res.send("usuario actualizado")
})
.delete((req,res)=>{
  res.send("Usuario eleminado")
})


app.get('/saludo/:nombre',(req,res)=>{
  res.send(`Hola,${req.params.nombre}`)
})
app.get('/perfil',(req,res,next)=>{
console.log(`HORA DE ENTRADA :${new Date()}`)
next()
})
app.get('/perfil',(req,res)=>{
  res.send("Bievendio a tu perfil")
})

//multilples call back 

app.route('/multiples')
.get((req,res,next)=>{
  console.log("paso 1")
  next()
},(req,res,next)=>{
  console.log("paso 2")
  next()
},(req,res)=>{
  res.send("Proceso finalizado")
}
)

//salto de ruta

app.get('/user/:id',(req,res,next)=>{
  console.log("verificado usuario")
   const autentification_num=/^\d+$/.test(req.params.id);
 if(autentification_num==true){
  if(req.params.id==0){
   return next('route')
  }
  console.log("no es el usuario el ID")
  res.send("Erro usuario no se encuentra")
 }
 else{
  res.status(400).send(`Este no es un digito ${400}`)
 }
})

app.get('/user/:id',(req,res)=>{
  res.send(`producto ${req.params.id}`)
})

//here to method listen tell it that acce to the port 30000 and make an console.log 
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
