function analizar(){

let nombre = document.getElementById("nombre").value

let accion = Number(document.getElementById("accion").value)
let comedia = Number(document.getElementById("comedia").value)
let terror = Number(document.getElementById("terror").value)
let romance = Number(document.getElementById("romance").value)
let fantasia = Number(document.getElementById("fantasia").value)

if(nombre === ""){
document.getElementById("resultado").innerHTML =
"Por favor escribe tu nombre"
return
}

if(!accion || !comedia || !terror || !romance || !fantasia){
document.getElementById("resultado").innerHTML =
"Califica todos los géneros del 1 al 5"
return
}

let mayor = Math.max(accion, comedia, terror, romance, fantasia)

let generoFavorito = ""

if(mayor === accion){
generoFavorito = "Acción"
}

else if(mayor === comedia){
generoFavorito = "Comedia"
}

else if(mayor === terror){
generoFavorito = "Terror"
}

else if(mayor === romance){
generoFavorito = "Romance"
}

else if(mayor === fantasia){
generoFavorito = "Fantasía"
}

localStorage.setItem("generoFavorito", generoFavorito)
localStorage.setItem("usuario", nombre)

document.getElementById("resultado").innerHTML =
"Hola <b>" + nombre + "</b><br>" +
"Tu género favorito es: <b>" + generoFavorito + "</b> 🎬"

}

function recomendar(){

let usuario = document.getElementById("usuario").value

if(usuario === ""){
document.getElementById("resultado").innerHTML =
" Escribe un usuario"
return
}

let datos = {

Ana: {accion:5, comedia:2, drama:1, scifi:4, terror:1},

Luis: {accion:1, comedia:5, drama:2, scifi:1, terror:2},

Marta: {accion:2, comedia:1, drama:5, scifi:2, terror:1},

Juan: {accion:4, comedia:2, drama:1, scifi:5, terror:1},

Sara: {accion:1, comedia:3, drama:2, scifi:1, terror:5}

}


if(!datos[usuario]){
document.getElementById("resultado").innerHTML =
"Usuario no encontrado"
return
}

let generos = datos[usuario]

let mayor = Math.max(
generos.accion,
generos.comedia,
generos.drama,
generos.scifi,
generos.terror
)

let favorito = ""

if(mayor == generos.accion){
favorito = "Acción"
}

else if(mayor == generos.comedia){
favorito = "Comedia"
}

else if(mayor == generos.drama){
favorito = "Drama"
}

else if(mayor == generos.scifi){
favorito = "Ciencia Ficción"
}

else if(mayor == generos.terror){
favorito = "Terror"
}

let recomendacion = ""

if(favorito == "Acción"){
recomendacion = "Delta recomienda ver una película de acción 💥"
}

else if(favorito == "Comedia"){
recomendacion = "Delta recomienda ver una comedia divertida 😂"
}

else if(favorito == "Drama"){
recomendacion = "Delta recomienda ver una película dramática 🎭"
}

else if(favorito == "Ciencia Ficción"){
recomendacion = "Delta recomienda ver una película futurista 🚀"
}

else if(favorito == "Terror"){
recomendacion = "Delta recomienda ver una película de miedo 👻"
}

document.getElementById("resultado").innerHTML =
"Hola <b>" + usuario + "</b><br>" +
"Tu género favorito es: <b>" + favorito + "</b><br>" +
recomendacion

}