require("dotenv").config();
const http = require("http");
const { neon } = require("@neondatabase/serverless");

const sql = neon(process.env.DATABASE_URL);

const requestHandler = async (req, res) => {
  const result = await sql`SELECT version()`;
  const { version } = result[0];
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(version);
};

http.createServer(requestHandler).listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

/**
 * ElevateMock - Main Application Controller
 * Handles dynamic content hydration, Canvas anti-gravity physics,
 * pointer glows, IDE workflow emulation, and scrollytelling step tracking.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Check if config exists, fallback to local empty safety if not loaded
  const config = window.SITE_CONFIG || {};

  // Theme Initialization
  let currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', currentTheme);

  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      currentTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('theme', currentTheme);
    });
  }

  /* ==========================================================================
     1. Dynamic Content Hydration Layer
     ========================================================================== */

  function hydrateContent() {
    // Brand Logos & Names
    const brandNameEl = document.getElementById("brand-name");
    const brandLinkEl = document.getElementById("brand-link");
    if (brandNameEl && config.brand) {
      brandNameEl.textContent = config.brand.name;
    }

    // Header Links
    const navMenu = document.getElementById("nav-menu");
    if (navMenu && config.brand && config.brand.navLinks) {
      navMenu.innerHTML = "";
      config.brand.navLinks.forEach(link => {
        const a = document.createElement("a");
        a.href = link.href;
        a.className = "nav-link";
        a.textContent = link.text;
        navMenu.appendChild(a);
      });
    }

    // Header CTA
    const navCta = document.getElementById("nav-cta");
    if (navCta && config.brand) {
      navCta.textContent = config.brand.ctaText;
      navCta.href = config.brand.ctaHref;
    }

    // Hero Section
    const heroBadge = document.getElementById("hero-badge");
    const heroTitlePrefix = document.getElementById("hero-title-prefix");
    const heroTitleGlow = document.getElementById("hero-title-glow");
    const heroDesc = document.getElementById("hero-desc");
    const heroPrimary = document.getElementById("hero-primary-cta");
    const heroSecondary = document.getElementById("hero-secondary-cta");

    if (config.hero) {
      if (heroBadge) heroBadge.textContent = config.hero.badgeText;
      if (heroTitlePrefix) heroTitlePrefix.textContent = config.hero.titlePrefix;
      if (heroTitleGlow) heroTitleGlow.textContent = config.hero.titleGlow;
      if (heroDesc) heroDesc.textContent = config.hero.description;
      if (heroPrimary) heroPrimary.textContent = config.hero.primaryCta;
      if (heroSecondary) heroSecondary.textContent = config.hero.secondaryCta;

      const ambientGlow = document.getElementById("ambient-glow");
      if (ambientGlow) ambientGlow.style.background = `radial-gradient(circle, ${config.hero.glowColor}, transparent 70%)`;
    }

    // IDE Explorer Tree hydration
    const fileTree = document.getElementById("ide-file-tree");
    if (fileTree && config.workspace && config.workspace.fileTree) {
      fileTree.innerHTML = "";
      config.workspace.fileTree.forEach(file => {
        const li = document.createElement("li");
        li.className = `file-item ${file.active ? 'active' : ''}`;
        li.setAttribute("data-filename", file.name);
        li.innerHTML = `<span class="file-icon">${file.icon}</span> ${file.name}`;
        fileTree.appendChild(li);
      });
    }

    // Features Section
    const featuresTitle = document.getElementById("features-title");
    const featuresSub = document.getElementById("features-sub");
    const featuresContainer = document.getElementById("features-container");

    if (config.features) {
      if (featuresTitle) featuresTitle.textContent = config.features.sectionTitle;
      if (featuresSub) featuresSub.textContent = config.features.sectionSub;

      if (featuresContainer && config.features.items) {
        featuresContainer.innerHTML = "";
        config.features.items.forEach(feat => {
          const card = document.createElement("div");
          card.className = "glass-card feature-card";
          card.style.setProperty("--card-accent", feat.color);
          card.style.animationDelay = feat.delay;

          card.innerHTML = `
            <div class="feature-icon-wrapper">
              <span>${feat.icon}</span>
            </div>
            <h3 class="feature-card-title">${feat.title}</h3>
            <p class="feature-card-desc">${feat.description}</p>
          `;
          featuresContainer.appendChild(card);
        });
      }
    }

    // Scrollytelling Panels Hydration
    const scrollyContainer = document.getElementById("scrolly-text-container");
    if (scrollyContainer && config.scrollytelling && config.scrollytelling.steps) {
      scrollyContainer.innerHTML = "";
      config.scrollytelling.steps.forEach((step, idx) => {
        const div = document.createElement("div");
        div.className = `story-step ${idx === 0 ? 'active' : ''}`;
        div.id = step.id;
        div.innerHTML = `
          <span class="story-label">${step.label}</span>
          <h3 class="story-title">${step.title}</h3>
          <p class="story-desc">${step.description}</p>
        `;
        scrollyContainer.appendChild(div);
      });
    }

    // Footer Hydration
    const footerCopyright = document.getElementById("footer-copyright");
    const footerLinksContainer = document.getElementById("footer-links-container");

    if (config.footer) {
      if (footerCopyright) footerCopyright.textContent = config.footer.copyright;
      if (footerLinksContainer && config.footer.links) {
        footerLinksContainer.innerHTML = "";
        config.footer.links.forEach(link => {
          const a = document.createElement("a");
          a.href = link.href;
          a.className = "footer-link";
          a.textContent = link.text;
          footerLinksContainer.appendChild(a);
        });
      }
    }
  }

  hydrateContent();

  /* ==========================================================================
     2. Dynamic Fluid Pointer Glow Controller
     ========================================================================== */

  const pointerGlow = document.getElementById("pointer-glow");

  window.addEventListener("pointermove", (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // Set variables globally on document body
    document.documentElement.style.setProperty("--mouse-x", `${x}px`);
    document.documentElement.style.setProperty("--mouse-y", `${y}px`);

    if (pointerGlow) {
      pointerGlow.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
    }
  });

  /* ==========================================================================
     3. High-Performance 2D Canvas Particle Orb (Antigravity Simulator)
     ========================================================================== */

  const canvas = document.getElementById("gravity-canvas");
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];
    let backgroundDrifters = [];

    const center = { x: 0, y: 0 };
    const mouse = { x: null, y: null, targetX: null, targetY: null, isHovering: false };
    const clickForce = { active: false, x: 0, y: 0, radius: 180, strength: 0 };

    const density = config.hero?.particleDensity || 200;
    const baseOrbSpeed = config.hero?.orbitalSpeed || 0.005;

    // Adapt sizing
    function resizeCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      center.x = rect.width / 2;
      center.y = rect.height / 2;
    }

    // Particle construction
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.angle = Math.random() * Math.PI * 2;
        // Distribute radii along planetary rings
        this.radius = 80 + Math.random() * 260;
        this.rx = this.radius;
        this.ry = this.radius * (0.3 + Math.random() * 0.2); // elliptical squish

        this.speed = (0.3 + Math.random() * 0.7) * baseOrbSpeed;
        this.baseSize = 0.8 + Math.random() * 1.6;
        this.size = this.baseSize;

        // Tilt particle coordinate space
        this.tilt = Math.PI / 6; // 30-degree orbital rotation tilt

        // Hover/repulsion dynamics
        this.x = 0;
        this.y = 0;
        this.vx = 0;
        this.vy = 0;

        // Sparkle properties
        this.opacity = 0.2 + Math.random() * 0.7;
        const brandHues = [217, 5, 44, 145]; // Google Blue, Red, Yellow, Green HSL hues
        this.hue = brandHues[Math.floor(Math.random() * brandHues.length)];
      }

      update() {
        // Step 1: Base math orbit equations around center
        this.angle += this.speed;

        const cosT = Math.cos(this.angle);
        const sinT = Math.sin(this.angle);

        // Elliptical plane coordinates
        const lx = cosT * this.rx;
        const ly = sinT * this.ry;

        // Apply 3D coordinate skew/tilt rotation
        const rx3d = lx * Math.cos(this.tilt) - ly * Math.sin(this.tilt);
        const ry3d = lx * Math.sin(this.tilt) + ly * Math.cos(this.tilt);

        let targetX = center.x + rx3d;
        let targetY = center.y + ry3d;

        // Step 2: Apply click force modifiers
        if (clickForce.active) {
          const dx = this.x - clickForce.x;
          const dy = this.y - clickForce.y;
          const dist = Math.hypot(dx, dy);
          if (dist < clickForce.radius) {
            const push = (1 - dist / clickForce.radius) * clickForce.strength;
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * push;
            this.vy += Math.sin(angle) * push;
          }
        }

        // Step 3: Apply mouse proximity vectors
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const repel = (1 - dist / 130) * 1.5;
            const angle = Math.atan2(dy, dx);
            this.vx -= Math.cos(angle) * repel;
            this.vy -= Math.sin(angle) * repel;
          }
        }

        // Apply friction to force impulses and merge with base target coordinates
        this.vx *= 0.92;
        this.vy *= 0.92;

        this.x = targetX + this.vx;
        this.y = targetY + this.vy;

        // Animate sizes on hover
        if (mouse.x !== null && Math.hypot(mouse.x - this.x, mouse.y - this.y) < 80) {
          this.size = Math.min(this.baseSize * 2, this.size + 0.1);
          this.opacity = Math.min(1.0, this.opacity + 0.05);
        } else {
          this.size = Math.max(this.baseSize, this.size - 0.1);
        }
      }

      draw() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const particleL = isLight ? 55 : 75;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 85%, ${particleL}%, ${this.opacity})`;
        ctx.fill();
      }
    }

    // Drifters Construction (upward floating ambient dust)
    class Drifter {
      constructor() {
        this.reset(true);
      }

      reset(initY = false) {
        this.x = Math.random() * (canvas.width / (window.devicePixelRatio || 1));
        this.y = initY ? Math.random() * (canvas.height / (window.devicePixelRatio || 1)) : (canvas.height / (window.devicePixelRatio || 1)) + 10;
        this.speedY = 0.2 + Math.random() * 0.5;
        this.speedX = -0.15 + Math.random() * 0.3;
        this.size = 0.5 + Math.random() * 1.2;
        this.opacity = 0.1 + Math.random() * 0.4;
      }

      update() {
        this.y -= this.speedY; // Rise against gravity
        this.x += this.speedX;

        // Boundary wraps
        if (this.y < -10 || this.x < -10 || this.x > (canvas.width / (window.devicePixelRatio || 1)) + 10) {
          this.reset(false);
        }
      }

      draw() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(0, 0, 0, ${this.opacity * 0.15})` : `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
      }
    }

    // Initialize systems
    function initParticles() {
      particles = [];
      for (let i = 0; i < density; i++) {
        particles.push(new Particle());
      }

      backgroundDrifters = [];
      for (let i = 0; i < 60; i++) {
        backgroundDrifters.push(new Drifter());
      }
    }

    // Core animation frames
    function animate() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Clear viewport with deep opacity to preserve motion sweeps
      ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.15)" : "rgba(3, 3, 3, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Lerp mouse coordinate smoothing
      if (mouse.targetX !== null) {
        mouse.x += (mouse.targetX - mouse.x) * 0.1;
        mouse.y += (mouse.targetY - mouse.y) * 0.1;
      }

      // Draw drifter elements
      backgroundDrifters.forEach(drifter => {
        drifter.update();
        drifter.draw();
      });

      // Draw particle elements
      particles.forEach((p, idx) => {
        p.update();
        p.draw();

        // Draw mesh linking lines if particles are highly proximate
        for (let j = idx + 1; j < particles.length; j++) {
          const other = particles[j];
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 40) {
            const lineOpacity = (1 - dist / 40) * 0.08 * p.opacity;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = isLight ? `rgba(0, 0, 0, ${lineOpacity})` : `rgba(255, 255, 255, ${lineOpacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      // Gradually reduce click force impulse over time
      if (clickForce.active) {
        clickForce.strength *= 0.95;
        if (clickForce.strength < 0.1) {
          clickForce.active = false;
        }
      }

      animationId = requestAnimationFrame(animate);
    }

    // Listeners for interactions
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovering = true;
    });

    canvas.addEventListener("pointerleave", () => {
      mouse.targetX = null;
      mouse.targetY = null;
      mouse.x = null;
      mouse.y = null;
      mouse.isHovering = false;
    });

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      clickForce.active = true;
      clickForce.x = e.clientX - rect.left;
      clickForce.y = e.clientY - rect.top;
      clickForce.strength = 18; // Burst vector magnitude
    });

    // Start Engine
    resizeCanvas();
    initParticles();
    animate();
  }

  /* ==========================================================================
     4. Interactive Mockup IDE Workspace Controller
     ========================================================================== */

  const ideCode = document.getElementById("editor-code");
  const ideTabTitle = document.getElementById("ide-active-tab-title");
  const editorTabs = document.getElementById("editor-tabs");
  const fileItems = document.querySelectorAll(".file-item");

  let currentFile = "agent.js";
  const workspaceFiles = config.workspace?.codeFiles || {};

  // Simple syntax colorizer regex mapping
  function renderSyntaxHighlighting(codeString) {
    if (!codeString) return "";

    return codeString
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      // Keywords
      .replace(/\b(const|let|var|import|export|from|await|async|new|return|class|extends)\b/g, '<span class="code-keyword">$1</span>')
      // Strings
      .replace(/(["'`])(.*?)\1/g, '<span class="code-string">$1$2$1</span>')
      // Function invocations
      .replace(/\b([a-zA-Z0-9_]+)(?=\()/g, '<span class="code-function">$1</span>')
      // Comments
      .replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>')
      // Numbers
      .replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>');
  }

  // Load code contents
  function loadFileInEditor(filename) {
    if (!workspaceFiles[filename]) return;

    currentFile = filename;

    // Set tabs active
    const tabs = document.querySelectorAll(".editor-tab");
    tabs.forEach(tab => {
      if (tab.getAttribute("data-tab") === filename) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });

    // Set file tree active
    const treeItems = document.querySelectorAll(".file-item");
    treeItems.forEach(item => {
      if (item.getAttribute("data-filename") === filename) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    if (ideTabTitle) ideTabTitle.textContent = filename;
    if (ideCode) ideCode.innerHTML = renderSyntaxHighlighting(workspaceFiles[filename]);

    // Update line number counts
    const lineCount = workspaceFiles[filename].split("\n").length;
    const lineNumEl = document.getElementById("editor-line-numbers");
    if (lineNumEl) {
      lineNumEl.innerHTML = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
    }
  }

  // Setup explorer navigation triggers
  function setupIDEListeners() {
    // Generate tabs dynamically
    if (editorTabs && config.workspace && config.workspace.fileTree) {
      editorTabs.innerHTML = "";
      config.workspace.fileTree.forEach(file => {
        const tab = document.createElement("div");
        tab.className = `editor-tab ${file.active ? 'active' : ''}`;
        tab.setAttribute("data-tab", file.name);
        tab.textContent = file.name;
        editorTabs.appendChild(tab);

        tab.addEventListener("click", () => loadFileInEditor(file.name));
      });
    }

    // Attach listeners on file explorer tree items
    document.querySelectorAll(".file-item").forEach(item => {
      const fn = item.getAttribute("data-filename");
      item.addEventListener("click", () => loadFileInEditor(fn));
    });
  }

  setupIDEListeners();
  loadFileInEditor("agent.js"); // Default initialization load

  /* ==========================================================================
     5. Agent Simulation Runner (Typing & Execution)
     ========================================================================== */

  const btnTrigger = document.getElementById("btn-trigger-agent");
  const btnReset = document.getElementById("btn-reset-agent");
  const terminalContent = document.getElementById("terminal-content");
  const promptLine = document.getElementById("terminal-prompt-line");
  const agentStatusDot = document.getElementById("agent-status-dot");
  const agentStatusText = document.getElementById("agent-status-text");
  const agentThoughts = document.getElementById("agent-thoughts");

  let simulationActive = false;
  let textTimeout = null;

  function appendTerminalLine(text, className = "") {
    const line = document.createElement("div");
    line.className = `terminal-line ${className}`;
    line.innerHTML = text;
    if (terminalContent && promptLine) {
      terminalContent.insertBefore(line, promptLine);
      terminalContent.scrollTop = terminalContent.scrollHeight;
    }
  }

  // Character typing simulation in terminal prompt
  function typeCommand(commandStr, callback) {
    const promptInput = document.createElement("span");
    promptInput.className = "terminal-user-typing";
    promptInput.style.color = "#fff";

    if (promptLine) {
      promptLine.innerHTML = `<span class="prompt-prefix">ajay@elevate-workspace:~$</span> `;
      promptLine.appendChild(promptInput);
      promptLine.innerHTML += ` <span class="cursor-blink">_</span>`;
    }

    let charIdx = 0;

    function nextChar() {
      if (!simulationActive) return;

      if (charIdx < commandStr.length) {
        // Retrieve typing container in real-time to avoid boundary breaks
        const inputSpan = promptLine.querySelector(".terminal-user-typing");
        if (inputSpan) {
          inputSpan.textContent += commandStr[charIdx];
        }
        charIdx++;
        textTimeout = setTimeout(nextChar, 40);
      } else {
        // Complete typing, execute
        textTimeout = setTimeout(callback, 500);
      }
    }

    nextChar();
  }

  // Run through operational workflows step-by-step
  function runAgentProcess() {
    if (simulationActive) return;
    simulationActive = true;

    // Clear terminal history & set indicator classes
    if (terminalContent && promptLine) {
      terminalContent.innerHTML = "";
      terminalContent.appendChild(promptLine);
    }
    appendTerminalLine("ELEVATE CLI v2.4.0 Initialized. Ready for task delegation.", "text-muted");

    // Set status to active/busy
    if (agentStatusDot) {
      agentStatusDot.className = "pulse-indicator status-busy";
    }
    if (agentStatusText) agentStatusText.textContent = "Agent Working";
    if (btnTrigger) {
      btnTrigger.disabled = true;
      btnTrigger.classList.remove("btn-glow");
    }

    // Reset operations checkmarks
    document.querySelectorAll(".operation-item").forEach(op => {
      op.className = "operation-item";
      op.querySelector(".op-status").textContent = "●";
    });

    const steps = config.workspace?.agentSteps || [];
    let currentStepIdx = 0;

    function executeNextStep() {
      if (!simulationActive) return;

      if (currentStepIdx < steps.length) {
        const step = steps[currentStepIdx];

        // Highlight active operation
        const activeOpId = `op-step-${currentStepIdx + 1}`;
        const activeOpEl = document.getElementById(activeOpId);
        if (activeOpEl) activeOpEl.className = "operation-item active";

        // Update thoughts bubble
        if (agentThoughts) {
          agentThoughts.style.opacity = 0;
          setTimeout(() => {
            if (agentThoughts) {
              agentThoughts.textContent = step.thought;
              agentThoughts.style.opacity = 1;
            }
          }, 200);
        }

        // Print commands and step details in terminal
        appendTerminalLine(`\n[Operation] ${step.action}`, "text-muted");

        // Simulate execution delay
        textTimeout = setTimeout(() => {
          if (!simulationActive) return;

          // Print command responses
          const responseLines = step.terminal.split("\n");
          responseLines.forEach(line => appendTerminalLine(line));

          // Set complete operations visual state
          if (activeOpEl) {
            activeOpEl.className = "operation-item completed";
            activeOpEl.querySelector(".op-status").textContent = "✓";
          }

          // Trigger code modifications based on steps
          if (currentStepIdx === 1) {
            // "Git commit styles.css" - load package.json or styles.css to simulate interaction
            loadFileInEditor("package.json");
          } else if (currentStepIdx === 2) {
            // "Modifying app.js" - load styles.css
            loadFileInEditor("styles.css");
          } else if (currentStepIdx === 3) {
            // "Lighthouse tests success" - load agent.js
            loadFileInEditor("agent.js");
          }

          // Progress index
          currentStepIdx++;
          textTimeout = setTimeout(executeNextStep, 2000);
        }, 1500);

      } else {
        // Complete execution cycle
        if (agentStatusDot) agentStatusDot.className = "pulse-indicator status-ready";
        if (agentStatusText) agentStatusText.textContent = "Agent Idle";
        if (agentThoughts) agentThoughts.textContent = "Task pipeline completed successfully! Global workspace is active.";
        appendTerminalLine("\n✓ ELEVATE: Pipeline finished with 0 warnings or errors.", "status-ready");

        if (promptLine) {
          promptLine.innerHTML = `<span class="prompt-prefix">ajay@elevate-workspace:~$</span> <span class="cursor-blink">_</span>`;
        }

        simulationActive = false;
        if (btnTrigger) {
          btnTrigger.disabled = false;
          btnTrigger.classList.add("btn-glow");
        }
      }
    }

    // Step 0: Type execution command first
    typeCommand("elevate run agent.js", () => {
      appendTerminalLine("elevate run agent.js");
      executeNextStep();
    });
  }

  // Reset simulator back to baseline
  function resetAgentWorkspace() {
    simulationActive = false;
    clearTimeout(textTimeout);

    if (agentStatusDot) agentStatusDot.className = "pulse-indicator status-ready";
    if (agentStatusText) agentStatusText.textContent = "Agent Idle";
    if (agentThoughts) agentThoughts.textContent = "Awaiting command. Click 'Run Agent Workflow' below to start simulating the workflow.";

    if (terminalContent && promptLine) {
      terminalContent.innerHTML = "";
      terminalContent.appendChild(promptLine);
    }
    appendTerminalLine("ELEVATE CLI v2.4.0 Initialized. Ready for task delegation.", "text-muted");

    if (promptLine) {
      promptLine.innerHTML = `<span class="prompt-prefix">ajay@elevate-workspace:~$</span> <span class="cursor-blink">_</span>`;
    }

    document.querySelectorAll(".operation-item").forEach(op => {
      op.className = "operation-item";
      op.querySelector(".op-status").textContent = "●";
    });

    if (btnTrigger) {
      btnTrigger.disabled = false;
      btnTrigger.classList.add("btn-glow");
    }

    loadFileInEditor("agent.js");
  }

  if (btnTrigger) btnTrigger.addEventListener("click", runAgentProcess);
  if (btnReset) btnReset.addEventListener("click", resetAgentWorkspace);

  /* ==========================================================================
     6. Storytelling Column Scroll Tracker & Observer
     ========================================================================== */

  const scrollyTextContainer = document.getElementById("scrolly-text-container");
  const visualGlow = document.getElementById("visual-glow");
  const stageLabel = document.getElementById("stage-card-label");
  const stageDetails = document.getElementById("stage-card-details");
  const svgNodes = document.querySelectorAll(".svg-orbit-node");
  const centerNode = document.querySelector(".svg-center-node");

  // Sync stage components based on index selection
  function updateVisualStageState(index) {
    const stepsData = config.scrollytelling?.steps || [];
    if (index < 0 || index >= stepsData.length) return;

    const step = stepsData[index];

    // Shift radial color glows
    if (visualGlow) {
      visualGlow.style.background = `radial-gradient(circle, ${step.glowColor}, transparent 70%)`;
    }

    // Set textual details
    if (stageLabel) stageLabel.textContent = step.label;
    if (stageDetails) stageDetails.textContent = step.title;

    // Apply unique visual transformations on active SVGs to mimic mechanics
    svgNodes.forEach((node, nodeIdx) => {
      if (nodeIdx === index) {
        node.style.transform = "scale(1.8)";
        node.style.filter = "drop-shadow(0 0 10px var(--text-primary))";
      } else {
        node.style.transform = "scale(1)";
        node.style.filter = "none";
      }
    });

    if (centerNode) {
      centerNode.style.transform = `rotate(${index * 45}deg)`;
      centerNode.style.fill = index === 0 ? "rgba(66, 133, 244, 0.05)" :
        index === 1 ? "rgba(234, 67, 53, 0.05)" :
          index === 2 ? "rgba(251, 188, 5, 0.05)" :
            "rgba(52, 168, 83, 0.05)";
    }
  }

  // Setup High-Performance IntersectionObserver scroll observer
  const stepElements = document.querySelectorAll(".story-step");
  if (stepElements.length > 0) {
    const observerOptions = {
      root: null, // Watch viewport intersections
      rootMargin: "-20% 0px -40% 0px", // focus target intersections around screen center
      threshold: 0.2
    };

    const storyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove active classes from all siblings
          stepElements.forEach(el => el.classList.remove("active"));

          // Set active element
          entry.target.classList.add("active");

          // Map to index and synchronize right side stage elements
          const idx = Array.from(stepElements).indexOf(entry.target);
          updateVisualStageState(idx);
        }
      });
    }, observerOptions);

    stepElements.forEach(step => storyObserver.observe(step));

    // Initial stage synchronizer load
    updateVisualStageState(0);
  }

});
