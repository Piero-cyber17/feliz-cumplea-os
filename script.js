const boton = document.getElementById("btn-abrir");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  mensaje.classList.toggle("oculto");
});