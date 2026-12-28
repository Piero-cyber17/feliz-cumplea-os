document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // MENSAJES LISTOS (edítalos a tu gusto cuando quieras)
  // =========================================================================
  const MENSAJES = {
    portada:
      "Hoy no es un día cualquiera: 18 años de risas, carácter y momentos que se quedan grabados.",
    lunar: [
      "Ese pequeño lunar en tu ojito tiene algo hipnótico: es el detalle que hace única tu mirada.",
      "Si el universo buscaba una firma discreta para tu cara, acertó de lleno con ese lunar."
    ],
    polaroids: [
      "1.47 m de pura actitud: versión compacta, carácter gigante y cero pasos en falso.",
      "Entre Pucca, Garu y ese toque rebelde de Kuromi: energía que ilumina cualquier sala.",
      "Ingeniería y cabeza fría: admiro muchísimo cómo peleas por lo que construyes."
    ],
    cartaFinal:
      "Feliz vuelta al sol, mi enana loca.\n\n" +
      "No necesito etiquetas para decirte lo importante que eres para mí: te quiero con todo lo que soy, me encanta verte crecer y, pase lo que pase, siempre voy a estar para cuidarte y protegerte con la vida."
  };

  // Ajusta la fecha si quieres contar hacia un día concreto
  const FECHA_REFERENCIA = new Date("2026-12-28T00:00:00-05:00");

  // Telón de entrada
  requestAnimationFrame(() => {
    setTimeout(() => document.body.classList.add("telon-fuera"), 160);
  });

  // Inyectar textos
  const elPortada = document.getElementById("texto-portada");
  const elLunar = document.getElementById("texto-lunar");
  const elCarta = document.getElementById("texto-carta");
  const elPolaroid = document.getElementById("polaroid");
  const elPolaroidTexto = document.getElementById("polaroid-texto");
  const elPolaroidSello = document.getElementById("polaroid-sello");

  if (elPortada) elPortada.textContent = MENSAJES.portada;
  if (elLunar) elLunar.textContent = MENSAJES.lunar[0] || "";
  if (elCarta) elCarta.textContent = MENSAJES.cartaFinal;

  let idxPolaroid = 0;
  function mostrarPolaroid(i) {
    if (!elPolaroid || !elPolaroidTexto || !elPolaroidSello) return;
    elPolaroid.classList.add("cambio");
    setTimeout(() => {
      idxPolaroid = i % MENSAJES.polaroids.length;
      elPolaroidSello.textContent = String(idxPolaroid + 1).padStart(2, "0");
      elPolaroidTexto.textContent = MENSAJES.polaroids[idxPolaroid] || "";
      elPolaroid.classList.remove("cambio");
    }, 180);
  }
  mostrarPolaroid(0);

  // Navegación entre portada y universo
  const portada = document.getElementById("portada");
  const universo = document.getElementById("universo");

  document.getElementById("btn-abrir")?.addEventListener("click", () => {
    if (portada) portada.hidden = true;
    if (universo) universo.hidden = false;
    document.body.classList.remove("fase-portada");
    document.body.classList.add("fase-universo");
    estallarGalaxia(140);
  });

  document.getElementById("btn-reiniciar")?.addEventListener("click", () => {
    if (universo) universo.hidden = true;
    if (portada) portada.hidden = false;
    document.body.classList.remove("fase-universo");
    document.body.classList.add("fase-portada");
  });

  // Núcleo / lunar
  let idxLunar = 0;
  function activarLunar() {
    const nucleo = document.getElementById("nucleo-lunar");
    nucleo?.classList.remove("activo");
    void nucleo?.offsetWidth;
    nucleo?.classList.add("activo");
    idxLunar = (idxLunar + 1) % MENSAJES.lunar.length;
    if (elLunar) elLunar.textContent = MENSAJES.lunar[idxLunar] || "";
    estallarGalaxia(85);
  }

  document.getElementById("nucleo-lunar")?.addEventListener("click", activarLunar);
  document.getElementById("btn-pulso")?.addEventListener("click", activarLunar);

  // Rotación de Polaroids
  document.getElementById("btn-polaroid-sig")?.addEventListener("click", () => {
    mostrarPolaroid(idxPolaroid + 1);
    estallarGalaxia(40);
  });

  document.getElementById("btn-lluvia")?.addEventListener("click", () => {
    estallarGalaxia(175);
  });

  // Contador inferior
  const elContador = document.getElementById("contador-tiempo");
  function actualizarContador() {
    if (!elContador) return;
    const diff = Math.abs(Date.now() - FECHA_REFERENCIA.getTime());
    const s = Math.floor(diff / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const seg = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    elContador.textContent = `${pad(d)}d · ${pad(h)}h · ${pad(m)}m · ${pad(seg)}s`;
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);

  // Galaxia + partículas en canvas (HiDPI + límite de partículas)
  const canvas = document.getElementById("galaxia-fx");
  const ctx = canvas?.getContext("2d");
  const paleta = ["#e11d48", "#9333ea", "#e9d5ff", "#fde047", "#fb7185", "#ffffff"];

  let chispas = [];
  let anguloEspiral = 0;
  let corriendo = false;

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function estallarGalaxia(cantidad = 90) {
    if (!ctx) return;
    const cupo = Math.max(0, 220 - chispas.length);
    const total = Math.min(cantidad, cupo);
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.42;

    for (let i = 0; i < total; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = 1.5 + Math.random() * 6.5;
      chispas.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 1.5,
        r: 2 + Math.random() * 4.5,
        vida: 1,
        color: paleta[Math.floor(Math.random() * paleta.length)]
      });
    }
    if (!corriendo) {
      corriendo = true;
      requestAnimationFrame(bucle);
    }
  }

  function bucle() {
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    anguloEspiral += 0.008;
    const cx = w * 0.5;
    const cy = h * 0.45;
    const brazos = 3;
    const puntos = Math.min(90, Math.floor(Math.min(w, h) / 6));

    for (let b = 0; b < brazos; b += 1) {
      for (let i = 0; i < puntos; i += 1) {
        const t = i / puntos;
        const radio = t * Math.min(w, h) * 0.44;
        const theta = t * 5.2 + (b * Math.PI * 2) / brazos + anguloEspiral;
        const px = cx + Math.cos(theta) * radio;
        const py = cy + Math.sin(theta) * radio * 0.72;
        ctx.fillStyle = b === 0 ? "rgba(225,29,72,0.28)" : "rgba(192,132,252,0.26)";
        ctx.beginPath();
        ctx.arc(px, py, 1.6 + (1 - t) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    chispas.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.09;
      p.vida -= 0.012;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.vida);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    chispas = chispas.filter((p) => p.vida > 0);
    if (chispas.length > 0 || document.body.classList.contains("fase-universo")) {
      requestAnimationFrame(bucle);
    } else {
      corriendo = false;
    }
  }

  requestAnimationFrame(bucle);
});