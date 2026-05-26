import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import multer from "multer";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;

// Resolve ES module path variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Enable middleware
app.use(cors());
app.use(express.json());

// Setup static file locations
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Map frontend static directories
app.use(express.static(__dirname)); // Serve standard project files
app.use("/uploads", express.static(uploadDir)); // Serve uploaded media assets

// Setup Multer Storage engine for file uploads (photos, videos)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate clean filenames with timestamps
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    // Restrict to images & videos
    if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images and videos are allowed!"), false);
    }
  }
});

// Helper: Self-healing database check
async function getOrCreateSiteConfig() {
  let config = await prisma.siteConfig.findUnique({
    where: { id: "site-config" }
  });

  if (!config) {
    console.log("No config found. Automatically seeding base values...");
    config = await prisma.siteConfig.create({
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
        heroBadge: "NOW IN PREVIEW",
        heroTitlePrefix: "Build with",
        heroTitleGlow: "Zero Friction",
        heroDesc: "Experience the first highly-fluid developer interface designed with anti-gravity mechanics. Delegate complex codebases to autonomous agents and watch them execute at terminal velocity.",
        heroPrimaryCta: "Get Started Free",
        heroSecondaryCta: "Read Documentation",
        heroGlowColor: "hsla(260, 80%, 65%, 0.3)",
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
          "agent.js": `// Elevate Autonomous Agent\nimport { Antigravity } from "elevate-core";\n\nconst agent = new Antigravity({\n  model: "gemini-3.5-flash",\n  temperature: 0.1,\n  autonomous: true\n});\n\n// Define task pipeline\nawait agent.executeTask({\n  goal: "Build and deploy portfolio",\n  constraints: ["no-libraries", "glassmorphic-design"],\n  status: "executing"\n});`
        }),
        workspaceAgentSteps: JSON.stringify([
          { thought: "Initializing agent...", action: "Setting logs", terminal: "Done" }
        ]),
        scrollyTitle: "Interactive Storytelling Flow",
        scrollySub: "Scroll slowly to see how modern web components dynamically morph and lock onto narrative milestones.",
        scrollySteps: JSON.stringify([
          {
            id: "step-1",
            label: "01 / PREPARATION",
            title: "Define the Scope",
            description: "Enter your vision in plain natural language.",
            glowColor: "rgba(66, 133, 244, 0.15)"
          }
        ])
      }
    });

    // Make sure we have features as well
    const featuresCount = await prisma.contentItem.count({ where: { type: "feature" } });
    if (featuresCount === 0) {
      await prisma.contentItem.createMany({
        data: [
          {
            type: "feature",
            title: "Glassmorphism UI System",
            description: "Curated harmonic colors with deep CSS backdrop-blur boundaries.",
            icon: "✨",
            color: "217, 89%, 61%",
            delay: "0s",
            order: 1
          },
          {
            type: "feature",
            title: "Gravity Particle Physics",
            description: "A custom high-performance HTML5 Canvas physics engine.",
            icon: "🌪️",
            color: "5, 81%, 56%",
            delay: "0.15s",
            order: 2
          }
        ]
      });
    }
  }

  return config;
}

/* ==========================================================================
   1. Dynamic /config.js Script Interceptor
   ========================================================================== */

app.get("/config.js", async (req, res) => {
  try {
    const config = await getOrCreateSiteConfig();
    const dbFeatures = await prisma.contentItem.findMany({
      where: { type: "feature" },
      orderBy: { order: "asc" }
    });

    // Build the dynamic SITE_CONFIG mapping object
    const siteConfigObj = {
      brand: {
        name: config.brandName,
        logoText: config.brandLogo,
        navLinks: JSON.parse(config.navLinks),
        ctaText: config.brandCtaText,
        ctaHref: config.brandCtaHref
      },
      hero: {
        badgeText: config.heroBadge,
        titlePrefix: config.heroTitlePrefix,
        titleGlow: config.heroTitleGlow,
        description: config.heroDesc,
        primaryCta: config.heroPrimaryCta,
        secondaryCta: config.heroSecondaryCta,
        particleDensity: 200,
        orbitalSpeed: 0.005,
        glowColor: config.glowColor || config.heroGlowColor
      },
      workspace: {
        sectionTitle: config.workspaceTitle,
        sectionSub: config.workspaceSub,
        fileTree: JSON.parse(config.workspaceFileTree),
        codeFiles: JSON.parse(config.workspaceCodeFiles),
        agentSteps: JSON.parse(config.workspaceAgentSteps)
      },
      features: {
        sectionTitle: "Engineered for Frictionless Creation",
        sectionSub: "Under the hood of a fluid design system built for maximum visual weightlessness.",
        items: dbFeatures.map((f) => ({
          icon: f.icon || "✨",
          title: f.title,
          description: f.description,
          color: f.color || "217, 89%, 61%",
          delay: f.delay || "0s"
        }))
      },
      scrollytelling: {
        sectionTitle: config.scrollyTitle,
        sectionSub: config.scrollySub,
        steps: JSON.parse(config.scrollySteps)
      },
      footer: {
        copyright: config.footerCopyright,
        links: JSON.parse(config.footerLinks)
      }
    };

    res.type("application/javascript");
    res.send(`window.SITE_CONFIG = ${JSON.stringify(siteConfigObj, null, 2)};`);
  } catch (error) {
    console.error("Error generating dynamic config.js script:", error);
    // Return standard error script
    res.type("application/javascript");
    res.send(`console.error("Express failed dynamic config generation. Falling back to local values.");`);
  }
});

/* ==========================================================================
   2. API Endpoints
   ========================================================================== */

// GET /api/content - Fetch combined content state
app.get("/api/content", async (req, res) => {
  try {
    const config = await getOrCreateSiteConfig();
    const features = await prisma.contentItem.findMany({
      where: { type: "feature" },
      orderBy: { order: "asc" }
    });
    
    res.json({
      success: true,
      config,
      features
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/content - Save site texts and general configurations
app.post("/api/content", async (req, res) => {
  try {
    const data = req.body;
    
    // Parse nested objects and save them
    const updateData = {};
    if (data.brandName !== undefined) updateData.brandName = data.brandName;
    if (data.brandLogo !== undefined) updateData.brandLogo = data.brandLogo;
    if (data.brandCtaText !== undefined) updateData.brandCtaText = data.brandCtaText;
    if (data.brandCtaHref !== undefined) updateData.brandCtaHref = data.brandCtaHref;
    if (data.navLinks !== undefined) updateData.navLinks = JSON.stringify(data.navLinks);
    if (data.footerLinks !== undefined) updateData.footerLinks = JSON.stringify(data.footerLinks);
    if (data.footerCopyright !== undefined) updateData.footerCopyright = data.footerCopyright;
    
    // Hero
    if (data.heroBadge !== undefined) updateData.heroBadge = data.heroBadge;
    if (data.heroTitlePrefix !== undefined) updateData.heroTitlePrefix = data.heroTitlePrefix;
    if (data.heroTitleGlow !== undefined) updateData.heroTitleGlow = data.heroTitleGlow;
    if (data.heroDesc !== undefined) updateData.heroDesc = data.heroDesc;
    if (data.heroPrimaryCta !== undefined) updateData.heroPrimaryCta = data.heroPrimaryCta;
    if (data.heroSecondaryCta !== undefined) updateData.heroSecondaryCta = data.heroSecondaryCta;
    if (data.heroGlowColor !== undefined) updateData.heroGlowColor = data.heroGlowColor;

    // Workspace
    if (data.workspaceTitle !== undefined) updateData.workspaceTitle = data.workspaceTitle;
    if (data.workspaceSub !== undefined) updateData.workspaceSub = data.workspaceSub;
    if (data.workspaceFileTree !== undefined) updateData.workspaceFileTree = JSON.stringify(data.workspaceFileTree);
    if (data.workspaceCodeFiles !== undefined) updateData.workspaceCodeFiles = JSON.stringify(data.workspaceCodeFiles);
    if (data.workspaceAgentSteps !== undefined) updateData.workspaceAgentSteps = JSON.stringify(data.workspaceAgentSteps);

    // Scrollytelling
    if (data.scrollyTitle !== undefined) updateData.scrollyTitle = data.scrollyTitle;
    if (data.scrollySub !== undefined) updateData.scrollySub = data.scrollySub;
    if (data.scrollySteps !== undefined) updateData.scrollySteps = JSON.stringify(data.scrollySteps);

    const updatedConfig = await prisma.siteConfig.update({
      where: { id: "site-config" },
      data: updateData
    });

    res.json({ success: true, config: updatedConfig });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/features - Add or update a feature card
app.post("/api/features", async (req, res) => {
  try {
    const { id, title, description, icon, color, delay, order } = req.body;
    let feature;

    if (id) {
      // Update
      feature = await prisma.contentItem.update({
        where: { id },
        data: { title, description, icon, color, delay, order }
      });
    } else {
      // Create
      const count = await prisma.contentItem.count({ where: { type: "feature" } });
      feature = await prisma.contentItem.create({
        data: {
          type: "feature",
          title,
          description,
          icon: icon || "✨",
          color: color || "217, 89%, 61%",
          delay: delay || "0s",
          order: order !== undefined ? order : count + 1
        }
      });
    }

    res.json({ success: true, feature });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/features/:id - Delete a feature card
app.delete("/api/features/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.contentItem.delete({ where: { id } });
    res.json({ success: true, message: "Feature deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/media - Fetch list of media assets
app.get("/api/media", async (req, res) => {
  try {
    const media = await prisma.mediaAsset.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, media });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/upload - Handle file upload (photo/video)
app.post("/api/upload", upload.single("media"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file was uploaded." });
    }

    const { purpose } = req.body;
    const url = `/uploads/${req.file.filename}`;

    const asset = await prisma.mediaAsset.create({
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url,
        mimeType: req.file.mimetype,
        size: req.file.size,
        purpose: purpose || "unassigned"
      }
    });

    res.json({ success: true, media: asset });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/media/:id - Delete a media asset
app.delete("/api/media/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const asset = await prisma.mediaAsset.findUnique({ where: { id } });

    if (!asset) {
      return res.status(404).json({ success: false, error: "Asset not found." });
    }

    // Try deleting from disk
    const filePath = path.join(uploadDir, asset.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete DB record
    await prisma.mediaAsset.delete({ where: { id } });

    res.json({ success: true, message: "Asset deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/* ==========================================================================
   3. Admin Router
   ========================================================================== */

// Catch-all route to serve the public website index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Admin panel route
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "admin", "index.html"));
});

// Catch errors on upload limits or unhandled routes
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ success: false, error: `Multer Error: ${err.message}` });
  }
  if (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
  next();
});

// Initialize server port listener
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 ElevateMock Backend server running successfully!`);
  console.log(`🖥️  Landing page live at:  http://localhost:${PORT}`);
  console.log(`⚙️  Admin control panel:   http://localhost:${PORT}/admin`);
  console.log(`====================================================`);
});
