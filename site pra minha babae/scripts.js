/* ================= MODAL IMAGEM ================= */
let imagens = [];
let indexAtual = 0;

function openModal(img){
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");

  imagens = Array.from(document.querySelectorAll(".gallery img"));
  indexAtual = imagens.indexOf(img);

  modal.style.display = "flex";
  modalImg.src = imagens[indexAtual].src;
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

/* ================= MODAL LOVE ================= */
function openLove(){
  const modal = document.getElementById("love-modal");

  modal.style.display = "flex";
  modal.style.opacity = 0;

  setTimeout(()=>{
    modal.style.transition = "0.6s";
    modal.style.opacity = 1;
  },50);
}

function closeLove(){
  document.getElementById("love-modal").style.display = "none";
}

/* ================= PRESENTE ================= */
function openGift(){
  const gift = document.getElementById("gift-content");

  if(!gift) return;

  if(gift.style.display === "block"){
    gift.style.display = "none";
  }else{
    gift.style.display = "block";
  }
}

/* ================= JOGO DO PRESENTE ================= */
let tentativas = 3;
const resposta = "caixa com flor e colar";

function checkGuess(){
  const input = document.getElementById("guess");
  const feedback = document.getElementById("feedback");
  const tentativasText = document.getElementById("tentativas");

  if(!input || !feedback || !tentativasText) return;

  const valor = input.value.trim().toLowerCase();

  if(valor === ""){
    feedback.innerText = "Digite algo 😅";
    feedback.style.color = "red";
    return;
  }

  if(tentativas <= 0){
    feedback.innerText = "Acabaram as tentativas 😢";
    return;
  }

 if(valor === resposta){
feedback.innerText = "ACERTOU!!! ❤️🎉";
confeteExplosion();

const winSound = new Audio("pop sound effect cute(MP3_160K).mp3");
winSound.play();
  feedback.style.color = "green";
  input.disabled = true;

  setTimeout(() => {
    alert("Parabéns mãe ❤️ seu presente está te esperando!");
  }, 500);

  return;
}

  tentativas--;

  feedback.innerText = "Errou 😅";
  feedback.style.color = "red";
  tentativasText.innerText = "Tentativas restantes: " + tentativas;

  if(tentativas === 2){
    feedback.innerText += " 💡 Dica: tem flor";
  }

  if(tentativas === 1){
    feedback.innerText += " 💡 Dica: tem colar";
  }

  if(tentativas === 0){
    feedback.innerText = "Acabaram as tentativas 😢";
  }

  input.value = "";
}

/* ================= FRASES ================= */
const frases = [
"Te amo mais do que palavras podem dizer ❤️", 
"Você é a melhor mãe do mundo",
 "Minha rainha para sempre 👑",
 "Você é minha inspiração diária", 
 "Amor infinito por você ❤️",
  "Você é luz na minha vida ✨",
   "Minha base, meu tudo", 
   "Orgulho de ser seu filho", 
   "Você é simplesmente perfeita",
    "Minha heroína da vida real",
     "Te amar é fácil demais", 
     "Você me ensinou tudo", 
     "Minha felicidade tem seu nome",
      "Você é meu maior presente",
      "Sem você eu não seria nada", 
      "Você é minha força", 
      "Minha paz tem seu abraço", 
      "Você é amor puro", 
      "Você é especial demais",
       "Minha vida começa em você", 
       "Você é única no mundo", 
       "Mãe, eu te amo infinitamente",
        "Você é meu coração fora do peito", 
        "Sua voz me acalma", 
        "Seu amor me protege",
         "Você é meu lar", 
         "Tudo em mim é gratidão por você",
          "Você é minha estrela ⭐", 
          "Minha maior sorte é você",
           "Você é um presente de Deus",
            "Te amo hoje e sempre",
             "Você é minha alegria", 
             "Você é tudo pra mim", "Minha rainha eterna", "Você é meu orgulho diário", "Você me fez quem eu sou", "Você é amor em forma de pessoa", "Você é perfeita do seu jeito", "Seu amor me constrói", "Você é meu mundo", "Você é meu motivo de sorrir", "Minha vida sem você não existe", "Você é meu anjo na terra", "Você é minha proteção", "Te amo com todo meu coração", "Você é minha maior bênção", "Você é meu exemplo", "Você é minha felicidade", "Você é o melhor abraço", "Você é tudo que importa", "Você é amor verdadeiro", "Você é minha inspiração eterna", "Você é meu apoio", "Você é meu caminho", "Você é meu tudo", "Você é minha luz na escuridão", "Você é minha paz interior", "Você é minha razão", "Você é meu sorriso", "Você é minha força infinita", "Você é amor sem fim", "Você é minha vida inteira", "Você é tudo que tenho de mais precioso", "Você é minha mãe perfeita", "Você é meu coração", "Você é minha felicidade constante", "Você é meu universo", "Você é minha esperança", "Você é minha inspiração maior", "Você é minha estrela guia", "Você é meu amor eterno", "Você é minha base sólida", "Você é minha motivação", "Você é minha proteção divina", "Você é meu tudo na vida", "Você é minha essência", "Você é minha melhor parte", "Você é meu maior amor", "Você é minha vida inteira ❤️", "Você é meu motivo de viver", "Você é meu abraço seguro", "Você é minha alegria diária", "Você é meu mundo inteiro", "Você é meu lar verdadeiro", "Você é minha felicidade real", "Você é minha inspiração constante", "Você é minha mãe amada", "Você é meu orgulho eterno", "Você é meu amor maior", "Você é minha força inabalável", "Você é minha rainha da vida", "Você é tudo que eu preciso", "Você é meu melhor presente", "Você é minha base de tudo", "Você é meu amor mais puro", "Você é minha estrela mais brilhante", "Você é minha vida inteira mesmo", "Você é meu coração batendo fora de mim", "Você é minha razão de tudo", "Eu te amo para sempre ❤️",
];

function criarFrase(){
  const el = document.createElement("div");
  el.className = "word";

  el.innerText = frases[Math.floor(Math.random() * frases.length)];

  el.style.left = Math.random() * 90 + "vw";
  el.style.fontSize = (14 + Math.random() * 20) + "px";

  document.body.appendChild(el);

  setTimeout(() => el.remove(), 5000);
}

setInterval(criarFrase, 900);

/* ================= FECHAR MODAL CLICANDO FORA ================= */
window.onclick = function(e){
  const modal = document.getElementById("modal");
  const love = document.getElementById("love-modal");

  if(e.target === modal){
    closeModal();
  }

  if(e.target === love){
    closeLove();
  }
};

/* ================= INTRO ================= */
window.addEventListener("load", () => {
  setTimeout(() => {
    const intro = document.getElementById("intro");
    if(intro){
      intro.style.display = "none";
    }
  }, 3000);
});/* ================= SOM DE CLIQUE ================= */
function playClick(){
  const sound = document.getElementById("click-sound");
  if(sound){
    sound.currentTime = 0;
    sound.volume = 0.7;
    sound.play().catch(()=>{});
  }
}
/* ================= ADICIONAR SOM NOS BOTÕES ================= */
document.querySelectorAll("button, .gift-box").forEach(el => {
  el.addEventListener("click", () => {
    playClick();
  });
});function confeteExplosion(){
  for(let i=0;i<80;i++){
    const confete = document.createElement("div");
    confete.className = "confete";

    confete.style.left = Math.random() * 100 + "vw";
    confete.style.background = `hsl(${Math.random()*360},100%,60%)`;
    confete.style.animationDuration = (2 + Math.random()*2) + "s";

    document.body.appendChild(confete);

    setTimeout(()=>confete.remove(),4000);
  }
}document.addEventListener("mousemove", e => {
  const p = document.createElement("div");
  p.className = "particle";

  p.style.left = e.clientX + "px";
  p.style.top = e.clientY + "px";

  document.body.appendChild(p);

  setTimeout(()=>p.remove(),800);
});
document.addEventListener("mousemove", e => {
  document.body.style.backgroundPosition =
    (e.clientX/20)+"px "+(e.clientY/20)+"px";
});function nextImg(){
  indexAtual++;

  if(indexAtual >= imagens.length){
    indexAtual = 0;
  }

  document.getElementById("modal-img").src = imagens[indexAtual].src;
}

function prevImg(){
  indexAtual--;

  if(indexAtual < 0){
    indexAtual = imagens.length - 1;
  }

  document.getElementById("modal-img").src = imagens[indexAtual].src;
}let startX = 0;

document.getElementById("modal").addEventListener("touchstart", e=>{
  startX = e.touches[0].clientX;
});

document.getElementById("modal").addEventListener("touchend", e=>{
  let endX = e.changedTouches[0].clientX;

  if(startX - endX > 50){
    nextImg();
  }

  if(endX - startX > 50){
    prevImg();
  }
});
function openCinema(){
  const cinema = document.getElementById("cinema");
  const video = document.getElementById("video");

  cinema.style.display = "flex";

  setTimeout(()=>{
    video.play().catch(()=>{});
  },300);
}

function closeCinema(){
  const cinema = document.getElementById("cinema");
  const video = document.getElementById("video");

  video.pause();
  video.currentTime = 0;

  cinema.style.display = "none";
}const reveals = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if(top < trigger){
      el.classList.add("active");
      el.classList.add("reveal");
    }
  });
});