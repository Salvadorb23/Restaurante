import * as readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { Admin } from "./admin.js";
import { Pedido } from "./pedido.js";
import { verEstadoPreparacion } from "./estado_preparacion.js";
import { MenuConstante } from "./menuConstante.js";

const rl = readline.createInterface({ input, output });

const menuConstante = new MenuConstante();

function actualizarProductos() {
  return menuConstante.obtenerTodosLosProductos();
}

let mesas = Array.from({ length: 4 }, (_, i) => ({
  numero: i + 1,
  pedidos: [],
  ocupada: false,
  tiempoRestante: 0,
}));

const admin = new Admin(rl, menuConstante);
const pedido = new Pedido(rl, actualizarProductos, mesas);

rl.on("close", () => {
  console.log("Gracias por usar el sistema. ¡Hasta luego!");
  process.exit(0);
});

function mostrarMenuPrincipal() {
  console.log("\n=== SISTEMA DE PEDIDOS RESTAURANTE ===");
  console.log("1. Hacer un pedido");
  console.log("2. Ver estado de preparación de los pedidos");
  console.log("3. Pagar la cuenta");
  console.log("4. Modo administrador");
  console.log("5. Ver menú completo del restaurante");
  console.log("6. Salir del sistema");
}

function mostrarMenuCompleto() {
  console.log("\n=== MENÚ COMPLETO DEL RESTAURANTE ===");
  menuConstante.mostrarMenuCompleto();
  console.log("\nPresione Enter para continuar...");
  rl.question("", () => {
    menuPrincipal();
  });
}

function menuPrincipal() {
  mostrarMenuPrincipal();
  rl.question("Seleccione una opción: ", (opcion) => {
    switch (opcion) {
      case "1":
        pedido.productos = actualizarProductos();
        pedido.hacerPedido(menuPrincipal);
        break;
        
      case "2":
        verEstadoPreparacion(rl, mesas, menuPrincipal);
        break;
        
      case "3":
        mostrarMenuPago();
        break;
        
      case "4":
        rl.question("Usuario: ", (user) => {
          rl.question("Contraseña: ", (pass) => {
            try {
              admin.validarCredenciales(user, pass);
              console.log("Acceso concedido a modo administrador");
              admin.iniciarMenuAdmin(menuPrincipal);
            } catch (err) {
              console.log(err.message);
              menuPrincipal();
            }
          });
        });
        break;
        
      case "5":
        mostrarMenuCompleto();
        break;
        
      case "6":
        console.log("Saliendo del sistema...");
        rl.close();
        break;
        
      default:
        console.log("Opción no válida.");
        menuPrincipal();
    }
  });
}

function mostrarMenuPago() {
  const mesasConPedidos = mesas.filter(m => m.ocupada && m.pedidos.length > 0);
  
  if (mesasConPedidos.length === 0) {
    console.log("No hay mesas con pedidos para pagar.");
    return menuPrincipal();
  }
  
  console.log("\n=== PAGAR LA CUENTA ===");
  console.log("Mesas con pedidos pendientes de pago:");
  
  mesasConPedidos.forEach(mesa => {
    const total = mesa.pedidos.reduce((sum, pedido) => 
      sum + (pedido.precioUnitario * pedido.cantidad), 0
    );
    console.log(`Mesa ${mesa.numero}: $${total} - ${mesa.pedidos.length} productos`);
  });
  
  rl.question("Ingrese el número de mesa para pagar (0 para regresar): ", (mesaTexto) => {
    const numeroMesa = parseInt(mesaTexto);
    if (mesaTexto === "0") return menuPrincipal();
    
    const mesa = mesasConPedidos.find(m => m.numero === numeroMesa);
    if (!mesa) {
      console.log("Mesa no válida o sin pedidos.");
      return mostrarMenuPago();
    }
    
    procesarPago(mesa);
  });
}

function procesarPago(mesa) {
  console.log(`\n--- CUENTA MESA ${mesa.numero} ---`);
  let total = 0;
  
  mesa.pedidos.forEach((pedido, i) => {
    const subtotal = pedido.precioUnitario * pedido.cantidad;
    console.log(`${i + 1}. ${pedido.cantidad}x ${pedido.producto} - $${pedido.precioUnitario} c/u = $${subtotal}`);
    total += subtotal;
  });
  
  console.log(`\nTOTAL A PAGAR: $${total}`);
  
  rl.question("¿Confirmar pago? (si/no): ", (confirmacion) => {
    if (confirmacion.toLowerCase() === 's') {
      mesa.ocupada = false;
      mesa.pedidos = [];
      mesa.tiempoRestante = 0;
      
      console.log(`Pago procesado correctamente. Mesa ${mesa.numero} liberada.`);
      console.log("¡Gracias por su visita!");
    } else {
      console.log("Pago cancelado.");
    }
    
    setTimeout(() => menuPrincipal(), 2000);
  });
}

function mostrarBienvenida() {
  console.log("¡BIENVENIDO AL SISTEMA DE RESTAURANTE!");
  console.log("══════════════════════════════════════════════");
  
  const totalConstantes = menuConstante.obtenerMenuConstante().length;
  const totalAdicionales = menuConstante.obtenerProductosAdicionales().length;
  
  console.log(`Menú constante: ${totalConstantes} productos disponibles`);
  console.log(`Productos adicionales del chef: ${totalAdicionales} productos`);
  console.log(`Total productos en el menú: ${totalConstantes + totalAdicionales}`);
  console.log("══════════════════════════════════════════════");
}
mostrarBienvenida();
menuPrincipal();

