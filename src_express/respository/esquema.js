const pool = require("../Provideers/neon_db");


const obtener_esquema = async () => {
  // Obtiene todas las tablas y columnas
  const { rows } = await pool.query(`
    SELECT 
      table_name,
      column_name,
      data_type,
      is_nullable
    FROM information_schema.columns
    WHERE table_schema = 'public'
    ORDER BY table_name, ordinal_position
  `);

  // Obtiene las relaciones (foreign keys)
  const { rows: relaciones } = await pool.query(`
    SELECT
      tc.table_name,
      kcu.column_name,
      ccu.table_name AS tabla_referenciada,
      ccu.column_name AS columna_referenciada
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
      ON tc.constraint_name = kcu.constraint_name
    JOIN information_schema.constraint_column_usage ccu
      ON ccu.constraint_name = tc.constraint_name
    WHERE tc.constraint_type = 'FOREIGN KEY'
  `);

  console.log(rows)
  console.log(relaciones)
  return { columnas: rows, relaciones };
};
obtener_esquema()

module.exports={obtener_esquema}