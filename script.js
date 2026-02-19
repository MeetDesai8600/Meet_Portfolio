/* ============================================================
   PORTFOLIO JAVASCRIPT — Meet's Modern Portfolio
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   1. PAGE LOADER
   ---------------------------------------------------------- */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

/* ----------------------------------------------------------
   2. CUSTOM CURSOR
   ---------------------------------------------------------- */
const cursor = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
});

function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollow.style.left = `${followerX}px`;
    cursorFollow.style.top = `${followerY}px`;
    requestAnimationFrame(animateCursor);
}
animateCursor();

/* ----------------------------------------------------------
   3. NAVBAR: scroll class + active link + hamburger
   ---------------------------------------------------------- */
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // sticky shadow
    header.classList.toggle('scrolled', window.scrollY > 40);

    // active nav link
    let currentId = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 100) currentId = sec.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
}, { passive: true });

hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
});

// close nav when link tapped on mobile
navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

/* ----------------------------------------------------------
   4. SCROLL REVEAL
   ---------------------------------------------------------- */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // stagger children
            const delay = (Array.from(entry.target.parentElement?.children ?? [])
                .indexOf(entry.target)) * 80;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ----------------------------------------------------------
   5. TYPEWRITER EFFECT
   ---------------------------------------------------------- */
const roles = ['Full Stack Developer', 'Java Developer', 'MERN Stack Dev', 'Assistant Professor', 'Web Developer'];
const typedEl = document.getElementById('typed-text');
let rIdx = 0, cIdx = 0, deleting = false;

function type() {
    const current = roles[rIdx];
    if (deleting) {
        typedEl.textContent = current.slice(0, --cIdx);
    } else {
        typedEl.textContent = current.slice(0, ++cIdx);
    }

    let delay = deleting ? 60 : 110;

    if (!deleting && cIdx === current.length) {
        delay = 2000;
        deleting = true;
    } else if (deleting && cIdx === 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        delay = 400;
    }
    setTimeout(type, delay);
}
type();

/* ----------------------------------------------------------
   6. ANIMATED COUNTER (About Stats)
   ---------------------------------------------------------- */
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const tick = () => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ----------------------------------------------------------
   7. SKILL BARS ANIMATION
   ---------------------------------------------------------- */
const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.skill-fill');
            if (fill) fill.style.width = fill.dataset.width + '%';
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

/* ----------------------------------------------------------
   8. SKILL CATEGORY FILTER
   ---------------------------------------------------------- */
const catBtns = document.querySelectorAll('.skill-cat-btn');
const skillCards = document.querySelectorAll('.skill-card');

catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.cat;
        skillCards.forEach(card => {
            const match = cat === 'all' || card.dataset.cat === cat;
            card.classList.toggle('hidden', !match);
            if (match) {
                card.style.animation = 'none';
                card.offsetHeight; // reflow
                card.style.animation = 'fadeIn 0.4s ease forwards';
            }
        });
    });
});

/* insert fadeIn keyframe */
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`;
document.head.appendChild(style);

/* ----------------------------------------------------------
   9. CONTACT FORM VALIDATION & SUBMIT
   ---------------------------------------------------------- */
const form = document.getElementById('contact-form');
const nameIn = document.getElementById('cf-name');
const emailIn = document.getElementById('cf-email');
const messageIn = document.getElementById('cf-message');
const nameErr = document.getElementById('name-error');
const emailErr = document.getElementById('email-error');
const msgErr = document.getElementById('msg-error');
const sendBtn = document.getElementById('send-btn');
const successBox = document.getElementById('form-success');

function showError(input, errEl, msg) {
    errEl.textContent = msg;
    input.classList.add('error');
}
function clearError(input, errEl) {
    errEl.textContent = '';
    input.classList.remove('error');
}

[nameIn, emailIn, messageIn].forEach(inp => {
    inp.addEventListener('input', () => {
        clearError(inp, { nameIn: nameErr, [emailIn.id]: emailErr, [messageIn.id]: msgErr }[inp.id] ?? nameErr);
    });
});
nameIn.addEventListener('input', () => clearError(nameIn, nameErr));
emailIn.addEventListener('input', () => clearError(emailIn, emailErr));
messageIn.addEventListener('input', () => clearError(messageIn, msgErr));

form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    if (!nameIn.value.trim()) {
        showError(nameIn, nameErr, 'Please enter your name.');
        valid = false;
    }
    if (!emailIn.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value)) {
        showError(emailIn, emailErr, 'Please enter a valid email address.');
        valid = false;
    }
    if (!messageIn.value.trim() || messageIn.value.trim().length < 10) {
        showError(messageIn, msgErr, 'Message must be at least 10 characters.');
        valid = false;
    }

    if (!valid) return;

    // Simulate send
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
        sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        sendBtn.disabled = false;
        form.reset();
        successBox.classList.add('show');
        setTimeout(() => successBox.classList.remove('show'), 5000);
    }, 1800);
});

/* ----------------------------------------------------------
   10. PARTICLE CANVAS (Hero background)
   ---------------------------------------------------------- */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 90;

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = -(Math.random() * 0.6 + 0.2);
        this.alpha = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y < -10) this.reset();
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
        ctx.fill();
    }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(124,58,237,${0.06 * (1 - dist / 100)})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* ----------------------------------------------------------
   11. SMOOTH SECTION TRANSITIONS (subtle parallax on hero)
   ---------------------------------------------------------- */
const heroContent = document.querySelector('.hero-content');
const heroImage = document.querySelector('.hero-image');

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
        if (heroContent) heroContent.style.transform = `translateY(${y * 0.15}px)`;
        if (heroImage) heroImage.style.transform = `translateY(${y * 0.1}px)`;
    }
}, { passive: true });

/* ----------------------------------------------------------
   12. DOWNLOAD CV — dummy trigger
   ---------------------------------------------------------- */
document.getElementById('download-cv')?.addEventListener('click', e => {
    e.preventDefault();
    const a = document.createElement('a');
    a.href = '#';
    // In production, replace '#' with the real CV file path
    a.download = 'Meet_CV.pdf';
    a.click();
});

/* ----------------------------------------------------------
   13. BACK TO TOP BUTTON VISIBILITY
   ---------------------------------------------------------- */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
    if (backTop) backTop.style.opacity = window.scrollY > 400 ? '1' : '0';
}, { passive: true });
if (backTop) backTop.style.opacity = '0';
if (backTop) backTop.style.transition = 'opacity 0.3s ease';
