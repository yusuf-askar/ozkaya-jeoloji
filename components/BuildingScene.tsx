"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Raw Three.js (NO react-three-fiber) port of the working index.html building
 * animation. The scroll-assembly logic is identical to index.html — only the
 * canvas sizing (window -> this fixed 55vw canvas) and the standalone HUD
 * (-> onReady callback) differ.
 */
export default function BuildingScene({ onReady }: { onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // keep latest onReady without re-running the effect (mount once)
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const BG = 0xf0f4ff;

    /* ---------- Renderer / scene / camera ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 8000);

    // Size renderer + camera to THIS canvas (55vw x 100vh), not the window.
    const sizeTo = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    sizeTo();

    /* ---------- Lighting: bright daylight ---------- */
    scene.add(new THREE.AmbientLight(0xc8d8f0, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 2.0);
    sun.position.set(-8, 12, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    scene.add(sun.target);

    /* ---------- Deterministic RNG (stable scatter) ---------- */
    let _s = 20260622;
    const rng = () => (_s = (_s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const rand = (a: number, b: number) => a + (b - a) * rng();

    /* ---------- State filled in once the model loads ---------- */
    const pieces: any[] = []; // { mesh, homePos, homeQuat, scatterPos, scatterQuat, order, t }
    let ready = false;
    const tmpQ = new THREE.Quaternion();

    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const SPAN = 0.6; // stagger overlap window
    let progress = 0,
      targetProgress = 0;

    let model: THREE.Object3D | null = null;
    let rafId = 0;
    let disposed = false;

    /* ---------- Load the GLTF model ---------- */
    const loader = new GLTFLoader();
    loader.load(
      "/models/scene.gltf",
      (gltf) => {
        if (disposed) return;
        console.log("loaded", gltf);
        model = gltf.scene;
        scene.add(model);

        // Frame the assembled model BEFORE scattering
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const dist =
          (maxDim / (2 * Math.tan((45 * Math.PI) / 180 / 2))) * 1.6;
        camera.position.set(
          center.x + dist * 0.85,
          center.y + dist * 0.55,
          center.z + dist * 0.95
        );
        camera.lookAt(center);
        camera.far = dist + 6000;
        camera.updateProjectionMatrix();

        // daylight key upper-left + fitted shadow camera
        sun.position.set(
          center.x - maxDim * 1.2,
          center.y + maxDim * 1.6,
          center.z + maxDim * 0.9
        );
        sun.target.position.copy(center);
        sun.target.updateMatrixWorld();
        const sc = sun.shadow.camera as THREE.OrthographicCamera;
        sc.left = -maxDim;
        sc.right = maxDim;
        sc.top = maxDim;
        sc.bottom = -maxDim;
        sc.near = 0.1;
        sc.far = maxDim * 6;
        sc.updateProjectionMatrix();

        // Traverse every mesh: save home transform, then scatter far out
        let i = 0;
        model.traverse((o: any) => {
          if (!o.isMesh) return;
          o.castShadow = o.receiveShadow = true;

          const homePos = o.position.clone();
          const homeQuat = o.quaternion.clone();

          // random point on a shell of radius 800+ (well beyond the model)
          const r = rand(800, 1600);
          const th = rand(0, Math.PI * 2);
          const ph = Math.acos(rand(-1, 1));
          const scatterPos = new THREE.Vector3(
            r * Math.sin(ph) * Math.cos(th),
            r * Math.sin(ph) * Math.sin(th),
            r * Math.cos(ph)
          );
          const scatterQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(
              rand(-Math.PI, Math.PI),
              rand(-Math.PI, Math.PI),
              rand(-Math.PI, Math.PI)
            )
          );

          o.position.copy(scatterPos);
          o.quaternion.copy(scatterQuat);

          pieces.push({
            mesh: o,
            homePos,
            homeQuat,
            scatterPos,
            scatterQuat,
            order: i++,
          });
        });

        // assemble in traversal order, each slightly after the previous
        const N = pieces.length;
        pieces.forEach((p) => {
          p.t = N > 1 ? p.order / (N - 1) : 0;
        });

        ready = true;
        readScroll();
        onReadyRef.current?.();
      },
      (progress) => {
        console.log("progress", progress);
      },
      (error) => {
        console.error("ERROR:", error);
        // release the loading lock even on error
        onReadyRef.current?.();
      }
    );

    /* ---------- Scroll -> eased, staggered assembly ---------- */
    function readScroll() {
      const max = document.body.scrollHeight - window.innerHeight;
      targetProgress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    }
    window.addEventListener("scroll", readScroll, { passive: true });
    readScroll();

    function tick() {
      rafId = requestAnimationFrame(tick);
      progress += (targetProgress - progress) * 0.07; // damped -> smooth

      if (ready) {
        for (const p of pieces) {
          let lt = (progress - p.t * SPAN) / (1 - SPAN); // staggered local time
          lt = easeInOut(Math.min(1, Math.max(0, lt)));
          p.mesh.position.lerpVectors(p.scatterPos, p.homePos, lt);
          // slerp from a random orientation -> home = slight rotation in flight
          tmpQ.slerpQuaternions(p.scatterQuat, p.homeQuat, lt);
          p.mesh.quaternion.copy(tmpQ);
        }
      }

      renderer.render(scene, camera);
    }
    tick();

    const onResize = () => {
      sizeTo();
      readScroll();
    };
    window.addEventListener("resize", onResize);

    /* ---------- Cleanup ---------- */
    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", onResize);

      if (model) {
        model.traverse((o: any) => {
          if (o.isMesh) {
            o.geometry?.dispose();
            const m = o.material;
            Array.isArray(m)
              ? m.forEach((x: any) => x.dispose())
              : m?.dispose();
          }
        });
        scene.remove(model);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
