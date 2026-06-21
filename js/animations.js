// ============================================================
// Animations — Scroll-triggered reveals, counters, progress bars
// ============================================================

window.initAnimations = function () {

  // ── Easing function ────────────────────────────────────────
  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  // ── Track which elements have already animated ─────────────
  var animatedCounters = new Set();
  var animatedProgressBars = new Set();

  // ── 1. Fade / Scale-in Observer ────────────────────────────
  // Watches .fade-up, .fade-in, .scale-in elements and adds
  // .visible when they enter the viewport.

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var el = entry.target;

        // Check for staggered parent
        var staggerParent = el.closest('[data-stagger]');
        if (staggerParent && staggerParent !== el) {
          // This element is a child inside a stagger parent
          // Delay is handled by the stagger observer below
          return;
        }

        el.classList.add('visible');
        revealObserver.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );

  // Observe all reveal elements
  var revealElements = document.querySelectorAll('.fade-up, .fade-in, .scale-in');
  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ── 2. Stagger Observer ────────────────────────────────────
  // Parents with [data-stagger] get their children revealed
  // with sequential delays.

  var staggerObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var parent = entry.target;
        var children = parent.querySelectorAll('.fade-up, .fade-in, .scale-in');

        children.forEach(function (child, index) {
          setTimeout(function () {
            child.classList.add('visible');
          }, index * 100);
        });

        staggerObserver.unobserve(parent);
      });
    },
    { threshold: 0.15 }
  );

  var staggerParents = document.querySelectorAll('[data-stagger]');
  staggerParents.forEach(function (parent) {
    staggerObserver.observe(parent);
  });

  // ── 3. Counter Animation ───────────────────────────────────
  // Animates .metric-value elements from 0 → data-target

  function animateCounter(el) {
    var key = el.getAttribute('data-target') + '-' + el.textContent;
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);

    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    var duration = 2000; // 2 seconds
    var startTime = null;

    function tick(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var easedProgress = easeOutExpo(progress);
      var current = Math.round(easedProgress * target);

      el.textContent = current + '+';

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        // Find all .metric-value elements inside this card
        var metricValues = entry.target.querySelectorAll('.metric-value');
        if (metricValues.length === 0) {
          // Maybe the entry itself is the metric-value
          if (entry.target.classList.contains('metric-value')) {
            animateCounter(entry.target);
          }
        } else {
          metricValues.forEach(function (mv) {
            animateCounter(mv);
          });
        }

        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  // Observe metric cards (parents of .metric-value)
  var metricCards = document.querySelectorAll('.metric-card');
  metricCards.forEach(function (card) {
    counterObserver.observe(card);
  });

  // Also observe standalone .metric-value elements
  var standaloneMetrics = document.querySelectorAll('.metric-value');
  standaloneMetrics.forEach(function (mv) {
    if (!mv.closest('.metric-card')) {
      counterObserver.observe(mv);
    }
  });

  // ── 4. Progress Bar Animation ──────────────────────────────
  // Animates .progress-fill elements from width 0 to target width

  function animateProgressBar(el) {
    if (animatedProgressBars.has(el)) return;
    animatedProgressBars.add(el);

    // Determine target width from data-level or inline style
    var targetWidth = el.getAttribute('data-level');
    if (targetWidth) {
      targetWidth = targetWidth + '%';
    } else {
      targetWidth = el.style.width || '0%';
    }

    // Set initial width to 0
    el.style.width = '0%';
    el.style.transition = 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)';

    // Trigger animation after a brief delay for the transition to register
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.width = targetWidth;
      });
    });
  }

  var progressObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        // If the entry is a .progress-fill itself
        if (entry.target.classList.contains('progress-fill')) {
          animateProgressBar(entry.target);
        } else {
          // Find all .progress-fill inside
          var fills = entry.target.querySelectorAll('.progress-fill');
          fills.forEach(function (fill, idx) {
            setTimeout(function () {
              animateProgressBar(fill);
            }, idx * 100);
          });
        }

        progressObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  // Observe .progress-fill elements and their containers
  var progressFills = document.querySelectorAll('.progress-fill');
  progressFills.forEach(function (fill) {
    // Store the target width before zeroing
    if (!fill.getAttribute('data-level') && fill.style.width) {
      fill.setAttribute('data-level', parseInt(fill.style.width, 10));
    }
    fill.style.width = '0%';

    var container = fill.closest('.progress-bar') || fill.parentElement;
    if (container) {
      progressObserver.observe(container);
    } else {
      progressObserver.observe(fill);
    }
  });

  // ── 5. Section reveal on scroll ────────────────────────────
  // Add a gentle reveal to all major sections

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    },
    { threshold: 0.05 }
  );

  var sections = document.querySelectorAll('section');
  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  // ── Re-observe dynamically added elements ──────────────────
  // Expose a helper so other modules can trigger observation
  // on freshly rendered DOM (e.g. after project cards are built)

  window.observeNewElements = function () {
    document.querySelectorAll('.fade-up, .fade-in, .scale-in').forEach(function (el) {
      if (!el.classList.contains('visible')) {
        revealObserver.observe(el);
      }
    });

    document.querySelectorAll('.progress-fill').forEach(function (fill) {
      if (!animatedProgressBars.has(fill)) {
        if (!fill.getAttribute('data-level') && fill.style.width) {
          fill.setAttribute('data-level', parseInt(fill.style.width, 10));
        }
        var container = fill.closest('.progress-bar') || fill.parentElement;
        if (container) {
          progressObserver.observe(container);
        } else {
          progressObserver.observe(fill);
        }
      }
    });

    document.querySelectorAll('.metric-card').forEach(function (card) {
      var values = card.querySelectorAll('.metric-value');
      values.forEach(function (v) {
        if (!animatedCounters.has(v)) {
          counterObserver.observe(card);
        }
      });
    });

    document.querySelectorAll('[data-stagger]').forEach(function (parent) {
      var hasUnrevealed = parent.querySelector('.fade-up:not(.visible), .fade-in:not(.visible), .scale-in:not(.visible)');
      if (hasUnrevealed) {
        staggerObserver.observe(parent);
      }
    });
  };
};
