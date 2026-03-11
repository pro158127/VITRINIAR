const { Telegraf } = require('telegraf');
const { Scenes,  Markup,session,Composer } = require('telegraf');
const { crear } = require('../respository/metodos');
const{pipeline}=require('/Agente de Tour/node_modules/@huggingface/transformers')

const boots_activos={};
const boot_wizzard={};

async function on_finih(respuesta,ctx) {
    if(respuesta?.tratamiento=='no'){
        console.log("no permirio el tratamiento de datos no se crea la sesion ")
        await ctx.reply("Lo sentimos mucho no podemos ofrecerte nuestro servicios,espero entienas nuestras politicas de uso de la plataforma")
    }
    else{
        const extractor = await pipeline('feature-extraction', 'Xenova/gte-small');
        try{
        console.log("crear cleinte")

        const new_cliente={
            nombre:respuesta.nombre,
            email:respuesta.correo,
            ciudad:respuesta.ciudad,
            pais:respuesta.pais,
            fecha_registro:new Date(),
            id_chat_tele:ctx.chat?.id || ctx.from?.id
        };
        console.log(new_cliente)
     const embending_client = await extractor(new_cliente, { pooling: 'mean', normalize: true });
     console.log("TYPE:", typeof embending_client);
console.log("KEYS:", Object.keys(embending_client));
console.log("FULL:", embending_client);

    const vectorArray = embending_client.tolist()[0]; // [0] because shape is [1, 384]
    const embending_perfil = `[${vectorArray.join(",")}]`;

new_cliente['embending_perfil'] = embending_perfil;
        console.log(new_cliente)
        await crear('cliente',new_cliente);
          await ctx.reply(
    `✅ Formulario Completo:\n\n` +
    `👤 Nombre: ${respuesta.nombre}\n` +
    `📧 Correo: ${respuesta.correo}\n` +
    `🌍 País: ${respuesta.pais}\n` +
    `🏙️ Ciudad: ${respuesta.ciudad}\n` +
    `💊 Tratamiento: ${respuesta.tratamiento}`
  );
  await ctx.reply(`🎉 Bienvenido ${respuesta.nombre} a la familia Vitriniar!`);
  return ctx.scene.leave();
}

catch(error){
    console.log(error)
}
    }
}




const create_boot = async (req,res) => {
    try{
 const token=req.params.token;
    let bot = new Telegraf(token);
    const webhookUrl = `https://unrefutable-dori-hymeneally.ngrok-free.dev/telegram/webhook/${token}`;

    await bot.telegram.setWebhook(webhookUrl, {
  allowed_updates: [
    'message',           // mensajes de texto
    'callback_query',    // clicks en botones inline
    'inline_query',      // modo inline
 
  ]
});
   
    return res.send("se establecio la conexion con exito");
    }
    catch(error){
        console.log("fallo algo revisa : "+error);
    }
   
};

const obtener_boot=(token)=>{

        const bot = new Telegraf(token);
        boots_activos[token]=bot;

        bot.use(session({
    getSessionKey: (ctx) => {
      const chatId = ctx.chat?.id || ctx.from?.id;
      console.log("mirrraaa2")
      console.log("fsdfdsffssdf")
      console.log(chatId)
      return `${chatId}`;
    }
  }));



      return bot;
};

const eleminar_bot=(token)=>{

    delete boots_activos[token]
}

//FORMULARIO





const crearEscenaIngreso = new Scenes.WizardScene(
  'FIRST_CONTACT',

  // Paso 1
  async (ctx) => {
    await ctx.reply('Bienvenido a Vitriniar. ¿Cuál es tu nombre?', Markup.forceReply());
    return ctx.wizard.next();
  },

  // Paso 2
  async (ctx) => {
    ctx.wizard.state.nombre = ctx.message.text;
    await ctx.reply(`Mucho gusto ${ctx.wizard.state.nombre}.`);
    await ctx.reply('Digite su correo electrónico:', Markup.forceReply());
    return ctx.wizard.next();
  },

  // Paso 3
  async (ctx) => {
    ctx.wizard.state.correo = ctx.message.text;
    await ctx.reply('¿Cuál es tu ciudad de residencia?', Markup.forceReply());
    return ctx.wizard.next();
  },

  // Paso 4
  async (ctx) => {
    ctx.wizard.state.ciudad = ctx.message.text;
    await ctx.reply('¿Cuál es tu país de residencia?', Markup.forceReply());
    return ctx.wizard.next();
  },

  // Paso 5 — muestra botones
  async (ctx) => {
    ctx.wizard.state.pais = ctx.message.text;
    await ctx.reply(
      `¿Permite el tratamiento de estos datos?`,
      Markup.inlineKeyboard([
        Markup.button.callback('✅ SI','si'),
        Markup.button.callback('❌ NO','no')
      ])
    );
    return ctx.wizard.next();
  },

  // Paso 6 — placeholder para cuando llega texto en vez de botón
  async (ctx) => {
    if (ctx.message) {
      await ctx.reply('Por favor selecciona una opción con los botones.');
    }
  }
  



);



async function establecer_scena(boot, lista_escenas) {
    const token = boot?.token;
    if (!token) return false;

    // 1. Inicializar el registro del bot si no existe
    if (!boot_wizzard[token]) {
        boot_wizzard[token] = [];
    }

    // 2. Filtrar solo las escenas que NO han sido registradas aún
    const escenasNuevas = lista_escenas.filter(
        (wizard) => !boot_wizzard[token].includes(wizard?.id)
    );

    if (escenasNuevas.length === 0) {
        console.log("Todas las escenas ya estaban registradas para este bot.");
        return true;
    }

    // 3. ¡IMPORTANTE! El Stage debe recibir el ARRAY de escenas completo
    // No crees un stage por cada una, crea uno para todas las nuevas.
    const stage = new Scenes.Stage(escenasNuevas);
    console.log(stage+"STAGE")
    // 4. Registrar los middlewares fundamentales
    // Nota: session() es obligatorio para que las escenas funcionen
    boot.use(stage.middleware());

    // 5. Actualizar nuestro diccionario de control
    for (const wizard of escenasNuevas) {
        boot_wizzard[token].push(wizard.id);
        console.log(`✅ Escena registrada e inyectada: ${wizard.id}`);
    }

    console.log("🚀 Todas las nuevas escenas han sido establecidas.");
    return true;
}







// ✅ FUERA del WizardScene — registrar callback_query
crearEscenaIngreso.on('callback_query', async (ctx) => {
  
  console.log("🔔 callback:", ctx.callbackQuery?.data);

  await ctx.answerCbQuery();
  ctx.wizard.state.tratamiento = ctx.callbackQuery.data;
  const respuesta = ctx.wizard.state;

  await ctx.editMessageReplyMarkup({ inline_keyboard: [] });
  await on_finih(respuesta,ctx);

});




    


module.exports={create_boot,obtener_boot,crearEscenaIngreso,boots_activos,establecer_scena};
