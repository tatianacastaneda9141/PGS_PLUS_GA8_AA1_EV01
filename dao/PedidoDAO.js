const Pedido = require('../model/Pedido');

class PedidoDAO {
    constructor() {
        this.pedidos = [];
        this.contador = 1;
    }

    crear(cliente, producto, cantidad) {
        const pedido = new Pedido(this.contador++, cliente, producto, cantidad);
        this.pedidos.push(pedido);
        return pedido;
    }

    listar() {
        return this.pedidos;
    }

    actualizar(id, cliente, producto, cantidad) {
        const pedido = this.pedidos.find(p => p.id === id);
        if (pedido) {
            pedido.cliente = cliente;
            pedido.producto = producto;
            pedido.cantidad = cantidad;
            return pedido;
        }
        return null;
    }

    eliminar(id) {
        const index = this.pedidos.findIndex(p => p.id === id);
        if (index !== -1) {
            return this.pedidos.splice(index, 1);
        }
        return null;
    }
}

module.exports = new PedidoDAO();
