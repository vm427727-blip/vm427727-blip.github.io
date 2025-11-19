/* ==== JAVASCRIPT DE LA INVITACIÓN ANIMADA ==== */

/* =============================
   🎵 MÚSICA AUTOMÁTICA + BOTÓN
============================= */

const audio = new Audio('camila - todo cambio(offcial video).mp3');
audio.loop = true;
let musicPlaying = false;

const btnMusica = document.getElementById("btn-musica");

function iniciarMusica() {
  if (!musicPlaying) {
    audio.play();
    musicPlaying = true;
    btnMusica.innerText = "⏸ Pausar Música";
  } else {
    audio.pause();
    musicPlaying = false;
    btnMusica.innerText = "▶ Reproducir Música";
  }
}

btnMusica.addEventListener("click", iniciarMusica);

// Autoplay al tocar la pantalla una vez
window.addEventListener("click", () => {
  if (!musicPlaying) iniciarMusica();
}, { once: true });


/* =============================
   ⏳ CUENTA REGRESIVA
============================= */

function actualizarContador() {
  const fechaFiesta = new Date("December 13, 2025 20:00:00").getTime();
  const ahora = new Date().getTime();
  const diferencia = fechaFiesta - ahora;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  document.getElementById("dias").innerText = dias;
  document.getElementById("horas").innerText = horas;
  document.getElementById("minutos").innerText = minutos;
  document.getElementById("segundos").innerText = segundos;
}

setInterval(actualizarContador, 1000);


/* =============================
   ❤️ CORAZONES ANIMADOS EN FONDO
============================= */

function crearCorazon() {
  const cora = document.createElement("div");
  cora.classList.add("cora");

  cora.style.left = Math.random() * 100 + "%";
  cora.style.background = `rgba(255, ${120 + Math.random() * 100}, ${180 + Math.random() * 70}, 0.7)`;
  cora.style.width = 10 + Math.random() * 20 + "px";
  cora.style.height = cora.style.width;

  document.querySelector(".coras").appendChild(cora);

  setTimeout(() => cora.remove(), 6000);
}

setInterval(crearCorazon, 400);


/* =============================
   🌸 BOTÓN PARA GALERÍA (otra página)
============================= */

const btnGaleria = document.getElementById("btn-galeria");
btnGaleria.addEventListener("click", () => {
  window.location.href = "galeria.html";
});


/* =============================
   ✨ ANIMACIONES AVANZADAS AL SCROLL
============================= */

const animados = document.querySelectorAll('.animar');

function mostrarAnimados() {
  animados.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('mostrar');
    }
  });
}

window.addEventListener('scroll', mostrarAnimados);
mostrarAnimados();
