// =====================================
// MEHAK - THE CREATIVE TECHNOLOGIST
// Interactive Portfolio JavaScript
// =====================================

// 1. PARTICLE BACKGROUND

const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    let count = Math.min(100, Math.floor(window.innerWidth / 12));

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
});

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) {
            particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
            particle.speedY *= -1;
        }

        // Particle glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = "#c084fc";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#a855f7";
        ctx.fill();

        // Connect nearby particles
        for (let j = index + 1; j < particles.length; j++) {

            let other = particles[j];

            let dx = particle.x - other.x;
            let dy = particle.y - other.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();

                ctx.strokeStyle = `rgba(168,85,247,${1 - distance / 120})`;

                ctx.lineWidth = 0.5;

                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);

                ctx.stroke();
            }
        }

        // Mouse interaction
        if (mouse.x !== null) {
            let dx = particle.x - mouse.x;
            let dy = particle.y - mouse.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                particle.x += dx / 30;
                particle.y += dy / 30;
            }
        }
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();


// 2. DARK / LIGHT MODE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "☾";
    } else {
        themeButton.textContent = "☀";
    }

});


// 3. SCROLL REVEAL ANIMATION

const sections = document.querySelectorAll(".content-section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 4. PROJECT CARD INTERACTION

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 20;
        const rotateY = (x - centerX) / 20;

        card.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "perspective(800px) rotateX(0) rotateY(0)";

    });

});


// 5. TYPING EFFECT

const roles = [
    "The Creative Technologist.",
    "Computer Science Student.",
    "Aspiring Software Developer.",
    "Technology Enthusiast."
];

let roleIndex = 0;

const roleElement = document.querySelector(".hero h2");

function changeRole() {

    if (!roleElement) return;

    roleElement.style.opacity = "0";

    setTimeout(() => {

        roleIndex = (roleIndex + 1) % roles.length;

        roleElement.textContent = roles[roleIndex];

        roleElement.style.opacity = "1";

    }, 400);

}

if (roleElement) {
    roleElement.style.transition = "opacity 0.4s ease";

    setInterval(changeRole, 3000);
}


// 6. NAVIGATION ACTIVE EFFECT

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});


// 7. CONSOLE MESSAGE

console.log(
    "%c MEHAK | THE CREATIVE TECHNOLOGIST ",
    "background: #a855f7; color: white; padding: 12px; font-size: 16px;"
);

console.log("Welcome to my digital portfolio!");

// =================================
// THREE.JS 3D BACKGROUND
// =================================

if (typeof THREE !== "undefined") {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.zIndex = "-1";
    renderer.domElement.style.pointerEvents = "none";

    document.body.prepend(renderer.domElement);

    // Purple 3D Geometry

    const geometry = new THREE.IcosahedronGeometry(1.5, 1);

    const material = new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        wireframe: true,
        emissive: 0x6b21a8,
        emissiveIntensity: 0.7
    });

    const object = new THREE.Mesh(geometry, material);

    scene.add(object);

    // Lighting

    const light = new THREE.PointLight(0xed4bce, 3);

    light.position.set(3, 3, 5);

    scene.add(light);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    camera.position.z = 5;

    // Mouse Interaction

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("mousemove", (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
    });

    // Animation

    function animate3D() {

        requestAnimationFrame(animate3D);

        object.rotation.x += 0.002;
        object.rotation.y += 0.003;

        object.rotation.y += (mouseX - object.rotation.y) * 0.01;
        object.rotation.x += (mouseY - object.rotation.x) * 0.01;

        renderer.render(scene, camera);
    }

    animate3D();

    // Responsive

    window.addEventListener("resize", () => {

        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);

    });

}
