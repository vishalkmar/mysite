import React, { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import * as THREE from "three";

const InfiniteZoomGallery = ({ isDarkMode, active = true }) => {
  // ✅ Pinned scroll refs (component stays fixed, only gallery moves)
  const virtualScrollRef = useRef(0); // pinned mode scroll value
  const baseOffsetRef = useRef(0); // unpin ke baad continuity
  const isPinnedRef = useRef(false); // pinned state
  const pinYRef = useRef(0); // scrollY at pin moment
  const PIN_DISTANCE = 2500; // ✅ kitna "gallery scroll" ke baad unpin ho (adjust)

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);

  // Store refs for cleanup and animation
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const segmentsRef = useRef([]);
  const scrollPosRef = useRef(0);
  const activeRef = useRef(active);
  const playbackRef = useRef(null);
  const texturesRef = useRef(new Map());
  const disposedRef = useRef(false);
  useEffect(() => {
    activeRef.current = active;
    playbackRef.current?.();
  }, [active]);

  // --- CONFIGURATION ---
  const TUNNEL_WIDTH = 24;
  const TUNNEL_HEIGHT = 16;
  const SEGMENT_DEPTH = 6;
  const NUM_SEGMENTS = 14;

  // Grid Divisions
  const FLOOR_COLS = 6;
  const WALL_ROWS = 4;

  // Derived dimensions
  const COL_WIDTH = TUNNEL_WIDTH / FLOOR_COLS;
  const ROW_HEIGHT = TUNNEL_HEIGHT / WALL_ROWS;

  // Our own work (homepage screenshots, 720px versions)
  const imageUrls = [
    "/projects/xclusive-oman-720.webp",
    "/projects/shri-yamuna-infra-720.webp",
    "/projects/devshay-healthcare-720.webp",
    "/projects/callingkaro-720.webp",
    "/projects/holidays-seychelles-720.webp",
    "/projects/reconnct-720.webp",
    "/projects/cyphermind-ai-720.webp",
    "/projects/talklink-720.webp",
    "/projects/global-india-720.webp",
  ];
  // Cycle through the projects so every one keeps showing up
  const imgCursorRef = useRef(0);

  // Helper: Populate images in a segment
  const populateImages = (group, w, h, d) => {
    const textureLoader = new THREE.TextureLoader();
    const cellMargin = 0.4;

    const addImg = (pos, rot, wd, ht) => {
      const url = imageUrls[imgCursorRef.current++ % imageUrls.length];
      const planeW = wd - cellMargin;
      const planeH = ht - cellMargin;
      const geom = new THREE.PlaneGeometry(planeW, planeH);
      const mat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });

      if (!texturesRef.current.has(url)) {
        const entry = {};
        entry.ready = new Promise(resolve => {
          entry.texture = textureLoader.load(url, tex => resolve(tex), undefined, () => resolve(null));
        });
        texturesRef.current.set(url, entry);
      }
      texturesRef.current.get(url).ready.then((tex) => {
        if (!tex || disposedRef.current || mat.userData.disposed) return;
        // Cover-fit: crop the screenshot to the slab's aspect instead of stretching it.
        // The clone shares the image source, so the GPU uploads it only once.
        const map = tex.clone();
        map.colorSpace = THREE.SRGBColorSpace;
        map.minFilter = THREE.LinearFilter;
        const imgAspect = tex.image.width / tex.image.height;
        const planeAspect = planeW / planeH;
        if (imgAspect > planeAspect) {
          map.repeat.set(planeAspect / imgAspect, 1);
          map.offset.set((1 - map.repeat.x) / 2, 0);
        } else {
          // keep the top of the page (hero/nav) rather than the middle
          map.repeat.set(1, imgAspect / planeAspect);
          map.offset.set(0, 1 - map.repeat.y);
        }
        mat.map = map;
        mat.needsUpdate = true;
        gsap.to(mat, { opacity: 0.85, duration: 1 });
      });

      const m = new THREE.Mesh(geom, mat);
      m.position.copy(pos);
      m.rotation.copy(rot);
      m.name = "slab_image";
      group.add(m);
    };

    // Floor & ceiling slabs span two columns so landscape screenshots read well
    // Floor
    let lastFloorIdx = -999;
    for (let i = 0; i < FLOOR_COLS - 1; i++) {
      if (i > lastFloorIdx + 2) {
        if (Math.random() > 0.8) {
          addImg(
            new THREE.Vector3(-w + i * COL_WIDTH + COL_WIDTH, -h, -d / 2),
            new THREE.Euler(-Math.PI / 2, 0, 0),
            COL_WIDTH * 2,
            d
          );
          lastFloorIdx = i;
        }
      }
    }

    // Ceiling
    let lastCeilIdx = -999;
    for (let i = 0; i < FLOOR_COLS - 1; i++) {
      if (i > lastCeilIdx + 2) {
        if (Math.random() > 0.88) {
          addImg(
            new THREE.Vector3(-w + i * COL_WIDTH + COL_WIDTH, h, -d / 2),
            new THREE.Euler(Math.PI / 2, 0, 0),
            COL_WIDTH * 2,
            d
          );
          lastCeilIdx = i;
        }
      }
    }

    // Left Wall
    let lastLeftIdx = -999;
    for (let i = 0; i < WALL_ROWS; i++) {
      if (i > lastLeftIdx + 1) {
        if (Math.random() > 0.8) {
          addImg(
            new THREE.Vector3(-w, -h + i * ROW_HEIGHT + ROW_HEIGHT / 2, -d / 2),
            new THREE.Euler(0, Math.PI / 2, 0),
            d,
            ROW_HEIGHT
          );
          lastLeftIdx = i;
        }
      }
    }

    // Right Wall
    let lastRightIdx = -999;
    for (let i = 0; i < WALL_ROWS; i++) {
      if (i > lastRightIdx + 1) {
        if (Math.random() > 0.8) {
          addImg(
            new THREE.Vector3(w, -h + i * ROW_HEIGHT + ROW_HEIGHT / 2, -d / 2),
            new THREE.Euler(0, -Math.PI / 2, 0),
            d,
            ROW_HEIGHT
          );
          lastRightIdx = i;
        }
      }
    }
  };

  // Helper: Create a segment with grid lines and filled cells
  const createSegment = (zPos) => {
    const group = new THREE.Group();
    group.position.z = zPos;

    const w = TUNNEL_WIDTH / 2;
    const h = TUNNEL_HEIGHT / 2;
    const d = SEGMENT_DEPTH;

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xb0b0b0,
      transparent: true,
      opacity: 0.5,
    });

    const lineGeo = new THREE.BufferGeometry();
    const vertices = [];

    // Floor & Ceiling (varying X)
    for (let i = 0; i <= FLOOR_COLS; i++) {
      const x = -w + i * COL_WIDTH;
      vertices.push(x, -h, 0, x, -h, -d);
      vertices.push(x, h, 0, x, h, -d);
    }

    // Walls (varying Y)
    for (let i = 1; i < WALL_ROWS; i++) {
      const y = -h + i * ROW_HEIGHT;
      vertices.push(-w, y, 0, -w, y, -d);
      vertices.push(w, y, 0, w, y, -d);
    }

    // Ring at z=0
    vertices.push(-w, -h, 0, w, -h, 0);
    vertices.push(-w, h, 0, w, h, 0);
    vertices.push(-w, -h, 0, -w, h, 0);
    vertices.push(w, -h, 0, w, h, 0);

    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    const lines = new THREE.LineSegments(lineGeo, lineMaterial);
    group.add(lines);

    populateImages(group, w, h, d);

    return group;
  };

  // Helper: NexaTech banner that closes off the far end of the tunnel
  const END_DIST = 60; // how far ahead of the camera the banner sits
  const createEndBanner = () => {
    const W = 1536;
    const H = 1024; // same 3:2 ratio as the tunnel cross-section
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const logo = new Image();
    logo.src = "/projects/nexa-mark.png";

    const draw = () => {
      const font = getComputedStyle(document.body).fontFamily || "sans-serif";
      ctx.clearRect(0, 0, W, H);

      const bg = ctx.createRadialGradient(W / 2, H * 0.45, 40, W / 2, H / 2, W * 0.65);
      bg.addColorStop(0, "#0f3266");
      bg.addColorStop(0.55, "#07142b");
      bg.addColorStop(1, "#030814");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "rgba(130,190,255,0.12)";
      for (let x = 24; x < W; x += 48) for (let y = 24; y < H; y += 48) ctx.fillRect(x, y, 3, 3);

      ctx.strokeStyle = "rgba(54,139,255,0.55)";
      ctx.lineWidth = 4;
      ctx.strokeRect(18, 18, W - 36, H - 36);

      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      // logo badge
      const s = 170;
      const lx = W / 2 - s / 2;
      const ly = 120;
      ctx.save();
      ctx.shadowColor = "rgba(54,139,255,0.6)";
      ctx.shadowBlur = 50;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(lx, ly, s, s, 42);
      ctx.fill();
      ctx.restore();
      if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, lx + 14, ly + 14, s - 28, s - 28);

      ctx.fillStyle = "#f4f6fa";
      ctx.font = `700 168px ${font}`;
      ctx.letterSpacing = "-6px";
      ctx.fillText("NEXATECH", W / 2, 470);

      ctx.fillStyle = "#82d8ff";
      ctx.font = `600 40px ${font}`;
      ctx.letterSpacing = "20px";
      ctx.fillText("INNOVATION", W / 2 + 10, 540);

      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fillRect(W / 2 - 120, 590, 240, 3);

      ctx.fillStyle = "#d6e2f0";
      ctx.font = `500 64px ${font}`;
      ctx.letterSpacing = "-1px";
      ctx.fillText("Your project could be next.", W / 2, 700);

      // CTA pill
      const label = "Let's build it together  →";
      ctx.font = `600 40px ${font}`;
      ctx.letterSpacing = "0px";
      const pw = ctx.measureText(label).width + 110;
      ctx.save();
      ctx.shadowColor = "rgba(54,139,255,0.7)";
      ctx.shadowBlur = 40;
      ctx.fillStyle = "#368bff";
      ctx.beginPath();
      ctx.roundRect(W / 2 - pw / 2, 768, pw, 92, 46);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(label, W / 2, 828);

      ctx.fillStyle = "#6f82a3";
      ctx.font = `500 28px ${font}`;
      ctx.letterSpacing = "8px";
      ctx.fillText("WEBSITES · APPS · BRANDS · GROWTH", W / 2, 950);

      texture.needsUpdate = true;
    };

    draw();
    logo.onload = () => { if (!disposedRef.current) draw(); };
    document.fonts?.ready.then(() => { if (!disposedRef.current) draw(); });

    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(TUNNEL_WIDTH, TUNNEL_HEIGHT),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    mesh.position.z = -END_DIST;
    return mesh;
  };

  // --- INITIAL SETUP ---
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    disposedRef.current = false;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    camera.position.set(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    rendererRef.current = renderer;

    // ✅ PIN helpers
    let completedPin = false;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const MIN_PIN_MS = 1500; // the gallery holds the page at least this long
    const MAX_STEP = 120; // cap per wheel/touch event so a fast flick can't skip the tunnel
    let pinnedAt = 0;
    const canLeaveForward = () =>
      virtualScrollRef.current >= PIN_DISTANCE && performance.now() - pinnedAt >= MIN_PIN_MS;
    const lockPage = (snapTop = window.scrollY) => {
      if (isPinnedRef.current) return;
      isPinnedRef.current = true;
      pinnedAt = performance.now();
      pinYRef.current = snapTop;
      window.scrollTo({ top: snapTop, behavior: "instant" });

      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      attachPinListeners();

      // start driving gallery
      scrollPosRef.current = baseOffsetRef.current + virtualScrollRef.current;
    };

    const unlockPage = () => {
      if (!isPinnedRef.current) return;
      isPinnedRef.current = false;

      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      detachPinListeners();

      // continuity: virtual added into base
      baseOffsetRef.current = baseOffsetRef.current + virtualScrollRef.current;
      virtualScrollRef.current = 0;

      scrollPosRef.current = baseOffsetRef.current + window.scrollY;
    };

    // ✅ Wheel/touch when pinned: page doesn't move, only gallery moves
    const onWheel = (e) => {
      if (!isPinnedRef.current) return;
      e.preventDefault();

      if (e.deltaY < 0 && virtualScrollRef.current <= 0) {
        completedPin = true;
        unlockPage();
        window.scrollTo({ top: pinYRef.current - 1, behavior: "instant" });
        return;
      }
      // deltaMode 1 = lines (some mice/Firefox): convert to pixels
      const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      virtualScrollRef.current += Math.max(-MAX_STEP, Math.min(MAX_STEP, delta));
      if (virtualScrollRef.current < 0) virtualScrollRef.current = 0;
      virtualScrollRef.current = Math.min(virtualScrollRef.current, PIN_DISTANCE);

      scrollPosRef.current = baseOffsetRef.current + virtualScrollRef.current;

      // ✅ unpin after enough gallery scroll (and a minimum hold time)
      if (canLeaveForward()) {
        completedPin = true;
        unlockPage();
        window.scrollTo({ top: pinYRef.current + 1, behavior: "instant" });
      }
    };

    let touchStartY = null;
    const onTouchStart = (e) => {
      if (!isPinnedRef.current) return;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!isPinnedRef.current) return;
      e.preventDefault();

      const y = e.touches[0].clientY;
      // pin can start mid-gesture: take the first move as the reference point
      if (touchStartY === null) { touchStartY = y; return; }
      const delta = touchStartY - y;
      touchStartY = y;

      if (delta < 0 && virtualScrollRef.current <= 0) {
        completedPin = true;
        unlockPage();
        window.scrollTo({ top: pinYRef.current - 1, behavior: "instant" });
        return;
      }
      virtualScrollRef.current += Math.max(-MAX_STEP, Math.min(MAX_STEP, delta * 1.6));
      if (virtualScrollRef.current < 0) virtualScrollRef.current = 0;
      virtualScrollRef.current = Math.min(virtualScrollRef.current, PIN_DISTANCE);

      scrollPosRef.current = baseOffsetRef.current + virtualScrollRef.current;

      if (canLeaveForward()) {
        completedPin = true;
        unlockPage();
        window.scrollTo({ top: pinYRef.current + 1, behavior: "instant" });
      }
    };

    // Non-passive wheel/touch listeners make the browser wait for JS on every scroll of the
    // whole page. Only attach them while the gallery is actually pinned.
    function attachPinListeners() {
      touchStartY = null;
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
    }
    function detachPinListeners() {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    }

    // ✅ Pin when the section's top crosses the top of the viewport while scrolling down.
    // The section is only about one screen tall, so a fast scroll can jump straight past
    // it: detect the crossing (not an exact position) and snap back to the section top.
    let lastTop = null;
    const checkPin = () => {
      if (!containerRef.current) return;

      // pinned mode: keep page fixed at pinY
      if (isPinnedRef.current) {
        window.scrollTo({ top: pinYRef.current, behavior: "instant" });
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const prevTop = lastTop;
      lastTop = rect.top;

      if (rect.top > 0) completedPin = false;
      const crossedDown =
        prevTop !== null && prevTop > 0 && rect.top <= 0 &&
        rect.top > -3 * window.innerHeight; // ignore long jumps (anchor links etc.)
      if (crossedDown && !completedPin) {
        lockPage(rect.top + window.scrollY);
        lastTop = 0;
      }
    };

    window.addEventListener("scroll", checkPin, { passive: true });

    // Generate segments
    const segments = [];
    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const z = -i * SEGMENT_DEPTH;
      const segment = createSegment(z);
      scene.add(segment);
      segments.push(segment);
    }
    segmentsRef.current = segments;

    const endBanner = createEndBanner();
    scene.add(endBanner);

    // Animation Loop
    let frameId;
    const animate = () => {
      if (!activeRef.current) { frameId = null; return; }
      frameId = requestAnimationFrame(animate);
      if (!cameraRef.current || !sceneRef.current || !rendererRef.current)
        return;

      const targetZ = -scrollPosRef.current * 0.05;
      const currentZ = cameraRef.current.position.z;
      cameraRef.current.position.z += (targetZ - currentZ) * 0.1;

      const tunnelLength = NUM_SEGMENTS * SEGMENT_DEPTH;
      const camZ = cameraRef.current.position.z;
      endBanner.position.z = camZ - END_DIST;

      segmentsRef.current.forEach((segment) => {
        // forward recycle
        if (segment.position.z > camZ + SEGMENT_DEPTH) {
          let minZ = 0;
          segmentsRef.current.forEach(
            (s) => (minZ = Math.min(minZ, s.position.z))
          );
          segment.position.z = minZ - SEGMENT_DEPTH;

          const toRemove = [];
          segment.traverse((c) => {
            if (c.name === "slab_image") toRemove.push(c);
          });
          toRemove.forEach((c) => {
            segment.remove(c);
            if (c instanceof THREE.Mesh) {
              c.geometry.dispose();
              if (c.material) { c.material.userData.disposed = true; gsap.killTweensOf(c.material); }
              if (c.material) { c.material.map?.dispose(); c.material.dispose(); }
            }
          });

          const w = TUNNEL_WIDTH / 2;
          const h = TUNNEL_HEIGHT / 2;
          const d = SEGMENT_DEPTH;
          populateImages(segment, w, h, d);
        }

        // backward recycle
        if (segment.position.z < camZ - tunnelLength - SEGMENT_DEPTH) {
          let maxZ = -999999;
          segmentsRef.current.forEach(
            (s) => (maxZ = Math.max(maxZ, s.position.z))
          );
          segment.position.z = maxZ + SEGMENT_DEPTH;

          const toRemove = [];
          segment.traverse((c) => {
            if (c.name === "slab_image") toRemove.push(c);
          });
          toRemove.forEach((c) => {
            segment.remove(c);
            if (c instanceof THREE.Mesh) {
              c.geometry.dispose();
              if (c.material) { c.material.userData.disposed = true; gsap.killTweensOf(c.material); }
              if (c.material) { c.material.map?.dispose(); c.material.dispose(); }
            }
          });

          const w = TUNNEL_WIDTH / 2;
          const h = TUNNEL_HEIGHT / 2;
          const d = SEGMENT_DEPTH;
          populateImages(segment, w, h, d);
        }
      });

      rendererRef.current.render(sceneRef.current, cameraRef.current);
    };
    playbackRef.current = () => {
      cancelAnimationFrame(frameId);
      frameId = null;
      if (activeRef.current) animate();
    };
    playbackRef.current();

    // ✅ Normal scroll sync (when not pinned)
    const onScroll = () => {
      if (!isPinnedRef.current) {
        scrollPosRef.current = baseOffsetRef.current + window.scrollY;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", checkPin);
      window.removeEventListener("resize", handleResize);

      detachPinListeners();

      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;

      cancelAnimationFrame(frameId);
      playbackRef.current = null;
      disposedRef.current = true;
      scene.traverse(object => {
        object.geometry?.dispose();
        if (object.material) {
          object.material.userData.disposed = true;
          gsap.killTweensOf(object.material);
          object.material.map?.dispose();
          object.material.dispose();
        }
      });
      texturesRef.current.forEach(entry => entry.texture.dispose());
      texturesRef.current.clear();
      renderer.dispose();
    };
  }, []); // Run once on mount

  // --- THEME UPDATE EFFECT ---
  useEffect(() => {
    if (!sceneRef.current) return;

    const bgHex = isDarkMode ? 0x020617 : 0x020617;
    const fogHex = isDarkMode ? 0x020617 : 0x020617;

    const lineHex = isDarkMode ? 0x555555 : 0xb0b0b0;
    const lineOp = isDarkMode ? 0.35 : 0.5;

    sceneRef.current.background = new THREE.Color(bgHex);
    if (sceneRef.current.fog) {
      sceneRef.current.fog.color.setHex(fogHex);
    }

    segmentsRef.current.forEach((segment) => {
      segment.children.forEach((child) => {
        if (child instanceof THREE.LineSegments) {
          const mat = child.material;
          mat.color.setHex(lineHex);
          mat.opacity = lineOp;
          mat.needsUpdate = true;
        }
      });
    });
  }, [isDarkMode]);

  // Text Entrance Animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.5,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[10000vh] transition-colors duration-700`}
      style={{
        background: 'var(--site-bg)'
      }}
    >
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"></div>
    </div>
  );
};

export default InfiniteZoomGallery;
