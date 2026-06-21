// ============================================================
// Projects — Card rendering + modal case-study system
// ============================================================

window.initProjects = function () {
  var grid = document.getElementById('projects-grid');
  var modalOverlay = document.getElementById('project-modal');

  if (!grid) return;

  // ── Render project cards ───────────────────────────────────

  function renderCards() {
    if (typeof portfolioData === 'undefined' || !Array.isArray(portfolioData.projects)) return;

    var html = '';

    portfolioData.projects.forEach(function (project) {
      var techBadges = '';
      if (Array.isArray(project.techStack)) {
        project.techStack.forEach(function (tech) {
          techBadges += '<span class="badge">' + escapeHtml(tech) + '</span>';
        });
      }

      html +=
        '<div class="project-card fade-up" data-project-id="' + escapeHtml(project.id) + '">' +
          '<div class="project-image">' +
            '<img src="assets/project-' + escapeHtml(project.id) + '.png" alt="' + escapeHtml(project.name) + '" onerror="this.style.display=\'none\'">' +
            '<div class="project-image-overlay">' +
              '<span class="btn btn-sm btn-primary">View Case Study</span>' +
            '</div>' +
          '</div>' +
          '<div class="project-body">' +
            '<h3 class="project-name">' + escapeHtml(project.name) + '</h3>' +
            '<p class="project-tagline">' + escapeHtml(project.tagline) + '</p>' +
            '<div class="project-meta">' +
              '<span><i data-lucide="calendar"></i> ' + escapeHtml(project.timeline) + '</span>' +
              '<span><i data-lucide="clock"></i> ' + escapeHtml(project.duration) + '</span>' +
            '</div>' +
            '<div class="project-tags">' +
              techBadges +
            '</div>' +
          '</div>' +
          '<div class="project-links">' +
            '<a href="' + escapeHtml(project.github || '#') + '" class="btn btn-sm btn-secondary" target="_blank"><i data-lucide="github"></i> Code</a>' +
            '<a href="' + escapeHtml(project.demo || '#') + '" class="btn btn-sm btn-secondary" target="_blank"><i data-lucide="external-link"></i> Demo</a>' +
            '<button class="btn btn-sm btn-primary view-case-study" data-project-id="' + escapeHtml(project.id) + '">Case Study</button>' +
          '</div>' +
        '</div>';
    });

    grid.innerHTML = html;

    // Render Lucide icons inside the cards
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }

    // Notify the animation system about new elements
    if (typeof window.observeNewElements === 'function') {
      window.observeNewElements();
    }
  }

  // ── Modal system ───────────────────────────────────────────

  function findProject(id) {
    if (!portfolioData || !portfolioData.projects) return null;
    for (var i = 0; i < portfolioData.projects.length; i++) {
      if (portfolioData.projects[i].id === id) return portfolioData.projects[i];
    }
    return null;
  }

  function openModal(projectId) {
    if (!modalOverlay) return;

    var project = findProject(projectId);
    if (!project) return;

    var modalContent = modalOverlay.querySelector('.modal-content');
    if (!modalContent) return;

    // Build the case study HTML
    var cs = project.caseStudy || {};

    var html = '';

    // Header bar with project color
    html += '<div class="modal-header-bar" style="background:' + (project.color || '#6366f1') + ';height:4px;border-radius:4px 4px 0 0;"></div>';

    // Header
    html += '<div class="modal-header">';
    html += '  <button class="modal-close" aria-label="Close modal">&times;</button>';
    html += '  <h2 class="modal-title">' + escapeHtml(project.fullName || project.name) + '</h2>';
    html += '  <p class="modal-tagline">' + escapeHtml(project.tagline) + '</p>';
    html += '</div>';

    // Body
    html += '<div class="modal-body">';

    // Problem Statement
    if (project.problem) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="alert-circle"></i> Problem Statement</h3>';
      html += '  <p>' + escapeHtml(project.problem) + '</p>';
      html += '</div>';
    }

    // Key Features
    if (project.features && project.features.length) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="list-checks"></i> Key Features</h3>';
      html += '  <ul class="modal-list">';
      project.features.forEach(function (f) {
        html += '    <li>' + escapeHtml(f) + '</li>';
      });
      html += '  </ul>';
      html += '</div>';
    }

    // Architecture
    if (project.architecture) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="boxes"></i> Architecture</h3>';
      html += '  <p>' + escapeHtml(project.architecture) + '</p>';
      html += '</div>';
    }

    // Tech Stack
    if (project.techStack && project.techStack.length) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="wrench"></i> Tech Stack</h3>';
      html += '  <div class="modal-tech-badges">';
      project.techStack.forEach(function (tech) {
        html += '    <span class="badge badge-lg">' + escapeHtml(tech) + '</span>';
      });
      html += '  </div>';
      html += '</div>';
    }

    // Challenges & Solutions (side by side)
    if (project.challenges && project.challenges.length) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="zap"></i> Challenges & Solutions</h3>';
      html += '  <div class="modal-challenges-grid">';
      for (var i = 0; i < project.challenges.length; i++) {
        html += '    <div class="challenge-item">';
        html += '      <div class="challenge-label"><i data-lucide="x-circle"></i> Challenge</div>';
        html += '      <p>' + escapeHtml(project.challenges[i]) + '</p>';
        html += '    </div>';
        html += '    <div class="solution-item">';
        html += '      <div class="solution-label"><i data-lucide="check-circle"></i> Solution</div>';
        html += '      <p>' + escapeHtml(project.solutions && project.solutions[i] ? project.solutions[i] : '') + '</p>';
        html += '    </div>';
      }
      html += '  </div>';
      html += '</div>';
    }

    // ── Case Study Sections ──────────────────────────────────

    // Objective
    if (cs.objective) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="target"></i> Objective</h3>';
      html += '  <p>' + escapeHtml(cs.objective) + '</p>';
      html += '</div>';
    }

    // System Design
    if (cs.systemDesign) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="network"></i> System Design</h3>';
      html += '  <p>' + escapeHtml(cs.systemDesign) + '</p>';
      html += '</div>';
    }

    // Database Design
    if (cs.databaseDesign) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="database"></i> Database Design</h3>';
      html += '  <p>' + escapeHtml(cs.databaseDesign) + '</p>';
      html += '</div>';
    }

    // Tech Selection Rationale
    if (cs.techSelection) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="git-compare"></i> Technology Selection</h3>';
      html += '  <p>' + escapeHtml(cs.techSelection) + '</p>';
      html += '</div>';
    }

    // Implementation
    if (cs.implementation) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="code-2"></i> Implementation</h3>';
      html += '  <p>' + escapeHtml(cs.implementation) + '</p>';
      html += '</div>';
    }

    // Future Improvements
    if (cs.futureImprovements && cs.futureImprovements.length) {
      html += '<div class="modal-section">';
      html += '  <h3 class="modal-section-title"><i data-lucide="rocket"></i> Future Improvements</h3>';
      html += '  <ul class="modal-list">';
      cs.futureImprovements.forEach(function (item) {
        html += '    <li>' + escapeHtml(item) + '</li>';
      });
      html += '  </ul>';
      html += '</div>';
    }

    // Project Links
    html += '<div class="modal-section modal-links">';
    html += '  <a href="' + escapeHtml(project.github || '#') + '" class="btn btn-secondary" target="_blank"><i data-lucide="github"></i> View Source Code</a>';
    html += '  <a href="' + escapeHtml(project.demo || '#') + '" class="btn btn-primary" target="_blank"><i data-lucide="external-link"></i> Live Demo</a>';
    html += '</div>';

    html += '</div>'; // end .modal-body

    modalContent.innerHTML = html;

    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Re-render Lucide icons inside modal
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }

    // Bind close button inside modal
    var closeBtn = modalContent.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ── Event delegation ───────────────────────────────────────

  // Click on project card or case study button
  grid.addEventListener('click', function (e) {
    // Check for "Case Study" button
    var caseStudyBtn = e.target.closest('.view-case-study');
    if (caseStudyBtn) {
      e.preventDefault();
      e.stopPropagation();
      var projectId = caseStudyBtn.getAttribute('data-project-id');
      if (projectId) openModal(projectId);
      return;
    }

    // Check for project image overlay click
    var overlay = e.target.closest('.project-image-overlay');
    if (overlay) {
      var card = overlay.closest('.project-card');
      if (card) {
        var id = card.getAttribute('data-project-id');
        if (id) openModal(id);
      }
      return;
    }
  });

  // Modal overlay click (close when clicking outside content)
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // ── Utility ────────────────────────────────────────────────

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ── Initialize ─────────────────────────────────────────────
  renderCards();
};
