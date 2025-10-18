const express = require('express');
const cors = require('cors');
const mainRouter = require('./routes'); // Importa el enrutador principal

// Inicializar la conexión a la base de datos
require('./config/database');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Rutas
app.use('/', mainRouter);

// Iniciar el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});
