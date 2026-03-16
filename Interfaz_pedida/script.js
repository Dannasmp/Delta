const ultimaRecomendacion = {}

function recomendar(){

const nombre = document.getElementById("nombre").value
const genero = document.getElementById("genero").value


const peliculasPorGenero = {

accion:[
"Avengers: Endgame",
"Venom",
"Jumanji",
"Mad Max",
"John Wick"
],

comedia:[
"Donde están las rubias",
"Pequeño pero peligroso",
"Si saben cómo soy, para qué me invitan",
"Superbad",
"Usted no sabe quien soy yo"
],

terror:[
"Annabelle",
"El Conjuro",
"It",
"La Monja",
"El Exorcista",
"Chucky"
],

romance:[
"Titanic",
"Diario de una pasión",
"Yo antes de ti",
"Bajo la misma estrella",
"El diario de Bridget Jones"
],

fantasia:[
"Harry Potter",
"El Señor de los Anillos",
"Narnia",
"Alicia en el País de las Maravillas"
],

"comedia/terror":[
"Scary Movie",
"Zombieland",
"Shaun of the Dead"
]

}


const libros = {

"ciencia ficcion":[
"Interestelar",
"Star Wars",
"Blade Runner"
],

terror:[
"El Conjuro",
"It",
"El Exorcista", 
"Drácula"
], 

fantasia:[
"Harry Potter",
"Daughter of Lucifer",
"Daughter of Dracula",
"The Vampire Diaries",
"La biblia de los caídos"
],

amor_juvenil:[
"Bajo la misma estrella",
"El diario de Bridget Jones",
"Crepúsculo",
"Yo antes de ti"
]

}

const deportes = {

futbol:[
"Balón profesional",
"Guayos Nike",
"Camiseta oficial",
"Espinilleras"
]

}

const series = {

series_2000:[
"Friends",
"The Office",
"Gossip Girl",
"The Big Bang Theory",
"How I Met Your Mother"
],

series_adolescentes:[
"Riverdale",
"Stranger Things",
"Sex Education",
"Élite"
]

}

let recomendacion = ""


if(peliculasPorGenero[genero]){

const lista = peliculasPorGenero[genero]

const ultima = ultimaRecomendacion[genero]

const opciones = lista.filter(p => p !== ultima)

const seleccion = opciones.length > 0 ? opciones : lista

recomendacion = seleccion[Math.floor(Math.random()*seleccion.length)]

ultimaRecomendacion[genero] = recomendacion

}


else if(genero == "libro_scifi"){

const lista = libros["ciencia ficcion"]

recomendacion = lista[Math.floor(Math.random()*lista.length)]

}


else if(genero == "libro_terror"){

const lista = libros["terror"]

recomendacion = lista[Math.floor(Math.random()*lista.length)]

}


else if(genero == "deporte_futbol"){

const lista = deportes["futbol"]

recomendacion = lista[Math.floor(Math.random()*lista.length)]

}


else if(genero == "series_2000"){

const lista = series["series_2000"]

recomendacion = lista[Math.floor(Math.random()*lista.length)]

}


else if(genero == "series_adolescentes"){

const lista = series["series_adolescentes"]

recomendacion = lista[Math.floor(Math.random()*lista.length)]

}

else{

recomendacion = "Selecciona una opción válida"

}


document.getElementById("resultado").innerHTML =
"Hola " + nombre +
"<br> Delta recomienda: <b>" +
recomendacion +
"</b> 🎬"

}