// 📘 LIBRO
let paginas = [
  "Página 1: Érase una vez un joven que empezó a aprender programación.",
  "Página 2: Al principio todo parecía difícil, pero no se rindió.",
  "Página 3: Poco a poco entendió HTML, CSS y JavaScript.",
  "Página 4: Con esfuerzo, creó su primer libro digital.",
  "Página 5: Y así comenzó su camino como programador."
];

let paginaActual = 0;

function mostrarPagina() {
  document.getElementById("texto").innerHTML = paginas[paginaActual];
}

function siguiente() {
  if (paginaActual < paginas.length - 1) {
    paginaActual++;
    mostrarPagina();
  }
}

function anterior() {
  if (paginaActual > 0) {
    paginaActual--;
    mostrarPagina();
  }
}

mostrarPagina();

// 🎵 MÚSICA
let audio = document.getElementById("audio");
let musicaIniciada = false;

document.addEventListener("click", function () {
  if (!musicaIniciada) {
    audio.volume = 0.3;
    audio.play();
    musicaIniciada = true;
  }
});

function reproducir() {
  audio.play();
}

function pausar() {
  audio.pause();
}
