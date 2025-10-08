/* ==================== VARIABLES ==================== */

// Resolución Ejercicio 1 ---------
let arrayFrutas = [
    {id : 1, nombre : "banana", precio : 1000, img_src : "img/banana.jpg"},
    {id : 0, nombre : "arandano", precio : 5000, img_src : "img/arandano.jpg"},
    {id : 2, nombre : "frambuesa", precio : 4000, img_src : "img/frambuesa.png"},
    {id : 3, nombre : "frutilla", precio : 4000, img_src : "img/frutilla.jpg"},
    {id : 4, nombre : "kiwi", precio : 2000, img_src : "img/kiwi.jpg"},
    {id : 5, nombre : "mandarina", precio : 800, img_src : "img/mandarina.jpg"},
    {id : 6, nombre : "manzana", precio : 1500, img_src : "img/manzana.jpg"},
    {id : 7, nombre : "naranja", precio : 9000, img_src : "img/naranja.jpg"},
    {id : 8, nombre : "pera", precio : 2500, img_src : "img/pera.jpg"},
    {id : 9, nombre : "anana", precio : 3000, img_src : "img/anana.jpg"},
    {id : 10, nombre : "pomelo-amarillo", precio : 2000, img_src : "img/pomelo-amarillo.jpg"},
    {id : 11, nombre : "pomelo-rojo", precio : 2000, img_src : "img/pomelo-rojo.jpg"},
    {id : 12, nombre : "sandia", precio : 5000, img_src : "img/sandia.jpg"}
];

let arrayCarrito = [];

const alumno = {
    dni : 44759779,
    nombre : "Mirko",
    apellido : "Becker"
};

let nav = document.querySelector("#header-nav");
let catalogo = document.querySelector("#catalogo-tarjetas");
let barraBusqueda = document.querySelector("#barra-busqueda");
let carrito = document.querySelector("#carrito");
let contadorProductos = document.querySelector("#contador-productos");
let botonOrdenarNombre = document.querySelector("#ordenar-nombre");
let botonOrdenarPrecio = document.querySelector("#ordenar-precio");

barraBusqueda.addEventListener("keyup", filtrarFrutas);
botonOrdenarNombre.addEventListener("click", ordenarPorNombre);

let jsonCarrito = "";




/* ==================== RECUPERAR DATOS DEL CARRITO DEL LOCAL STORAGE EN CASO DE QUE EXISTA ==================== */
if(localStorage.getItem("carritoFrutas")){
            arrayCarrito = JSON.parse(localStorage.getItem("carritoFrutas")); // Si existe la variable local, se iguala el carrito a esos datos almacenados.
            mostrarCarrito(); // Al producirse un cambio en el carrito llamo a esta función para actualizar la visual.
            actualizarContador(); // También necesito actualizar el contador de productos para que coincida.
}





/* ==================== FUNCIONES ==================== */

function init(){
    imprimirDatosAlumno();
    mostrarCatalogo(arrayFrutas);
}


// Resolución Ejercicio 2 ---------
// Al ser un único alumno decidí definirlo como constante y que no sea necesario recibir el objeto por parámetro, directamente accedo a los datos.
function imprimirDatosAlumno(){ 
    console.log(`Datos del alumno: DNI: ${alumno.dni}, Nombre: ${alumno.nombre}, Apellido: ${alumno.apellido}`);
    nav.innerHTML = `<p>${alumno.nombre} ${alumno.apellido}</p>
                    <input id="barra-busqueda" type="text" placeholder="Buscar...">`;
}


// Resolución Ejercicio 3 ---------
// Recibe el array de productos por parámetro para poder ser reutilizada al momento de filtrar los productos por nombre desde la barra de búsqueda.
function mostrarCatalogo(arrayProductos){
    catalogoHtml = "";
    arrayProductos.forEach((producto) => {
        catalogoHtml += `<div class="card-producto">
                            <img src="${producto.img_src}" alt="${producto.nombre}">
                            <h3>${producto.nombre}</h3>
                            <p>$${producto.precio}</p>
                            <button onclick='agregarProducto(${producto.id})'>Agregar al carrito</button>
                        </div>`
    });
    catalogo.innerHTML = catalogoHtml;
}


// Resolución Ejercicio 4
// Con toLowerCase me aseguro de que traiga los resultados correspondientes independientemente de si se escibe en mayúscula o minúscula en la barra de búsqueda.
function filtrarFrutas(){
    frutasFiltradas = arrayFrutas.filter((fruta) => fruta.nombre.toLowerCase().includes(barraBusqueda.value.toLowerCase()));
    mostrarCatalogo(frutasFiltradas);
}


// Resolución Ejercicio 5
/* Esta función se llama cada vez que se agrega o se elimina un producto al carrito para refrescar el HTML del mismo, lo que permite mantener actualizada la lista 
en pantalla ante cualquier cambio. */
function mostrarCarrito(){
    carritoHtml = `<h2>Carrito</h2> 
                  <ul>`;
    arrayCarrito.forEach((fruta, indice) => {
        carritoHtml += `<li class="bloque-item">
                            <p class="nombre-item">${fruta.nombre} - ${fruta.precio}</p>
                            <button class="boton-eliminar" onclick='eliminarProducto(${indice})'>Eliminar</button>
                        </li>`
    });
    carritoHtml += `</ul>
                    <div class="carrito-footer">
                        <button onclick='vaciarCarrito()'>Vaciar carrito</button>
                        <p>Total: $</p>
                    </div>`;
                    

    carrito.innerHTML = carritoHtml;
}

function agregarProducto(idProducto){
    let productoParaAgregar = arrayFrutas.find((fruta) => fruta.id === idProducto);
    arrayCarrito.push(productoParaAgregar);
    actualizarJson();
    actualizarContador();
    mostrarCarrito();
}

/* La función para eliminar trabaja con el índice del producto dentro del carrito y no con el id del producto para evitar que se eliminen los productos 
del mismo tipo. */
function eliminarProducto(indiceProducto){
    arrayCarrito.splice(indiceProducto, 1);
    actualizarJson();
    actualizarContador();
    if(arrayCarrito.length != 0){
        mostrarCarrito();
    }else{
        vaciarCarrito();
    }
    
}


// Resolución Ejercicio 6
/* Esta función convierte el carrito actualizado a formato JSON para después guardarlo en la variable local correspondiente.
   Se va a llamar cada vez que se produzca un cambio en el carrito para mantener actualizado el localStorage. */
function actualizarJson(){
    jsonCarrito = JSON.stringify(arrayCarrito);
    localStorage.setItem("carritoFrutas", jsonCarrito);

}


// Resolución Ejercicio 7
/* Función que actualiza el contador de productos. También se llama cada vez que se agregue o elimine un producto del carrito */
function actualizarContador(){
    contadorProductos.innerHTML = `<p>Carrito: ${arrayCarrito.length} Productos</p>`
}


// Resolución Ejercicio 8 TODO
function ordenarPorNombre(){
    arrayFrutas.sort((fruta1, fruta2) => fruta1.nombre - fruta2.nombre); 
    console.log(arrayFrutas);
    mostrarCatalogo(arrayFrutas);
}


// Resolución ejercicio 9
function vaciarCarrito(){
    arrayCarrito = [];
    actualizarContador();
    localStorage.removeItem("carritoFrutas");
    carrito.innerHTML = "";
}





/* ==================== LLAMADAS ==================== */
init();
