import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import "aframe";
import "../face-target/aframe.js";
import { MindARThree } from "../face-target/three";
import { DEFAULT_FIT, GLASSES_STYLES as GLASSES_LIST } from "../glassesConfig";

const CameraTryOn = ({ selectedGlasses, cameraBrightness = 1 }) => {
    const containerRef  = useRef(null);
    const mindarRef     = useRef(null);
    const modelsRef     = useRef({});
    const activeIdRef   = useRef(null);

    const [cameraReady,  setCameraReady]  = useState(false);
    const [faceDetected, setFaceDetected] = useState(false);
    const [loadedCount,  setLoadedCount]  = useState(0);
    const [failedCount,  setFailedCount]  = useState(0);

    const total = GLASSES_LIST.length;

    const modelStatus = (() => {
        const done = loadedCount + failedCount;
        if (done < total) return `Loading models… ${done}/${total}`;
        if (failedCount > 0) return `${loadedCount}/${total} ready`;
        return "All styles ready";
    })();

    const allLoaded = loadedCount + failedCount >= total;

    useEffect(() => {
        let mounted = true;

        const boot = async () => {
            if (!containerRef.current) return;
            try {
                const mindarThree = new MindARThree({
                    container: containerRef.current,
                    uiLoading: "no",
                    uiScanning: "no",
                    uiError:    "no",
                });

                mindarRef.current = mindarThree;
                const { renderer, scene, camera } = mindarThree;
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

                const lightA = new THREE.HemisphereLight(0xffffff, 0x444444, 1.15);
                const lightB = new THREE.DirectionalLight(0xffffff, 0.7);
                lightB.position.set(0.2, 1, 1);
                scene.add(lightA, lightB);

                const anchor = mindarThree.addAnchor(168);
                const loader  = new GLTFLoader();

                GLASSES_LIST.forEach(({ id, modelUrl }) => {
                    loader.load(
                        modelUrl,
                        (gltf) => {
                            if (!mounted) return;
                            const root = gltf.scene;
                            root.visible = false;

                            const box    = new THREE.Box3().setFromObject(root);
                            const size   = new THREE.Vector3();
                            const center = new THREE.Vector3();
                            box.getSize(size);
                            box.getCenter(center);
                            const width     = Math.max(size.x, 0.0001);
                            const baseScale = 1.1 / width;
                            root.position.sub(center);
                            root.scale.setScalar(baseScale);
                            root.userData.baseScale = baseScale;
                            root.rotation.order = "YXZ";

                            root.traverse((obj) => {
                                if (obj.isMesh && obj.material) {
                                    obj.material.side = THREE.DoubleSide;
                                    obj.material.needsUpdate = true;
                                }
                            });

                            anchor.group.add(root);
                            modelsRef.current[id] = root;
                            setLoadedCount((n) => n + 1);
                        },
                        undefined,
                        (err) => {
                            console.error(`Failed to load ${modelUrl}`, err);
                            setFailedCount((n) => n + 1);
                        }
                    );
                });

                await mindarThree.start();
                if (!mounted) return;

                const origOnUpdate = mindarThree.controller.onUpdate;
                mindarThree.controller.onUpdate = (data) => {
                    origOnUpdate && origOnUpdate(data);
                    setFaceDetected(!!data.hasFace);
                };

                setCameraReady(true);
                renderer.setAnimationLoop(() => renderer.render(scene, camera));
            } catch (err) {
                console.error("MindAR startup failed:", err);
            }
        };

        boot();

        return () => {
            mounted = false;
            if (mindarRef.current) {
                mindarRef.current.renderer?.setAnimationLoop(null);
                try { mindarRef.current.stop(); } catch (_) {}
            }
            modelsRef.current  = {};
            activeIdRef.current = null;
        };
    }, []);

    useEffect(() => {
        const models = modelsRef.current;
        Object.values(models).forEach((m) => { m.visible = false; });

        if (!selectedGlasses || !models[selectedGlasses.id]) {
            activeIdRef.current = null;
            return;
        }

        const fit   = { ...DEFAULT_FIT, ...(selectedGlasses.fit || {}) };
        const model = models[selectedGlasses.id];
        model.visible = true;
        model.position.set(fit.x, fit.y, fit.z);
        model.rotation.set(fit.rx, fit.ry, fit.rz);
        model.scale.setScalar((model.userData.baseScale || 1) * fit.scale);
        activeIdRef.current = selectedGlasses.id;
    }, [selectedGlasses, cameraReady]);

    return (
        <div style={{
            position: "relative",
            width: "100%",
            overflow: "hidden",
            borderRadius: 0,
            background: "#000",
        }}>

            {/* Camera initialising overlay */}
            {!cameraReady && (
                <div style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 20,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                    background: "rgba(255,255,255,0.96)",
                    backdropFilter: "blur(8px)",
                }}>
                    {/* Spinner ring */}
                    <div style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        border: "2.5px solid var(--border)",
                        borderTopColor: "var(--gold)",
                        animation: "spin 0.9s linear infinite",
                    }} />
                    <div style={{ textAlign: "center" }}>
                        <p style={{
                            margin: 0,
                            fontSize: 14,
                            fontWeight: 500,
                            color: "var(--charcoal)",
                            letterSpacing: "0.04em",
                        }}>Starting Camera</p>
                        <p style={{
                            margin: "4px 0 0",
                            fontSize: 11,
                            color: "var(--muted)",
                            letterSpacing: "0.08em",
                        }}>Please allow camera access</p>
                    </div>
                </div>
            )}

            {/* AR canvas */}
            <div
                ref={containerRef}
                className="camera-container"
                style={{
                    position: "relative",
                    aspectRatio: "16/9",
                    width: "100%",
                    overflow: "hidden",
                    "--camera-brightness": cameraBrightness
                }}
            />



            {/* Top-left: model load status */}
            <div style={{
                pointerEvents: "none",
                position: "absolute",
                left: 12,
                top: 12,
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(10px)",
                border: "1px solid var(--border)",
                borderRadius: 100,
                padding: "5px 12px",
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "var(--charcoal)",
                boxShadow: "var(--shadow-sm)",
                textTransform: "uppercase",
            }}>
        <span style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: allLoaded
                ? (failedCount > 0 ? "#e07070" : "var(--gold)")
                : "#d4b07a",
            animation: allLoaded ? "none" : "pulse-dot 1.6s ease-in-out infinite",
            flexShrink: 0,
        }} />
                {modelStatus}
            </div>

            {/* Top-right: face tracking pill */}
            {cameraReady && (
                <div style={{
                    pointerEvents: "none",
                    position: "absolute",
                    right: 12,
                    top: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    background: faceDetected ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.80)",
                    backdropFilter: "blur(10px)",
                    border: `1px solid ${faceDetected ? "rgba(184,151,90,0.55)" : "var(--border)"}`,
                    borderRadius: 100,
                    padding: "5px 12px",
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    color: faceDetected ? "var(--gold)" : "var(--muted)",
                    boxShadow: faceDetected ? "0 2px 12px rgba(184,151,90,0.18)" : "var(--shadow-sm)",
                    transition: "all 0.35s",
                    textTransform: "uppercase",
                }}>
          <span style={{
              display: "inline-block",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: faceDetected ? "var(--gold)" : "#ccc",
              boxShadow: faceDetected ? "0 0 6px rgba(184,151,90,0.7)" : "none",
              transition: "all 0.35s",
              flexShrink: 0,
          }} />
                    {faceDetected ? "Face Detected" : "No Face"}
                </div>
            )}
        </div>
    );
};

export default CameraTryOn;