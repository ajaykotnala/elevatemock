import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Delete existing records to prevent duplicates on re-seeding
  await prisma.siteConfig.deleteMany().catch(() => { });
  await prisma.contentItem.deleteMany().catch(() => { });

  // 1. Seed SiteConfig Singleton
  const siteConfig = await prisma.siteConfig.create({
    data: {
      id: "site-config",
      brandName: "ELEVATE",
      brandLogo: "ELEVATE",
      brandCtaText: "Launch Workspace",
      brandCtaHref: "#workspace",
      navLinks: JSON.stringify([
        { text: "Overview", href: "#overview" },
        { text: "Workspace", href: "#workspace" },
        { text: "Features", href: "#features" },
        { text: "Architecture", href: "#architecture" }
      ]),
      footerLinks: JSON.stringify([
        { text: "Privacy Policy", href: "#" },
        { text: "Terms of Service", href: "#" },
        { text: "Security", href: "#" },
        { text: "GitHub", href: "https://github.com" }
      ]),
      footerCopyright: "© 2026 ELEVATE. Created by Antigravity IDE. All rights reserved.",

      // Hero Section
      heroBadge: "NOW IN PREVIEW",
      heroTitlePrefix: "Build with",
      heroTitleGlow: "Zero Friction",
      heroDesc: "Experience the first highly-fluid developer interface designed with anti-gravity mechanics. Delegate complex codebases to autonomous agents and watch them execute at terminal velocity.",
      heroPrimaryCta: "Get Started Free",
      heroSecondaryCta: "Read Documentation",
      heroGlowColor: "hsla(260, 80%, 65%, 0.3)",

      // Mock Workspace IDE Section
      workspaceTitle: "Immersive Agentic Workspace",
      workspaceSub: "Watch Elevate's agents think, code, test, and deploy in real-time.",
      workspaceFileTree: JSON.stringify([
        { name: "package.json", icon: "📦" },
        { name: "index.html", icon: "🌐" },
        { name: "styles.css", icon: "🎨" },
        { name: "agent.js", icon: "🧠", active: true },
        { name: "server.js", icon: "📡" }
      ]),
      workspaceCodeFiles: JSON.stringify({
        "agent.js": `// Elevate Autonomous Agent
import { Antigravity } from "elevate-core";

const agent = new Antigravity({
  model: "gemini-3.5-flash",
  temperature: 0.1,
  autonomous: true
});

// Define task pipeline
await agent.executeTask({
  goal: "Build and deploy animated portfolio portfolio",
  constraints: ["no-libraries", "glassmorphic-design"],
  status: "executing"
});`,
        "package.json": `{
  "name": "elevate-demo-app",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "elevate-core": "^2.4.0"
  }
}`,
        "styles.css": `/* Modern Glassmorphic Styles */
:root {
  --neon-cyan: #00f0ff;
  --neon-purple: #bd00ff;
}
.dashboard {
  backdrop-filter: blur(16px);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
}`
      }),
      workspaceAgentSteps: JSON.stringify([
        {
          thought: "Analyzing request: 'Build and deploy animated portfolio portfolio' in workspace...",
          action: "Initializing sandboxed terminal...",
          terminal: "elevate init --template=glassmorphism\nCreating local project files...\nDone."
        },
        {
          thought: "Designing layout architecture. Writing responsive CSS with custom properties for glowing orbits.",
          action: "Writing index.html & styles.css...",
          terminal: "git add . && git commit -m 'feat: add glassmorphic base styles'\n[main a23e8f] feat: add glassmorphic base styles\n 2 files changed, 142 insertions(+)"
        },
        {
          thought: "Writing a performant 2D Canvas orbit particle effect. Resolving coordinate offsets.",
          action: "Modifying app.js...",
          terminal: "Running linter...\nAll files parsed cleanly. No syntax errors detected."
        },
        {
          thought: "Launching local preview server to run accessibility (a11y) tests and audit Largest Contentful Paint.",
          action: "Testing locally...",
          terminal: "npm run dev --host\n  > Local: http://localhost:5173/\nRunning Chrome DevTools audit...\n  ✓ LCP: 0.8s (Excellent)\n  ✓ a11y Score: 100%"
        },
        {
          thought: "Success. Deploying sandboxed environment to Edge Hosting network.",
          action: "Deploying production build...",
          terminal: "elevate deploy --env=production\nUploading build artifacts...\n✓ Deployment live at: https://my-portfolio-x7a9.elevate.app"
        }
      ]),

      // Scrollytelling
      scrollyTitle: "Interactive Storytelling Flow",
      scrollySub: "Scroll slowly to see how modern web components dynamically morph and lock onto narrative milestones.",
      scrollySteps: JSON.stringify([
        {
          id: "step-1",
          label: "01 / PREPARATION",
          title: "Define the Scope",
          description: "Enter your vision in plain natural language. Our environment instantly translates requirements into executable files, setting up design variables and functional boundaries.",
          glowColor: "rgba(66, 133, 244, 0.15)"
        },
        {
          id: "step-2",
          label: "02 / FLUID DEVELOPMENT",
          title: "Watch the Work Flow",
          description: "Watch files edit themselves synchronously in a glassmorphic editor. Our visual layout tools auto-scaffold code structures using pre-compiled CSS design system tokens.",
          glowColor: "rgba(234, 67, 53, 0.15)"
        },
        {
          id: "step-3",
          label: "03 / CONTINUOUS AUDITING",
          title: "Test for Visual Perfection",
          description: "The platform runs automatic Chrome DevTools lighthouse audits behind the scenes, adjusting image priority, LCP render nodes, and color contrast ratios.",
          glowColor: "rgba(251, 188, 5, 0.15)"
        },
        {
          id: "step-4",
          label: "04 / INSTANT DEPLOYMENT",
          title: "Push to Global Edge",
          description: "In one single click, compile highly performant client-side static code and upload to global networks with optimized caching and near-zero cold starts.",
          glowColor: "rgba(52, 168, 83, 0.15)"
        }
      ])
    }
  });
  console.log("SiteConfig singleton seeded:", siteConfig.brandName);

  // 2. Seed ContentItems (Features)
  const features = [
    {
      type: "feature",
      title: "Glassmorphism UI System",
      description: "Curated harmonic colors coupled with deep CSS backdrop-blur boundaries that dynamically reflect ambient background light.",
      icon: "✨",
      color: "217, 89%, 61%",
      delay: "0s",
      order: 1
    },
    {
      type: "feature",
      title: "Gravity Particle Physics",
      description: "A custom high-performance HTML5 Canvas physics engine. Particles adapt instantly to pointer velocity, clicks, and scrolling dynamics.",
      icon: "🌪️",
      color: "5, 81%, 56%",
      delay: "0.15s",
      order: 2
    },
    {
      type: "feature",
      title: "Native Scroll Timelines",
      description: "Zero-main-thread lag reveals powered natively by CSS View Timelines. Elements flow seamlessly into view as they cross the viewport.",
      icon: "🌊",
      color: "44, 97%, 50%",
      delay: "0.3s",
      order: 3
    },
    {
      type: "feature",
      title: "Agentic Autopilot",
      description: "Delegate complex multi-file codebase updates. The system plans, executes, tests, and refines until visual excellence is achieved.",
      icon: "⚡",
      color: "145, 80%, 50%",
      delay: "0.45s",
      order: 4
    }
  ];

  for (const feat of features) {
    const item = await prisma.contentItem.create({ data: feat });
    console.log("Seeded Feature:", item.title);
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
