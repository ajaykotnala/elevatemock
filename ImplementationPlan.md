# Implementation Plan - Dynamic Node.js Backend & Content Management System

We will build a high-performance, robust, and zero-friction Node.js backend using Express and Prisma (with SQLite) to make the `ElevateMock` frontend fully dynamic. The system will store all landing page texts, features, custom photo/video uploads, and configurations in a database, exposing a premium, glassmorphism-styled `/admin` dashboard for seamless content management.

---

## 1. Core Architecture Design

Instead of making intrusive changes to the existing high-performance frontend (`app.js` and `styles.css`), we will leverage a **Dynamic Script Injection** pattern.
1. The Express server serves the static frontend assets (`styles.css`, `app.js`, etc.).
2. When the browser requests `/config.js`, the Express server intercepts the request, reads the latest configuration state from the SQLite database, and returns a dynamically constructed JavaScript response representing the `SITE_CONFIG` configuration.
3. This creates a perfect bridge: the frontend remains zero-friction and incredibly fast, but changes made in the Admin UI are instantly loaded by the browser on the next page refresh.

```
+---------------------------------------------------------+
|                  Dynamic Site Lifecycle                 |
+---------------------------------------------------------+
|                                                         |
|  +------------------+     Fetch `/config.js`     +---+  |
|  | Client Browser   | -------------------------> | N |  |
|  | (app.js hydrates | <------------------------- | o |  |
|  |  using config)   |    Dynamic Config Script   | d |  |
|  +------------------+                            | e |  |
|           ^                                      | . |  |
|           | Update text/media                    | j |  |
|           v                                      | s |  |
|  +------------------+   POST `/api/content`      |   |  |
|  | /admin Dashboard | -------------------------> | S |  |
|  | (Glassmorphic UI)| <------------------------- | e |  |
|  +------------------+    JSON Acks / Status      | r |  |
|                                                  | v |  |
|                                                  | e |  |
|                                                  | r |  |
|                                                  +---+  |
|                                                    |    |
|                                                    v    |
|                                                +-------+|
|                                                |Prisma ||
|                                                |SQLite ||
|                                                +-------+|
+---------------------------------------------------------+
```

---

## 2. Database Schema (Prisma + SQLite)

SQLite provides an elegant, zero-configuration local database requiring no standalone server installation by the user.

### [NEW] `prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

// Singleton model representing the global site layout, values, and settings
model SiteConfig {
  id             String    @id @default("site-config")
  brandName      String    @default("ELEVATE")
  brandLogo      String    @default("ELEVATE")
  brandCtaText   String    @default("Launch App")
  brandCtaHref   String    @default("#")
  
  // JSON arrays/objects representing navigation menus & legal links
  navLinks         String    @default("[]") // [{text, href}]
  footerLinks      String    @default("[]") // [{text, href}]
  footerCopyright  String    @default("© 2026 ELEVATE. All rights reserved.")
  
  // Hero section contents
  heroBadge        String    @default("PREVIEW")
  heroTitlePrefix  String    @default("Build with")
  heroTitleGlow    String    @default("Zero Friction")
  heroDesc         String    @default("Experience the first highly-fluid developer interface designed with anti-gravity mechanics.")
  heroPrimaryCta   String    @default("Get Started Free")
  heroSecondaryCta String    @default("Read Documentation")
  heroGlowColor    String    @default("hsla(260, 80%, 65%, 0.3)")
  
  // Mock Workspace IDE settings
  workspaceTitle      String    @default("Immersive Workspace Simulator")
  workspaceSub        String    @default("Watch Elevate's agents think, code, test, and deploy in real-time.")
  workspaceFileTree   String    @default("[]") // JSON tree structure
  workspaceCodeFiles  String    @default("{}") // JSON filename-to-code map
  workspaceAgentSteps String    @default("[]") // JSON steps list
  
  // Scrollytelling milestones
  scrollyTitle     String    @default("Interactive Storytelling Flow")
  scrollySub       String    @default("Scroll slowly to see how modern web components dynamically morph and lock onto narrative milestones.")
  scrollySteps     String    @default("[]") // JSON representation of scrolly steps
  
  updatedAt        DateTime  @updatedAt
}

// Stores list-based components that are easily CRUD-able (e.g. Feature Cards or Grid Cards)
model ContentItem {
  id          String   @id @default(uuid())
  type        String   @default("feature") // e.g., "feature", "statistic", "project"
  title       String
  description String
  icon        String?  // Optional emoji/symbol
  color       String?  // Optional style token (e.g., custom HSL)
  delay       String?  // Animation layout order
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// Registers custom media assets uploaded by the user
model MediaAsset {
  id           String   @id @default(uuid())
  filename     String
  originalName String
  url          String   // Static path: "/uploads/filename.mp4"
  mimeType     String   // e.g. "image/png" or "video/mp4"
  size         Int
  purpose      String   // e.g. "hero-photo", "feature-video"
  createdAt    DateTime @default(now())
}
```

---

## 3. Node.js Express Server Setup

The Node server will handle API requests, upload routing, and serve frontend content:
- **Dependencies**: `express`, `@prisma/client`, `multer` (for handling multipart form uploads), `cors`, `dotenv`.
- **Developer Dev-Dependencies**: `prisma`, `nodemon`.

### API Routes Layout
- `GET /api/content` - Retrieves the active combined configuration (merging `SiteConfig` properties and `ContentItem` feature collections).
- `POST /api/content` - Saves general text fields and configs.
- `GET /api/media` - Returns a log of all uploaded file records in the DB.
- `POST /api/upload` - Single or multiple file uploader (supports video and photo formats), writing them to `public/uploads/` and recording in `MediaAsset`.
- `DELETE /api/media/:id` - Deletes a specific media file from disk and database.

---

## 4. Premium Admin Control Panel (`/admin`)

To complement the existing premium glassmorphism template, we will build a beautiful, high-fidelity Admin Dashboard:
1. **Design System**: Deep, dark obsidian palette, translucent panels (`backdrop-filter: blur(12px)`), floating status badges, and smooth CSS transitions.
2. **Text Editor Panels**: Grouped sections for Brand, Hero, and Workspace settings with standard fields.
3. **Media Manager**:
   - Beautiful drag-and-drop file uploader area.
   - Interactive media cards representing photos and videos, with file sizing, format icons, and quick delete controls.
   - Live media selector to easily link an uploaded video or photo to specific landing page parameters.
4. **Dynamic Feature Grid Manager**:
   - A list of premium features that the user can add to, reorder, edit, or delete on the fly.
5. **Immediate Sync Feedback**: Active notification badges showing "Drafting Changes" or "Database Synced Successfully."

---

## 5. Proposed Files Roadmap

### [NEW] [package.json](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/package.json)
Initializes project, configures dependencies, scripts (`npm run dev`, `npm run seed`), and sets `"type": "module"`.

### [NEW] [server.js](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/server.js)
Contains core Express initialization, multer file storage configuration, route endpoints, dynamic `/config.js` script assembler, and static asset mapping.

### [NEW] [prisma/seed.js](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/prisma/seed.js)
Seeding file that takes the exact structural content of the existing `config.js` and seeds the database so the site works seamlessly the moment the server starts.

### [NEW] [admin/index.html](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/admin/index.html)
Rich HTML5 structural dashboard housing the settings fields, file uploader widgets, and tables.

### [NEW] [admin/admin.css](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/admin/admin.css)
Visual definition matching the main site layout, glass variables, text fields, and premium card wrappers.

### [NEW] [admin/admin.js](file:///Users/ajaykotnala/Desktop/myfolder/mywork/ElevateMock/admin/admin.js)
Client-side controller calling the REST APIs, handling form saves, reporting progress bars on file uploads, and drawing media grids.

---

## 6. Verification and Seeding Plan

### Automated Verification
We will verify that:
1. Express runs successfully on `http://localhost:3000`.
2. Running the Prisma migrations creates the schema and sqlite DB `prisma/dev.db` correctly.
3. Seeding (`node prisma/seed.js`) fully loads all site sections without errors.
4. Uploading an image or mp4 video via `/api/upload` adds the file cleanly to `/public/uploads/` and inserts its DB row.

### Manual Verification
1. Access `/admin` in the browser, update the Hero subtitle, and upload a portrait photo.
2. Visit `/`, verify the ambient canvas loads correctly, and confirm the new hero texts and uploaded assets are fully visible.
3. Toggle dark/light modes on both screens and confirm flawless aesthetics.
