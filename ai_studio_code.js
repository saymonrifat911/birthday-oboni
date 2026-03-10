// --- ADMIN CONFIGURATION ---
const BDAY_CONFIG = {
    targetDate: "Dec 31, 2024 00:00:00", // Change birthday date
    friendName: "Oboni",
    // Change AI Voice Message here
    voiceGreeting: "Happy Birthday Oboni. This little surprise website was made just for you. I hope your day is filled with happiness, laughter and beautiful memories.",
    surpriseAlert: "You are one of the most special people in my life. I am grateful for every moment of our friendship. Happy Birthday!"
};

// --- INTRO SCREEN LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const introText1 = document.getElementById('intro-text-1');
    const introText2 = document.getElementById('intro-text-2');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');

    // Sequence for intro text
    setTimeout(() => {
        introText1.classList.add('hidden');
        introText2.classList.remove('hidden');
        introText2.classList.add('fade-in-out');
    }, 3000);

    // Click to Start Experience
    introScreen.addEventListener('click', () => {
        introScreen.style.transition = '2s';
        introScreen.style.opacity = '0';
        
        setTimeout(() => {
            introScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.style.opacity = '1';
            
            // Start Features
            startEverything();
        }, 1000);
    });

    function startEverything() {
        playVoice();
        bgMusic.play();
        initCountdown();
        initSlideshow();
        createBalloons();
        initScrollReveal();
    }
});

// --- AI VOICE GREETING ---
function playVoice() {
    const speech = new SpeechSynthesisUtterance();
    speech.text = BDAY_CONFIG.voiceGreeting;
    speech.volume = 1;
    speech.rate = 0.9;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}

// --- MUSIC TOGGLE ---
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerText = "🎵";
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🔇";
    }
});

// --- COUNTDOWN TIMER ---
function initCountdown() {
    const countDate = new Date(BDAY_CONFIG.targetDate).getTime();

    function updateCounter() {
        const now = new Date().getTime();
        const gap = countDate - now;

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        document.getElementById('days').innerText = d > 0 ? d : 0;
        document.getElementById('hours').innerText = h > 0 ? h : 0;
        document.getElementById('mins').innerText = m > 0 ? m : 0;
        document.getElementById('secs').innerText = s > 0 ? s : 0;
    }
    setInterval(updateCounter, 1000);
}

// --- AUTOMATIC SLIDESHOW ---
let slideIdx = 0;
function initSlideshow() {
    const slides = document.getElementsByClassName("myslide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIdx++;
    if (slideIdx > slides.length) { slideIdx = 1; }
    slides[slideIdx - 1].style.display = "block";
    setTimeout(initSlideshow, 3000);
}

// --- SCROLL REVEAL (Timeline) ---
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    window.addEventListener('scroll', () => {
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    });
}

// --- GIFT BOX & LETTER MODAL ---
document.getElementById('giftBox').addEventListener('click', () => {
    alert(BDAY_CONFIG.surpriseAlert);
});

const modal = document.getElementById('letterModal');
document.getElementById('openLetterBtn').onclick = () => modal.style.display = "flex";
document.querySelector('.close-modal').onclick = () => modal.style.display = "none";

// --- FLOATING BALLOONS ---
function createBalloons() {
    const container = document.getElementById('balloon-container');
    const colors = ['#ff4d6d', '#ff758c', '#d4af37', '#ffffff'];
    
    for(let i=0; i<20; i++) {
        const b = document.createElement('div');
        b.className = 'balloon-css';
        b.style.left = Math.random() * 100 + 'vw';
        b.style.animationDelay = Math.random() * 10 + 's';
        b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(b);
    }
}