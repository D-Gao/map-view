'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useControls, folder, Leva } from 'leva';

interface BookFlipProps {
  images: string[];
}

const BookFlip = ({ images = [] }: BookFlipProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // --- LOGIC CHANGE: Calculate Sheets, not Pages ---
  // If we have 12 images, we need 6 physical sheets.
  const totalImages = images.length;
  // If we have 0 images, default to 5 sheets.
  const sheetCount = totalImages > 0 ? totalImages : 5;

  // --- 1. LEVA Configuration ---
  const {
    pageWidth,
    pageHeight,
    pageSegments,
    pageThickness,
    spineCurve,
    spineOffset,
    autoFit,
    fitPadding,
    camZ,
    camFOV,
    flipRange,
    dragSensitivity,
    scrollDamping,
    bendStrength,
    roughness,
    metalness,
    lightIntensity,
    lightX,
    lightY,
    lightZ,
    ambientIntensity,
    castShadows,
    shadowBias,
    shadowNormalBias,
    shadowRadius,
  } = useControls({
    Geometry: folder({
      pageWidth: { value: 10, min: 5, max: 20, step: 0.1 },
      pageHeight: { value: 14, min: 5, max: 20, step: 0.1 },
      pageSegments: { value: 30, min: 10, max: 60, step: 1 },
      pageThickness: { value: 0.01, min: 0.01, max: 1, step: 0.01 },
      spineCurve: { value: 0.0, min: -2, max: 2, step: 0.01 },
      spineOffset: { value: 0.0, min: 0, max: 1.0, step: 0.01 },
    }),
    Camera: folder({
      autoFit: { value: true, label: 'Auto Fit Width' },
      fitPadding: { value: 1.2, min: 1, max: 3, step: 0.1 },
      camZ: { value: 35, min: 10, max: 100, step: 1, render: (get) => !get('Camera.autoFit') },
      camFOV: { value: 45, min: 20, max: 100, step: 1 },
    }),
    Physics: folder({
      flipRange: { value: 800, min: 400, max: 2000, step: 50 },
      dragSensitivity: { value: 2.5, min: 0.1, max: 10, step: 0.1 },
      scrollDamping: { value: 0.04, min: 0.01, max: 0.5, step: 0.01 },
      bendStrength: { value: 5.5, min: 0, max: 10, step: 0.1 },
    }),
    Material: folder({
      roughness: { value: 0.2, min: 0, max: 1 },
      metalness: { value: 0.0, min: 0, max: 1 },
    }),
    Lighting: folder({
      lightIntensity: { value: 1.0, min: 0, max: 5, step: 0.1 },
      ambientIntensity: { value: 0.4, min: 0, max: 2, step: 0.1 },
      lightX: { value: 50, min: -100, max: 100, step: 1 },
      lightY: { value: 20, min: -100, max: 100, step: 1 },
      lightZ: { value: 10, min: -100, max: 100, step: 1 },
      castShadows: { value: true, label: 'Cast Shadows' },
      shadowBias: { value: -0.0001, min: -0.01, max: 0.01, step: 0.0001 },
      shadowNormalBias: { value: 0.05, min: 0, max: 0.1, step: 0.001 },
      shadowRadius: { value: 4, min: 1, max: 20, step: 1 },
    }),
  });

  const configRef = useRef({
    // ... all config values
    pageWidth,
    pageHeight,
    pageSegments,
    sheetCount,
    pageThickness,
    spineCurve,
    spineOffset,
    autoFit,
    fitPadding,
    camZ,
    camFOV,
    flipRange,
    dragSensitivity,
    scrollDamping,
    bendStrength,
    roughness,
    metalness,
    lightIntensity,
    lightX,
    lightY,
    lightZ,
    ambientIntensity,
    castShadows,
    shadowBias,
    shadowNormalBias,
    shadowRadius,
  });

  // Keep ref synced
  useEffect(() => {
    configRef.current = {
      pageWidth,
      pageHeight,
      pageSegments,
      sheetCount,
      pageThickness,
      spineCurve,
      spineOffset,
      autoFit,
      fitPadding,
      camZ,
      camFOV,
      flipRange,
      dragSensitivity,
      scrollDamping,
      bendStrength,
      roughness,
      metalness,
      lightIntensity,
      lightX,
      lightY,
      lightZ,
      ambientIntensity,
      castShadows,
      shadowBias,
      shadowNormalBias,
      shadowRadius,
    };
  }, [
    pageWidth,
    pageHeight,
    pageSegments,
    sheetCount,
    pageThickness,
    spineCurve,
    spineOffset,
    autoFit,
    fitPadding,
    camZ,
    camFOV,
    flipRange,
    dragSensitivity,
    scrollDamping,
    bendStrength,
    roughness,
    metalness,
    lightIntensity,
    lightX,
    lightY,
    lightZ,
    ambientIntensity,
    castShadows,
    shadowBias,
    shadowNormalBias,
    shadowRadius,
  ]);

  const state = useRef({
    current: 0,
    target: 0,
    isDragging: false,
    startMouse: 0,
    startTarget: 0,
    computedZ: 35,
  });

  // --- LOGIC CHANGE: Track loaded IMAGES (by URL index), not sheets ---
  const loadedRef = useRef<boolean[]>([]);

  const goToPage = (index: number) => {
    // Index here refers to "Sheet Index"
    const targetScroll = index * configRef.current.flipRange;
    state.current.target = targetScroll;
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // ✅ ADD THIS HERE
    // Reset loaded status every time the scene is rebuilt
    loadedRef.current = new Array(totalImages).fill(false);

    // Reset scroll position only if it's a "fresh" load (optional)
    // If you want to keep page position on resize, remove the next two lines:
    state.current.target = 0;
    state.current.current = 0;

    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(configRef.current.camFOV, 1, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, configRef.current.ambientIntensity);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, configRef.current.lightIntensity);
    dirLight.castShadow = configRef.current.castShadows;
    dirLight.shadow.mapSize.width = 4096;
    dirLight.shadow.mapSize.height = 4096;
    const shadowSize = Math.max(pageWidth, pageHeight) * 2;
    dirLight.shadow.camera.left = -shadowSize;
    dirLight.shadow.camera.right = shadowSize;
    dirLight.shadow.camera.top = shadowSize;
    dirLight.shadow.camera.bottom = -shadowSize;
    scene.add(dirLight);

    const pages: {
      mesh: THREE.Mesh;
      originalPositions: Float32Array;
      materials: THREE.MeshStandardMaterial[];
      sheetIndex: number;
    }[] = [];

    const baseGeometry = new THREE.BoxGeometry(
      pageWidth,
      pageHeight,
      pageThickness,
      pageSegments,
      5,
      1
    );
    baseGeometry.translate(pageWidth / 2 - configRef.current.spineOffset, 0, 0);

    const textureLoader = new THREE.TextureLoader();

    // Standard materials
    const whiteMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
    const baseImageMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: configRef.current.roughness,
      metalness: configRef.current.metalness,
    });

    const blackMaterial = new THREE.MeshStandardMaterial({
      color: 0x171717, // Almost black (looks better than 0x000000 with lighting)
      roughness: 0.8,
      metalness: 0.1,
    });

    const matTemplate = [
      whiteMaterial, // Right
      whiteMaterial, // Left
      whiteMaterial, // Top
      whiteMaterial, // Bottom
      baseImageMaterial, // Front Face (Index 4)
      blackMaterial, //  Back Face (Index 5)  - ALWAYS BLACK
    ];

    // --- CREATE SHEETS (Not Images) ---
    // We create 'sheetCount' number of physical meshes
    for (let i = 0; i < sheetCount; i++) {
      const meshMaterials = matTemplate.map((m) => m.clone()) as THREE.MeshStandardMaterial[];
      const mesh = new THREE.Mesh(baseGeometry.clone(), meshMaterials);
      mesh.castShadow = configRef.current.castShadows;
      mesh.receiveShadow = configRef.current.castShadows;
      mesh.position.z = (sheetCount - i) * (pageThickness * 1.2);

      scene.add(mesh);
      const originalPositions = mesh.geometry.attributes.position.array.slice() as Float32Array;

      pages.push({
        mesh,
        originalPositions,
        materials: meshMaterials,
        sheetIndex: i,
      });
    }

    // --- DOUBLE SIDED LOADING UTILITY ---
    // Helper to load specific image index onto specific sheet face
    const loadTextureToSheet = (imageIdx: number, sheetIdx: number, materialIdx: number) => {
      if (imageIdx < 0 || imageIdx >= images.length) return;
      if (loadedRef.current[imageIdx]) return;

      loadedRef.current[imageIdx] = true;
      const url = images[imageIdx];
      if (!url) return;

      textureLoader.load(url, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearMipMapLinearFilter;
        texture.magFilter = THREE.LinearFilter;

        const p = pages[sheetIdx];
        if (p) {
          p.materials[materialIdx].map = texture;
          p.materials[materialIdx].needsUpdate = true;
        }
      });
    };

    const updateLayout = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      const cfg = configRef.current;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (camera.fov !== cfg.camFOV) {
        camera.fov = cfg.camFOV;
        camera.updateProjectionMatrix();
      }

      if (cfg.autoFit) {
        const aspect = camera.aspect;
        const vFov = (cfg.camFOV * Math.PI) / 180;
        const targetWidth = cfg.pageWidth;
        const targetHeight = cfg.pageHeight;
        const distForWidth = targetWidth / (2 * Math.tan(vFov / 2) * aspect);
        const distForHeight = targetHeight / (2 * Math.tan(vFov / 2));
        state.current.computedZ = Math.max(distForWidth, distForHeight);
      } else {
        state.current.computedZ = cfg.camZ;
      }
    };

    const getMaxScroll = () => Math.max(0, (sheetCount - 1) * configRef.current.flipRange);
    const clampTarget = () => {
      state.current.target = Math.max(0, Math.min(state.current.target, getMaxScroll()));
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      state.current.target += e.deltaY;
      clampTarget();
    };
    const onDown = (clientX: number) => {
      state.current.isDragging = true;
      state.current.startMouse = clientX;
      state.current.startTarget = state.current.target;
      document.body.style.cursor = 'grabbing';
    };
    const onMove = (clientX: number) => {
      if (!state.current.isDragging) return;
      const delta = clientX - state.current.startMouse;
      state.current.target = state.current.startTarget - delta * configRef.current.dragSensitivity;
      clampTarget();
    };
    const onUp = () => {
      state.current.isDragging = false;
      document.body.style.cursor = 'grab';
    };

    mount.addEventListener('wheel', onWheel, { passive: false });
    mount.addEventListener('mousedown', (e) => onDown(e.clientX));
    window.addEventListener('mousemove', (e) => onMove(e.clientX));
    window.addEventListener('mouseup', onUp);
    mount.addEventListener('touchstart', (e) => onDown(e.touches[0].clientX), { passive: false });
    window.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX), { passive: false });
    window.addEventListener('touchend', onUp);
    window.addEventListener('resize', updateLayout);

    updateLayout();

    let reqId: number;
    const animate = () => {
      const cfg = configRef.current;

      state.current.current += (state.current.target - state.current.current) * cfg.scrollDamping;

      // --- NEW LAZY LOAD LOGIC ---
      // 1. Which PHYSICAL SHEET is currently active?
      const approximateSheetIndex = Math.floor(state.current.current / cfg.flipRange);

      // 2. Preload range (current sheet + next 2 sheets)
      const preloadSheets = 2;
      const startSheet = Math.max(0, approximateSheetIndex);
      const endSheet = Math.min(sheetCount, approximateSheetIndex + preloadSheets);

      for (let i = startSheet; i < endSheet; i++) {
        // Calculate Image Indices for this sheet
        // Front is (i * 2), Back is (i * 2) + 1
        /* const frontImgIdx = i * 2;
        const backImgIdx = i * 2 + 1; */

        // Load Front (Material 4)
        if (!loadedRef.current[i]) {
          loadTextureToSheet(i, i, 4);
        }
      }

      // Camera
      const firstPageProgress = Math.min(1, Math.max(0, state.current.current / cfg.flipRange));
      const lastPageStartIndex = (sheetCount - 1) * cfg.flipRange;
      const lastPageProgress = Math.min(
        1,
        Math.max(0, (state.current.current - lastPageStartIndex) / cfg.flipRange)
      );

      const frontOffset = (1 - firstPageProgress) * (pageWidth / 2);
      const backOffset = lastPageProgress * (pageWidth / 2);
      const cameraTargetX = frontOffset - backOffset;

      // 1. Calculate the center of the RIGHT page.
      // Since the spine is at 0, and the page extends to +pageWidth,
      // the center is simply half the width.
      const meshCenter = pageWidth / 2 - configRef.current.spineOffset;

      // 2. Lock camera X to the right page center
      // We ignore 'firstPageProgress' or 'lastPageProgress' shifting logic
      camera.position.x = meshCenter;
      // 3. Make the camera look directly at the center of that page
      camera.lookAt(meshCenter, 0, 0);

      // 4. Apply the Z zoom calculated in updateLayout
      camera.position.z = state.current.computedZ;

      /*  camera.position.x = cameraTargetX;
      camera.lookAt(cameraTargetX, 0, 0);
      camera.position.z = state.current.computedZ; */

      dirLight.intensity = cfg.lightIntensity;
      dirLight.position.set(cfg.lightX, cfg.lightY, cfg.lightZ);
      ambientLight.intensity = cfg.ambientIntensity;
      if (dirLight.castShadow !== cfg.castShadows) dirLight.castShadow = cfg.castShadows;

      const activeIndex = Math.floor(state.current.current / configRef.current.flipRange);

      pages.forEach((p, i) => {
        if (i === activeIndex || i === activeIndex + 1) {
          p.mesh.visible = true;
        } else {
          p.mesh.visible = false;
          // Skip calculation for hidden pages to save performance!
          return;
        }
        const { mesh, originalPositions, materials: pageMats } = p;

        pageMats[4].roughness = cfg.roughness;
        pageMats[4].metalness = cfg.metalness;
        pageMats[5].roughness = cfg.roughness;
        pageMats[5].metalness = cfg.metalness;

        if (p.mesh.castShadow !== cfg.castShadows) {
          p.mesh.castShadow = cfg.castShadows;
          p.mesh.receiveShadow = cfg.castShadows;
        }

        const RANGE = cfg.flipRange;
        let progress = (state.current.current - i * RANGE) / RANGE;
        progress = Math.max(0, Math.min(1, progress));
        const targetRot = -Math.PI * progress;

        mesh.rotation.y = targetRot;

        // When the page crosses 90 degrees (progress > 0.5),
        // we slide it to the left to create a gap.
        if (progress > 0.5) {
          // Calculate how "done" the flip is (from 0.0 to 1.0)
          const separationProgress = (progress - 0.5) * 2;

          // Move it left by 1.5 units (You can increase this number to move it further)
          // This pushes the left page away from the center
          p.mesh.position.x = -separationProgress * 1.5;
        } else {
          // Before 90 degrees, keep it attached to the center
          p.mesh.position.x = 0;
        }

        const bend = Math.sin(progress * Math.PI) * cfg.bendStrength;
        const positions = mesh.geometry.attributes.position.array as Float32Array;
        const spOffset = cfg.spineOffset;

        for (let k = 0; k < positions.length; k += 3) {
          const x = originalPositions[k];
          const z = originalPositions[k + 2];
          const dist = (x + spOffset) / (pageWidth + spOffset);
          const flipBending = dist * dist * bend;
          const spineBending = dist * Math.pow(1 - dist, 4) * 30 * 0 * Math.cos(targetRot);
          positions[k + 2] = z + flipBending + spineBending;
        }
        mesh.geometry.attributes.position.needsUpdate = true;
        mesh.geometry.computeVertexNormals();

        const gap = pageThickness * 1.2;
        if (progress > 0.5) mesh.position.z = i * gap;
        else mesh.position.z = (sheetCount - i) * gap;
      });

      renderer.render(scene, camera);
      reqId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', updateLayout);
      mount.removeEventListener('wheel', onWheel);
      mount.removeEventListener('mousedown', (e) => onDown(e.clientX));
      window.removeEventListener('mousemove', (e) => onMove(e.clientX));
      window.removeEventListener('mouseup', onUp);
      mount.removeEventListener('touchstart', (e) => onDown(e.touches[0].clientX));
      window.removeEventListener('touchmove', (e) => onMove(e.touches[0].clientX));
      window.removeEventListener('touchend', onUp);
      cancelAnimationFrame(reqId);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose();
      pages.forEach((p) => {
        p.mesh.geometry.dispose();
        p.materials.forEach((m) => m.dispose());
      });
    };
  }, [
    images,
    sheetCount, // Changed dependency
    totalImages,
    pageWidth,
    pageHeight,
    pageSegments,
    pageThickness,
    spineCurve,
    spineOffset,
    autoFit,
    fitPadding,
    camZ,
    camFOV,
  ]);

  return (
    <div ref={mountRef} className="w-full h-full overflow-hidden cursor-grab select-none relative ">
      <Leva hidden={true} />
    </div>
  );
};

export default BookFlip;
