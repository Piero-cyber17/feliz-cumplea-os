(() => {
  const TEXTO_CARTA =
    "Feliz cumpleaños ñaña, espero y tengas un día increíble, sabes lo mucho que te aprecio y admiro, espero puedas cumplir todo lo que te propongas, te deseo el mejor de los éxitos, y siempre recuerda que estaré animándote para todo lo que te propongas, eres sin lugar a duda una persona increíble, eres inteligente, linda, valiente, disciplinada, cariñosa, graciosa, un poco loca y un poco enana también, pero aunque seas pequeña tienes un corazón enorme, en fin pásala increíble y te quiero Marianita, FELIZ CUMPLEAÑOS MI ENANA LOCA";

  const MENSAJES_CARTITAS = [
    {
      cara: "#art-pucca-cara",
      texto: "Las palabras no alcanzan para decirte lo mucho que te quiero, pero si tuviera que elegir una para definirte sería PERFECTA."
    },
    {
      cara: "#art-garu-cara",
      texto: "Hay atardeceres que enamoran por sus colores, pero ninguno se compara con la belleza que encuentro en tus ojos encantadores."
    },
    {
      cara: "#art-kuromi-cara",
      texto: "Tal vez no me sepa expresar muy bien, pero sé lo mucho que importas para mí y aunque ya no somos lo que fuimos ayer, el aprecio y amor que sentí por ti no se esfumará ni hoy ni nunca."
    },
    {
      cara: "#art-pucca-cara",
      texto: "Hoy empiezas una nueva etapa de tu vida y espero que te vaya de lo mejor en todo, al fin ya eres legal jsjsjsjs. Ve con todo, avanza sin mirar atrás y sin retroceder, conquista todo lo que te propongas, y recuerda que si alguna vez me necesitas aquí estaré para ti."
    }
  ];

  const PALABRAS_GALAXIA = [
    "linda", "inteligente", "cariñosa", "amable", "bondadosa",
    "alegre", "divertida", "loca", "enana", "curiosa",
    "gentil", "preciosa", "adorable", "perfecta",
    "empática", "auténtica", "noble", "íntegra", "leal",
    "honesta", "humilde", "modesta", "ingeniosa", "altruista",
    "atenta", "confiable", "entrañable", "perspicaz"
  ];

  // ==================== CELEBRACIÓN (PÉTALOS + CONFETI) ====================
  const celebCanvas = document.getElementById("canvas-celebracion");
  const celebCtx = celebCanvas.getContext("2d");
  const particulas = [];
  let cW = 0, cH = 0, cDPR = 1;

  function resizeCeleb() {
    cDPR = Math.min(window.devicePixelRatio || 1, 2);
    cW = window.innerWidth;
    cH = window.innerHeight;
    celebCanvas.width = Math.floor(cW * cDPR);
    celebCanvas.height = Math.floor(cH * cDPR);
    celebCtx.setTransform(cDPR, 0, 0, cDPR, 0, 0);
  }
  resizeCeleb();
  window.addEventListener("resize", resizeCeleb);

  function dispararCelebracion() {
    const cx = cW * 0.5, cy = cH * 0.44;
    const colores = ["#d45b78", "#9f1239", "#e5c07b", "#ddd6fe", "#fdf3ea"];
    for (let i = 0; i < 150; i++) {
      const ang = Math.random() * Math.PI * 2;
      const vel = 3.2 + Math.random() * 10.5;
      particulas.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 2.8,
        g: 0.13 + Math.random() * 0.07,
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        color: colores[i % colores.length],
        petalo: i % 3 !== 0,
        vida: 1
      });
    }
  }

  function loopCelebracion() {
    celebCtx.clearRect(0, 0, cW, cH);
    for (let i = particulas.length - 1; i >= 0; i--) {
      const p = particulas[i];
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.985; p.rot += p.vRot; p.vida -= 0.008;
      celebCtx.save();
      celebCtx.globalAlpha = Math.max(0, p.vida);
      celebCtx.translate(p.x, p.y);
      celebCtx.rotate(p.rot);
      celebCtx.fillStyle = p.color;
      if (p.petalo) {
        celebCtx.beginPath();
        celebCtx.ellipse(0, 0, p.size * 1.2, p.size * 0.62, 0, 0, Math.PI * 2);
        celebCtx.fill();
      } else {
        celebCtx.fillRect(-p.size * 0.45, -p.size * 0.45, p.size * 0.9, p.size * 0.65);
      }
      celebCtx.restore();
      if (p.vida <= 0 || p.y > cH + 40) particulas.splice(i, 1);
    }
    requestAnimationFrame(loopCelebracion);
  }
  loopCelebracion();

  // ==================== ACTO 0: SOBRE (3 PRESIONES) -> CARTA ====================
  const vistaSobre = document.getElementById("vista-sobre");
  const vistaCarta = document.getElementById("vista-carta");
  const cartaCuerpo = document.getElementById("carta-cuerpo");
  const sello = document.getElementById("sello-pucca");
  const sobre = document.getElementById("sobre");
  const pistaSello = document.getElementById("pista-sello");
  const grid = document.getElementById("cartitas-grid");
  const btnReiniciarTodo = document.getElementById("btn-reiniciar-todo");

  const visorCartita = document.getElementById("visor-cartita");
  const visorTexto = document.getElementById("visor-texto");
  const btnRetrocederCartita = document.getElementById("btn-retroceder-cartita");

  cartaCuerpo.textContent = TEXTO_CARTA;

  const PRESIONES_REQUERIDAS = 3;
  let presiones = 0;
  let abriendo = false;
  let resizeThreeRamo = () => {};
  let dispararRafagaRamo = () => {};

  function abrirCartaCompleta() {
    if (abriendo) return;
    abriendo = true;
    pistaSello.textContent = "¡abriendo!";
    sobre.classList.add("abierto");
    dispararCelebracion();

    vistaCarta.hidden = false;
    vistaCarta.scrollTop = 0;

    setTimeout(() => {
      vistaSobre.classList.add("saliendo");
      requestAnimationFrame(() => {
        vistaCarta.classList.add("visible");
      });
      setTimeout(() => {
        vistaSobre.hidden = true;
      }, 650);
    }, 450);
  }

  function registrarPresionSello(e) {
    if (e) e.stopPropagation();
    if (abriendo) return;

    presiones += 1;
    sello.classList.remove("golpe");
    void sello.offsetWidth;
    sello.classList.add("golpe");

    if (presiones >= PRESIONES_REQUERIDAS) {
      abrirCartaCompleta();
    }
  }

  sello.addEventListener("click", registrarPresionSello);

  // ==================== VISOR DE CARTITAS PEQUEÑAS ====================
  let cierreTimer = null;

  function abrirVisorCartita(texto) {
    if (cierreTimer) {
      clearTimeout(cierreTimer);
      cierreTimer = null;
    }
    visorTexto.textContent = texto;
    visorCartita.hidden = false;
    requestAnimationFrame(() => {
      visorCartita.classList.add("activa");
    });
  }

  function cerrarVisorCartita() {
    if (visorCartita.hidden) return;
    visorCartita.classList.remove("activa");
    cierreTimer = setTimeout(() => {
      visorCartita.hidden = true;
      cierreTimer = null;
    }, 280);
  }

  btnRetrocederCartita.addEventListener("click", cerrarVisorCartita);
  visorCartita.addEventListener("click", (e) => {
    if (e.target === visorCartita) cerrarVisorCartita();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarVisorCartita();
  });

  MENSAJES_CARTITAS.forEach(({ cara, texto }) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "cartita";
    card.innerHTML = `
      <svg class="cartita-cara" viewBox="0 0 200 165" aria-hidden="true"><use href="${cara}" /></svg>
      <span class="cartita-aviso">Toca para leer</span>
    `;
    card.addEventListener("click", () => abrirVisorCartita(texto));
    grid.appendChild(card);
  });

  // ==================== REINICIAR DESDE EL PRINCIPIO ====================
  btnReiniciarTodo.addEventListener("click", () => {
    cerrarVisorCartita();
    presiones = 0;
    abriendo = false;
    sobre.classList.remove("abierto");
    sello.classList.remove("golpe");
    pistaSello.textContent = "presiona hasta abrir";

    vistaCarta.classList.remove("visible", "oculta");
    vistaCarta.scrollTop = 0;
    vistaCarta.hidden = true;

    vistaSobre.hidden = false;
    vistaSobre.classList.remove("saliendo");
  });

  // ==================== NAVEGACIÓN ====================
  const vistaGalaxia = document.getElementById("vista-galaxia");
  const vistaRamo = document.getElementById("vista-ramo");
  let galaxiaActiva = false;
  let ramoActivo = false;

  document.getElementById("btn-galaxia").addEventListener("click", () => {
    cerrarVisorCartita();
    vistaCarta.classList.add("oculta");
    vistaGalaxia.classList.add("activa");
    galaxiaActiva = true;
    dispararExplosionGalaxia();
  });
  document.getElementById("btn-salir-galaxia").addEventListener("click", () => {
    galaxiaActiva = false;
    vistaGalaxia.classList.remove("activa");
    vistaCarta.classList.remove("oculta");
  });
  document.getElementById("btn-ramo").addEventListener("click", () => {
    cerrarVisorCartita();
    vistaCarta.classList.add("oculta");
    vistaRamo.classList.add("activa");
    ramoActivo = true;
    resizeThreeRamo();
    dispararRafagaRamo();
  });
  document.getElementById("btn-salir-ramo").addEventListener("click", () => {
    ramoActivo = false;
    vistaRamo.classList.remove("activa");
    vistaCarta.classList.remove("oculta");
  });

  // ==================== ACTO 1: GALAXIA 3D ====================
  const gCanvas = document.getElementById("canvas-galaxia");
  const gCtx = gCanvas.getContext("2d");
  const capaOrbital = document.getElementById("capa-orbital-galaxia");
  let gW = 0, gH = 0, gDPR = 1;

  function resizeGalaxia() {
    gDPR = Math.min(window.devicePixelRatio || 1, 2);
    gW = window.innerWidth; gH = window.innerHeight;
    gCanvas.width = Math.floor(gW * gDPR); gCanvas.height = Math.floor(gH * gDPR);
    gCtx.setTransform(gDPR, 0, 0, gDPR, 0, 0);
  }
  resizeGalaxia();
  window.addEventListener("resize", resizeGalaxia);

  const galaxiaPts = Array.from({ length: 1600 }, (_, i) => {
    const brazo = i % 4;
    const t = Math.pow(Math.random(), 0.72);
    return {
      radio: 28 + t * 350,
      angBase: (brazo * Math.PI * 2) / 4 + t * 5.6,
      spread: (Math.random() - 0.5) * (0.42 + t * 0.48),
      r: 0.9 + Math.random() * 2.4,
      t,
      speed: 0.002 + (1 - t) * 0.0024
    };
  });

  const corazonPts = Array.from({ length: 320 }, () => {
    const u = Math.random() * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(u), 3);
    const hy = -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u));
    const jitter = 0.85 + Math.random() * 0.24;
    return { x: hx * jitter, y: hy * jitter, z: (Math.random() - 0.5) * 18, r: 1.3 + Math.random() * 1.9 };
  });

  const palabrasOrbit = PALABRAS_GALAXIA.map((txt, idx) => {
    const el = document.createElement("div");
    el.className = "palabra-galaxia";
    el.textContent = txt;
    capaOrbital.appendChild(el);
    return { el, ang: (idx / PALABRAS_GALAXIA.length) * Math.PI * 2, radio: 175 + (idx % 4) * 58, yOff: ((idx % 5) - 2) * 24 };
  });

  const personajesOrbit = [
    { href: "#art-pucca", ang: 0, radio: 265, yOff: -12 },
    { href: "#art-garu", ang: (Math.PI * 2) / 3, radio: 265, yOff: 10 },
    { href: "#art-kuromi", ang: (Math.PI * 4) / 3, radio: 265, yOff: -6 }
  ].map((cfg) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 200 165");
    svg.classList.add("personaje-orbita");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", cfg.href);
    svg.appendChild(use);
    capaOrbital.appendChild(svg);
    return { el: svg, ...cfg };
  });

  let rotY = 0, tiltX = 0.52, pulsoExp = 0, gTime = 0, dragging = false, lx = 0, ly = 0;
  const ondas = [], chispas = [];

  function dispararExplosionGalaxia() {
    const cx = gW * 0.5, cy = gH * 0.5;
    pulsoExp = 2.4;
    ondas.push({ r: 10, maxR: Math.max(gW, gH) * 0.78, alpha: 1, color: "#d45b78" });
    ondas.push({ r: 6, maxR: Math.max(gW, gH) * 0.56, alpha: 0.92, color: "#c4b5fd" });
    const cols = ["#d45b78", "#e5c07b", "#c4b5fd", "#67c5f0", "#f2c6d0", "#fdf3ea"];
    for (let i = 0; i < 180; i++) {
      const ang = (Math.PI * 2 * i) / 180 + (Math.random() - 0.5) * 0.15;
      const spd = 4.5 + Math.random() * 11.5;
      chispas.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, size: 2.2 + Math.random() * 4.4, vida: 1, decay: 0.014 + Math.random() * 0.014, color: cols[i % cols.length] });
    }
  }

  document.getElementById("btn-explosion").addEventListener("click", dispararExplosionGalaxia);
  gCanvas.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lx) * 0.008;
    tiltX = Math.max(0.18, Math.min(1.15, tiltX + (e.clientY - ly) * 0.005));
    lx = e.clientX; ly = e.clientY;
  });
  window.addEventListener("pointerup", () => { dragging = false; });

  function tickGalaxia() {
    gTime += 0.016;
    if (galaxiaActiva) {
      if (!dragging) rotY += 0.0042;
      pulsoExp *= 0.93;
      gCtx.clearRect(0, 0, gW, gH);
      const cx = gW * 0.5, cy = gH * 0.5, escala = Math.min(gW, gH) / 560;
      const cosT = Math.cos(tiltX), sinT = Math.sin(tiltX);

      const grad = gCtx.createRadialGradient(cx, cy, 8, cx, cy, 230 * escala);
      grad.addColorStop(0, "rgba(180, 62, 96, 0.24)");
      grad.addColorStop(0.55, "rgba(126, 34, 206, 0.14)");
      grad.addColorStop(1, "rgba(9, 4, 18, 0)");
      gCtx.fillStyle = grad;
      gCtx.beginPath();
      gCtx.arc(cx, cy, 230 * escala, 0, Math.PI * 2);
      gCtx.fill();

      for (const p of galaxiaPts) {
        const ang = p.angBase + rotY * (0.7 + p.speed * 180) + p.spread;
        const rad = p.radio * escala * (1 + pulsoExp * 0.14 * p.t);
        const x3 = Math.cos(ang) * rad, z3 = Math.sin(ang) * rad;
        const yRot = z3 * sinT, zRot = z3 * cosT, persp = 560 / (560 + zRot);
        const r = Math.round(225 - p.t * 95), g = Math.round(78 + p.t * 14), b = Math.round(118 + p.t * 112);
        gCtx.fillStyle = `rgba(${r},${g},${b},${Math.max(0.16, Math.min(0.94, (1 - p.t * 0.45) * persp))})`;
        gCtx.beginPath();
        gCtx.arc(cx + x3 * persp, cy + yRot * persp, p.r * persp, 0, Math.PI * 2);
        gCtx.fill();
      }

      const latido = 1 + Math.sin(gTime * 3.4) * 0.08 + pulsoExp * 0.22;
      const rotH = Math.sin(gTime * 0.7) * 0.35, cosH = Math.cos(rotH), sinH = Math.sin(rotH);
      for (const c of corazonPts) {
        const rx = (c.x * cosH - c.z * sinH) * latido * escala * 4.5;
        const rz = (c.x * sinH + c.z * cosH) * latido * escala * 4.5;
        const ry = c.y * latido * escala * 4.5, persp = 420 / (420 + rz);
        gCtx.fillStyle = `rgba(242, 198, 208, ${Math.min(1, 0.62 + persp * 0.38)})`;
        gCtx.beginPath();
        gCtx.arc(cx + rx * persp, cy - 12 * escala + ry * persp, c.r * persp, 0, Math.PI * 2);
        gCtx.fill();
      }

      for (let i = ondas.length - 1; i >= 0; i--) {
        const o = ondas[i];
        o.r += (o.maxR - o.r) * 0.09 + 6; o.alpha *= 0.92;
        gCtx.save(); gCtx.globalAlpha = Math.max(0, o.alpha); gCtx.strokeStyle = o.color; gCtx.lineWidth = 4 * o.alpha + 1;
        gCtx.beginPath(); gCtx.arc(cx, cy, o.r, 0, Math.PI * 2); gCtx.stroke(); gCtx.restore();
        if (o.alpha < 0.03) ondas.splice(i, 1);
      }

      for (let i = chispas.length - 1; i >= 0; i--) {
        const sp = chispas[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.vx *= 0.96; sp.vy *= 0.96; sp.vida -= sp.decay;
        gCtx.save(); gCtx.globalAlpha = Math.max(0, sp.vida); gCtx.fillStyle = sp.color;
        gCtx.beginPath(); gCtx.arc(sp.x, sp.y, sp.size * sp.vida + 0.6, 0, Math.PI * 2); gCtx.fill(); gCtx.restore();
        if (sp.vida <= 0) chispas.splice(i, 1);
      }

      for (const item of palabrasOrbit) {
        const a = item.ang + rotY * 0.85, rad = item.radio * escala;
        const x3 = Math.cos(a) * rad, z3 = Math.sin(a) * rad;
        const yRot = z3 * sinT + item.yOff * escala, zRot = z3 * cosT, persp = 560 / (560 + zRot);
        item.el.style.left = `${cx + x3 * persp}px`;
        item.el.style.top = `${cy + yRot * persp}px`;
        item.el.style.fontSize = `${Math.max(10, Math.min(14.5, 11.8 * persp))}px`;
        item.el.style.opacity = String(Math.max(0.24, Math.min(0.94, persp * 0.88)));
        item.el.style.zIndex = zRot > 0 ? "7" : "3";
      }

      for (const p of personajesOrbit) {
        const a = p.ang + rotY, rad = p.radio * escala;
        const x3 = Math.cos(a) * rad, z3 = Math.sin(a) * rad;
        const yRot = z3 * sinT + p.yOff * escala, zRot = z3 * cosT, persp = 560 / (560 + zRot);
        const flotar = Math.sin(gTime * 2.5 + p.ang) * 6;
        p.el.style.left = `${cx + x3 * persp}px`;
        p.el.style.top = `${cy + yRot * persp + flotar}px`;
        p.el.style.transform = `translate(-50%, -50%) scale(${Math.max(0.58, Math.min(1.24, persp))})`;
        p.el.style.opacity = String(Math.max(0.38, Math.min(0.98, persp * 0.95)));
        p.el.style.zIndex = zRot > 0 ? "8" : "2";
      }
    }
    requestAnimationFrame(tickGalaxia);
  }
  tickGalaxia();

  // ==================== ACTO 2: RAMO 3D REAL ====================
  const canDynamicImport = window.location.protocol !== "file:" && typeof document.createElement("script").noModule === "boolean";
  if (canDynamicImport) {
    new Function("return import('three')")().then((THREE) => {
      const contenedorRamo = document.getElementById("contenedor-ramo-3d");
      const sceneRamo = new THREE.Scene();
      const cameraRamo = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
      cameraRamo.position.set(0, 2.35, 13.8);
      cameraRamo.lookAt(0, 1.35, 0);

      const rendererRamo = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      rendererRamo.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      rendererRamo.toneMapping = THREE.ACESFilmicToneMapping;
      rendererRamo.toneMappingExposure = 1.14;
      contenedorRamo.appendChild(rendererRamo.domElement);

      function crearTexturaPapel(baseHex, granoAlpha = 0.06) {
        const c = document.createElement("canvas");
        c.width = 256; c.height = 256;
        const x = c.getContext("2d");
        x.fillStyle = baseHex;
        x.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 2400; i++) {
          x.fillStyle = Math.random() > 0.5
            ? `rgba(255,255,255,${granoAlpha})`
            : `rgba(25,10,18,${granoAlpha * 0.85})`;
          x.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 1.6, Math.random() * 1.6);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 2);
        return tex;
      }

      sceneRamo.add(new THREE.HemisphereLight(0xfbe8ef, 0x1a0d26, 1.12));

      const keyLight = new THREE.DirectionalLight(0xfff1e2, 2.4);
      keyLight.position.set(6, 12, 9);
      sceneRamo.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xeab5c6, 0.92);
      fillLight.position.set(-8, 5, 4);
      sceneRamo.add(fillLight);

      const rimLightRamo = new THREE.PointLight(0xd8b4fe, 2.1, 28);
      rimLightRamo.position.set(-5, 6, -7);
      sceneRamo.add(rimLightRamo);

      const ramoRoot = new THREE.Group();
      sceneRamo.add(ramoRoot);

      function crearGeometriaPetalo(ancho = 0.72, largo = 1.42, curva = 0.32) {
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.bezierCurveTo(ancho * 0.82, largo * 0.2, ancho * 0.96, largo * 0.72, 0, largo);
        shape.bezierCurveTo(-ancho * 0.96, largo * 0.72, -ancho * 0.82, largo * 0.2, 0, 0);

        const geo = new THREE.ShapeGeometry(shape, 14);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const px = pos.getX(i), py = pos.getY(i);
          const t = py / largo;
          const copa = Math.sin(t * Math.PI) * curva;
          const arqueo = Math.pow(t, 1.75) * (curva * 0.72);
          const canal = (1 - Math.min(1, Math.abs(px) / (ancho * 0.8 + 0.01))) * 0.07 * t;
          pos.setZ(i, copa - arqueo + canal);
        }
        geo.computeVertexNormals();
        return geo;
      }

      const texPapel = crearTexturaPapel("#f1e2d6", 0.07);
      const envolturaGeo = new THREE.CylinderGeometry(3.25, 0.62, 4.3, 32, 1, true);
      const posEnv = envolturaGeo.attributes.position;
      for (let i = 0; i < posEnv.count; i++) {
        const x = posEnv.getX(i), y = posEnv.getY(i), z = posEnv.getZ(i);
        const ang = Math.atan2(z, x);
        const hNorm = (y + 2.15) / 4.3;
        const pliegue = 1 + Math.cos(ang * 7) * 0.055 * hNorm;
        posEnv.setX(i, x * pliegue);
        posEnv.setZ(i, z * pliegue);
      }
      envolturaGeo.computeVertexNormals();

      const envoltura = new THREE.Mesh(
        envolturaGeo,
        new THREE.MeshStandardMaterial({ map: texPapel, color: 0xf1e2d6, roughness: 0.78, side: THREE.DoubleSide })
      );
      envoltura.position.set(0, -1.75, 0);
      ramoRoot.add(envoltura);

      const fondoCono = new THREE.Mesh(
        new THREE.CircleGeometry(2.55, 28),
        new THREE.MeshStandardMaterial({ color: 0x243b2c, roughness: 0.88, side: THREE.DoubleSide })
      );
      fondoCono.rotation.x = -Math.PI / 2;
      fondoCono.position.set(0, 0.12, 0);
      ramoRoot.add(fondoCono);

      const cintaMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.36, metalness: 0.2 });
      const cinta = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.13, 14, 36), cintaMat);
      cinta.rotation.x = Math.PI / 2;
      cinta.position.set(0, -2.25, 0);
      ramoRoot.add(cinta);

      for (const dir of [-1, 1]) {
        const gajo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.11, 12, 24), cintaMat);
        gajo.position.set(dir * 0.48, -2.25, 1.18);
        gajo.rotation.y = dir * 0.45;
        ramoRoot.add(gajo);
      }

      const talloMat = new THREE.MeshStandardMaterial({ color: 0x3b6649, roughness: 0.62 });
      const hojaGeo = crearGeometriaPetalo(0.44, 1.25, 0.18);
      const hojaMat = new THREE.MeshStandardMaterial({ color: 0x4d7c5c, roughness: 0.54, side: THREE.DoubleSide });
      const petaloGeo = crearGeometriaPetalo(0.68, 1.38, 0.3);
      const anteraMat = new THREE.MeshStandardMaterial({ color: 0xe5c07b, emissive: 0xb48a3e, emissiveIntensity: 0.28, roughness: 0.32 });
      const filamentoMat = new THREE.MeshStandardMaterial({ color: 0xf7efe0, roughness: 0.5 });

      function crearCabezaLirio(escala = 1, colorBase = 0xb83352, colorPunta = 0xf2c6d0) {
        const flor = new THREE.Group();
        flor.scale.setScalar(escala);

        const matExterior = new THREE.MeshStandardMaterial({ color: colorBase, roughness: 0.42, side: THREE.DoubleSide });
        const matInterior = new THREE.MeshStandardMaterial({ color: colorPunta, roughness: 0.38, emissive: colorBase, emissiveIntensity: 0.08, side: THREE.DoubleSide });

        for (let i = 0; i < 6; i++) {
          const pivote = new THREE.Group();
          pivote.rotation.y = (i / 6) * Math.PI * 2;
          const p = new THREE.Mesh(petaloGeo, matExterior);
          p.rotation.x = -0.92;
          pivote.add(p);
          flor.add(pivote);
        }

        for (let i = 0; i < 6; i++) {
          const pivote = new THREE.Group();
          pivote.rotation.y = (i / 6) * Math.PI * 2 + Math.PI / 6;
          const p = new THREE.Mesh(petaloGeo, matInterior);
          p.scale.setScalar(0.76);
          p.position.y = 0.14;
          p.rotation.x = -0.58;
          pivote.add(p);
          flor.add(pivote);
        }

        const centro = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), anteraMat);
        centro.position.y = 0.22;
        flor.add(centro);

        for (let i = 0; i < 6; i++) {
          const estambre = new THREE.Group();
          estambre.rotation.y = (i / 6) * Math.PI * 2 + 0.25;
          const fil = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.68, 6), filamentoMat);
          fil.position.set(0, 0.44, 0.12);
          fil.rotation.x = 0.22;
          const antera = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.1, 4, 8), anteraMat);
          antera.position.set(0, 0.78, 0.2);
          antera.rotation.z = Math.PI / 2;
          estambre.add(fil, antera);
          flor.add(estambre);
        }
        return flor;
      }

      const paletaFlores = [
        [0x9f1239, 0xf7dce3],
        [0xb83352, 0xfbe9ee],
        [0xd46a82, 0xfff5f7],
        [0x9d2b53, 0xf5e3ec],
        [0xc95b78, 0xfdf0f3],
        [0xe11d48, 0xfde6ec]
      ];

      const anillos = [
        { count: 3, radio: 0.72, yBase: 2.38, tilt: 0.22, escala: 1.02 },
        { count: 6, radio: 1.72, yBase: 1.92, tilt: 0.46, escala: 0.9 },
        { count: 6, radio: 2.52, yBase: 1.28, tilt: 0.74, escala: 0.8 }
      ];

      let colorIdx = 0;
      for (const anillo of anillos) {
        for (let i = 0; i < anillo.count; i++) {
          const ang = (i / anillo.count) * Math.PI * 2 + (anillo.radio * 0.4);
          const [base, punta] = paletaFlores[colorIdx % paletaFlores.length];
          colorIdx += 1;

          const fx = Math.cos(ang) * anillo.radio;
          const fy = anillo.yBase + ((i % 2) * 0.14);
          const fz = Math.sin(ang) * anillo.radio;

          const curvaTallo = new THREE.CatmullRomCurve3([
            new THREE.Vector3(fx, fy - 0.1, fz),
            new THREE.Vector3(fx * 0.72, fy - 0.95, fz * 0.72),
            new THREE.Vector3(fx * 0.34, 0.15, fz * 0.34)
          ]);
          ramoRoot.add(new THREE.Mesh(new THREE.TubeGeometry(curvaTallo, 10, 0.075, 7, false), talloMat));

          const hoja = new THREE.Mesh(hojaGeo, hojaMat);
          hoja.position.set(fx * 0.88, fy - 0.65, fz * 0.88);
          hoja.rotation.set(0.95, -ang, 0.25);
          hoja.scale.setScalar(0.68);
          ramoRoot.add(hoja);

          const flor = crearCabezaLirio(anillo.escala, base, punta);
          flor.position.set(fx, fy, fz);
          flor.rotation.order = "YXZ";
          flor.rotation.y = -ang;
          flor.rotation.x = anillo.tilt;
          ramoRoot.add(flor);
        }
      }

      const polenCount = 90;
      const polenPos = new Float32Array(polenCount * 3);
      for (let i = 0; i < polenCount; i++) {
        polenPos[i * 3] = (Math.random() - 0.5) * 9;
        polenPos[i * 3 + 1] = -1 + Math.random() * 7;
        polenPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
      }
      const polenGeo = new THREE.BufferGeometry();
      polenGeo.setAttribute("position", new THREE.BufferAttribute(polenPos, 3));
      const polenPoints = new THREE.Points(polenGeo, new THREE.PointsMaterial({ color: 0xe5c07b, size: 0.12, transparent: true, opacity: 0.78 }));
      sceneRamo.add(polenPoints);

      function crearGeometriaAla(lado = 1) {
        const s = new THREE.Shape();
        s.moveTo(0, 0);
        s.bezierCurveTo(lado * 0.45, 0.55, lado * 1.35, 0.78, lado * 1.25, 0.12);
        s.bezierCurveTo(lado * 1.18, -0.22, lado * 0.65, -0.15, lado * 0.48, -0.05);
        s.bezierCurveTo(lado * 0.92, -0.45, lado * 0.75, -0.95, lado * 0.18, -0.78);
        s.bezierCurveTo(lado * 0.04, -0.5, 0, -0.2, 0, 0);
        const geo = new THREE.ShapeGeometry(s, 16);
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          p.setZ(i, Math.sin(Math.abs(p.getX(i)) * 1.8) * 0.12 + Math.cos(p.getY(i) * 2.2) * 0.05);
        }
        geo.computeVertexNormals();
        return geo;
      }

      const cuerpoGeo = new THREE.CapsuleGeometry(0.06, 0.58, 6, 10);
      const cuerpoMat = new THREE.MeshStandardMaterial({ color: 0x160f24, roughness: 0.5 });

      function crearMariposa(colorHex, emissiveHex) {
        const grupo = new THREE.Group();
        const alaMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          emissive: emissiveHex,
          emissiveIntensity: 0.3,
          roughness: 0.26,
          metalness: 0.14,
          side: THREE.DoubleSide
        });
        const alaDer = new THREE.Mesh(crearGeometriaAla(1), alaMat);
        const alaIzq = new THREE.Mesh(crearGeometriaAla(-1), alaMat);
        alaDer.rotation.x = Math.PI / 2;
        alaIzq.rotation.x = Math.PI / 2;
        const cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
        cuerpo.rotation.x = Math.PI / 2;
        grupo.add(alaDer, alaIzq, cuerpo);
        return { grupo, alaDer, alaIzq };
      }

      const mariposaPrincipal = crearMariposa(0x67c5f0, 0x0c4a6e);
      sceneRamo.add(mariposaPrincipal.grupo);

      const coloresMariposas = [
        [0xf472b6, 0x831843],
        [0xc084fc, 0x4c1d95],
        [0xfbbf24, 0x78350f],
        [0x38bdf8, 0x0c4a6e],
        [0xfb7185, 0x881337],
        [0x34d399, 0x064e3b]
      ];
      const mariposasFrente = [];
      for (let i = 0; i < 24; i++) {
        const [col, emi] = coloresMariposas[i % coloresMariposas.length];
        const m = crearMariposa(col, emi);
        m.grupo.visible = false;
        sceneRamo.add(m.grupo);
        mariposasFrente.push({
          ...m,
          x: 0,
          yBase: 2.2,
          z: 7.5,
          vx: 4.5,
          freq: 2.2,
          amp: 0.6,
          fase: Math.random() * Math.PI * 2,
          edad: 0,
          duracion: 2.2
        });
      }

      dispararRafagaRamo = function () {
        for (let i = 0; i < mariposasFrente.length; i++) {
          const m = mariposasFrente[i];
          const desdeIzquierda = i % 2 === 0;
          m.grupo.visible = true;
          m.x = desdeIzquierda ? (-10.5 - Math.random() * 4.5) : (10.5 + Math.random() * 4.5);
          m.yBase = 0.2 + Math.random() * 4.4;
          m.z = 5.6 + Math.random() * 4.8;
          m.vx = (desdeIzquierda ? 1 : -1) * (6.2 + Math.random() * 3.6);
          m.freq = 1.8 + Math.random() * 1.6;
          m.amp = 0.35 + Math.random() * 0.55;
          m.fase = Math.random() * Math.PI * 2;
          m.edad = -Math.random() * 0.45;
          m.duracion = 2.6 + Math.random() * 0.9;
          m.grupo.scale.setScalar(0.68 + Math.random() * 0.26);
          m.grupo.position.set(m.x, m.yBase, m.z);
          m.grupo.rotation.set(0, desdeIzquierda ? Math.PI / 2 : -Math.PI / 2, 0);
        }
      };

      let ramoDrag = false, rlx = 0, rly = 0, ramoRotY = 0, ramoRotX = 0.08;
      contenedorRamo.addEventListener("pointerdown", (e) => { ramoDrag = true; rlx = e.clientX; rly = e.clientY; });
      window.addEventListener("pointermove", (e) => {
        if (!ramoDrag) return;
        ramoRotY += (e.clientX - rlx) * 0.008;
        ramoRotX = Math.max(-0.35, Math.min(0.45, ramoRotX + (e.clientY - rly) * 0.005));
        rlx = e.clientX; rly = e.clientY;
      });
      window.addEventListener("pointerup", () => { ramoDrag = false; });

      resizeThreeRamo = function () {
        const rw = contenedorRamo.clientWidth || window.innerWidth;
        const rh = contenedorRamo.clientHeight || window.innerHeight;
        cameraRamo.aspect = rw / rh;
        cameraRamo.updateProjectionMatrix();
        rendererRamo.setSize(rw, rh, false);
      };
      resizeThreeRamo();
      window.addEventListener("resize", resizeThreeRamo);

      const relojRamo = new THREE.Clock();
      function animateThreeRamo() {
        const dt = Math.min(0.05, relojRamo.getDelta());
        const t = relojRamo.elapsedTime;
        if (ramoActivo) {
          if (!ramoDrag) ramoRotY += 0.0045;
          ramoRoot.rotation.y = ramoRotY;
          ramoRoot.rotation.x = ramoRotX;
          ramoRoot.position.y = Math.sin(t * 1.4) * 0.14;

          for (const m of mariposasFrente) {
            if (!m.grupo.visible) continue;
            m.edad += dt;
            if (m.edad < 0) continue;
            m.x += m.vx * dt;
            const y = m.yBase + Math.sin(t * m.freq + m.fase) * m.amp;
            m.grupo.position.set(m.x, y, m.z);
            m.grupo.rotation.z = Math.cos(t * m.freq + m.fase) * 0.14;
            const a = Math.sin(t * 16 + m.fase) * 0.82;
            m.alaDer.rotation.z = a;
            m.alaIzq.rotation.z = -a;
            if (m.edad >= m.duracion || Math.abs(m.x) > 14.5) {
              m.grupo.visible = false;
            }
          }

          const angVuelo = t * 1.05;
          mariposaPrincipal.grupo.position.set(
            Math.cos(angVuelo) * 3.85,
            3.85 + Math.sin(t * 2.1) * 0.65,
            Math.sin(angVuelo) * 3.05
          );
          mariposaPrincipal.grupo.rotation.y = -angVuelo + Math.PI / 2;
          mariposaPrincipal.grupo.rotation.z = Math.sin(t * 2.1) * 0.18;

          const aleteo = Math.sin(t * 14) * 0.78;
          mariposaPrincipal.alaDer.rotation.z = aleteo;
          mariposaPrincipal.alaIzq.rotation.z = -aleteo;

          polenPoints.rotation.y = t * 0.08;
          rendererRamo.render(sceneRamo, cameraRamo);
        }
        requestAnimationFrame(animateThreeRamo);
      }
      animateThreeRamo();
    }).catch(() => {});
  }
})();