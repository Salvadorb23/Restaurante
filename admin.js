import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { MenuConstante } from "./menuConstante.js";

dotenv.config();

const USUARIO_ADMIN = process.env.USUARIO;
const CONTRASENA = process.env.CONTRASENA;

export class Admin {
  constructor(rl, menuConstante) {
    this.usuario = USUARIO_ADMIN;
    this.contrasenaHash = bcrypt.hashSync(CONTRASENA, 10);
    this.intentosRestantes = 3;

    this.rl = rl;
    this.menuConstante = menuConstante; // Ahora recibe MenuConstante en lugar de array

    // Mostrar información de debug
    console.log("=== INFORMACIÓN DE ADMINISTRADOR ===");
    console.log(`Usuario: ${this.usuario}`);
    console.log(`Contraseña original: ${CONTRASENA}`);
    console.log(`Contraseña encriptada: ${this.contrasenaHash}`);
    console.log("====================================");
  }

  validarCredenciales(usuarioIngresado, contrasenaIngresada) {
    if (this.intentosRestantes <= 0) {
      throw new Error("Has superado el número máximo de intentos.");
    }

    if (usuarioIngresado !== this.usuario) {
      this.intentosRestantes--;
      throw new Error(`Usuario incorrecto. Intentos restantes: ${this.intentosRestantes}`);
    }

    if (!bcrypt.compareSync(contrasenaIngresada, this.contrasenaHash)) {
      this.intentosRestantes--;
      throw new Error(`Contraseña incorrecta. Intentos restantes: ${this.intentosRestantes}`);
    }

    this.intentosRestantes = 3;
    return true;
  }

  mostrarMenuAdmin() {
    console.log("\n=== MODO ADMINISTRADOR ===");
    console.log("1. Agregar producto adicional");
    console.log("2. Modificar producto adicional");
    console.log("3. Eliminar producto adicional");
    console.log("4. Ver menú completo");
    console.log("5. Volver al menú principal");
  }

  iniciarMenuAdmin(volverAlMenuPrincipal) {
    this.mostrarMenuAdmin();
    this.rl.question("Seleccione opción: ", (opcion) => {
      switch (opcion) {
        case "1":
          this.agregarProducto(() => this.iniciarMenuAdmin(volverAlMenuPrincipal));
          break;
        case "2":
          this.modificarProducto(() => this.iniciarMenuAdmin(volverAlMenuPrincipal));
          break;
        case "3":
          this.eliminarProducto(() => this.iniciarMenuAdmin(volverAlMenuPrincipal));
          break;
        case "4":
          this.menuConstante.mostrarMenuCompleto();
          this.iniciarMenuAdmin(volverAlMenuPrincipal);
          break;
        case "5":
          volverAlMenuPrincipal();
          break;
        default:
          console.log("Opción inválida.");
          this.iniciarMenuAdmin(volverAlMenuPrincipal);
      }
    });
  }

  agregarProducto(callback) {
    this.rl.question("Nombre del producto: ", (nombre) => {
      if (!nombre.trim()) {
        console.log("Nombre inválido");
        return callback();
      }

      this.rl.question("Precio: ", (precioTexto) => {
        const precio = parseFloat(precioTexto);
        if (isNaN(precio) || precio <= 0) {
          console.log("Precio inválido");
          return callback();
        }

        this.rl.question("Tiempo de preparación (minutos): ", (tiempoTexto) => {
          const tiempo = parseInt(tiempoTexto);
          if (isNaN(tiempo) || tiempo <= 0) {
            console.log("Tiempo inválido.");
            return callback();
          }

          // Crear producto usando el método del MenuConstante
          const nuevoProducto = MenuConstante.crearProductoDesdeInput(nombre, precio, tiempo, "Adicional");
          this.menuConstante.agregarProductoAdicional(nuevoProducto);
          
          console.log(`Producto adicional "${nombre}" agregado con éxito.`);
          callback();
        });
      });
    });
  }

  modificarProducto(callback) {
    const productosAdicionales = this.menuConstante.obtenerProductosAdicionales();
    
    if (productosAdicionales.length === 0) {
      console.log("No hay productos adicionales para modificar.");
      console.log("Nota: Solo se pueden modificar productos agregados por el administrador, no los del menú constante.");
      return callback();
    }

    console.log("\nProductos adicionales (solo estos pueden modificarse):");
    productosAdicionales.forEach((prod, i) => {
      console.log(`${i + 1}. ${prod.nombre} - $${prod.precio} - ${prod.tiempo} min`);
    });

    this.rl.question("Número del producto adicional a modificar: ", (numTexto) => {
      const posicion = parseInt(numTexto) - 1;
      if (isNaN(posicion) || posicion < 0 || posicion >= productosAdicionales.length) {
        console.log("Selección inválida.");
        return callback();
      }

      const producto = productosAdicionales[posicion];

      this.rl.question(`Nuevo precio para ${producto.nombre} (actual: ${producto.precio}): `, (precioTexto) => {
        const nuevoPrecio = parseFloat(precioTexto);
        if (isNaN(nuevoPrecio) || nuevoPrecio <= 0) {
          console.log("Precio inválido.");
          return callback();
        }

        this.rl.question(`Nuevo tiempo para ${producto.nombre} (actual: ${producto.tiempo}): `, (tiempoTexto) => {
          const nuevoTiempo = parseInt(tiempoTexto);
          if (isNaN(nuevoTiempo) || nuevoTiempo <= 0) {
            console.log("Tiempo inválido.");
            return callback();
          }

          // Modificar usando el método del MenuConstante
          this.menuConstante.modificarProductoAdicional(posicion, {
            precio: nuevoPrecio,
            tiempo: nuevoTiempo
          });
          
          console.log(`Producto adicional "${producto.nombre}" actualizado.`);
          callback();
        });
      });
    });
  }

  eliminarProducto(callback) {
    const productosAdicionales = this.menuConstante.obtenerProductosAdicionales();
    
    if (productosAdicionales.length === 0) {
      console.log("No hay productos adicionales para eliminar.");
      console.log("Nota: Solo se pueden eliminar productos agregados por el administrador, no los del menú constante.");
      return callback();
    }

    console.log("\nProductos adicionales (solo estos pueden eliminarse):");
    productosAdicionales.forEach((prod, i) => {
      console.log(`${i + 1}. ${prod.nombre}`);
    });

    this.rl.question("Número del producto adicional a eliminar: ", (numTexto) => {
      const posicion = parseInt(numTexto) - 1;
      if (isNaN(posicion) || posicion < 0 || posicion >= productosAdicionales.length) {
        console.log("Selección inválida.");
        return callback();
      }

      this.rl.question(`¿Eliminar "${productosAdicionales[posicion].nombre}"? (si/no): `, (respuesta) => {
        if (respuesta.toLowerCase() === "si") {
          const eliminado = this.menuConstante.eliminarProductoAdicional(posicion);
          console.log(`Producto adicional "${eliminado.nombre}" eliminado.`);
        } else {
          console.log("Eliminación cancelada.");
        }
        callback();
      });
    });
  }
}

// 🔹 Variables añadidas para evitar ReferenceError
let segundos = 0;
let minutosRestantes = 0;
let mesa = { numero: 0 };

const intervalId = setInterval(() => {
    if (segundos === 0) {
        if (minutosRestantes === 0) {
            clearInterval(intervalId);
            console.log(`\nPedido en Mesa ${mesa.numero} listo.`);
        }
    }
}, 1000);
