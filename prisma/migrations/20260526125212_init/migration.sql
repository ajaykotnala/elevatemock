-- CreateTable
CREATE TABLE "SiteConfig" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'site-config',
    "brandName" TEXT NOT NULL DEFAULT 'ELEVATE',
    "brandLogo" TEXT NOT NULL DEFAULT 'ELEVATE',
    "brandCtaText" TEXT NOT NULL DEFAULT 'Launch App',
    "brandCtaHref" TEXT NOT NULL DEFAULT '#',
    "navLinks" TEXT NOT NULL DEFAULT '[]',
    "footerLinks" TEXT NOT NULL DEFAULT '[]',
    "footerCopyright" TEXT NOT NULL DEFAULT '© 2026 ELEVATE. All rights reserved.',
    "heroBadge" TEXT NOT NULL DEFAULT 'PREVIEW',
    "heroTitlePrefix" TEXT NOT NULL DEFAULT 'Build with',
    "heroTitleGlow" TEXT NOT NULL DEFAULT 'Zero Friction',
    "heroDesc" TEXT NOT NULL DEFAULT 'Experience the first highly-fluid developer interface designed with anti-gravity mechanics.',
    "heroPrimaryCta" TEXT NOT NULL DEFAULT 'Get Started Free',
    "heroSecondaryCta" TEXT NOT NULL DEFAULT 'Read Documentation',
    "heroGlowColor" TEXT NOT NULL DEFAULT 'hsla(260, 80%, 65%, 0.3)',
    "workspaceTitle" TEXT NOT NULL DEFAULT 'Immersive Workspace Simulator',
    "workspaceSub" TEXT NOT NULL DEFAULT 'Watch Elevate''s agents think, code, test, and deploy in real-time.',
    "workspaceFileTree" TEXT NOT NULL DEFAULT '[]',
    "workspaceCodeFiles" TEXT NOT NULL DEFAULT '{}',
    "workspaceAgentSteps" TEXT NOT NULL DEFAULT '[]',
    "scrollyTitle" TEXT NOT NULL DEFAULT 'Interactive Storytelling Flow',
    "scrollySub" TEXT NOT NULL DEFAULT 'Scroll slowly to see how modern web components dynamically morph and lock onto narrative milestones.',
    "scrollySteps" TEXT NOT NULL DEFAULT '[]',
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ContentItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL DEFAULT 'feature',
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT,
    "color" TEXT,
    "delay" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "filename" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "purpose" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
