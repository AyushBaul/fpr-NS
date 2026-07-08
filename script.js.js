const text = `Dear Niharika,

I don't know if this message will change anything.

I just wanted to say that I'm truly sorry for whatever I have done.

If I ever hurt you, disappointed you, or made you feel bad, I genuinely regret it.

No matter what happens,

you'll always be my priority in my heart.

Thank you for every smile, every conversation and every memory.

❤️`;

let i = 0;
const typing = document.getElementById("typing");

document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("mainContent").classList.remove("hidden");

    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });

    if (i === 0) {
        typeWriter();
    }
});

function typeWriter() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

const photos = [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg"
];

let current = 0;

setInterval(() => {
    current = (current + 1) % photos.length;

    const img = document.getElementById("slide");

    img.style.opacity = 0;

    setTimeout(() => {
        img.src = photos[current];
        img.style.opacity = 1;
    }, 400);

}, 3500);