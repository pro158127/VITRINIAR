const pool = require("../Provideers/neon_db");


const db = {
    // 🟢 CREAR: Inserta una fila en cualquier tabla
    async crear(tabla, datos) {
        const columnas = Object.keys(datos).join(', ');
        const valores = Object.values(datos);
        const placeholders = valores.map((_, i) => `$${i + 1}`).join(', ');

        const sql = `INSERT INTO ${tabla} (${columnas}) VALUES (${placeholders}) RETURNING *`;
        const res = await pool.query(sql, valores);
        return res.rows[0];
    },

    // 🟡 SET (Actualizar): Cambia valores de una fila por su ID
    async actualizar(tabla, nombreColumnaId, id, nuevosDatos) {
        const sets = Object.keys(nuevosDatos)
            .map((col, i) => `${col} = $${i + 2}`)
            .join(', ');
        const valores = [id, ...Object.values(nuevosDatos)];

        const sql = `UPDATE ${tabla} SET ${sets} WHERE ${nombreColumnaId} = $1 RETURNING *`;
        const res = await pool.query(sql, valores);
        return res.rows[0];
    },

    // 🔴 DELETE: Borra una fila
    async borrar(tabla, nombreColumnaId, id) {
        const sql = `DELETE FROM ${tabla} WHERE ${nombreColumnaId} = $1 RETURNING *`;
        const res = await pool.query(sql, [id]);
        return res.rows[0];
    }


    
};

module.exports = db;