const path = require('path');
// ✅ PRIMERA LÍNEA — antes de todo
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const app = express();
const ngrok = require('@ngrok/ngrok');

// Ahora sí puedes importar los demás archivos
const route_telegram = require('../src_express/routes/telegram');

app.use(express.json());
app.use('/telegram', route_telegram);

app.listen(process.env.PORT, () => {
  console.log(`Corriendo en puerto ${process.env.PORT}`);
});

ngrok.connect({ addr: process.env.PORT, authtoken_from_env: true })
  .then(listener => console.log(`Ingress established at: ${listener.url()}`));