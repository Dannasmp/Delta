const container = document.getElementById("movies-container")
const searchInput = document.getElementById("search")

const modal = document.getElementById("trailer-modal")
const video = document.getElementById("trailer-video")
const closeBtn = document.getElementById("close")

let peliculas = []

const posters = [

"https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
"https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
"https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
"https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"

]

for(let i=1;i<=120;i++){

let pelicula={

titulo:"Pelicula "+i,
poster:posters[Math.floor(Math.random()*posters.length)],
rating:(Math.random()*3+7).toFixed(1),
trailer:"https://www.youtube.com/embed/YoHD9XEInc0"

}

peliculas.push(pelicula)

}


function mostrarPeliculas(lista){

container.innerHTML=""

lista.forEach(p=>{

const movie=document.createElement("div")

movie.classList.add("movie")

movie.style.backgroundImage=`url(${p.poster})`

movie.innerHTML=`

<div class="movie-info">
<h4>${p.titulo}</h4>
<div class="rating">⭐ ${p.rating}</div>
</div>

`

movie.onclick=()=>abrirTrailer(p.trailer)

container.appendChild(movie)

})

}


function abrirTrailer(url){

video.src=url+"?autoplay=1"

modal.style.display="flex"

}


closeBtn.onclick=()=>{

modal.style.display="none"

video.src=""

}


searchInput.addEventListener("keyup",()=>{

let filtro=searchInput.value.toLowerCase()

let filtradas=peliculas.filter(p=>

p.titulo.toLowerCase().includes(filtro)

)

mostrarPeliculas(filtradas)

})


mostrarPeliculas(peliculas)