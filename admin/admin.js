/* Elevate Admin Panel Controller
   Manages state, maps dynamic sections, uploads photos/videos, and syncs database changes. */

document.addEventListener("DOMContentLoaded", () => {
  // Page State Variable
  let activeTab = "brand-hero";
  let contentState = {};
  
  // DOM Cache
  const formEl = document.getElementById("admin-editor-form");
  const tabHeadline = document.getElementById("tab-headline");
  const tabDescription = document.getElementById("tab-description");
  const toastEl = document.getElementById("toast-notification");
  const toastMsg = document.getElementById("toast-message");
  const globalSyncBadge = document.getElementById("global-sync-badge");
  const syncText = document.getElementById("sync-text");
  
  /* ==========================================================================
     1. Ambient Cursor Glow Interaction
     ========================================================================== */
  document.addEventListener("mousemove", (e) => {
    const x = e.clientX;
    const y = e.clientY + window.scrollY;
    document.documentElement.style.setProperty("--mouse-x", `${x}px`);
    document.documentElement.style.setProperty("--mouse-y", `${y}px`);
  });

  /* ==========================================================================
     2. Tab View Router Controller
     ========================================================================== */
  const navButtons = document.querySelectorAll(".nav-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");
  
  const tabMetadata = {
    "brand-hero": {
      title: "Overview & Hero Settings",
      desc: "Modify branding properties, navigation triggers, and hero banner styling tags."
    },
    "workspace": {
      title: "Workspace IDE Simulator",
      desc: "Customize the interactive agent code block simulator, files explorer tree, and thought step pipelines."
    },
    "features": {
      title: "Premium Features Grid",
      desc: "Add, modify, or remove grid features demonstrating under-the-hood design capabilities."
    },
    "scrollytelling": {
      title: "Narrative Milestone Flow",
      desc: "Configure structural scrollytelling panels. Steps sequence in as they enter the browser viewport."
    },
    "media": {
      title: "Media Asset Manager",
      desc: "Upload photos or MP4 videos, track purpose properties, and organize local static assets."
    }
  };

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      activeTab = tabId;
      
      // Update UI active buttons
      navButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // Toggle display panes
      tabPanes.forEach(pane => {
        pane.classList.remove("active");
        if (pane.id === `tab-${tabId}`) pane.classList.add("active");
      });
      
      // Update Header Text
      if (tabMetadata[tabId]) {
        tabHeadline.textContent = tabMetadata[tabId].title;
        tabDescription.textContent = tabMetadata[tabId].desc;
      }
    });
  });

  /* ==========================================================================
     3. Combined Database Loader Layer (GET /api/content)
     ========================================================================== */
  
  async function loadDatabaseContent() {
    updateSyncBadge("loading", "Fetching database data...");
    try {
      const res = await fetch("/api/content");
      const data = await res.json();
      
      if (data.success && data.config) {
        contentState = data;
        prefillFormFields(data.config);
        renderFeaturesGrid(data.features);
        updateSyncBadge("synced", "Database Synced");
      } else {
        showToast("❌ Failed to parse data state.", "error");
        updateSyncBadge("error", "Failed Sync");
      }
    } catch (err) {
      console.error(err);
      showToast("❌ Unable to connect to backend server.", "error");
      updateSyncBadge("error", "Offline Mode");
    }
  }

  function prefillFormFields(config) {
    // Brand details
    document.getElementById("brandName").value = config.brandName || "";
    document.getElementById("brandLogo").value = config.brandLogo || "";
    document.getElementById("brandCtaText").value = config.brandCtaText || "";
    document.getElementById("brandCtaHref").value = config.brandCtaHref || "";
    
    // Hero details
    document.getElementById("heroBadge").value = config.heroBadge || "";
    document.getElementById("heroTitlePrefix").value = config.heroTitlePrefix || "";
    document.getElementById("heroTitleGlow").value = config.heroTitleGlow || "";
    document.getElementById("heroGlowColor").value = config.heroGlowColor || "";
    document.getElementById("heroDesc").value = config.heroDesc || "";
    document.getElementById("heroPrimaryCta").value = config.heroPrimaryCta || "";
    document.getElementById("heroSecondaryCta").value = config.heroSecondaryCta || "";
    
    // Workspace IDE details
    document.getElementById("workspaceTitle").value = config.workspaceTitle || "";
    document.getElementById("workspaceSub").value = config.workspaceSub || "";
    document.getElementById("workspaceFileTree").value = formatJSONString(config.workspaceFileTree);
    document.getElementById("workspaceCodeFiles").value = formatJSONString(config.workspaceCodeFiles);
    document.getElementById("workspaceAgentSteps").value = formatJSONString(config.workspaceAgentSteps);
    
    // Scrollytelling
    document.getElementById("scrollyTitle").value = config.scrollyTitle || "";
    document.getElementById("scrollySub").value = config.scrollySub || "";
    document.getElementById("scrollySteps").value = formatJSONString(config.scrollySteps);
  }

  function formatJSONString(str) {
    try {
      const obj = JSON.parse(str);
      return JSON.stringify(obj, null, 2);
    } catch (e) {
      return str;
    }
  }

  function updateSyncBadge(state, text) {
    globalSyncBadge.className = `sync-status status-${state}`;
    syncText.textContent = text;
  }

  /* ==========================================================================
     4. Save Actions Handler (POST /api/content)
     ========================================================================== */
  
  const saveBtn = document.getElementById("btn-save-all");
  saveBtn.addEventListener("click", async () => {
    updateSyncBadge("loading", "Compiling configuration...");
    
    // Build JSON parameters
    const brandName = document.getElementById("brandName").value;
    const brandLogo = document.getElementById("brandLogo").value;
    const brandCtaText = document.getElementById("brandCtaText").value;
    const brandCtaHref = document.getElementById("brandCtaHref").value;
    
    const heroBadge = document.getElementById("heroBadge").value;
    const heroTitlePrefix = document.getElementById("heroTitlePrefix").value;
    const heroTitleGlow = document.getElementById("heroTitleGlow").value;
    const heroGlowColor = document.getElementById("heroGlowColor").value;
    const heroDesc = document.getElementById("heroDesc").value;
    const heroPrimaryCta = document.getElementById("heroPrimaryCta").value;
    const heroSecondaryCta = document.getElementById("heroSecondaryCta").value;
    
    const workspaceTitle = document.getElementById("workspaceTitle").value;
    const workspaceSub = document.getElementById("workspaceSub").value;
    
    const scrollyTitle = document.getElementById("scrollyTitle").value;
    const scrollySub = document.getElementById("scrollySub").value;

    // Validate JSON areas before submitting
    let workspaceFileTree, workspaceCodeFiles, workspaceAgentSteps, scrollySteps;
    try {
      workspaceFileTree = JSON.parse(document.getElementById("workspaceFileTree").value);
      workspaceCodeFiles = JSON.parse(document.getElementById("workspaceCodeFiles").value);
      workspaceAgentSteps = JSON.parse(document.getElementById("workspaceAgentSteps").value);
      scrollySteps = JSON.parse(document.getElementById("scrollySteps").value);
    } catch (err) {
      showToast("❌ Syntax Error: Invalid JSON configuration trees detected.", "error");
      updateSyncBadge("error", "JSON Syntax Error");
      return;
    }

    const payload = {
      brandName,
      brandLogo,
      brandCtaText,
      brandCtaHref,
      heroBadge,
      heroTitlePrefix,
      heroTitleGlow,
      heroGlowColor,
      heroDesc,
      heroPrimaryCta,
      heroSecondaryCta,
      workspaceTitle,
      workspaceSub,
      workspaceFileTree,
      workspaceCodeFiles,
      workspaceAgentSteps,
      scrollyTitle,
      scrollySub,
      scrollySteps
    };

    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (data.success) {
        showToast("✓ Core layout changes compiled successfully!");
        updateSyncBadge("synced", "Database Synced");
      } else {
        showToast(`❌ Database Error: ${data.error}`, "error");
        updateSyncBadge("error", "Database Reject");
      }
    } catch (err) {
      console.error(err);
      showToast("❌ Connection error while syncing database configuration.", "error");
      updateSyncBadge("error", "Connection Failed");
    }
  });

  /* ==========================================================================
     5. Feature Cards Grid Operations
     ========================================================================== */
  
  const featureModal = document.getElementById("feature-modal");
  const modalTitle = document.getElementById("feature-modal-title");
  const addFeatureBtn = document.getElementById("btn-add-feature");
  const cancelFeatureBtn = document.getElementById("btn-cancel-feature");
  const closeFeatureModalBtn = document.getElementById("btn-close-feature-modal");
  const saveFeatureBtn = document.getElementById("btn-save-feature");
  const featureForm = document.getElementById("feature-modal-form");
  const containerEl = document.getElementById("admin-features-container");

  function renderFeaturesGrid(features) {
    containerEl.innerHTML = "";
    if (!features || features.length === 0) {
      containerEl.innerHTML = `<div class="span-full" style="text-align: center; color: var(--text-muted); padding: 40px;">No features found in the database.</div>`;
      return;
    }

    features.forEach(feat => {
      const card = document.createElement("div");
      card.className = "admin-feature-card";
      card.innerHTML = `
        <div class="feat-card-header">
          <span class="feat-icon-badge">${feat.icon || "✨"}</span>
          <div class="feat-actions">
            <button type="button" class="btn-icon-only edit-feat" data-id="${feat.id}">✏️</button>
            <button type="button" class="btn-icon-only delete-feat" data-id="${feat.id}">🗑️</button>
          </div>
        </div>
        <div class="feat-card-body">
          <h3>${feat.title}</h3>
          <p>${feat.description}</p>
        </div>
        <div class="feat-meta-row">
          <span class="feat-meta-tag">Delay: ${feat.delay || "0s"}</span>
          <span class="feat-meta-tag">Order: ${feat.order || 0}</span>
        </div>
      `;
      containerEl.appendChild(card);
    });

    // Attach Event Listeners to cards
    document.querySelectorAll(".edit-feat").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const feature = contentState.features.find(f => f.id === id);
        if (feature) openFeatureModal(feature);
      });
    });

    document.querySelectorAll(".delete-feat").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        if (confirm("Are you sure you want to delete this feature card?")) {
          try {
            const res = await fetch(`/api/features/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
              showToast("✓ Feature deleted cleanly!");
              loadDatabaseContent();
            }
          } catch (e) {
            showToast("❌ Unable to delete feature card.", "error");
          }
        }
      });
    });
  }

  addFeatureBtn.addEventListener("click", () => openFeatureModal());
  cancelFeatureBtn.addEventListener("click", closeFeatureModal);
  closeFeatureModalBtn.addEventListener("click", closeFeatureModal);

  function openFeatureModal(feat = null) {
    featureForm.reset();
    if (feat) {
      modalTitle.textContent = "Edit Feature Card";
      document.getElementById("feat-id").value = feat.id;
      document.getElementById("feat-title").value = feat.title;
      document.getElementById("feat-desc").value = feat.description;
      document.getElementById("feat-icon").value = feat.icon;
      document.getElementById("feat-color").value = feat.color;
      document.getElementById("feat-delay").value = feat.delay;
      document.getElementById("feat-order").value = feat.order;
    } else {
      modalTitle.textContent = "Create Feature Card";
      document.getElementById("feat-id").value = "";
    }
    featureModal.classList.add("active");
  }

  function closeFeatureModal() {
    featureModal.classList.remove("active");
  }

  saveFeatureBtn.addEventListener("click", async () => {
    const id = document.getElementById("feat-id").value;
    const title = document.getElementById("feat-title").value;
    const description = document.getElementById("feat-desc").value;
    const icon = document.getElementById("feat-icon").value;
    const color = document.getElementById("feat-color").value;
    const delay = document.getElementById("feat-delay").value;
    const order = document.getElementById("feat-order").value;

    if (!title || !description) {
      showToast("❌ Title and description fields are required.", "error");
      return;
    }

    const payload = {
      id: id || undefined,
      title,
      description,
      icon,
      color,
      delay,
      order: order ? parseInt(order, 10) : undefined
    };

    try {
      const res = await fetch("/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (data.success) {
        showToast("✓ Feature card synced successfully!");
        closeFeatureModal();
        loadDatabaseContent();
      }
    } catch (e) {
      showToast("❌ Express server save features error.", "error");
    }
  });

  /* ==========================================================================
     6. Media Asset Manager (Uploads & Library Logs)
     ========================================================================== */
  
  const dropzoneEl = document.getElementById("upload-dropzone");
  const fileInputEl = document.getElementById("media-file-input");
  const purposeInputEl = document.getElementById("media-purpose-input");
  const submitUploadBtn = document.getElementById("btn-submit-upload");
  
  const progressContainerEl = document.getElementById("upload-progress-container");
  const progressFilenameEl = document.getElementById("progress-filename-lbl");
  const progressPctEl = document.getElementById("progress-pct-lbl");
  const progressFillEl = document.getElementById("progress-bar-fill");
  const libraryContainerEl = document.getElementById("media-library-container");

  let selectedUploadFile = null;

  // Dropzone drag/drop listeners
  dropzoneEl.addEventListener("click", () => fileInputEl.click());
  
  dropzoneEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzoneEl.classList.add("drag-active");
  });

  dropzoneEl.addEventListener("dragleave", () => {
    dropzoneEl.classList.remove("drag-active");
  });

  dropzoneEl.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzoneEl.classList.remove("drag-active");
    if (e.dataTransfer.files.length > 0) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  });

  fileInputEl.addEventListener("change", (e) => {
    if (fileInputEl.files.length > 0) {
      handleFileSelected(fileInputEl.files[0]);
    }
  });

  function handleFileSelected(file) {
    selectedUploadFile = file;
    document.querySelector(".dropzone-text").innerHTML = `Selected File: <strong style="color: var(--accent-blue-glow);">${file.name}</strong> (${formatBytes(file.size)})`;
  }

  submitUploadBtn.addEventListener("click", async () => {
    if (!selectedUploadFile) {
      showToast("❌ Please select or drag a file to upload first.", "error");
      return;
    }

    const purpose = purposeInputEl.value.trim();
    const formData = new FormData();
    formData.append("media", selectedUploadFile);
    formData.append("purpose", purpose);

    // Show progress
    progressContainerEl.style.display = "block";
    progressFilenameEl.textContent = selectedUploadFile.name;
    updateProgress(0);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload", true);

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        updateProgress(pct);
      }
    });

    xhr.onload = () => {
      progressContainerEl.style.display = "none";
      if (xhr.status === 200) {
        const res = JSON.parse(xhr.responseText);
        if (res.success) {
          showToast("✓ Media file uploaded successfully!");
          resetUploadForm();
          loadMediaLibrary();
        } else {
          showToast(`❌ Upload failed: ${res.error}`, "error");
        }
      } else {
        showToast("❌ Server error during file upload.", "error");
      }
    };

    xhr.onerror = () => {
      progressContainerEl.style.display = "none";
      showToast("❌ Server connection lost during file transmission.", "error");
    };

    xhr.send(formData);
  });

  function updateProgress(pct) {
    progressPctEl.textContent = `${pct}%`;
    progressFillEl.style.width = `${pct}%`;
  }

  function resetUploadForm() {
    selectedUploadFile = null;
    fileInputEl.value = "";
    purposeInputEl.value = "";
    document.querySelector(".dropzone-text").innerHTML = `Drag and drop file here, or <span class="browse-link">browse files</span>`;
  }

  async function loadMediaLibrary() {
    try {
      const res = await fetch("/api/media");
      const data = await res.json();
      
      if (data.success) {
        renderMediaLibrary(data.media);
      }
    } catch (e) {
      console.error(e);
    }
  }

  function renderMediaLibrary(assets) {
    libraryContainerEl.innerHTML = "";
    
    if (!assets || assets.length === 0) {
      libraryContainerEl.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px; grid-column: 1 / -1;">Media library is currently empty.</div>`;
      return;
    }

    assets.forEach(asset => {
      const card = document.createElement("div");
      card.className = "media-card";
      
      // Determine file format render (preview image/video or extension card)
      let previewHTML = "";
      if (asset.mimeType.startsWith("image/")) {
        previewHTML = `<img src="${asset.url}" class="media-preview-img" alt="${asset.originalName}">`;
      } else if (asset.mimeType.startsWith("video/")) {
        previewHTML = `<video src="${asset.url}" class="media-preview-video" muted playsinline preload="metadata"></video>`;
      } else {
        previewHTML = `<span class="media-icon-placeholder">📄</span>`;
      }

      card.innerHTML = `
        <div class="media-preview-container">
          ${previewHTML}
          <div class="media-card-overlay">
            <span class="media-card-badge">${asset.purpose || "asset"}</span>
            <div class="media-card-actions">
              <span class="media-card-title">${asset.originalName}</span>
              <div style="display: flex; gap: 4px;">
                <button type="button" class="btn-icon-only copy-url-btn" data-url="${asset.url}" title="Copy Path Link">🔗</button>
                <button type="button" class="btn-icon-only delete-media-btn" data-id="${asset.id}" title="Delete File">🗑️</button>
              </div>
            </div>
          </div>
        </div>
      `;
      libraryContainerEl.appendChild(card);
    });

    // Media library actions listeners
    document.querySelectorAll(".copy-url-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const url = btn.getAttribute("data-url");
        const fullUrl = window.location.origin + url;
        navigator.clipboard.writeText(fullUrl).then(() => {
          showToast("✓ Media URL copied to clipboard!");
        });
      });
    });

    document.querySelectorAll(".delete-media-btn").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-id");
        if (confirm("Are you sure you want to delete this media asset permanently?")) {
          try {
            const res = await fetch(`/api/media/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) {
              showToast("✓ Media asset deleted.");
              loadMediaLibrary();
            }
          } catch (e) {
            showToast("❌ Unable to delete media asset.", "error");
          }
        }
      });
    });
  }

  // Utilities
  function formatBytes(bytes, decimals = 2) {
    if (!+bytes) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  /* ==========================================================================
     7. Toast Notification Controller
     ========================================================================== */
  let toastTimer = null;
  
  function showToast(message, type = "success") {
    clearTimeout(toastTimer);
    toastEl.className = `toast-notification ${type === "error" ? "error" : "success"} active`;
    toastMsg.textContent = message;
    
    document.querySelector(".toast-icon").textContent = type === "error" ? "✕" : "✓";
    if (type === "error") {
      toastEl.style.borderColor = "var(--accent-red)";
      document.querySelector(".toast-icon").style.background = "var(--accent-red)";
    } else {
      toastEl.style.borderColor = "var(--accent-blue-glow)";
      document.querySelector(".toast-icon").style.background = "var(--accent-blue)";
    }

    toastTimer = setTimeout(() => {
      toastEl.classList.remove("active");
    }, 4000);
  }

  /* ==========================================================================
     8. Initialization Calls
     ========================================================================== */
  loadDatabaseContent();
  loadMediaLibrary();
});
