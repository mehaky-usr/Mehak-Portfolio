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


// 8. CLICK-TO-OPEN PROJECT DETAILS AND TECHNOLOGY CARDS
const projectInfo = {
 restaurant: { title:'Restaurant Table Reservation & Billing System', icon:'🍓', overview:'A database-focused academic project designed to organize restaurant reservations and billing information.', purpose:'The system concept brings customer records, table reservations, menu items, orders and payments into one organized solution.', features:['Maintain customer records','Manage table reservations','Organize menu items and customer orders','Record billing and payment information'], tech:['Database Management','SQL'], learning:'This project connects database design with a practical restaurant workflow, helping demonstrate how related records can be organized and managed.' },
 school: { title:'School Management System', icon:'🎀', overview:'An object-oriented academic project that represents common school operations through classes and inheritance.', purpose:'The project models school-related entities and their relationships using object-oriented programming concepts.', features:['Represent school entities with classes','Use inheritance to share common properties','Organize school operation data','Practice object-oriented program structure'], tech:['Object-Oriented Programming','Classes','Inheritance'], learning:'The project provided practice in structuring a program around objects and reusing behaviour through inheritance.' },
 parking: { title:'Smart Car Parking System', icon:'🚘', overview:'A smart-parking academic project focused on parking-space management and digital logic concepts.', purpose:'The project explores how parking availability and parking-space handling can be represented using logical system behaviour.', features:['Focus on parking-space management','Explore logical decision-making','Apply digital logic concepts to a practical scenario'], tech:['Digital Logic Design'], learning:'This project connects digital logic concepts with a real-world parking management use case.' },
 portfolio: { title:'Personal Portfolio Website', icon:'💗', overview:'A personal website created to present academic background, technical skills and selected projects in one place.', purpose:'The portfolio gives visitors a clear way to learn about my Computer Science journey and explore my work.', features:['Responsive portfolio sections','Education and skills presentation','Interactive project details','Contact and professional links'], tech:['HTML','CSS','JavaScript'], learning:'Building this website has helped me practise front-end development and present my work through a user-friendly interface.' },
 student: { title:'Student Management System', icon:'📚', overview:'A student-record management academic project covering student information, marks and attendance.', purpose:'The project focuses on keeping important student information organized for easier record management.', features:['Manage student information','Maintain marks records','Track attendance information','Organize student-related data'], tech:['Programming','Database'], learning:'The project explores how programming and database concepts can support everyday student record management.' }
};
const techInfo = {
 python:['Python','A general-purpose programming language used for scripting, automation, application development and problem solving.'],
 cpp:['C++','A compiled programming language often used to learn programming fundamentals, object-oriented concepts and performance-focused software.'],
 java:['Java','An object-oriented programming language used to build a wide range of applications and practise classes, objects and reusable code.'],
 sql:['SQL','A language for working with relational databases, including retrieving, inserting and updating structured data.'],
 htmlcss:['HTML & CSS','HTML structures web page content, while CSS controls layout, colours, typography and responsive visual design.'],
 javascript:['JavaScript','A programming language that adds interaction and dynamic behaviour to websites.']
};
const detailModal=document.getElementById('detail-modal');
const modalTitle=document.getElementById('modal-title');
const modalKicker=document.getElementById('modal-kicker');
const modalArt=document.getElementById('modal-art');
const modalContent=document.getElementById('modal-content');
function openDetails(title,kicker,icon,html){
 modalTitle.textContent=title; modalKicker.textContent=kicker; modalArt.textContent=icon; modalContent.innerHTML=html;
 detailModal.classList.add('is-open'); detailModal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
}
function closeDetails(){detailModal.classList.remove('is-open');detailModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{
 const item=projectInfo[button.dataset.project]; if(!item)return;
 const tags=item.tech.map(t=>`<span>${t}</span>`).join('');
 const features=item.features.map(x=>`<li>${x}</li>`).join('');
 openDetails(item.title,'PROJECT DEEP DIVE',item.icon,`<h3>Project overview</h3><p>${item.overview}</p><h3>Purpose</h3><p>${item.purpose}</p><h3>Key areas & features</h3><ul>${features}</ul><h3>Technologies / concepts</h3><div class="modal-tags">${tags}</div><h3>What I learned</h3><p>${item.learning}</p>`);
}));
document.querySelectorAll('.tech-card').forEach(button=>button.addEventListener('click',()=>{
 const item=techInfo[button.dataset.tech]; if(!item)return;
 openDetails(item[0],'TECHNOLOGY SPOTLIGHT','✧',`<p>${item[1]}</p><p class="section-hint">Explore this technology through coursework and hands-on practice.</p>`);
}));
detailModal?.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',closeDetails));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeDetails();});
