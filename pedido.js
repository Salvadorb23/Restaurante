export class Pedido {
  constructor(readlineInstance, productos, mesas) {
    this.rl = readlineInstance;
    this.productos = productos;
    this.mesas = mesas;
  }

  hacerPedido(callback) {
    if (this.productos.length === 0) {
      console.log("No hay productos disponibles en este momento.");
      return callback();
    }
    this.rl.question("Seleccione mesa (1-4) o 0 para cancelar: ", (mesaTexto) => {
      const numeroMesa = parseInt(mesaTexto);
      if (mesaTexto === "0") return callback();
      if (isNaN(numeroMesa) || numeroMesa < 1 || numeroMesa > this.mesas.length) {
        console.log("Mesa inválida. Vuelva a intentar.");
        return callback();
      }

      const mesa = this.mesas[numeroMesa - 1];
      if (mesa.ocupada) {
        console.log(`Mesa ${mesa.numero} está ocupada, no se puede hacer un nuevo pedido.`);
        return callback();
      }

      const mostrarMenuYSeleccionar = () => {
        console.log("\n=== MENÚ DE PRODUCTOS ===");
        this.productos.forEach((producto, i) => {
          console.log(`${i + 1}. ${producto.nombre} - $${producto.precio} - ${producto.tiempo} min`);
        });
        this.rl.question("Seleccione el número del producto (o 0 para cancelar): ", (prodTexto) => {
          if (prodTexto === "0") {
            console.log("Pedido cancelado.");
            return callback();
          }

          const indiceProducto = parseInt(prodTexto) - 1;
          if (isNaN(indiceProducto) || indiceProducto < 0 || indiceProducto >= this.productos.length) {
            console.log("Selección de producto inválida.");
            return callback();
          }

          const productoSeleccionado = this.productos[indiceProducto];
          this.rl.question("Cantidad: ", (cantidadTexto) => {
            const cantidad = parseInt(cantidadTexto);
            if (isNaN(cantidad) || cantidad <= 0) {
              console.log("Cantidad inválida.");
              return callback();
            }
            const tiempoPedido = productoSeleccionado.tiempo * cantidad;
            const nuevoPedido = {
              producto: productoSeleccionado.nombre,
              precioUnitario: productoSeleccionado.precio,
              cantidad,
              tiempo: tiempoPedido,
              estado: "En preparación",
              timestamp: Date.now()
            };
            mesa.pedidos.push(nuevoPedido);
            mesa.ocupada = true;
            mesa.tiempoRestante = (mesa.tiempoRestante || 0) + tiempoPedido;
            console.log(`Pedido agregado a la Mesa ${mesa.numero}: ${cantidad} x ${productoSeleccionado.nombre}`);
            console.log(`Tiempo estimado de espera para la mesa: ${mesa.tiempoRestante} minutos.`);
            this.rl.question("¿Desea agregar otro producto a la misma mesa? (si/no): ", (respuesta) => {
              if (respuesta.toLowerCase() === "si") {
                mostrarMenuYSeleccionar();
              } else {
                console.log("Pedido confirmado. Regresando al menú principal...");
                return callback();
              }
            });
          });
        });
      };
      mostrarMenuYSeleccionar();
    });
  }
}
