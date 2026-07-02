import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyC4xnPV6AuzySDhmy9bQ10aq46PgGpckZU",
    authDomain: "planning-with-ai-b7b60.firebaseapp.com",
    projectId: "planning-with-ai-b7b60",
    storageBucket: "planning-with-ai-b7b60.firebasestorage.app",
    messagingSenderId: "625646814289",
    appId: "1:625646814289:web:f106fed7b1a86e5120e470"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const opening = document.getElementById("opening");
const home = document.getElementById("home");

const envelope = document.getElementById("envelope");

const letterPage = document.getElementById("letterPage");
const endingPage = document.getElementById("endingPage");
const replyPage = document.getElementById("replyPage");
const thankyouPage = document.getElementById("thankyouPage");

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

const replyPageBtn = document.getElementById("replyPageBtn");

const sendBtn = document.getElementById("sendBtn");

const restartBtn = document.getElementById("restartBtn");

const typing = document.getElementById("typing");

const replyText = document.getElementById("replyText");
// =========================
// OPENING
// =========================

startBtn.addEventListener("click",()=>{

    opening.style.opacity="0";

    setTimeout(()=>{

        opening.style.display="none";

        home.style.display="flex";

        setTimeout(()=>{

            home.style.opacity="1";

        },100);

    },800);

});

// =========================
// ENVELOPE
// =========================

envelope.addEventListener("click",()=>{

    envelope.classList.add("open");

    setTimeout(()=>{

        home.style.display="none";

        letterPage.style.display="flex";

        startTyping();

    },900);

});

// =========================
// BACK BUTTON
// =========================

backBtn.addEventListener("click",()=>{

    letterPage.style.display="none";

    home.style.display="flex";

    envelope.classList.remove("open");

});

// =========================
// LETTER TYPING
// =========================

const message = `Selamat ulang tahun ya, Ka Adit. 🤍

Semoga di usia yang baru ini selalu diberikan kesehatan, kebahagiaan, dan kemudahan dalam setiap langkah.

Semoga semua doa dan harapan baik yang sedang diperjuangkan bisa segera terwujud.

Terima kasih sudah menjadi pribadi yang baik.

Tetap semangat menjalani hari-hari ke depan, jangan lupa istirahat, dan semoga selalu dikelilingi orang-orang yang sayang sama Ka Adit.

Sekali lagi...

Happy Birthday, Ka Adit. 🎂🤍`;

let index = 0;

function startTyping(){

    typing.innerHTML = "";

    nextBtn.style.display = "none";

    index = 0;

    const interval = setInterval(()=>{

        typing.innerHTML += message.charAt(index);

        index++;

        if(index >= message.length){

            clearInterval(interval);

            nextBtn.style.display = "inline-block";

        }

    },40);

}

// =========================
// LETTER → ENDING
// =========================

nextBtn.addEventListener("click",()=>{

    letterPage.style.display = "none";

    endingPage.style.display = "flex";

});

// =========================
// ENDING → REPLY
// =========================

replyPageBtn.addEventListener("click",()=>{

    endingPage.style.display = "none";

    replyPage.style.display = "flex";

});

// =========================
// REPLY → THANK YOU
// =========================

sendBtn.addEventListener("click", async () => {

    if (replyText.value.trim() == "") {
        alert("Tulis pesan dulu yaa 🤍");
        return;
    }

    try {

        await addDoc(collection(db, "pesan"), {
            pesan: replyText.value,
            waktu: serverTimestamp()
        });

        replyPage.style.display = "none";
        thankyouPage.style.display = "flex";

    } catch (error) {

        console.error(error);
        alert("Pesan gagal dikirim 😢");

    }

});

// =========================
// THANK YOU → RESTART
// =========================

restartBtn.addEventListener("click",()=>{

    thankyouPage.style.display = "none";

    opening.style.display = "flex";

    opening.style.opacity = "1";

    home.style.display = "none";

    letterPage.style.display = "none";

    endingPage.style.display = "none";

    replyPage.style.display = "none";

    envelope.classList.remove("open");

    typing.innerHTML = "";

    replyText.value = "";

});

// =========================
// FLOATING HEARTS
// =========================

const hearts = document.getElementById("floatingHearts");

function createHeart(){

    if(!hearts) return;

    const heart = document.createElement("div");

    heart.innerHTML = "🤍";

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100+"vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (18+Math.random()*20)+"px";
    heart.style.opacity = ".8";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    hearts.appendChild(heart);

    let pos = -30;

    const move = setInterval(()=>{

        pos += 2;

        heart.style.bottom = pos+"px";

        heart.style.transform =
            `translateX(${Math.sin(pos/30)*20}px)`;

        if(pos>window.innerHeight+50){

            clearInterval(move);

            heart.remove();

        }

    },30);

}

setInterval(createHeart,1200);

// =========================
// SPARKLE
// =========================

const sparkleContainer = document.getElementById("sparkleContainer");

function createSparkle(){

    if(!sparkleContainer) return;

    const sparkle = document.createElement("span");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random()*100+"vw";
    sparkle.style.top = Math.random()*100+"vh";
    sparkle.style.fontSize = (12+Math.random()*18)+"px";
    sparkle.style.opacity = "0";

    sparkleContainer.appendChild(sparkle);

    sparkle.animate([

        {opacity:0,transform:"scale(.5)"},

        {opacity:1,transform:"scale(1.2)"},

        {opacity:0,transform:"scale(.5)"}

    ],{

        duration:1800

    });

    setTimeout(()=>{

        sparkle.remove();

    },1800);

}

setInterval(createSparkle,700);

// =========================
// SAKURA
// =========================

const sakuraContainer = document.getElementById("sakuraContainer");

function createSakura(){

    if(!sakuraContainer) return;

    const sakura = document.createElement("div");

    sakura.innerHTML="🌸";

    sakura.style.position="fixed";
    sakura.style.left=Math.random()*100+"vw";
    sakura.style.top="-40px";
    sakura.style.fontSize=(18+Math.random()*12)+"px";
    sakura.style.pointerEvents="none";

    sakuraContainer.appendChild(sakura);

    let top=-40;

    const fall=setInterval(()=>{

        top+=2;

        sakura.style.top=top+"px";

        sakura.style.transform=
        `translateX(${Math.sin(top/35)*25}px) rotate(${top}deg)`;

        if(top>window.innerHeight+50){

            clearInterval(fall);

            sakura.remove();

        }

    },25);

}

setInterval(createSakura,1500);

// =========================
// FINISH
// =========================

console.log("Happy Birthday Website Loaded 🤍");


