function mostrarMesasConPedidos(mesas) {
  const mesasOcupadas = mesas.filter(m => m.ocupada && m.pedidos.length > 0);
  if (mesasOcupadas.length === 0) {
    console.log("No hay mesas ocupadas con pedidos en preparación.");
  } else {
    console.log("Mesas con pedidos:");
    mesasOcupadas.forEach(mesa => {
      const listaPedidos = mesa.pedidos.map(
        p => `${p.cantidad}x ${p.producto}`
      ).join(", ");
      console.log(
        `Mesa ${mesa.numero}: ${listaPedidos}. Tiempo restante: ${mesa.tiempoRestante} min. Estado: ${mesa.pedidos[0].estado}`
      );
    });
  }
  return mesasOcupadas;
}

function elegirMesa(rl, mesasOcupadas, callback) {
  rl.question("Ingrese el número de la mesa para ver el estado o 0 para regresar: ", texto => {
    const numeroMesa = parseInt(texto);
    if (texto === "0") return callback(null);
    const mesaSeleccionada = mesasOcupadas.find(m => m.numero === numeroMesa);
    if (!mesaSeleccionada) {
      console.log("Mesa inválida o sin pedido en preparación.");
      return elegirMesa(rl, mesasOcupadas, callback);
    }
    callback(mesaSeleccionada);
  });
}

function mostrarPedidosDeMesa(mesa) {
  console.log(`--- Pedido Mesa ${mesa.numero} ---`);
  mesa.pedidos.forEach(pedido => {
    console.log(
      `Producto: ${pedido.producto}, Cantidad: ${pedido.cantidad}, Tiempo total: ${pedido.tiempo} min, Estado: ${pedido.estado}`
    );
  });
}

function iniciarCuentaRegresiva(mesa, callback) {
  console.log(`Iniciando tiempo para la Mesa ${mesa.numero} - Tiempo inicial: ${mesa.tiempoRestante} minutos.`);

  let minutosRestantes = mesa.tiempoRestante;
  let segundos = 0;

  const intervalId = setInterval(() => {
    if (segundos === 0) {
      if (minutosRestantes === 0) {
        clearInterval(intervalId);
        console.log(`\nPedido en Mesa ${mesa.numero} listo.`);
        mesa.ocupada = false;
        mesa.pedidos.forEach(p => (p.estado = "Listo"));
        return callback();
      }
      minutosRestantes--;
      segundos = 59;
    } else {
      segundos--;
    }
    process.stdout.write(`Tiempo restante Mesa ${mesa.numero}: ${minutosRestantes}m ${segundos}s\r`);
  }, 1000);
}

//Funcion principal para exportar
export function verEstadoPreparacion(rl, mesas, callbackRegresarMenu) {
  const mesasOcupadas = mostrarMesasConPedidos(mesas);
  if (mesasOcupadas.length === 0) return callbackRegresarMenu();
  elegirMesa(rl, mesasOcupadas, mesaSeleccionada => {
    if (!mesaSeleccionada) return callbackRegresarMenu();
    mostrarPedidosDeMesa(mesaSeleccionada);
    iniciarCuentaRegresiva(mesaSeleccionada, callbackRegresarMenu);
  });
}
