const CONFIG = {
  nombre: "mi vida", // Cambia esto por su nombre o apodo
  carta:
    "Feliz vuelta al sol. Ojalá este nuevo año te traiga calma, metas cumplidas y muchísimos motivos para sonreír. Aquí voy a seguir celebrándote."
};

const nombreEl = document.getElementById("nombre");
const btnSorpresa = document.getElementById("btn-sorpresa");
const btnConfeti = document.getElementById("btn-confeti");
const sorpresaEl = document.getElementById("sorpresa");
const cartaEl = document.getElementById("texto-carta");

nombreEl.textContent = CONFIG.nombre;

function escribirTexto(elemento, texto, velocidad = 26) {
  elemento.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    elemento.textContent += texto.charAt(i);
    i += 1;
    if (i >= texto.length) clearInterval(timer);
  }, velocidad);
}

// Confeti ligero en canvas
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let piezas = [];
let animando = false;

function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

function lanzarConfeti(cantidad = 110) {
  const colores = ["#ff7aa2", "#ffd166", "#a8dadc", "#f7f4fb", "#c77dff"];
  for (let i = 0; i < cantidad; i += 1) {
    piezas.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 6 + Math.random() * 7,
      h: 10 + Math.random() * 10,
      vy: 2.2 + Math.random() * 3.8,
      vx: -1.8 + Math.random() * 3.6,
      rot: Math.random() * Math.PI * 2,
      vRot: -0.12 + Math.random() * 0.24,
      color: colores[Math.floor(Math.random() * colores.length)]
    });
  }
  if (!animando) {
    animando = true;
    requestAnimationFrame(dibujarConfeti);
  }
}

function dibujarConfeti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  piezas.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  piezas = piezas.filter((p) => p.y < canvas.height + 30);

  if (piezas.length > 0) {
    requestAnimationFrame(dibujarConfeti);
  } else {
    animando = false;
  }
}

btnSorpresa.addEventListener("click", () => {
  btnSorpresa.hidden = true;
  sorpresaEl.hidden = false;
  escribirTexto(cartaEl, CONFIG.carta);
  lanzarConfeti(130);
});

btnConfeti.addEventListener("click", () => {
  lanzarConfeti(90);
});