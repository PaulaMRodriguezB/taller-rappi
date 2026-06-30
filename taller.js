//datos a tomar
let mensajedeape = " Bienvenido su nombre es: "
let nombredeCliente = " Jeisson Zamudio ";
let ciudad =  " Bogotá ";
let mensajedeciu = "ciudad de destino: "
let RappiPrime = " eres rappi prime" 

console.log ("Hola " + nombredeCliente + " tu pedido es en " + ciudad + "," + RappiPrime);

let productos = ["Sushi dinamita ", " ramen ", " Limonada de cereza "];
console.log (productos);
console.log (productos[0]);

productos.push ("onigiri") ;
console.log (productos);
productos.pop ();
console.log (productos)

let totalDeProductos = productos.length;
console.log(productos);
console.log(" total de productos : " + totalDeProductos);
let estado ="En preparación";
console.log (mensajedeape + nombredeCliente);
console.log (mensajedeciu + ciudad);
console.log ("Sus productos son: " + productos);
console.log ("el total de sus productos es: " + totalDeProductos);
console.log ("el estado de su orden es: " + estado);
 
  

  const pedido = {
 mensajedeape : " Bienvenido su nombre es: ",
 nombredeCliente : " Jeisson Zamudio ",
 ciudad :  " Bogotá ",
 mensajedeciu : "ciudad de destino: ",
 estado : "En camino",
 productos : ["Sushi dinamita ", " ramen ", " Limonada de cereza "]
 }
console.log ( pedido.mensajedeape + pedido.nombredeCliente + "el estado de su orden es: " + pedido.estado);
console.log (pedido.productos[0])

let preciosa = [25000, 20000, 15000];
const propina = 0.10;
let preciosb = ["25000","20000", "15000"];
let domicilio = 2000
let subtotal = preciosa [0] + domicilio
let total = subtotal + propina


console.log (mensajedeape + nombredeCliente);
 console.log  (mensajedeciu + ciudad );
 console.log ("el estado de su orden es " + pedido.estado);
 console.log ( " el precio subtotal es " + total)
