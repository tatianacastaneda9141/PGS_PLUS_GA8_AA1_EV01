class Pedido {
    constructor(id, cliente, producto, cantidad) {
        this.id = id;
        this.cliente = cliente;
        this.producto = producto;
        this.cantidad = cantidad;
    }
}

module.exports = Pedido;
