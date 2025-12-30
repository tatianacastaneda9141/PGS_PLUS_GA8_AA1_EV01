const express = require('express');
const router = express.Router();
const pedidoDAO = require('../dao/PedidoDAO');

// Registrar pedido
router.post('/pedidos', (req, res) => {
    const { cliente, producto, cantidad } = req.body;
    const pedido = pedidoDAO.crear(cliente, producto, cantidad);
    res.json(pedido);
});

// Listar pedidos
router.get('/pedidos', (req, res) => {
    res.json(pedidoDAO.listar());
});

// Actualizar pedido
router.put('/pedidos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { cliente, producto, cantidad } = req.body;
    const pedido = pedidoDAO.actualizar(id, cliente, producto, cantidad);

    if (pedido) {
        res.json(pedido);
    } else {
        res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
});

// Eliminar pedido
router.delete('/pedidos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const resultado = pedidoDAO.eliminar(id);

    if (resultado) {
        res.json({ mensaje: 'Pedido eliminado correctamente' });
    } else {
        res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
});

module.exports = router;
