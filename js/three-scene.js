// ============================================================
// Hero Particle Network — Canvas 2D particle system
// Renders a subtle, interactive particle network behind the hero
// ============================================================

window.initHeroScene = function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return function () {};

  const ctx = canvas.getContext('2d');
  if (!ctx) return function () {};

  // ── Configuration ──────────────────────────────────────────
  const COLORS = ['#6366f1', '#06b6d4'];
  const CONNECTION_DISTANCE = 120;
  const CONNECTION_MAX_OPACITY = 0.15;
  const MOUSE_RADIUS = 150;
  const MOUSE_FORCE = 0.4;
  const MIN_OPACITY = 0.4;
  const MAX_OPACITY = 0.7;
  const MIN_SIZE = 2;
  const MAX_SIZE = 3;
  const MAX_SPEED = 0.4;

  // ── State ──────────────────────────────────────────────────
  let particles = [];
  let animationId = null;
  let isVisible = true;
  let mouse = { x: -9999, y: -9999 };
  let width = 0;
  let height = 0;

  // ── Helpers ────────────────────────────────────────────────

  /** Resize canvas to match its display size */
  function resize() {
    const rect = canvas.parentElement
      ? canvas.parentElement.getBoundingClientRect()
      : { width: window.innerWidth, height: window.innerHeight };
    width = rect.width;
    height = rect.height;
    canvas.width = width * (window.devicePixelRatio || 1);
    canvas.height = height * (window.devicePixelRatio || 1);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(
      window.devicePixelRatio || 1, 0,
      0, window.devicePixelRatio || 1,
      0, 0
    );
  }

  /** Create a single particle at a random position */
  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * MAX_SPEED,
      vy: (Math.random() - 0.5) * MAX_SPEED,
      size: MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: MIN_OPACITY + Math.random() * (MAX_OPACITY - MIN_OPACITY)
    };
  }

  /** Initialize particle array */
  function initParticles() {
    var count = window.innerWidth < 768 ? 60 : 120;
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  }

  /** Update particle positions and apply forces */
  function updateParticles() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      // Mouse repulsion
      var dx = p.x - mouse.x;
      var dy = p.y - mouse.y;
      var distSq = dx * dx + dy * dy;
      var dist = Math.sqrt(distSq);

      if (dist < MOUSE_RADIUS && dist > 0) {
        var force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * MOUSE_FORCE;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      // Gentle damping to keep velocity bounded
      p.vx *= 0.99;
      p.vy *= 0.99;

      // Clamp velocity
      var speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (speed > MAX_SPEED * 2) {
        p.vx = (p.vx / speed) * MAX_SPEED * 2;
        p.vy = (p.vy / speed) * MAX_SPEED * 2;
      }

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;
    }
  }

  /** Draw all particles and connections */
  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (var i = 0; i < particles.length; i++) {
      for (var j = i + 1; j < particles.length; j++) {
        var dx = particles[i].x - particles[j].x;
        var dy = particles[i].y - particles[j].y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DISTANCE) {
          var opacity = (1 - dist / CONNECTION_DISTANCE) * CONNECTION_MAX_OPACITY;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(99, 102, 241, ' + opacity + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw particles
    for (var k = 0; k < particles.length; k++) {
      var p = particles[k];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /** Main animation loop */
  function animate() {
    if (!isVisible) {
      animationId = requestAnimationFrame(animate);
      return;
    }
    updateParticles();
    draw();
    animationId = requestAnimationFrame(animate);
  }

  // ── Event handlers ─────────────────────────────────────────

  function onMouseMove(e) {
    var rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }

  function onMouseLeave() {
    mouse.x = -9999;
    mouse.y = -9999;
  }

  function onTouchMove(e) {
    if (e.touches.length > 0) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - rect.left;
      mouse.y = e.touches[0].clientY - rect.top;
    }
  }

  function onResize() {
    resize();
    // Re-create particles if count changes between mobile/desktop
    var targetCount = window.innerWidth < 768 ? 60 : 120;
    if (particles.length !== targetCount) {
      initParticles();
    }
  }

  // ── IntersectionObserver ───────────────────────────────────
  var observer = null;
  var heroSection = document.getElementById('hero');

  if (heroSection && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0 }
    );
    observer.observe(heroSection);
  }

  // ── Initialize ─────────────────────────────────────────────
  resize();
  initParticles();

  // Bind events
  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('mouseleave', onMouseLeave);
  canvas.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('resize', onResize);

  // Start animation
  animate();

  // ── Cleanup function ───────────────────────────────────────
  return function destroy() {
    if (animationId) cancelAnimationFrame(animationId);
    canvas.removeEventListener('mousemove', onMouseMove);
    canvas.removeEventListener('mouseleave', onMouseLeave);
    canvas.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('resize', onResize);
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
};
