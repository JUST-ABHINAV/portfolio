// ============================================================
// Skill Graph — Interactive force-directed graph visualization
// Maps categories → technologies → projects as a 2D node graph
// ============================================================

window.initSkillGraph = function () {
  var canvas = document.getElementById('skills-canvas');
  if (!canvas) return function () {};

  var ctx = canvas.getContext('2d');
  if (!ctx) return function () {};

  // ── Configuration ──────────────────────────────────────────
  var CATEGORY_COLORS = {
    languages: '#6366f1',
    frontend:  '#06b6d4',
    backend:   '#22c55e',
    database:  '#f59e0b',
    tools:     '#8b5cf6'
  };

  var CATEGORY_LABELS = {
    languages: 'Languages',
    frontend:  'Frontend',
    backend:   'Backend',
    database:  'Database',
    tools:     'Tools'
  };

  var PROJECT_COLOR = '#8b5cf6';

  // Node radii
  var CATEGORY_RADIUS = 24;
  var TECH_RADIUS = 16;
  var PROJECT_RADIUS = 10;

  // Force simulation parameters
  var REPULSION_STRENGTH = 3000;
  var SPRING_STRENGTH = 0.005;
  var SPRING_LENGTH = 100;
  var DAMPING = 0.85;
  var PRE_RUN_ITERATIONS = 200;

  // Visual
  var EDGE_OPACITY = 0.2;
  var EDGE_HOVER_OPACITY = 0.6;
  var FLOAT_AMPLITUDE = 1.5;
  var FLOAT_SPEED = 0.001;

  // ── State ──────────────────────────────────────────────────
  var nodes = [];
  var edges = [];
  var width = 0;
  var height = 0;
  var animationId = null;
  var isVisible = false;
  var hoveredNode = null;
  var time = 0;
  var tooltipEl = null;

  // ── Build graph from portfolioData ─────────────────────────

  function buildGraph() {
    nodes = [];
    edges = [];

    if (typeof portfolioData === 'undefined' || !portfolioData.techStack) return;

    var techStack = portfolioData.techStack;
    var projectNodeMap = {}; // deduplicate project nodes by name
    var nodeId = 0;

    // Spread categories around center
    var categoryKeys = Object.keys(techStack);
    var angleStep = (Math.PI * 2) / categoryKeys.length;

    categoryKeys.forEach(function (catKey, catIdx) {
      // Category node
      var catAngle = angleStep * catIdx - Math.PI / 2;
      var catNode = {
        id: nodeId++,
        type: 'category',
        name: CATEGORY_LABELS[catKey] || catKey,
        color: CATEGORY_COLORS[catKey] || '#6366f1',
        radius: CATEGORY_RADIUS,
        x: width / 2 + Math.cos(catAngle) * 180,
        y: height / 2 + Math.sin(catAngle) * 180,
        vx: 0,
        vy: 0,
        fx: 0,
        fy: 0,
        floatOffset: Math.random() * Math.PI * 2
      };
      nodes.push(catNode);

      // Tech nodes under this category
      var techs = techStack[catKey];
      if (!Array.isArray(techs)) return;

      techs.forEach(function (tech, techIdx) {
        var techAngle = catAngle + (techIdx - (techs.length - 1) / 2) * 0.5;
        var techNode = {
          id: nodeId++,
          type: 'tech',
          name: tech.name,
          level: tech.level,
          description: tech.description || '',
          color: CATEGORY_COLORS[catKey] || '#6366f1',
          radius: TECH_RADIUS,
          x: catNode.x + Math.cos(techAngle) * 120 + (Math.random() - 0.5) * 40,
          y: catNode.y + Math.sin(techAngle) * 120 + (Math.random() - 0.5) * 40,
          vx: 0,
          vy: 0,
          fx: 0,
          fy: 0,
          floatOffset: Math.random() * Math.PI * 2
        };
        nodes.push(techNode);

        // Edge: category → tech
        edges.push({ source: catNode.id, target: techNode.id });

        // Project nodes connected to this tech
        if (Array.isArray(tech.projects)) {
          tech.projects.forEach(function (projName) {
            var projNode;
            if (projectNodeMap[projName]) {
              projNode = projectNodeMap[projName];
            } else {
              projNode = {
                id: nodeId++,
                type: 'project',
                name: projName,
                color: PROJECT_COLOR,
                radius: PROJECT_RADIUS,
                x: techNode.x + (Math.random() - 0.5) * 80,
                y: techNode.y + (Math.random() - 0.5) * 80,
                vx: 0,
                vy: 0,
                fx: 0,
                fy: 0,
                floatOffset: Math.random() * Math.PI * 2
              };
              nodes.push(projNode);
              projectNodeMap[projName] = projNode;
            }
            // Edge: tech → project
            edges.push({ source: techNode.id, target: projNode.id });
          });
        }
      });
    });
  }

  // ── Force-directed simulation ──────────────────────────────

  function simulateStep() {
    // Reset forces
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].fx = 0;
      nodes[i].fy = 0;
    }

    // Repulsion between all node pairs (Coulomb)
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dx = nodes[a].x - nodes[b].x;
        var dy = nodes[a].y - nodes[b].y;
        var distSq = dx * dx + dy * dy;
        if (distSq < 1) distSq = 1;
        var dist = Math.sqrt(distSq);
        var force = REPULSION_STRENGTH / distSq;
        var fx = (dx / dist) * force;
        var fy = (dy / dist) * force;
        nodes[a].fx += fx;
        nodes[a].fy += fy;
        nodes[b].fx -= fx;
        nodes[b].fy -= fy;
      }
    }

    // Spring forces for edges
    for (var e = 0; e < edges.length; e++) {
      var srcNode = null;
      var tgtNode = null;
      for (var n = 0; n < nodes.length; n++) {
        if (nodes[n].id === edges[e].source) srcNode = nodes[n];
        if (nodes[n].id === edges[e].target) tgtNode = nodes[n];
      }
      if (!srcNode || !tgtNode) continue;

      var sdx = tgtNode.x - srcNode.x;
      var sdy = tgtNode.y - srcNode.y;
      var sDist = Math.sqrt(sdx * sdx + sdy * sdy);
      if (sDist < 1) sDist = 1;
      var displacement = sDist - SPRING_LENGTH;
      var springF = SPRING_STRENGTH * displacement;
      var sfx = (sdx / sDist) * springF;
      var sfy = (sdy / sDist) * springF;
      srcNode.fx += sfx;
      srcNode.fy += sfy;
      tgtNode.fx -= sfx;
      tgtNode.fy -= sfy;
    }

    // Centering force — pull nodes gently toward center
    var cx = width / 2;
    var cy = height / 2;
    for (var c = 0; c < nodes.length; c++) {
      nodes[c].fx += (cx - nodes[c].x) * 0.001;
      nodes[c].fy += (cy - nodes[c].y) * 0.001;
    }

    // Apply forces with damping
    for (var u = 0; u < nodes.length; u++) {
      nodes[u].vx = (nodes[u].vx + nodes[u].fx) * DAMPING;
      nodes[u].vy = (nodes[u].vy + nodes[u].fy) * DAMPING;
      nodes[u].x += nodes[u].vx;
      nodes[u].y += nodes[u].vy;

      // Keep within bounds (with padding)
      var pad = 40;
      if (nodes[u].x < pad) nodes[u].x = pad;
      if (nodes[u].x > width - pad) nodes[u].x = width - pad;
      if (nodes[u].y < pad) nodes[u].y = pad;
      if (nodes[u].y > height - pad) nodes[u].y = height - pad;
    }
  }

  // Build a quick lookup for edge neighbors
  function getNeighborIds(nodeId) {
    var neighbors = [];
    for (var i = 0; i < edges.length; i++) {
      if (edges[i].source === nodeId) neighbors.push(edges[i].target);
      if (edges[i].target === nodeId) neighbors.push(edges[i].source);
    }
    return neighbors;
  }

  // ── Drawing ────────────────────────────────────────────────

  function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
      : { r: 99, g: 102, b: 241 };
  }

  function drawGraph() {
    ctx.clearRect(0, 0, width, height);

    var hoveredNeighbors = [];
    if (hoveredNode) {
      hoveredNeighbors = getNeighborIds(hoveredNode.id);
    }

    // Draw edges
    for (var e = 0; e < edges.length; e++) {
      var srcNode = null;
      var tgtNode = null;
      for (var n = 0; n < nodes.length; n++) {
        if (nodes[n].id === edges[e].source) srcNode = nodes[n];
        if (nodes[n].id === edges[e].target) tgtNode = nodes[n];
      }
      if (!srcNode || !tgtNode) continue;

      var isHighlighted = hoveredNode &&
        (edges[e].source === hoveredNode.id || edges[e].target === hoveredNode.id);

      var opacity = isHighlighted ? EDGE_HOVER_OPACITY : EDGE_OPACITY;
      var lineWidth = isHighlighted ? 2 : 1;

      // Add floating offset
      var srcFloatY = Math.sin(time * FLOAT_SPEED + srcNode.floatOffset) * FLOAT_AMPLITUDE;
      var tgtFloatY = Math.sin(time * FLOAT_SPEED + tgtNode.floatOffset) * FLOAT_AMPLITUDE;

      ctx.beginPath();
      ctx.moveTo(srcNode.x, srcNode.y + srcFloatY);
      ctx.lineTo(tgtNode.x, tgtNode.y + tgtFloatY);
      ctx.strokeStyle = 'rgba(148, 163, 184, ' + opacity + ')';
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    // Draw nodes
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var floatY = Math.sin(time * FLOAT_SPEED + node.floatOffset) * FLOAT_AMPLITUDE;
      var nx = node.x;
      var ny = node.y + floatY;

      var isHovered = hoveredNode && hoveredNode.id === node.id;
      var isNeighbor = hoveredNode && hoveredNeighbors.indexOf(node.id) !== -1;
      var dimmed = hoveredNode && !isHovered && !isNeighbor;

      var alpha = dimmed ? 0.2 : 1;

      // Node fill
      var rgb = hexToRgb(node.color);
      var fillAlpha = node.type === 'category' ? 0.85 : 0.6;
      fillAlpha *= alpha;

      ctx.beginPath();
      ctx.arc(nx, ny, node.radius + (isHovered ? 3 : 0), 0, Math.PI * 2);

      // Glow effect on hover
      if (isHovered) {
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 15;
      }

      ctx.fillStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + fillAlpha + ')';
      ctx.fill();

      // Border for tech nodes
      if (node.type === 'tech') {
        ctx.strokeStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (0.8 * alpha) + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // Labels
      ctx.fillStyle = 'rgba(255, 255, 255, ' + (dimmed ? 0.3 : 0.9) + ')';
      ctx.textAlign = 'center';

      if (node.type === 'category') {
        ctx.font = 'bold 11px Inter, system-ui, sans-serif';
        ctx.fillText(node.name, nx, ny + 4);
      } else if (node.type === 'tech') {
        ctx.font = '10px Inter, system-ui, sans-serif';
        ctx.fillText(node.name, nx, ny + node.radius + 14);
      } else {
        ctx.font = '9px Inter, system-ui, sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (dimmed ? 0.2 : 0.7) + ')';
        ctx.fillText(node.name, nx, ny + node.radius + 12);
      }
    }
  }

  // ── Tooltip ────────────────────────────────────────────────

  function createTooltip() {
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'skill-graph-tooltip';
    tooltipEl.style.cssText =
      'position:absolute;pointer-events:none;background:rgba(15,23,42,0.95);' +
      'border:1px solid rgba(99,102,241,0.3);border-radius:8px;padding:8px 12px;' +
      'font-family:Inter,system-ui,sans-serif;font-size:12px;color:#e2e8f0;' +
      'opacity:0;transition:opacity 0.2s;z-index:10;white-space:nowrap;' +
      'backdrop-filter:blur(8px);box-shadow:0 4px 12px rgba(0,0,0,0.3);';
    canvas.parentElement.style.position = 'relative';
    canvas.parentElement.appendChild(tooltipEl);
  }

  function showTooltip(node, mx, my) {
    if (!tooltipEl) return;
    var label = '<strong>' + node.name + '</strong>';
    if (node.type === 'tech' && node.level) {
      label += '<br><span style="color:#94a3b8;">Proficiency: ' + node.level + '%</span>';
    } else if (node.type === 'category') {
      label += '<br><span style="color:#94a3b8;">Category</span>';
    } else if (node.type === 'project') {
      label += '<br><span style="color:#94a3b8;">Project</span>';
    }
    tooltipEl.innerHTML = label;
    tooltipEl.style.opacity = '1';

    // Position relative to canvas parent
    var rect = canvas.getBoundingClientRect();
    var parentRect = canvas.parentElement.getBoundingClientRect();
    tooltipEl.style.left = (mx - parentRect.left + 12) + 'px';
    tooltipEl.style.top = (my - parentRect.top - 10) + 'px';
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.style.opacity = '0';
  }

  // ── Interaction ────────────────────────────────────────────

  function findNodeAtPosition(mx, my) {
    // Account for canvas rect offset
    var rect = canvas.getBoundingClientRect();
    var x = mx - rect.left;
    var y = my - rect.top;

    // Check nodes in reverse order (top-most first)
    for (var i = nodes.length - 1; i >= 0; i--) {
      var node = nodes[i];
      var floatY = Math.sin(time * FLOAT_SPEED + node.floatOffset) * FLOAT_AMPLITUDE;
      var dx = x - node.x;
      var dy = y - (node.y + floatY);
      var hitRadius = node.radius + 5;
      if (dx * dx + dy * dy < hitRadius * hitRadius) {
        return node;
      }
    }
    return null;
  }

  function onMouseMove(e) {
    hoveredNode = findNodeAtPosition(e.clientX, e.clientY);
    if (hoveredNode) {
      canvas.style.cursor = 'pointer';
      showTooltip(hoveredNode, e.clientX, e.clientY);
    } else {
      canvas.style.cursor = 'default';
      hideTooltip();
    }
  }

  function onMouseLeave() {
    hoveredNode = null;
    canvas.style.cursor = 'default';
    hideTooltip();
  }

  // ── Resize ─────────────────────────────────────────────────

  function resize() {
    var container = canvas.parentElement;
    if (!container) return;
    var rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height || 500;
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

  function onResize() {
    var oldWidth = width;
    var oldHeight = height;
    resize();
    // Scale node positions proportionally
    if (oldWidth > 0 && oldHeight > 0) {
      var sx = width / oldWidth;
      var sy = height / oldHeight;
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].x *= sx;
        nodes[i].y *= sy;
      }
    }
  }

  // ── Animation loop ─────────────────────────────────────────

  function animate() {
    if (!isVisible) {
      animationId = requestAnimationFrame(animate);
      return;
    }
    time += 16; // approximate frame time
    drawGraph();
    animationId = requestAnimationFrame(animate);
  }

  // ── IntersectionObserver ───────────────────────────────────

  var observer = null;
  var section = canvas.closest('section') || canvas.parentElement;

  if (section && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
  } else {
    isVisible = true;
  }

  // ── Initialize ─────────────────────────────────────────────

  resize();
  buildGraph();

  // Pre-run the simulation so it starts settled
  for (var i = 0; i < PRE_RUN_ITERATIONS; i++) {
    simulateStep();
  }

  createTooltip();

  // Bind events
  canvas.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('mouseleave', onMouseLeave);
  window.addEventListener('resize', onResize);

  // Start animation
  animate();

  // ── Cleanup ────────────────────────────────────────────────

  return function destroy() {
    if (animationId) cancelAnimationFrame(animationId);
    canvas.removeEventListener('mousemove', onMouseMove);
    canvas.removeEventListener('mouseleave', onMouseLeave);
    window.removeEventListener('resize', onResize);
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (tooltipEl && tooltipEl.parentElement) {
      tooltipEl.parentElement.removeChild(tooltipEl);
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
};
