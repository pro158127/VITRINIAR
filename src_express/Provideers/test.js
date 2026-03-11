const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const rutaEsperada = path.join(process.cwd(),'..', '..','.env');

// 1. Verificar si el archivo físicamente existe en esa ruta
if (fs.existsSync(rutaEsperada)) {
    console.log("✅ Archivo encontrado en:", rutaEsperada);
    
    // 2. Intentar cargar el archivo
    const resultado = dotenv.config({ path: rutaEsperada });
    
    if (resultado.error) {
        console.error("❌ Error al procesar el archivo .env:", resultado.error);
    } else {
        console.log("🚀 .env cargado correctamente");
        // 3. Verificar una variable específica (cambia 'TU_VARIABLE' por la tuya)
        console.log("¿Token disponible?:", process.env.TOKEN_TELEGRAM ? "SÍ" : "NO");
    }
} else {
    console.error("🚫 El archivo .env NO existe en la ruta:", rutaEsperada);
    console.log("Contenido actual de la carpeta:", fs.readdirSync(process.cwd()));
}