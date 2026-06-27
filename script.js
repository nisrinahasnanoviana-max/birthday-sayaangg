const pages = document.querySelectorAll(".page");

const openBtn = document.getElementById("openBtn");
const nextBtn = document.getElementById("nextBtn");
const lastBtn = document.getElementById("lastBtn");

const music = document.getElementById("bgMusic");

const text = `Hai, Sayaangg...

Ciee makin tua nih hihii,
Happy Birthday ya Sayang aku 🤍

Terima kasih sudah mau ketemu aku dan bikin aku happy terus,
ya walaupun kadang nyebelin sih..

Semoga mulai hari ini, semua doa dan apa yang ayang mau bisa satu per satu terwujud.
Semoga ayang selalu sehat, bahagia, sukses dunia akhirat,
dan dikelilingi orang-orang yang sayang sama ayang.

Aku bangga tau sama semua proses yang udah ayang lewatin sampai hari ini,
dan tentu akan selalu mendukung,
dan mendengar semua cerita ayang setiap hari.

Happy Birthday Gantengkuu 🩷`;

function showPage(index) {
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
}

function typeWriter() {

    const target = document.getElementById("typewriter");

    let i = 0;

    function typing() {

        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;

            setTimeout(typing, 40);
        }
    }

    typing();
}

document.getElementById("openBtn").onclick = async function () {

    try {
        music.currentTime = 0;
        await music.play();
    } catch (e) {
        console.log(e);
    }

    showPage(1);

    setTimeout(() => {
        typeWriter();
    }, 800);

};

nextBtn.addEventListener("click", () => {
    showPage(2);
});

lastBtn.addEventListener("click", () => {
    showPage(3);
});

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "🩷";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 600);