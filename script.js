//DOM
//DOCUMENT Object Model
/* 
El DOM es un objeto global de JS que guarda la informacion de toda la pagina
EN OTRAS PALABRAS Una representacion virtual de la pagina
*/

//Quiero mostrar por consola el texto que tiene mi H1

//Para poder llamar a mi h1 podemos usar .getElementById
//nos devolvera un elemento del HTML (objeto)
let titulo = document.getElementById("titulo")

//console.dir(titulo.innerText)

//Modifico el texto interno del h1
titulo.innerText = 'pepe'

let titulo2 = document.getElementById("prueba")
titulo2.innerText = 'keti'



/* content_container.innerHTML = '<button>Click</button>' */

// Funciona pero lo crea abajo de los productos*
/* let prueba_click = document.getElementById('prueba_click')
prueba_click.innerHTML = '<button>Click</button>' */

/* let product_detail = {
    title: 'Tv samsung',
    price: 4000
} */

//Templete string
/* content_container.innerHTML = `
    <h2>${product_detail.title}</h2>
    <span>Precio: $${product_detail.price}</span>
    <button>Comprar</button>
` */

//Habia que llamar por id al element/div vacio (en este caso) para escribir en el.
/* let content_container = document.getElementById ('prueba_click')
content_container.innerHTML = `
    <h2>${product_detail.title}</h2>
    <span>Precio: $${product_detail.price}</span>
    <button>Comprar</button>
` */




let products = [
    {
        title: 'Tv samsung 32',
        price: 4000
    },
    {
        title: 'Tv samsung 42',
        price: 5000
    },
    {
        title: 'Tv samsung 52',
        price: 6000
    },
    {
        title: 'Tv samsung 64',
        price: 7000
    },
    
]

let content_container = document.getElementById('content')
//al hcaer una function render, aunque el codigo este ien no se ejecuta hasta llamar a render
function renderProducts () {
    let html = ''

    for(let product of products){
        html = html +  `
            <h2>${product.title}</h2>
            <span>Precio: $${product.price}</span>
            <button>Comprar</button>
        `
    }
    content_container.innerHTML = html
}

//aca se llama al render, facilidad de cambios y reutilizar*
renderProducts();


/* let content_containers = document.getElementById('prueba_click')
let html = '' //nos faltaba crear el html vacio para que este contenga los datos
for(let product of products){
    html = html + `
    <h2>${product.title}</h2>
    <span>Precio: $${product.price}</span>
    <button>Comprar</button>
    `
}
    content_containers.innerHTML = html */

//Consigna:
/* 
Crear una funcion llamada agregarProducto(), la misma solicitara por prompt un title y un price
Luego creara un objeto con estos datos y lo agregara al array de products
Una vez agregado debera llamarse a renderProducts()

*/
//Llamar title y price por promp
function agregarProducto(){

    let solicitudTitle = prompt ('Ingrese el titulo del nuevo producto:');
    let solicitudPriceString = prompt ('Ingrese el valor del producto:');
        if (!solicitudTitle || !solicitudPriceString || isNaN(parseFloat(solicitudPriceString))) {
            alert("Operación cancelada o datos inválidos. Por favor, inténtelo de nuevo.");
            return;
        }

    let solicitudPrice = parseFloat(solicitudPriceString);
    let nuevoProducto = {
        title: solicitudTitle,
        price: solicitudPrice
    };
    products.push(nuevoProducto);

    alert(`Producto agregado: ${nuevoProducto.title} por $${nuevoProducto.price}`)
    renderProducts();
}

document.getElementById('btn-Agregar').addEventListener('click', agregarProducto);

/* 
Crear una funcion llamada eliminarProductoPorTitle que reciba el title y lo busque en la lista, si lo encuentra debe eliminarlo.
Al modificar la lista debes llamar a renderProducts()
*/
function eliminarProductoPorTitle(){
    let solicitudTitle2 = prompt ('Ingrese el titulo del producto a Eliminar:');
    if (!solicitudTitle2){
        alert('Operacion cancelada.');
        return;
    }
    solicitudTitle2 = solicitudTitle2.trim();

    const productsAntes = products.length;

    products = products.filter(product => product.title.toLowerCase() !== solicitudTitle2.toLocaleLowerCase());

    const productsDespues = products.length;

    if (productsDespues < productsAntes) {
        alert(`Producto Eliminado ${solicitudTitle2}`);
    }
    else {
        alert(`Error: No se encontro ningun producto con el titulo "${solicitudTitle2}"`)
    }
    renderProducts();
}

document.getElementById('btn-Quitar').addEventListener('click', eliminarProductoPorTitle);


/* for(let i = 0; i < products.length; i = i + 1){
    let product = products[i]
    html = html +  `
        <h2>${product.title}</h2>
        <span>Precio: $${product.price}</span>
        <button>Comprar</button>
    `
} */