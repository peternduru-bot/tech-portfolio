document.addEventListener("DOMContentLoaded", () => {

  /* --- 1. Canvas Particle Background System --- */
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 1.5 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 242, 254, 0.4)";
      ctx.fill();
    }
  }

  for (let i = 0; i < 50; i++) particles.push(new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 120})`;
          ctx.lineWidth = 0.4;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* --- 2. Dynamic Auto-Typewriter Effect --- */
  const roles = ["Fintech Architect", "Full-Stack Builder", "UI/UX Innovator", "Technical Problem Solver"];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const targetText = document.getElementById("typewriter-text");

  function typeEffect() {
    const currentRole = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    targetText.textContent = currentRole.substring(0, charIdx);

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentRole.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  /* --- 3. Interactive 3D Tilt Effect on Cards --- */
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      card.style.transform = `perspective(1000px) rotateX(${-y / 15}deg) rotateY(${x / 15}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  });

  /* --- 4. Interactive Project Presentation Modal --- */
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalTag = document.getElementById("modal-tag");
  const modalDesc = document.getElementById("modal-desc");
  const modalTech = document.getElementById("modal-tech");

  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.dataset.title;
      modalTag.textContent = card.dataset.tag;
      modalDesc.textContent = card.dataset.desc;
      
      modalTech.innerHTML = "";
      card.dataset.tech.split(",").forEach(t => {
        const span = document.createElement("span");
        span.textContent = t.trim();
        modalTech.appendChild(span);
      });

      modal.classList.add("active");
    });
  });

  modalClose.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });

  /* --- 5. Multi-Section Smooth Scroll Button --- */
  const sectionIds = ["about", "projects", "services", "contact"];
  let currentIndex = 0;
  const btn = document.getElementById("next-section-btn");
  const btnText = btn.querySelector("span");

  btn.addEventListener("click", () => {
    const targetEl = document.getElementById(sectionIds[currentIndex]);
    if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    currentIndex = (currentIndex + 1) % sectionIds.length;
    btnText.textContent = `Scroll to ${sectionIds[currentIndex].toUpperCase()}`;
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.getElementById(this.getAttribute('href').substring(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

});
