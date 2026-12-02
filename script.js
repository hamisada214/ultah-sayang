document.addEventListener("DOMContentLoaded", () => {
    const heartContainer = document.getElementById("heart-container");

    // Palet warna pink lembut seperti pada gambar
    const heartColors = ["#ff85a2", "#ff5c8a", "#ffa6c1", "#ff7096", "#f7a1c4"];

    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");

        // Ukuran hati lebih besar secara acak (32px - 60px)
        const size = Math.random() * 28 + 32;
        const color = heartColors[Math.floor(Math.random() * heartColors.length)];

        // Menggunakan SVG agar bentuk hati halus dan besar
        heart.innerHTML = `
            <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                         2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09 
                         C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5 
                         c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;

        // Posisi horizontal & kecepatan jatuh acak
        heart.style.left = Math.random() * 90 + "%";
        const duration = Math.random() * 3 + 3.5; // 3.5 s/d 6.5 detik
        heart.style.animationDuration = duration + "s";

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Memunculkan hati secara berkala
    setInterval(createHeart, 220);

    // Animasi teks "Happy Birthday sayangkuuu"
    gsap.to("#happy-birthday", {
        opacity: 1,
        scale: 1,
        duration: 2.5,
        ease: "power2.out",
        delay: 0.5
    });

    // Animasi kue
    const cake = document.querySelector('#cake');
    if (cake) {
        cake.style.opacity = '1';
        setTimeout(() => {
            cake.classList.add('fade-in');
        }, 1000);
    }

    // Animasi balon
    gsap.to(".balloon", {
        opacity: 0.9,
        y: -30,
        duration: 3,
        stagger: 0.5,
        ease: "power1.out",
        delay: 1.5
    });
});