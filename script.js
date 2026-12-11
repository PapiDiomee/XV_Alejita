// 1. TEXTO DE LA CARTA (Puedes editarlo libremente aquí)
const mensajeCarta = `Querida Alejita,

Hoy celebras tus 15 años y no quería dejar pasar este día sin hacerte un detalle especial que pudieras conservar siempre.

Admiro mucho la persona que eres, tu alegría y el compromiso tan bonito que tienes como acólita en nuestra parroquia. Que Dios te bendiga muchísimo en esta nueva etapa, te llene de sabiduría, salud y momentos inolvidables junto a las personas que te quieren.

¡Disfruta muchísimo tu día!`;

// 2. LÓGICA DEL SOBRE Y EFECTO MÁQUINA DE ESCRIBIR
const envelope = document.getElementById('envelope');
const letterPaper = document.getElementById('letterPaper');
const typewriterText = document.getElementById('typewriterText');
let cartaAbierta = false;

envelope.addEventListener('click', () => {
  if (cartaAbierta) return;
  cartaAbierta = true;

  // Abre la solapa del sobre
  envelope.classList.add('open');

  // Lanza confeti azul y dorado
  confetti({
    particleCount: 70,
    spread: 60,
    origin: { y: 0.6 },
    colors: ['#38bdf8', '#fbbf24', '#ffffff']
  });

  // Muestra la hoja después de abrirse el sobre
  setTimeout(() => {
    letterPaper.classList.remove('hidden');
    escribirTexto(mensajeCarta, typewriterText, 28);
  }, 650);
});

function escribirTexto(texto, elemento, velocidad) {
  let i = 0;
  function tipear() {
    if (i < texto.length) {
      elemento.textContent += texto.charAt(i);
      i++;
      setTimeout(tipear, velocidad);
    }
  }
  tipear();
}

// 3. LÓGICA DE LA ADIVINANZA DEL APODO ("Bucaro")
const nicknameInput = document.getElementById('nicknameInput');
const checkBtn = document.getElementById('checkBtn');
const feedbackMsg = document.getElementById('feedbackMsg');
const guessBox = document.getElementById('guessBox');
const revealCard = document.getElementById('revealCard');

function verificarApodo() {
  // Normaliza el texto: quita espacios extras, mayúsculas y tildes (por si escribe "Búcaro" o "bucaro")
  const respuesta = nicknameInput.value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (respuesta === "") {
    feedbackMsg.textContent = "Escribe un apodo primero 😉";
    return;
  }

  if (respuesta === "bucaro") {
    // ¡Acertó!
    guessBox.classList.add('hidden');
    revealCard.classList.remove('hidden');
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#38bdf8', '#fbbf24', '#60a5fa']
    });
  } else if (respuesta === "julian") {
    feedbackMsg.textContent = "¡Casi! Ese es mi nombre, pero escribe el apodo de la pastoral 😅";
  } else {
    feedbackMsg.textContent = "Nop, ese no es... ¡Revisa las pistas de arriba! 🔍";
  }
}

checkBtn.addEventListener('click', verificarApodo);
nicknameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarApodo();
});
