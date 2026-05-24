# ELEVATE — Fluid Developer Workspace Template

ELEVATE is a premium, animation-rich website template inspired by the futuristic design aesthetics of `https://antigravity.google/`. Built with vanilla HTML, CSS, and JavaScript, it features high-performance canvas physics, custom glassmorphism layers, interactive components, responsive layouts, and complete dual-theme (Light & Dark) customization.

---

## 🎨 Visual Mechanics & Features

### 1. Central Anti-Gravity Canvas
The landing page background hosts an interactive 2D physics simulation driven by `requestAnimationFrame` and parametric orbital mathematics:
*   **Planetary Particle Orbits**: Particles swirl around a centralized gravity well in 3D-tilted elliptical planes.
*   **Mouse Repulsion**: Hovering near particles pushes them away using distance vectors to simulate weightless deflection.
*   **Click Blast Force**: Clicking anywhere on the canvas triggers an instantaneous shockwave, scattering particles before they settle back into their math-driven orbits.
*   **Theme-Aware Render**: The canvas dynamically swaps particle brightness levels, clear-screen opacity values, and interconnecting line gradients to suit both light and dark backgrounds.

### 2. Immersive Agentic IDE Simulator
An interactive dashboard mockup representing a modern agent-first developer environment:
*   **Asynchronous Actions**: Clicking "Run Agent Workflow" triggers simulated cognitive agent steps, tab swaps, line highlighting, and real-time terminal output logs.
*   **Responsive Custom Shell**: The simulated CLI console handles custom cursor pulsing animations and prompt streams.

### 3. Progressive Scrollytelling Section
A storytelling stage that synchronizes panels on scroll:
*   **Stationary Stage SVG**: The right-hand visual stays fixed while the left-hand text panels scroll past.
*   **Interactive Node Highlighting**: Highlights individual coordinates, paths, and vector connections based on scroll progress.

### 4. Dual-Theme Support (Light & Dark)
A responsive theme-toggle engine allows users to switch between a clean light design (similar to the white Antigravity website) and the default deep dark theme:
*   **Persistent Preferences**: Saves the active theme configuration inside browser `localStorage`.
*   **System Auto-Detection**: Falls back to the operating system's theme preference (`prefers-color-scheme`) on initial visits.

---

## 📂 Project Architecture

```text
ElevateMock/
├── index.html       # Semantic HTML5 scaffolding & theme-toggle button markup
├── styles.css       # Master stylesheet with layout rules, custom properties, & animations
├── config.js        # Content configuration file (edit texts, headers, steps & features here)
├── app.js           # Interactive controller (Canvas orb engine, IDE simulation, theme toggle)
├── LICENSE          # MIT License
└── .gitignore       # Standard git ignore files
```

---

## ⚙️ How to Customize

This project has been structured so you don't need to dig through complex HTML/CSS templates to update information.

### 1. Customizing Texts, Links, and Sections
Open **[config.js](config.js)**. You can change:
*   **Brand**: Brand names, navbar links, and calls to action.
*   **Hero**: Main badge text, headers, descriptors, and calls to action.
*   **IDE Workspace**: File tree directories, tab lists, typing simulator code, thought bubbles, and terminal workflows.
*   **Features**: Icon details, grid headers, descriptions, and color highlights.
*   **Story Steps**: Scrolling storytelling titles, descriptions, and active canvas node positions.

### 2. Customizing Theme Colors
To modify theme colors (such as backgrounds, text, and panel cards), navigate to **[styles.css](styles.css)**:
*   **Dark Theme**: Modify variable overrides under `:root`.
*   **Light Theme**: Modify variable overrides under `:root[data-theme="light"]`.

---

## 🚀 Local Deployment

To run the project locally and test the interactive animations, launch a lightweight local server:

### Option A: Python HTTP Server (Built-in)
If Python is installed on your machine, navigate to the workspace directory in your terminal and run:
```bash
python3 -m http.server 8000
```
Then visit **`http://localhost:8000`** in your browser.

### Option B: Node.js Dev Server (Lightweight)
If you have Node.js installed, run:
```bash
npx serve
```
Then visit the local IP address printed in your terminal window.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
