// ============================================================
// Main — App Initialization, Navigation, Scroll Effects
// ============================================================

(function () {
  'use strict';

  // ── Wait for DOM ──────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initNavbar();
    initSmoothScroll();
    initActiveSection();

    // Initialize modules (defined in other files)
    if (typeof window.initHeroScene === 'function') {
      window._heroCleanup = window.initHeroScene();
    }
    if (typeof window.initAnimations === 'function') {
      window.initAnimations();
    }
    if (typeof window.initProjects === 'function') {
      window.initProjects();
    }
    if (typeof window.initSkillGraph === 'function') {
      window._skillGraphCleanup = window.initSkillGraph();
    }

    // Render Lucide icons
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }

    // Build dynamic sections
    buildTechStack();
    buildAchievements();
    buildJourney();
    buildGitHub();
    buildResume();

    // Re-render icons after dynamic content
    setTimeout(function () {
      if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
      }
      // Re-init animations for dynamically created elements
      if (typeof window.initAnimations === 'function') {
        window.initAnimations();
      }
    }, 100);
  }

  // ── Navbar ────────────────────────────────────────────────
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');

    // Scroll effect
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var scroll = window.pageYOffset;
      if (scroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      lastScroll = scroll;
    }, { passive: true });

    // Mobile toggle
    if (toggle && links) {
      toggle.addEventListener('click', function () {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
      });

      // Close on link click
      links.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.classList.remove('active');
          links.classList.remove('active');
        });
      });
    }
  }

  // ── Smooth Scroll ─────────────────────────────────────────
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id === '#') return;
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          var offset = 80; // navbar height
          var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  // ── Active Section Highlighting ───────────────────────────
  function initActiveSection() {
    var sections = document.querySelectorAll('.section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // ── Build Tech Stack Section ──────────────────────────────
  function buildTechStack() {
    var container = document.getElementById('tech-stack-content');
    if (!container || !portfolioData) return;

    var categories = {
      languages: { name: 'Languages', icon: 'code-2' },
      frontend:  { name: 'Frontend',  icon: 'layout' },
      backend:   { name: 'Backend',   icon: 'server' },
      database:  { name: 'Database',  icon: 'database' },
      tools:     { name: 'Tools',     icon: 'wrench' }
    };

    var html = '';
    Object.keys(categories).forEach(function (key) {
      var cat = categories[key];
      var techs = portfolioData.techStack[key];
      if (!techs || !techs.length) return;

      html += '<div class="tech-category fade-up">';
      html += '  <div class="category-header">';
      html += '    <div class="category-icon"><i data-lucide="' + cat.icon + '"></i></div>';
      html += '    <h3 class="category-name">' + cat.name + '</h3>';
      html += '    <span class="category-count">' + techs.length + ' technologies</span>';
      html += '  </div>';
      html += '  <div class="grid grid-4" data-stagger>';

      techs.forEach(function (tech) {
        html += '<div class="tech-card">';
        html += '  <div class="tech-card-header">';
        html += '    <div class="tech-icon">' + getTechIcon(tech.name) + '</div>';
        html += '    <div>';
        html += '      <div class="tech-name">' + tech.name + '</div>';
        html += '      <div class="tech-level">';
        html += '        <div class="progress-bar"><div class="progress-fill" data-level="' + tech.level + '"></div></div>';
        html += '        <span>' + tech.level + '%</span>';
        html += '      </div>';
        html += '    </div>';
        html += '  </div>';
        html += '  <p class="tech-description">' + tech.description + '</p>';
        html += '  <div class="tech-projects">';
        tech.projects.forEach(function (p) {
          html += '<span class="badge">' + p + '</span>';
        });
        html += '  </div>';
        html += '</div>';
      });

      html += '  </div>';
      html += '</div>';
    });

    container.innerHTML = html;
  }

  // ── Build Achievements Section ────────────────────────────
  function buildAchievements() {
    var container = document.getElementById('achievements-grid');
    if (!container || !portfolioData) return;

    var html = '';
    portfolioData.achievements.forEach(function (ach) {
      html += '<div class="achievement-card fade-up">';
      html += '  <div class="achievement-icon"><i data-lucide="' + ach.icon + '"></i></div>';
      html += '  <h4 class="achievement-title">' + ach.title + '</h4>';
      html += '  <p class="achievement-subtitle">' + ach.subtitle + '</p>';
      html += '  <p class="achievement-description">' + ach.description + '</p>';
      html += '  <div class="achievement-footer">';
      html += '    <span class="achievement-date"><i data-lucide="calendar" style="width:14px;height:14px;display:inline;vertical-align:middle;margin-right:4px"></i>' + ach.date + '</span>';
      if (ach.verifyLink) {
        html += '  <a href="' + ach.verifyLink + '" class="achievement-verify" target="_blank"><i data-lucide="external-link" style="width:12px;height:12px"></i> Verify</a>';
      }
      html += '  </div>';
      html += '</div>';
    });

    container.innerHTML = html;
  }

  // ── Build Learning Journey ────────────────────────────────
  function buildJourney() {
    var container = document.getElementById('journey-content');
    if (!container || !portfolioData) return;

    var journey = portfolioData.learningJourney;

    // Horizontal journey (uses .journey-section from CSS)
    var html = '<div class="journey-section">';
    html += '<div class="journey-track-h"></div>';
    journey.forEach(function (item, i) {
      var isLast = i === journey.length - 1;
      html += '<div class="journey-node fade-up">';
      html += '  <div class="journey-node-dot' + (isLast ? ' active' : '') + '"></div>';
      html += '  <div class="journey-node-skill">' + item.skill + '</div>';
      html += '  <div class="journey-node-period">' + item.period + '</div>';
      html += '  <div class="journey-node-desc">' + item.description + '</div>';
      html += '</div>';
    });
    html += '</div>';

    container.innerHTML = html;
  }

  // ── Build GitHub Section ──────────────────────────────────
  function buildGitHub() {
    var container = document.getElementById('github-content');
    if (!container || !portfolioData) return;

    var gh = portfolioData.github;

    var html = '';

    // Stats row
    html += '<div class="github-stats fade-up">';
    html += '  <div class="github-stat-card card">';
    html += '    <div class="github-stat-value">' + gh.totalRepos + '</div>';
    html += '    <div class="github-stat-label">Repositories</div>';
    html += '  </div>';
    html += '  <div class="github-stat-card card">';
    html += '    <div class="github-stat-value">' + gh.topLanguages.length + '</div>';
    html += '    <div class="github-stat-label">Languages</div>';
    html += '  </div>';
    html += '  <div class="github-stat-card card">';
    html += '    <div class="github-stat-value">' + gh.pinnedRepos.length + '</div>';
    html += '    <div class="github-stat-label">Pinned Repos</div>';
    html += '  </div>';
    html += '</div>';

    // Language bar
    html += '<div class="language-bar-section fade-up">';
    html += '  <h3 style="margin-bottom: var(--space-4); font-size: var(--text-lg);">Top Languages</h3>';
    html += '  <div class="language-bar">';
    gh.topLanguages.forEach(function (lang) {
      html += '<div class="language-segment" style="width:' + lang.percentage + '%;background:' + lang.color + '" title="' + lang.name + ' ' + lang.percentage + '%"></div>';
    });
    html += '  </div>';
    html += '  <div class="language-legend">';
    gh.topLanguages.forEach(function (lang) {
      html += '<div class="language-legend-item">';
      html += '  <span class="language-dot" style="background:' + lang.color + '"></span>';
      html += '  <span>' + lang.name + '</span>';
      html += '  <span style="color:var(--text-muted)">' + lang.percentage + '%</span>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</div>';

    // Pinned repos
    html += '<div style="margin-top: var(--space-10)">';
    html += '  <h3 class="fade-up" style="margin-bottom: var(--space-6); font-size: var(--text-lg);">Pinned Repositories</h3>';
    html += '  <div class="grid grid-3" data-stagger>';
    gh.pinnedRepos.forEach(function (repo) {
      html += '<div class="repo-card card fade-up">';
      html += '  <div style="display:flex;align-items:center;gap:8px;margin-bottom:var(--space-2)">';
      html += '    <i data-lucide="book-open" style="width:16px;height:16px;color:var(--text-muted)"></i>';
      html += '    <span class="repo-name">' + repo.name + '</span>';
      html += '  </div>';
      html += '  <p class="repo-desc">' + repo.description + '</p>';
      html += '  <div class="repo-meta">';
      html += '    <span class="repo-meta-item"><span class="language-dot" style="background:' + repo.languageColor + ';width:10px;height:10px;border-radius:50%;display:inline-block"></span> ' + repo.language + '</span>';
      html += '    <span class="repo-meta-item"><i data-lucide="star" style="width:14px;height:14px"></i> ' + repo.stars + '</span>';
      html += '    <span class="repo-meta-item"><i data-lucide="git-fork" style="width:14px;height:14px"></i> ' + repo.forks + '</span>';
      html += '  </div>';
      html += '</div>';
    });
    html += '  </div>';
    html += '</div>';

    container.innerHTML = html;
  }

  // ── Build Resume Section ──────────────────────────────────
  function buildResume() {
    var container = document.getElementById('resume-content');
    if (!container || !portfolioData) return;

    var r = portfolioData.resume;

    var html = '<div class="resume-grid">';

    // Education
    html += '<div class="resume-card card fade-up">';
    html += '  <h4 class="resume-card-title"><i data-lucide="graduation-cap" style="width:20px;height:20px;color:var(--accent-primary)"></i> Education</h4>';
    html += '  <div style="margin-bottom:var(--space-2)">';
    html += '    <div style="font-weight:600;font-size:var(--text-base);margin-bottom:4px">' + r.education.degree + '</div>';
    html += '    <div style="color:var(--text-secondary);font-size:var(--text-sm)">' + r.education.university + '</div>';
    html += '    <div style="color:var(--text-muted);font-size:var(--text-xs);margin-top:4px">' + r.education.period + ' · ' + r.education.status + '</div>';
    html += '  </div>';
    html += '</div>';

    // Certifications
    html += '<div class="resume-card card fade-up">';
    html += '  <h4 class="resume-card-title"><i data-lucide="award" style="width:20px;height:20px;color:var(--accent-primary)"></i> Certifications</h4>';
    html += '  <ul class="resume-list">';
    r.certifications.forEach(function (cert) {
      html += '<li>' + cert + '</li>';
    });
    html += '  </ul>';
    html += '</div>';

    // Skills categories
    var skillCategories = [
      { key: 'languages', label: 'Languages', icon: 'code-2' },
      { key: 'frontend', label: 'Frontend', icon: 'layout' },
      { key: 'backend', label: 'Backend', icon: 'server' },
      { key: 'database', label: 'Database', icon: 'database' },
      { key: 'ml', label: 'ML / Data Science', icon: 'brain' },
      { key: 'tools', label: 'Tools', icon: 'wrench' }
    ];

    skillCategories.forEach(function (cat) {
      var skills = r.skills[cat.key];
      if (!skills || !skills.length) return;

      html += '<div class="resume-card card fade-up">';
      html += '  <h4 class="resume-card-title"><i data-lucide="' + cat.icon + '" style="width:20px;height:20px;color:var(--accent-primary)"></i> ' + cat.label + '</h4>';
      html += '  <div style="display:flex;flex-wrap:wrap;gap:var(--space-2)">';
      skills.forEach(function (s) {
        html += '<span class="badge badge-accent">' + s + '</span>';
      });
      html += '  </div>';
      html += '</div>';
    });

    html += '</div>'; // resume-grid

    // Download CTA
    html += '<div class="resume-download fade-up">';
    html += '  <a href="' + portfolioData.personal.resume + '" class="btn btn-primary btn-lg" download>';
    html += '    <i data-lucide="download"></i> Download Full Resume';
    html += '  </a>';
    html += '</div>';

    container.innerHTML = html;
  }

  // ── Tech Icon Helper ──────────────────────────────────────
  function getTechIcon(name) {
    var icons = {
      'Python': '🐍', 'C++': '💻', 'Java': '☕', 'Rust': '🦀',
      'Frontend Development': '🌐', 'Django': '🎸', 'REST APIs': '🔌',
      'DBMS': '🗃️', 'Machine Learning': '🤖', 'Data Analytics': '📊',
      'Problem Solving': '🧠'
    };
    return icons[name] || '🔧';
  }

})();
