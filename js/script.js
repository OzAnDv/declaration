/*
  PERSONALIZA AQUÍ TU CARTA Y LA CANCIÓN.
  Para YouTube: pega el ID del video, no la URL completa.
  Ejemplo: https://www.youtube.com/watch?v=abcdefghijk
  ID: abcdefghijk
*/
const CONFIG = {
  salutation: "Querida tú,",
  // Reemplaza este texto por tu propia declaración.
  message: `No sé si existen las palabras exactas para explicar lo bonito que ha sido conocerte.

  Me gusta lo que estamos construyendo, nuestras conversaciones, los pequeños momentos y la tranquilidad que encuentro cuando estoy contigo.

  No quiero apresurar nada ni prometerte un cuento perfecto. Quiero seguir conociéndote, cuidando esto que está naciendo y demostrarte con hechos lo especial que eres para mí.

  Hoy quiero dar un paso más y preguntarte algo que nace de verdad de mi corazón.`,
  closing: "Con mucho cariño,",
  signature: "[Tu nombre]",
  youtubeVideoId: "eCkKrcwACng&list=RDeCkKrcwACng&start_radio=1"
};

const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const letterSection = document.getElementById("letterSection");
const letterBody = document.getElementById("letterBody");
const musicFrame = document.getElementById("musicFrame");
const musicStatus = document.getElementById("musicStatus");
const finalQuestion = document.getElementById("finalQuestion");

document.getElementById("salutation").textContent = CONFIG.salutation;
document.getElementById("closing").textContent = CONFIG.closing;
document.getElementById("signature").textContent = CONFIG.signature;

function startMusicAfterUserGesture() {
  const id = CONFIG.youtubeVideoId.trim();
  if (!id || id === "REEMPLAZA_CON_ID_DE_YOUTUBE") {
    musicStatus.textContent = "♪ Añade el ID de tu canción en js/script.js";
    return;
  }
  const iframe = document.createElement("iframe");
  iframe.width = "1";
  iframe.height = "1";
  iframe.title = "Música para acompañar la carta";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&controls=0&loop=1&playlist=${encodeURIComponent(id)}`;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  musicFrame.replaceChildren(iframe);
  musicStatus.textContent = "♪ Reproduciendo la canción que elegí para este momento";
}

function revealText(text, target, speed = 24) {
  target.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    target.textContent += text[index] || "";
    index++;
    if (index >= text.length) {
      clearInterval(timer);
      setTimeout(() => finalQuestion.classList.add("visible"), 500);
    }
  }, speed);
}

openButton.addEventListener("click", () => {
  document.body.classList.add("opened");
  startMusicAfterUserGesture(); // El toque de abrir la carta permite intentar iniciar el audio.
  setTimeout(() => {
    intro.style.display = "none";
    letterSection.style.display = "block";
    revealText(CONFIG.message, letterBody);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 750);
});

document.getElementById("replayButton").addEventListener("click", () => {
  finalQuestion.classList.remove("visible");
  revealText(CONFIG.message, letterBody, 18);
  window.scrollTo({ top: letterSection.offsetTop, behavior: "smooth" });
});
