// ============================================
// PRODUCT IMAGE ZOOM
//
// 1. Computer: hover over the main picture and it grows around the
//    mouse pointer. Move the mouse to look around the picture.
// 2. Everywhere: click or tap the picture to open a full-screen viewer.
//    In the viewer you can zoom (scroll wheel, pinch, double-click or
//    double-tap, + and - buttons), drag to move around, and switch
//    between the product's pictures.
//
// This file only adds zoom. It reads the page's picture list from
// product-details.js (productImages, currentImageIndex, renderGallery).
// ============================================
(function () {
  "use strict";

  // ---------- Settings you can change ----------
  const HOVER_ZOOM = 2.5; // how much the picture grows while hovering
  const VIEWER_MAX_ZOOM = 4; // furthest zoom in the full-screen viewer
  const DOUBLE_TAP_ZOOM = 2.5; // zoom level after a double-click / double-tap
  const MAX_UPSCALE = 2; // small pictures may be shown up to 2x their size to fill the screen
  const CONTROLS_HIDE_AFTER = 3000; // phones: the Close button fades this many milliseconds after the last touch

  const mainImage = document.getElementById("mainImage");
  const frame = document.querySelector(".egotec-main-image");
  const wrapper = document.querySelector(".egotec-main-image-wrapper");
  if (!mainImage || !frame || !wrapper) return;

  // ---------- Small helpers ----------
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  function make(tag, attrs, ...kids) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      node.setAttribute(key, value);
    }
    kids.forEach((kid) => node.append(kid));
    return node;
  }

  function icon(name) {
    const i = document.createElement("i");
    i.className = "fas " + name;
    i.setAttribute("aria-hidden", "true");
    return i;
  }

  // The picture list belongs to product-details.js
  const getImages = () =>
    typeof productImages !== "undefined" && productImages.length
      ? productImages
      : [mainImage.getAttribute("src") || ""];
  const getIndex = () =>
    typeof currentImageIndex !== "undefined" ? currentImageIndex : 0;

  function showImage(index) {
    if (typeof currentImageIndex === "undefined" || typeof renderGallery !== "function") return;
    currentImageIndex = index;
    renderGallery(); // updates the main picture and thumbnails behind the viewer
  }

  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // A "phone" here means a touch screen, or any narrow screen. The same test is
  // used in css/product-details.css to hide the arrows and the + / - buttons.
  const mobileQuery = window.matchMedia("(max-width: 768px), (pointer: coarse)");

  // ============================================
  // 1. HOVER ZOOM (mouse only)
  // ============================================
  frame.classList.add("egotec-zoomable");
  frame.setAttribute("role", "button");
  frame.setAttribute("tabindex", "0");
  frame.setAttribute("aria-haspopup", "dialog");

  function updateFrameLabel() {
    frame.setAttribute("aria-label", "Enlarge picture: " + (mainImage.alt || "product"));
  }
  updateFrameLabel();
  mainImage.addEventListener("load", updateFrameLabel);

  mainImage.setAttribute("draggable", "false");

  // A small label that tells shoppers the picture can be zoomed
  const hint = make("div", { class: "egotec-zoom-hint", "aria-hidden": "true" });
  hint.append(icon("fa-search-plus"), hasMouse ? "Hover to zoom" : "Tap to zoom");
  wrapper.appendChild(hint);

  // Where the picture sits inside its box. offsetLeft/Top/Width/Height are not
  // changed by the zoom, so they stay correct even while the picture is growing.
  let geometry = null;

  function startZoom(event) {
    if (event.pointerType !== "mouse" || isOpen) return;
    if (!mainImage.complete || !mainImage.naturalWidth) return;

    geometry = {
      left: mainImage.offsetLeft,
      top: mainImage.offsetTop,
      width: mainImage.offsetWidth || 1,
      height: mainImage.offsetHeight || 1,
    };
    moveZoom(event);
    wrapper.classList.add("is-zooming");
  }

  frame.addEventListener("pointerenter", startZoom);

  frame.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    // Also starts the zoom again if the mouse was already over the picture
    // when the viewer was closed
    if (geometry) moveZoom(event);
    else startZoom(event);
  });

  frame.addEventListener("pointerleave", () => {
    geometry = null;
    wrapper.classList.remove("is-zooming");
  });

  // Point the zoom at the spot under the mouse
  function moveZoom(event) {
    const box = wrapper.getBoundingClientRect();
    const x = ((event.clientX - box.left - geometry.left) / geometry.width) * 100;
    const y = ((event.clientY - box.top - geometry.top) / geometry.height) * 100;
    mainImage.style.transformOrigin = clamp(x, 0, 100) + "% " + clamp(y, 0, 100) + "%";
  }

  // ============================================
  // 2. FULL-SCREEN VIEWER
  // ============================================
  let viewer = null; // built the first time it is opened
  let stage, viewerImage, countLabel, prevBtn, nextBtn, zoomInBtn, zoomOutBtn, closeBtn;
  let isOpen = false;
  let returnFocusTo = null;
  let previousOverflow = "";

  // The picture's current zoom (scale) and how far it has been dragged (x, y)
  const view = { scale: 1, x: 0, y: 0 };
  // The picture's size on screen at zoom 1 (it is fitted to the screen)
  const fit = { width: 0, height: 0 };

  function buildViewer() {
    viewerImage = make("img", { class: "egotec-viewer-img", alt: "", draggable: "false" });
    stage = make("div", { class: "egotec-viewer-stage" }, viewerImage);

    countLabel = make("span", { class: "egotec-viewer-count", "aria-live": "polite" });
    zoomOutBtn = make("button", { type: "button", class: "egotec-viewer-btn egotec-viewer-zoom", "aria-label": "Zoom out" }, icon("fa-search-minus"));
    zoomInBtn = make("button", { type: "button", class: "egotec-viewer-btn egotec-viewer-zoom", "aria-label": "Zoom in" }, icon("fa-search-plus"));
    closeBtn = make("button", { type: "button", class: "egotec-viewer-btn egotec-viewer-close", "aria-label": "Close picture viewer" }, icon("fa-times"));
    const tools = make("div", { class: "egotec-viewer-tools" }, zoomOutBtn, zoomInBtn, closeBtn);
    const bar = make("div", { class: "egotec-viewer-bar" }, countLabel, tools);

    prevBtn = make("button", { type: "button", class: "egotec-viewer-btn egotec-viewer-nav egotec-viewer-prev", "aria-label": "Previous picture" }, icon("fa-chevron-left"));
    nextBtn = make("button", { type: "button", class: "egotec-viewer-btn egotec-viewer-nav egotec-viewer-next", "aria-label": "Next picture" }, icon("fa-chevron-right"));

    viewer = make(
      "div",
      { class: "egotec-viewer", role: "dialog", "aria-modal": "true", "aria-label": "Product picture viewer" },
      stage,
      bar,
      prevBtn,
      nextBtn
    );
    viewer.hidden = true;
    document.body.appendChild(viewer);

    // Buttons
    closeBtn.addEventListener("click", () => {
      if (Date.now() - touchWokeAt < 600) return; // that touch only brought the button back
      closeViewer();
    });
    zoomInBtn.addEventListener("click", () => zoomFromCentre(view.scale * 1.5));
    zoomOutBtn.addEventListener("click", () => zoomFromCentre(view.scale / 1.5));
    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));

    viewerImage.addEventListener("load", () => {
      fitImage();
      resetView();
      viewerImage.style.visibility = "visible";
    });
    // If a picture can't load, don't leave the viewer blank
    viewerImage.addEventListener("error", () => {
      viewerImage.style.visibility = "visible";
    });

    // Scroll wheel (and laptop pinch) zooms around the pointer
    stage.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        wakeControls();
        scheduleIdle();
        const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
        zoomAt(view.scale * Math.exp(-delta * 0.0025), event.clientX, event.clientY, false);
      },
      { passive: false }
    );

    setupPointers();
  }

  // Size the picture to fill the screen without changing its shape
  function fitImage() {
    const naturalWidth = viewerImage.naturalWidth;
    const naturalHeight = viewerImage.naturalHeight;
    if (!naturalWidth || !naturalHeight) return;

    const ratio = Math.min(stage.clientWidth / naturalWidth, stage.clientHeight / naturalHeight, MAX_UPSCALE);
    fit.width = Math.round(naturalWidth * ratio);
    fit.height = Math.round(naturalHeight * ratio);
    viewerImage.style.width = fit.width + "px";
    viewerImage.style.height = fit.height + "px";
  }

  // Stop the picture being dragged out of sight
  function limitMovement() {
    const maxX = Math.max(0, (fit.width * view.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (fit.height * view.scale - stage.clientHeight) / 2);
    view.x = clamp(view.x, -maxX, maxX);
    view.y = clamp(view.y, -maxY, maxY);
  }

  function draw(animate) {
    viewerImage.style.transition = animate ? "transform 0.2s ease-out" : "none";
    viewerImage.style.transform = "translate(" + view.x + "px, " + view.y + "px) scale(" + view.scale + ")";
    viewer.classList.toggle("is-zoomed", view.scale > 1.001);
    zoomOutBtn.disabled = view.scale <= 1.001;
    zoomInBtn.disabled = view.scale >= VIEWER_MAX_ZOOM - 0.001;
  }

  function resetView() {
    view.scale = 1;
    view.x = 0;
    view.y = 0;
    draw(false);
  }

  // Zoom while keeping the spot under (pointX, pointY) where it is on screen
  function zoomAt(newScale, pointX, pointY, animate) {
    newScale = clamp(newScale, 1, VIEWER_MAX_ZOOM);
    const box = stage.getBoundingClientRect();
    const px = pointX - (box.left + box.width / 2);
    const py = pointY - (box.top + box.height / 2);
    view.x = px - (newScale / view.scale) * (px - view.x);
    view.y = py - (newScale / view.scale) * (py - view.y);
    view.scale = newScale;
    if (newScale <= 1.001) {
      view.scale = 1;
      view.x = 0;
      view.y = 0;
    }
    limitMovement();
    draw(animate);
  }

  function zoomFromCentre(newScale) {
    const box = stage.getBoundingClientRect();
    zoomAt(newScale, box.left + box.width / 2, box.top + box.height / 2, true);
  }

  // Switch to the previous or next picture
  function go(step) {
    const images = getImages();
    if (images.length < 2) return;
    showImage((getIndex() + step + images.length) % images.length);
    syncViewer();
  }

  function syncViewer() {
    const images = getImages();
    const index = getIndex();
    const wanted = images[index] || mainImage.src;
    viewerImage.alt = mainImage.alt || "Product picture";
    if (viewerImage.getAttribute("src") !== wanted) {
      viewerImage.style.visibility = "hidden"; // shown again once it has been sized
      viewerImage.src = wanted;
    }
    const several = images.length > 1;
    countLabel.textContent = several ? index + 1 + " of " + images.length : "";
    countLabel.hidden = !several;
    prevBtn.hidden = !several;
    nextBtn.hidden = !several;
    resetView();
    if (viewerImage.complete && viewerImage.naturalWidth) {
      fitImage();
      viewerImage.style.visibility = "visible";
    }
  }

  // ---------- Close button that comes and goes (phones only) ----------
  // On a phone the Close button shows when the screen is touched and fades away
  // a few seconds after the last touch. On a computer it always stays.
  let idleTimer = null;
  let touchWokeAt = 0; // when a touch last brought the faded Close button back

  function wakeControls() {
    clearTimeout(idleTimer);
    idleTimer = null;
    if (viewer) viewer.classList.remove("is-idle");
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    idleTimer = null;
    if (!mobileQuery.matches) return;
    idleTimer = setTimeout(() => {
      if (isOpen) viewer.classList.add("is-idle");
    }, CONTROLS_HIDE_AFTER);
  }

  // If the screen changes between phone and computer layout while open
  function onLayoutChange() {
    if (!isOpen) return;
    if (mobileQuery.matches) scheduleIdle();
    else wakeControls();
  }
  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", onLayoutChange);
  else if (mobileQuery.addListener) mobileQuery.addListener(onLayoutChange);

  // ---------- Dragging, pinching and tapping ----------
  function setupPointers() {
    const pointers = new Map(); // fingers (or the mouse) currently pressed
    let dragStart = null;
    let pinch = null;
    let moved = false;
    let idleAtPress = false; // was the Close button hidden when this touch began?
    let lastTap = { time: 0, x: 0, y: 0 };

    stage.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      stage.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      moved = false;
      if (pointers.size === 1) idleAtPress = viewer.classList.contains("is-idle");
      wakeControls(); // touching the screen brings the Close button back

      if (pointers.size === 1) {
        dragStart = { x: event.clientX, y: event.clientY, viewX: view.x, viewY: view.y };
        stage.classList.add("is-dragging");
      } else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = {
          distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
          x: (a.x + b.x) / 2,
          y: (a.y + b.y) / 2,
        };
        dragStart = null;
        moved = true;
      }
    });

    stage.addEventListener("pointermove", (event) => {
      // Moving a mouse over the viewer also brings the Close button back
      if (event.pointerType === "mouse" && !pointers.size) {
        wakeControls();
        scheduleIdle();
      }
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size === 2 && pinch) {
        // Two fingers: zoom, and follow the middle point as it moves
        const [a, b] = [...pointers.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const x = (a.x + b.x) / 2;
        const y = (a.y + b.y) / 2;
        zoomAt(view.scale * (distance / pinch.distance), x, y, false);
        if (view.scale > 1) {
          view.x += x - pinch.x;
          view.y += y - pinch.y;
          limitMovement();
          draw(false);
        }
        pinch = { distance, x, y };
        return;
      }

      if (pointers.size === 1 && dragStart) {
        const dx = event.clientX - dragStart.x;
        const dy = event.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 6) moved = true;
        if (view.scale > 1) {
          view.x = dragStart.viewX + dx;
          view.y = dragStart.viewY + dy;
          limitMovement();
          draw(false);
        }
      }
    });

    function endPointer(event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 0) {
        scheduleIdle(); // fingers lifted: start the countdown
        // The phone sends a "click" just after a touch ends, to whatever is under the
        // finger by then. If this touch brought the Close button back, remember that,
        // so the click does not press the button it has just revealed.
        if (idleAtPress && event.pointerType !== "mouse") touchWokeAt = Date.now();
      }

      // One finger lifted after a pinch: carry on dragging with the other
      if (pointers.size === 1) {
        const [rest] = [...pointers.values()];
        dragStart = { x: rest.x, y: rest.y, viewX: view.x, viewY: view.y };
        moved = true;
        return;
      }
      if (pointers.size > 0) return;

      stage.classList.remove("is-dragging");
      const start = dragStart;
      dragStart = null;
      if (!start || event.type === "pointercancel") return;

      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;

      // Swipe sideways (when not zoomed in) to change picture
      if (view.scale === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        go(dx < 0 ? 1 : -1);
        return;
      }
      if (moved) return;

      // A tap or click without dragging
      const box = viewerImage.getBoundingClientRect();
      const onPicture =
        event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;

      if (!onPicture) {
        // On a phone, the first touch after the Close button has faded only
        // brings it back. It must not also close the viewer.
        if (mobileQuery.matches && idleAtPress) return;
        closeViewer(); // tapping the dark area closes the viewer
        return;
      }

      // Double-tap / double-click: zoom in, or back out
      const now = Date.now();
      if (now - lastTap.time < 300 && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 30) {
        zoomAt(view.scale > 1 ? 1 : DOUBLE_TAP_ZOOM, event.clientX, event.clientY, true);
        lastTap.time = 0;
      } else {
        lastTap = { time: now, x: event.clientX, y: event.clientY };
      }
    }

    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
  }

  // ---------- Opening, closing and the keyboard ----------
  function openViewer() {
    if (isOpen) return;
    if (!mainImage.getAttribute("src")) return; // nothing to show yet
    if (!viewer) buildViewer();

    returnFocusTo = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    wrapper.classList.remove("is-zooming");
    geometry = null;

    viewer.hidden = false;
    isOpen = true;
    syncViewer();
    wakeControls();
    scheduleIdle(); // on a phone the Close button shows for a moment, then fades
    closeBtn.focus();
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", onResize);
  }

  function closeViewer() {
    if (!isOpen) return;
    isOpen = false;
    viewer.hidden = true;
    document.body.style.overflow = previousOverflow;
    wakeControls();
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("resize", onResize);
    if (returnFocusTo && returnFocusTo.focus) returnFocusTo.focus();
  }

  function onResize() {
    fitImage();
    limitMovement();
    draw(false);
  }

  function onKey(event) {
    const key = event.key;
    wakeControls(); // any key press brings the Close button back
    scheduleIdle();

    if (key === "Escape") {
      event.preventDefault();
      closeViewer();
    } else if (key === "+" || key === "=") {
      event.preventDefault();
      zoomFromCentre(view.scale * 1.5);
    } else if (key === "-" || key === "_") {
      event.preventDefault();
      zoomFromCentre(view.scale / 1.5);
    } else if (key === "0") {
      event.preventDefault();
      zoomFromCentre(1);
    } else if (key === "ArrowLeft" || key === "ArrowRight") {
      // Zoomed in: move around the picture. Otherwise: change picture.
      event.preventDefault();
      const direction = key === "ArrowLeft" ? 1 : -1;
      if (view.scale > 1) {
        view.x += direction * 60;
        limitMovement();
        draw(true);
      } else {
        go(-direction);
      }
    } else if (key === "ArrowUp" || key === "ArrowDown") {
      if (view.scale > 1) {
        event.preventDefault();
        view.y += (key === "ArrowUp" ? 1 : -1) * 60;
        limitMovement();
        draw(true);
      }
    } else if (key === "Tab") {
      // Keep keyboard focus inside the viewer
      const buttons = [...viewer.querySelectorAll("button")].filter(
        (b) => !b.disabled && !b.hidden && b.getClientRects().length > 0 && getComputedStyle(b).visibility !== "hidden"
      );
      if (!buttons.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && (document.activeElement === first || !viewer.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !viewer.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  // Click the picture, or press Enter / Space on it, to open the viewer
  frame.addEventListener("click", openViewer);
  frame.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      openViewer();
    } else if (event.key === " ") {
      event.preventDefault(); // stops the page scrolling; the viewer opens when the key is released
    }
  });
  frame.addEventListener("keyup", (event) => {
    // Opening on release means the key-up lands here, not on the viewer's Close button
    if (event.key === " ") openViewer();
  });
})();
