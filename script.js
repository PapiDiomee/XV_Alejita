// 1. FONDO DE ESTRELLITAS AMARILLITAS BRILLANTES Y ESTRELLAS FUGACES VISIBLES
const canvas = document.getElementById('cielo');
const ctx = canvas.getContext('2d');
let ancho = 0;
let alto = 0;
let estrellas = [];
let fugaces = [];

function aleatorio(min, max) {
  return min + Math.random() * (max - min);
}

function crearEstrellas() {
  estrellas = [];
  const cantidad = Math.min(125, Math.floor((ancho * alto) / 6500));
  for (let i = 0; i < cantidad; i++) {
    estrellas.push({
      x: aleatorio(0, ancho),
      y: aleatorio(0, alto),
      radio: aleatorio(0.8, 2.1),
      fase: aleatorio(0, Math.PI * 2),
      velocidad: aleatorio(0.0018, 0.0042),
      calida: Math.random() < 0.85
    });
  }
}

function ajustarCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  ancho = window.innerWidth;
  alto = window.innerHeight;
  canvas.width = ancho * dpr;
  canvas.height = alto * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  crearEstrellas();
}

function lanzarFugaz() {
  fugaces.push({
    x: aleatorio(ancho * 0.1, ancho * 1.05),
    y: aleatorio(-20, alto * 0.4),
    vx: aleatorio(-7.5, -4.8),
    vy: aleatorio(3.6, 5.8),
    vida: 1
  });
}

function animarCielo(tiempo) {
  ctx.clearRect(0, 0, ancho, alto);

  // Estrellitas amarillas brillantes titilando con halo suave
  for (let i = 0; i < estrellas.length; i++) {
    const e = estrellas[i];
    const pulso = Math.abs(Math.sin(tiempo * e.velocidad + e.fase));
    const brillo = 0.25 + 0.75 * pulso;

    if (e.calida) {
      // Halo dorado suave
      ctx.fillStyle = `rgba(255, 215, 95, ${brillo * 0.22})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radio * 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Centro amarillo brillante
      ctx.fillStyle = `rgba(255, 232, 130, ${brillo})`;
    } else {
      ctx.fillStyle = `rgba(255, 248, 210, ${brillo})`;
    }

    ctx.beginPath();
    ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
    ctx.fill();
  }

  // Estrellas fugaces más notorias
  if (Math.random() < 0.014 && fugaces.length < 3) {
    lanzarFugaz();
  }

  for (let j = fugaces.length - 1; j >= 0; j--) {
    const f = fugaces[j];
    f.x += f.vx;
    f.y += f.vy;
    f.vida -= 0.015;

    const alfa = Math.max(0, f.vida);
    const colaX = f.x - f.vx * 18;
    const colaY = f.y - f.vy * 18;

    // Estela luminosa dorada/blanca
    const grad = ctx.createLinearGradient(f.x, f.y, colaX, colaY);
    grad.addColorStop(0, `rgba(255, 244, 185, ${alfa})`);
    grad.addColorStop(0.45, `rgba(255, 214, 102, ${alfa * 0.55})`);
    grad.addColorStop(1, 'rgba(255, 214, 102, 0)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.lineTo(colaX, colaY);
    ctx.stroke();

    // Punto brillante en la punta de la estrella fugaz
    ctx.fillStyle = `rgba(255, 250, 220, ${alfa})`;
    ctx.beginPath();
    ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
    ctx.fill();

    if (f.vida <= 0 || f.x < -150 || f.y > alto + 150) {
      fugaces.splice(j, 1);
    }
  }

  requestAnimationFrame(animarCielo);
}

window.addEventListener('resize', ajustarCanvas);
ajustarCanvas();
// Lanza una estrella fugaz inicial al cargar para que la note enseguida
setTimeout(lanzarFugaz, 600);
requestAnimationFrame(animarCielo);

// 2. CARTA CON APERTURA Y ESCRITURA GRADUAL
const mensajeCarta = `Querida Alejita,

Hoy celebras tus 15 años y no quería dejar pasar este día sin hacerte un detalle especial que pudieras guardar siempre.

Admiro mucho la persona que eres, tu alegría, tu cariño, tu sencilles y el compromiso tan bonito que tienes en nuestra parroquia. Que Dios te bendiga muchísimo en esta nueva etapa, te llene de sabiduría, salud y momentos inolvidables junto a las personas que te quieren.

¡Te quiero muchisimoo!`;

const sobre = document.getElementById('sobre');
const hojaCarta = document.getElementById('hojaCarta');
const textoMaquina = document.getElementById('textoMaquina');
let cartaAbierta = false;

function abrirCarta() {
  if (cartaAbierta) return;
  cartaAbierta = true;

  sobre.classList.add('abierto');
  lanzarFugaz();

  setTimeout(() => {
    hojaCarta.classList.remove('oculto');
    escribirTexto(mensajeCarta, textoMaquina, 26);
  }, 600);
}

sobre.addEventListener('click', abrirCarta);
sobre.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    abrirCarta();
  }
});

function escribirTexto(texto, elemento, velocidad) {
  let i = 0;
  function paso() {
    if (i < texto.length) {
      elemento.textContent += texto.charAt(i);
      i++;
      setTimeout(paso, velocidad);
    }
  }
  paso();
}

// 3. ADIVINANZA DEL APODO ("Bucaro") Y REVELACIÓN DE FOTO JUNTOS
const inputApodo = document.getElementById('inputApodo');
const btnComprobar = document.getElementById('btnComprobar');
const mensajePista = document.getElementById('mensajePista');
const cajaAdivinar = document.getElementById('cajaAdivinar');
const tarjetaFinal = document.getElementById('tarjetaFinal');

function verificarApodo() {
  const respuesta = inputApodo.value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

  if (!respuesta) {
    mensajePista.textContent = 'Escribe un apodo primero.';
    return;
  }

  if (respuesta === 'bucaro') {
    cajaAdivinar.classList.add('oculto');
    tarjetaFinal.classList.remove('oculto');
    lanzarFugaz();
    setTimeout(lanzarFugaz, 350);
  } else if (respuesta === 'julian') {
    mensajePista.textContent = 'Casi, ese es mi nombre, pero escribe el apodo de la pastoral.';
  } else {
    mensajePista.textContent = 'Ese no es... revisa las pistas de arriba.';
  }
}

btnComprobar.addEventListener('click', verificarApodo);
inputApodo.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarApodo();
});
