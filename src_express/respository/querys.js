const pool = require("../Provideers/neon_db");


async function chat_cliente_verificar(id_chat) {
  const sql = `
    SELECT 
      EXISTS(
        SELECT 1 FROM cliente 
        WHERE id_chat_tele = $1
      ) as "existe",
      (
        SELECT id_cliente FROM cliente 
        WHERE id_chat_tele = $1
      ) as "id_cliente"
  `;

  try {
    const { rows: [resultado] } = await pool.query(sql, [id_chat]);
    console.log(resultado); // ✅ debe ir antes del return
    return resultado;

  } catch (error) {
    console.log("Error en la consulta:", error.message); // ✅ muestra el error real
    return error;
  }
}
async  function chat_conversacion_activa_boot(id_chat_tegram,id_bot){
const sql = `
  SELECT 
    EXISTS(
      SELECT 1 FROM conversacion c
      INNER JOIN cliente cl  ON cl.id_cliente = c.id_cliente 
      INNER JOIN canales_conversacion cc ON c.id_conversacion=cc.id_conversacion
      INNER JOIN agencia_canales ac  ON ac.id_canal=cc.id_coount
      WHERE cl.id_chat_tele = $1 AND c.estado = TRUE AND  ac.id_canal=$2
    ) AS "existe",
    c.id_conversacion,
    c.fecha_cierre,
    c.fecha_ultima_actividad
  FROM conversacion c
  INNER JOIN cliente cl ON cl.id_cliente = c.id_cliente
  INNER JOIN canales_conversacion cc ON c.id_conversacion=cc.id_conversacion
  WHERE cl.id_chat_tele = $1 
    AND c.estado = TRUE AND  cc.id_conversacion=c.id_conversacion
  LIMIT 1
`;

     try{        
        const { rows: [resultado] } = await pool.query(sql, [id_chat_tegram,id_bot]);
        console.log("resutado:"+resultado)
     if (resultado) { 
    // Aquí ya puedes acceder a resultado.id_conversacion
    console.log("ID Encontrado:", resultado.id_conversacion);
    return resultado
} else {
    console.log("No se encontró ninguna conversación activa.");
    return false
}
      
}
    catch(error){
        console.log("error en la consulta")
        return error
    }
}

async function  boot_activo_conversacion(token){
    const sql=`SELECT EXISTS (
  -- 3. ¿Existe alguna conversación con esos IDs que esté abierta (true)?
  SELECT 1 
  FROM conversacion 
  WHERE estado = true 
  AND id_conversacion IN (
    
    -- 2. Buscamos los IDs de conversación vinculados a ese canal
    SELECT id_conversacion 
    FROM canales_conversacion 
    WHERE id_coount = (
      
      -- 1. Buscamos el ID del canal que tiene tu API_TOKEN
      SELECT id_canal 
      FROM agencia_canales 
      WHERE api_token = $1
      LIMIT 1
    )
  )
) AS resultado;`

  try{        
        const { rows: [resultado] } = await pool.query(sql, [token]);
          console.log(resultado);
        return resultado.resultado;
}
    catch(error){
        console.log("error en la consulta")
        return error;
    }

     
}


async  function  get_id_count(token){
    console.log(token)
const sql = `
SELECT id_canal FROM agencia_canales WHERE  api_token=$1
`;

     try{        
        const { rows: [resultado] } = await pool.query(sql, [token]);
        console.log("este es get de in_canal")
          console.log(resultado);
        return resultado;
}
    catch(error){
        console.log("error en la consulta")
        return error;
    }
}



module.exports={boot_activo_conversacion,chat_cliente_verificar,chat_conversacion_activa_boot,get_id_count};