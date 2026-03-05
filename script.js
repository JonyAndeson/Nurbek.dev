// Navigatsiya havolalariga silliq o'tish effektini qo'shish
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// Konsolga salomlashish xabari
console.log("Nurbekning shaxsiy saytiga xush kelibsiz!");

const textElement = document.getElementById("typewriter");
const words = ["Dasturchiman", "Freelancerman", "Video Montaj ustasiman"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Harfni o'chirish
        charIndex--;
        typeSpeed = 100;
    } else {
        // Harfni yozish
        charIndex++;
        typeSpeed = 100;
    }

    textElement.textContent = currentWord.substring(0, charIndex);

    // So'z to'liq yozilganda to'xtab turish
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000; // So'z yozib bo'lingach 2 soniya kutadi
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Effektni ishga tushirish
document.addEventListener("DOMContentLoaded", typeEffect);

particlesJS("particles-js", {
    "particles": {
      "number": {
        "value": 80, // Nuqtalar soni
        "density": { "enable": true, "value_area": 800 }
      },
      "color": { "value": "#38bdf8" }, // Sizning neon ko'k rangingiz
      "shape": { "type": "circle" },
      "opacity": {
        "value": 0.5,
        "random": false,
        "anim": { "enable": false }
      },
      "size": {
        "value": 3,
        "random": true,
        "anim": { "enable": false }
      },
      "line_linked": {
        "enable": true,
        "distance": 150,
        "color": "#38bdf8",
        "opacity": 0.4,
        "width": 1
      },
      "move": {
        "enable": true,
        "speed": 2, // Harakat tezligi
        "direction": "none",
        "random": false,
        "straight": false,
        "out_mode": "out",
        "bounce": false
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": { "enable": true, "mode": "grab" }, // Sichqonchani olib borganda bog'lanish
        "onclick": { "enable": true, "mode": "push" },
        "resize": true
      }
    },
    "retina_detect": true
  });