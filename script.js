const typingRoles = [
  "Computer Engineering Student",
  "Data Analytics Enthusiast",
  "Data Science Learner",
  "Finance and Markets Explorer",
  "AI and Web Technology Enthusiast",
];

const typingElement = document.getElementById("typing-text");
const cursorElement = document.getElementById("typing-cursor");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  if (!typingElement) return;

  const currentRole = typingRoles[roleIndex];
  const visibleText = isDeleting
    ? currentRole.slice(0, charIndex - 1)
    : currentRole.slice(0, charIndex + 1);

  typingElement.textContent = visibleText;

  if (!isDeleting && visibleText.length === currentRole.length) {
    isDeleting = true;
    setTimeout(type, 1400);
    return;
  }

  if (isDeleting && visibleText.length === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % typingRoles.length;
  }

  charIndex = visibleText.length;
  const baseSpeed = 70;
  const delay = isDeleting ? baseSpeed * 0.6 : baseSpeed;
  setTimeout(type, delay);
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  document
    .querySelectorAll(
      ".section .glass-card, .section-header, .project-card, .education-card, .contact-grid"
    )
    .forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
}

function setupSkillBars() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const level = item.getAttribute("data-skill-level");
          const barFill = item.querySelector(".skill-bar-fill");
          if (barFill && level) {
            barFill.style.width = `${level}%`;
          }
          observer.unobserve(item);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  document.querySelectorAll(".skill-item").forEach((item) => {
    observer.observe(item);
  });
}

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (!toggle || !nav) return;

  const linksContainer = document.createElement("div");
  linksContainer.className = "nav-links-mobile";

  linksContainer.innerHTML = `
    <a href="#hero">Home</a>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
  `;

  nav.appendChild(linksContainer);

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    linksContainer.classList.toggle("nav-links-mobile-open", isOpen);
  });

  linksContainer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("nav-open");
      linksContainer.classList.remove("nav-links-mobile-open");
    });
  });
}

function setupBackgroundCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = canvas.clientWidth;
  let height = canvas.clientHeight;
  let animationFrameId;

  const financeLines = [];
  const dataBars = [];
  const codeBlocks = [];

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function init() {
    resize();

    financeLines.length = 0;
    dataBars.length = 0;
    codeBlocks.length = 0;

    const lineCount = 3;
    for (let i = 0; i < lineCount; i++) {
      financeLines.push({
        offsetY: height * (0.2 + i * 0.18),
        amplitude: 18 + i * 4,
        speed: 0.4 + i * 0.12,
        phase: i * Math.PI * 0.6,
        color:
          i % 2 === 0
            ? "rgba(56, 189, 248, 0.22)"
            : "rgba(129, 140, 248, 0.22)",
      });
    }

    const barCount = 18;
    for (let i = 0; i < barCount; i++) {
      dataBars.push({
        x: (width * i) / barCount + 20,
        width: 12,
        baseHeight: 40 + Math.random() * 40,
        maxHeight: 70 + Math.random() * 60,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 0.5,
        color:
          i % 3 === 0
            ? "rgba(34, 197, 94, 0.28)"
            : "rgba(56, 189, 248, 0.24)",
      });
    }

    const blockCount = 18;
    for (let i = 0; i < blockCount; i++) {
      codeBlocks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        width: 80 + Math.random() * 60,
        height: 20 + Math.random() * 18,
        opacity: 0.04 + Math.random() * 0.06,
        speed: 0.2 + Math.random() * 0.3,
      });
    }
  }

  let lastTime = 0;

  function draw(timestamp) {
    const delta = timestamp - lastTime;
    lastTime = timestamp;
    const t = timestamp / 1000;

    ctx.clearRect(0, 0, width, height);

    financeLines.forEach((line, index) => {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 8) {
        const progress = x / width;
        const angle = progress * Math.PI * 3 + line.phase + t * line.speed;
        const volatility = index === 0 ? Math.sin(t * 0.4) * 0.5 : 1;
        const y =
          line.offsetY +
          Math.sin(angle) * line.amplitude * volatility -
          Math.cos(angle * 0.7) * 6;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      const gradient = ctx.createLinearGradient(0, line.offsetY - 40, 0, line.offsetY + 40);
      gradient.addColorStop(0, "rgba(15, 23, 42, 0)");
      gradient.addColorStop(0.5, line.color);
      gradient.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    dataBars.forEach((bar, index) => {
      const pulse = (Math.sin(t * bar.speed + bar.phase) + 1) / 2;
      const h = bar.baseHeight + (bar.maxHeight - bar.baseHeight) * pulse;
      const x = bar.x;
      const y = height - h - 60;

      ctx.beginPath();
      ctx.roundRect(
        x,
        y,
        bar.width,
        h,
        6
      );

      const gradient = ctx.createLinearGradient(0, y, 0, y + h);
      gradient.addColorStop(0, bar.color);
      gradient.addColorStop(1, "rgba(15, 23, 42, 0.95)");
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.globalAlpha = 0.6;
      ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
      ctx.fillRect(x, y + h, bar.width, 26);
      ctx.globalAlpha = 1;

      if (index % 5 === 0) {
        ctx.beginPath();
        ctx.moveTo(x + bar.width / 2, y - 20);
        ctx.lineTo(x + bar.width / 2, y);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
        ctx.lineWidth = 0.7;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x + bar.width / 2, y - 20, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.8)";
        ctx.fill();
      }
    });

    codeBlocks.forEach((block, index) => {
      const verticalDirection = index % 2 === 0 ? -1 : 1;
      block.y += block.speed * delta * 0.02 * verticalDirection;

      if (block.y < -60) block.y = height + 40;
      if (block.y > height + 60) block.y = -40;

      ctx.globalAlpha = block.opacity;
      ctx.fillStyle = "rgba(15, 23, 42, 0.95)";
      ctx.fillRect(block.x, block.y, block.width, block.height);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.strokeRect(block.x, block.y, block.width, block.height);

      ctx.fillStyle = "rgba(56, 189, 248, 0.7)";
      ctx.fillRect(block.x + 6, block.y + 5, block.width * 0.45, 2);
      ctx.fillStyle = "rgba(148, 163, 184, 0.7)";
      ctx.fillRect(block.x + 6, block.y + 10, block.width * 0.35, 2);
      ctx.fillRect(block.x + 6, block.y + 15, block.width * 0.25, 2);
      ctx.globalAlpha = 1;
    });

    animationFrameId = requestAnimationFrame(draw);
  }

  init();
  animationFrameId = requestAnimationFrame(draw);

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrameId);
    init();
    animationFrameId = requestAnimationFrame(draw);
  });
}

function setupContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      form.classList.remove("form-success");
      form.classList.add("form-error");
      setTimeout(() => {
        form.classList.remove("form-error");
      }, 900);
      return;
    }

    const mailtoLink = `mailto:your.email@example.com?subject=${encodeURIComponent(
      subject || "Portfolio contact"
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  });
}

function setupYear() {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  type();
  setupScrollReveal();
  setupSkillBars();
  setupNavToggle();
  setupBackgroundCanvas();
  setupContactForm();
  setupYear();
});

