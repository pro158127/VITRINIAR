const { obtener_boot, boots_activos } = require('../Provideers/Telegram');
const { verificar_clientes } = require('../services/telegramServices');
const { get_id_count } = require('../respository/querys');
const { establecer_scena,crearEscenaIngreso} = require('../Provideers/Telegram');


 async function Intial(req,bot,ctx) {
     console.log("===== UPDATE RECIBIDO =====");
  console.log(JSON.stringify(req.body, null, 2)); // ver todo lo que llega
    // ✅ Si no existe el bot, crearlo UNA sola vez con todo configurado

    // ✅ Obtener canal
    const id_canal = await get_id_count(req.params.token);
    console.log("csdfdsfdsfsd"+ id_canal)

    // ✅ Verificar cliente
    console.log(req?.body?.message?.from?.id+"AQUI")
      const verificacion= await verificar_clientes(ctx.chat?.id || ctx.from?.id, id_canal?.id_canal, bot);
      console.log("verificarDDDD"+verificacion)
    console.log("continua")
    // ✅ Procesar el update al final

    return verificacion
};








const reception = async (req, res) => {
  try {
    res.sendStatus(200); // ✅ siempre primero

      if (!boots_activos[req?.params?.token]) {
     console.log("Creando nueva instancia del bot...");
     
     await obtener_boot(req?.params?.token);
     

    }


    const bot = boots_activos[req?.params?.token];
        const array_wizard=Array();
        array_wizard.push(crearEscenaIngreso)
        console.log(array_wizard)
        await establecer_scena(bot,array_wizard); 
   console.log("PASO POR AQI")

     if (!bot) {
      console.log("No se pudo crear el bot");
      return;
    }


await bot.on('message', async (ctx) => {

      const verificacion = await Intial(req,bot,ctx)
  console.log("aquii chat id" + ctx?.chat?.id)

console.log(verificacion)

  if(verificacion=="ee"){


    console.log("¿Existe ctx.scene?:", !!ctx.scene);
     await ctx.scene.enter('FIRST_CONTACT');
     
  console.log("ID de la escena actual:", ctx.scene.current?.id);
  }
else{
  await ctx.reply("hola")
}


});



    await bot.handleUpdate(req.body);



  } catch (error) {
    console.error("Error en reception:", error);
  }
};

module.exports = { reception };