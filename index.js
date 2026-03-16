function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

if(email === "" || password === ""){
document.getElementById("mensaje").innerHTML = "Por favor completa todos los campos"
}
else{
document.getElementById("mensaje").innerHTML = "Inicio de sesión simulado ✔"
}

}