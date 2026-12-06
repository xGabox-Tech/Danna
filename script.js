/* ===================================
   TEXTO DE LA CARTA
   (cambia este mensaje por el tuyo)
=================================== */

const mensaje =
`Hay muchas cosas que quiero decirte y no siempre encuentro las palabras, sabes muy bien que no soy muy expresivo.

Contigo todo se siente más bonito, hasta los días más simples.

Gracias por tu sonrisa, por tu compañía y por ser tú.

Por eso quiero preguntarte algo muy especial...

¿Quieres oficializar las cosas? ❤️`;


/* ===================================
   CORAZONES FLOTANDO
=================================== */

const heartsContainer = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 35) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);


/* ===================================
   ABRIR EL SOBRE
=================================== */

const button = document.getElementById("openButton");
const envelope = document.getElementById("envelope");
const home = document.getElementById("home");
const letterSection = document.getElementById("letterSection");
const gallery = document.getElementById("gallery");
const typingText = document.getElementById("typingText");
const answerSection = document.getElementById("answerSection");

button.addEventListener("click", () => {

    button.disabled = true;
    button.innerHTML = "✨ Abriendo...";

    // 1. se abre el sobre
    envelope.classList.add("open");

    // 2. desaparece el sobre y aparece la carta
    setTimeout(() => {

        home.classList.add("hide");
        letterSection.classList.add("show");

        // 3. salen las fotos esparcidas
        gallery.classList.add("show");

        // 4. se escribe la carta
        escribir(0);

    }, 2200);

});


/* ===================================
   EFECTO MAQUINA DE ESCRIBIR
=================================== */

function escribir(i){

    if(i < mensaje.length){

        typingText.textContent += mensaje.charAt(i);

        // la carta baja sola mientras se escribe
        typingText.parentElement.parentElement.scrollTop = 99999;

        setTimeout(() => escribir(i + 1), 45);

    }else{

        // al terminar aparecen los botones
        answerSection.classList.add("show");
    }
}


/* ===================================
   BOTONES SI / NO
=================================== */

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const finalMessage = document.getElementById("finalMessage");

// el "No" se escapa
function moverNo(){

    noButton.style.position = "fixed";

    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
}

noButton.addEventListener("mouseover", moverNo);
noButton.addEventListener("click", moverNo);
noButton.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverNo();
});

// el "Sí" muestra el final
yesButton.addEventListener("click", () => {

    finalMessage.classList.add("show");

    for(let i = 0; i < 80; i++){

        const c = document.createElement("div");

        c.className = "confetti";
        c.innerHTML = ["❤️","💖","💗","🌹","✨"][Math.floor(Math.random() * 5)];
        c.style.left = Math.random() * 100 + "vw";
        c.style.fontSize = (18 + Math.random() * 22) + "px";
        c.style.animationDuration = (2 + Math.random() * 3) + "s";
        c.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(c);

        setTimeout(() => c.remove(), 7000);
    }
});


/* ===================================
   CERRAR EL MENSAJE FINAL
=================================== */

const closeButton = document.getElementById("closeButton");
const reopenButton = document.getElementById("reopenButton");

closeButton.addEventListener("click", () => {
    finalMessage.classList.remove("show");
    answerSection.classList.remove("show");
    reopenButton.classList.add("show");
});

reopenButton.addEventListener("click", () => {
    finalMessage.classList.add("show");
    reopenButton.classList.remove("show");
});


/* ===================================
   RESPALDO DE IMAGENES
   (si una foto no carga, prueba otros nombres comunes)
=================================== */

document.querySelectorAll(".photo img").forEach((img, i) => {

    const n = i + 1;

    const opciones = [
        "img/leclerc" + n + ".jpg",
        "img/leclerc" + n + ".png",
        "img/Leclerc" + n + ".jpg",
        "img/Leclerc_" + n + ".png",
        "img/leclerc_" + n + ".jpg"
    ];

    let intento = 0;

    img.addEventListener("error", () => {
        if(intento < opciones.length){
            img.src = opciones[intento];
            intento++;
        }
    });
});