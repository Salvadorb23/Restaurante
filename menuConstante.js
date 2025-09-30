class Producto {
  constructor(nombre, precio, tiempo, categoria) {
    this.nombre = nombre;
    this.precio = precio;
    this.tiempo = tiempo;
    this.categoria = categoria;
  }

  mostrarInfo() {
    return `${this.nombre} - $${this.precio} - ${this.tiempo}min - ${this.categoria}`;
  }
}

// Clases intermedias
class Comida extends Producto {
  constructor(nombre, precio, tiempo, ingredientesPrincipales = []) {
    super(nombre, precio, tiempo, "Comida");
    this.ingredientesPrincipales = ingredientesPrincipales;
  }
}

class Bebida extends Producto {
  constructor(nombre, precio, tiempo, tamaño = "Regular") {
    super(nombre, precio, tiempo, "Bebida");
    this.tamaño = tamaño;
  }
}

class Acompañante extends Producto {
  constructor(nombre, precio, tiempo, porcion = "Individual") {
    super(nombre, precio, tiempo, "Acompañante");
    this.porcion = porcion;
  }
}

// Especializaciones de Comida
class Hamburguesa extends Comida {
  constructor(nombre, precio, tiempo, ingredientesPrincipales, tipoCarne = "Res") {
    super(nombre, precio, tiempo, ingredientesPrincipales);
    this.tipoCarne = tipoCarne;
    this.categoria = "Comida - Hamburguesa";
  }
}

class Pizza extends Comida {
  constructor(nombre, precio, tiempo, ingredientesPrincipales, tamaño = "Mediana") {
    super(nombre, precio, tiempo, ingredientesPrincipales);
    this.tamaño = tamaño;
    this.categoria = "Comida - Pizza";
  }
}

class Ensalada extends Comida {
  constructor(nombre, precio, tiempo, ingredientesPrincipales, tipoAderezo = "Sin aderezo") {
    super(nombre, precio, tiempo, ingredientesPrincipales);
    this.tipoAderezo = tipoAderezo;
    this.categoria = "Comida - Ensalada";
  }
}

// Especializaciones de Bebida
class Gaseosa extends Bebida {
  constructor(nombre, precio, tiempo, tamaño, sabor) {
    super(nombre, precio, tiempo, tamaño);
    this.sabor = sabor;
    this.categoria = "Bebida - Gaseosa";
  }
}

class Jugo extends Bebida {
  constructor(nombre, precio, tiempo, tamaño, fruta) {
    super(nombre, precio, tiempo, tamaño);
    this.fruta = fruta;
    this.categoria = "Bebida - Jugo";
  }
}

class Agua extends Bebida {
  constructor(nombre, precio, tiempo, tamaño, tipo = "Natural") {
    super(nombre, precio, tiempo, tamaño);
    this.tipo = tipo;
    this.categoria = "Bebida - Agua";
  }
}

// Especializaciones de Acompañante
class PapasFritas extends Acompañante {
  constructor(nombre, precio, tiempo, porcion, tipoCorte = "Clásico") {
    super(nombre, precio, tiempo, porcion);
    this.tipoCorte = tipoCorte;
    this.categoria = "Acompañante - Papas Fritas";
  }
}

class ArosCebolla extends Acompañante {
  constructor(nombre, precio, tiempo, porcion, empanizado = true) {
    super(nombre, precio, tiempo, porcion);
    this.empanizado = empanizado;
    this.categoria = "Acompañante - Aros de Cebolla";
  }
}

class Nuggets extends Acompañante {
  constructor(nombre, precio, tiempo, porcion, cantidad) {
    super(nombre, precio, tiempo, porcion);
    this.cantidad = cantidad;
    this.categoria = "Acompañante - Nuggets";
  }
}

const MENU_CONSTANTE = [
  new Hamburguesa("Hamburguesa Clásica", 12000, 8, ["Carne", "Lechuga", "Tomate", "Queso"], "Res"),
  new Hamburguesa("Hamburguesa BBQ", 15000, 10, ["Carne", "Salsa BBQ", "Cebolla", "Queso"], "Res"),
  new Hamburguesa("Hamburguesa Pollo", 13000, 9, ["Pollo", "Lechuga", "Mayonesa", "Tomate"], "Pollo"),
  
  // Pizzas
  new Pizza("Pizza Margherita", 18000, 15, ["Tomate", "Mozzarella", "Albahaca"], "Mediana"),
  new Pizza("Pizza Pepperoni", 20000, 15, ["Tomate", "Mozzarella", "Pepperoni"], "Mediana"),
  new Pizza("Pizza Hawaiana", 19000, 15, ["Tomate", "Mozzarella", "Jamón", "Piña"], "Mediana"),
  
  // Ensaladas
  new Ensalada("Ensalada César", 11000, 5, ["Lechuga", "Pollo", "Crutones", "Parmesano"], "César"),
  new Ensalada("Ensalada Mixta", 9000, 4, ["Lechuga", "Tomate", "Pepino", "Zanahoria"], "Vinagreta"),
  
  // Gaseosas
  new Gaseosa("Coca Cola", 3500, 1, "Regular", "Cola"),
  new Gaseosa("Sprite", 3500, 1, "Regular", "Lima-Limón"),
  new Gaseosa("Fanta", 3500, 1, "Regular", "Naranja"),
  
  // Jugos
  new Jugo("Jugo de Naranja", 4500, 3, "Regular", "Naranja"),
  new Jugo("Jugo de Mango", 4800, 3, "Regular", "Mango"),
  new Jugo("Limonada", 4000, 2, "Regular", "Limón"),
  
  // Aguas
  new Agua("Agua Natural", 2500, 1, "Regular", "Natural"),
  new Agua("Agua con Gas", 3000, 1, "Regular", "Con Gas"),
  
  // Papas Fritas
  new PapasFritas("Papas Fritas Clásicas", 6000, 6, "Individual", "Clásico"),
  new PapasFritas("Papas Fritas Grandes", 8500, 7, "Grande", "Clásico"),
  new PapasFritas("Papas Onduladas", 7000, 6, "Individual", "Ondulado"),
  
  // Aros de Cebolla
  new ArosCebolla("Aros de Cebolla", 7500, 8, "Individual", true),
  new ArosCebolla("Aros de Cebolla Grande", 10000, 10, "Grande", true),
  
  // Nuggets
  new Nuggets("Nuggets de Pollo 6pz", 8000, 7, "Individual", 6),
  new Nuggets("Nuggets de Pollo 12pz", 14000, 9, "Grande", 12)
];

export class MenuConstante {
  constructor() {
    this.menuConstante = [...MENU_CONSTANTE];
    this.productosAdicionales = [];
  }

  obtenerTodosLosProductos() {
    return [...this.menuConstante, ...this.productosAdicionales];
  }

  // Obtener solo productos constantes
  obtenerMenuConstante() {
    return [...this.menuConstante];
  }

  // Obtener solo productos adicionales
  obtenerProductosAdicionales() {
    return [...this.productosAdicionales];
  }

  // Agregar producto adicional (solo administrador)
  agregarProductoAdicional(producto) {
    this.productosAdicionales.push(producto);
  }

  // Eliminar producto adicional (solo productos agregados por admin)
  eliminarProductoAdicional(indice) {
    if (indice >= 0 && indice < this.productosAdicionales.length) {
      return this.productosAdicionales.splice(indice, 1)[0];
    }
    return null;
  }

  // Modificar producto adicional (solo productos agregados por admin)
  modificarProductoAdicional(indice, nuevosDatos) {
    if (indice >= 0 && indice < this.productosAdicionales.length) {
      const producto = this.productosAdicionales[indice];
      if (nuevosDatos.precio) producto.precio = nuevosDatos.precio;
      if (nuevosDatos.tiempo) producto.tiempo = nuevosDatos.tiempo;
      if (nuevosDatos.nombre) producto.nombre = nuevosDatos.nombre;
      return producto;
    }
    return null;
  }

  // Mostrar menú organizado por categorías
  mostrarMenuCompleto() {
    console.log("\n=== MENÚ RESTAURANTE ===");
    
    const productos = this.obtenerTodosLosProductos();
    const categorias = {};
    
    // Organizar por categorías
    productos.forEach((producto, indice) => {
      if (!categorias[producto.categoria]) {
        categorias[producto.categoria] = [];
      }
      categorias[producto.categoria].push({ producto, indice });
    });
    
    // Mostrar por categorías
    Object.keys(categorias).forEach(categoria => {
      console.log(`\n--- ${categoria.toUpperCase()} ---`);
      categorias[categoria].forEach(({ producto, indice }) => {
        const marcador = this.menuConstante.includes(producto) ? "Adicionado por el Adminstrador" : "";
        console.log(`${indice + 1}. ${producto.mostrarInfo()} ${marcador}`);
      });
    });
    
    console.log("\nProducto del menú");
    console.log(" Producto agregado por administrador");
  }

  static crearProductoDesdeInput(nombre, precio, tiempo, categoria) {
    return new Producto(nombre, precio, tiempo, categoria || "Adicional");
  }
}

export {
  Producto, Comida, Bebida, Acompañante,
  Hamburguesa, Pizza, Ensalada,
  Gaseosa, Jugo, Agua,
  PapasFritas, ArosCebolla, Nuggets
};
