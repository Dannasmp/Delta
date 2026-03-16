function recomendar(){

let producto = document.getElementById("producto").value

if(producto === ""){
document.getElementById("resultado").innerHTML =
" Selecciona un producto primero"
return
}

const recomendaciones = {

celular:[
"Audífonos",
"Cargador",
"Funda protectora",
"Protector de pantalla",
"soporte para celular",
"cargador inalámbrico"
],

portatil:[
"Mouse",
"Base refrigerante",
"Teclado inalámbrico",
"disco externo",
"audifonos"
],

televisor:[
"Barra de sonido",
"Soporte de pared",
"Control universal"
],

libro:[
"Lámpara de lectura",
"Separador de páginas",
"Estante para libros", 
"Kindle"
],

consola:[
"Control adicional",
"Audífonos gamer",
"Tarjeta de regalo",
"Juego recomendado",
"Silla gamer",
"membresia xbox"
]

}

let lista = recomendaciones[producto]

let sugerencia = lista[Math.floor(Math.random()*lista.length)]

document.getElementById("resultado").innerHTML =
"Si compraste un <b>" + producto +
"</b>, Delta recomienda también: <b>" +
sugerencia +
"</b> 🛍️"

}