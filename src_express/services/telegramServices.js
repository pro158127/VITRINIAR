const { Convenience } = require("telegraf/types");
const { crear,actualizar,borrar } = require("../respository/metodos");
const { chat_cliente_verificar,chat_conversacion_activa_boot } = require("../respository/querys");
const cron = require('node-cron');
const { establecer_scena} = require('../Provideers/Telegram');





async function validar_conversacion(validacion_2,ahora,validacion,id_canal) {
    console.log("que pasoso")
    console.log(validacion_2)
    try{
     if(validacion_2?.existe==false){
            //crear conversaicon
            console.log("entroooo")
            console.log(validacion_2)
       
        const fecha_cierre = new Date(ahora.getTime() + 30 * 60 * 1000);
         const new_converacion= await crear('conversacion',{prioridad:'alta',fecha_ultima_actividad:ahora,fecha_cierre:fecha_cierre,id_cliente:validacion?.id_cliente,fecha_inicio:ahora})
           console.log("se creo la conversacion")
           console.log(new_converacion)
           console.log("establecer conversacion")
           
           await crear('canales_conversacion',{id_conversacion:new_converacion?.id_conversacion,id_coount:id_canal})
        }
        else{
            //actuilizar fecha de ultima actividad
            console.log("se actualizo")
            await actualizar('conversacion','id_conversacion',validacion_2.id_conversacion,{fecha_ultima_actividad:ahora})
        }
        //establecer conexion
    }
    catch(error){
        console.log(error)
    }
    
}

async function verificar_clientes (chat_id,id_canal,bot) {

    const validacion= await chat_cliente_verificar(chat_id);
    const validacion_2=await chat_conversacion_activa_boot(chat_id,id_canal)
    const ahora = new Date();
    console.log("miraaa")
    console.log(validacion);
    if(validacion?.existe){
        console.log("entro en validar conversacion  pero si hay cliente")
        await validar_conversacion(validacion_2,ahora,validacion,id_canal);
        return true;
    }
    else{
return "ee";
    }

}


async function inactvidad_terminacion(token) {

}




module.exports={verificar_clientes}