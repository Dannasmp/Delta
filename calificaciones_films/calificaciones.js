function analizar(){

let nombre = document.getElementById("nombre").value

let accion = Number(document.getElementById("accion").value)
let comedia = Number(document.getElementById("comedia").value)
let terror = Number(document.getElementById("terror").value)
let romance = Number(document.getElementById("romance").value)
let fantasia = Number(document.getElementById("fantasia").value)

if(nombre === ""){
document.getElementById("resultado").innerHTML =
" Por favor escribe tu nombre"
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