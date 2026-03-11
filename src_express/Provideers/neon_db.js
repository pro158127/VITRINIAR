const { Pool } = require('@neondatabase/serverless');

// ❌ Quita esto — ya no es necesario si server.js lo carga primero
// require('dotenv').config(...)

const pool = new Pool({ connectionString: process.env.NEON_DB });
module.exports = pool;


module.exports=pool;

