const express = require('express');
const bodyParser = require('body-parser');

const pedidoController = require('./controller/PedidoController');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Rutas
app.use('/api', pedidoController);

// Ruta principal
app.get('/', (req, res) => {
    res.send('PGS PLUS - Sistema de pedidos activo');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
