"use client";

import { useEffect, useRef, useState, useCallback, memo } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useAppStore } from "@/store";
import { TID } from "@/test-ids";
import { Button } from "@/components/ui/button";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize,
  Minimize,
  Loader2,
  Box,
} from "lucide-react";

interface ThreeViewerProps {
  modelUrl?: string;
  hotspots?: Array<{
    id: string;
    position: { x: number; y: number; z?: number };
    content: {
      type: string;
      title?: string;
      description?: string;
      media?: {
        url: string;
        type: string;
        alt?: string;
      };
      link?: {
        url: string;
        target: string;
      };
    };
  }>;
}

interface Hotspot3D {
  id: string;
  mesh: THREE.Mesh;
  position: THREE.Vector3;
  content: {
    type: string;
    title?: string;
    description?: string;
    media?: {
      url: string;
      type: string;
      alt?: string;
    };
    link?: {
      url: string;
      target: string;
    };
  };
}

export const ThreeViewer = memo(function ThreeViewer({
  modelUrl,
  hotspots = [],
}: ThreeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullscreen } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modelLoaded, setModelLoaded] = useState(false);

  // Referencias de Three.js
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const hotspotsRef = useRef<Hotspot3D[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Inicializar Three.js
  const initThreeJS = useCallback(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Crear escena
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1e293b);
    sceneRef.current = scene;

    // Crear cámara
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5);
    cameraRef.current = camera;

    // Crear renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // Agregar renderer al DOM
    container.appendChild(renderer.domElement);

    // Crear controles
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 1;
    controls.maxDistance = 50;
    controls.maxPolarAngle = Math.PI;
    controlsRef.current = controls;

    // Agregar luces
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Agregar grid helper
    const gridHelper = new THREE.GridHelper(20, 20, 0x3b82f6, 0x1e40af);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // Función de renderizado
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // Animar hotspots
      hotspotsRef.current.forEach((hotspot, index) => {
        const time = Date.now() * 0.001;
        const scale = 1 + Math.sin(time * 2 + index) * 0.1;
        hotspot.mesh.scale.setScalar(scale);
      });

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Manejar resize
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current)
        return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Crear cubo de ejemplo
  const createExampleCube = () => {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshLambertMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.8,
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.castShadow = true;
    cube.receiveShadow = true;

    const group = new THREE.Group();
    group.add(cube);

    // Agregar wireframe
    const wireframe = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({
        color: 0xffffff,
        opacity: 0.3,
        transparent: true,
      })
    );
    group.add(wireframe);

    return group;
  };

  // Cargar modelo 3D
  const loadModel = useCallback(async () => {
    if (!sceneRef.current) return;

    setIsLoading(true);
    setError(null);

    try {
      // Limpiar modelo anterior
      if (modelRef.current) {
        sceneRef.current.remove(modelRef.current);
      }

      let model: THREE.Group;

      if (modelUrl) {
        // Intentar cargar modelo GLB
        try {
          const loader = new GLTFLoader();

          // Configurar DRACO loader para compresión
          const dracoLoader = new DRACOLoader();
          dracoLoader.setDecoderPath("/draco/");
          loader.setDRACOLoader(dracoLoader);

          const gltf = await loader.loadAsync(modelUrl);
          model = gltf.scene;

          // Configurar sombras
          model.traverse(child => {
            if (child instanceof THREE.Mesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
        } catch (err) {
          console.error("Error loading 3D model:", err);
          // Fallback a cubo de ejemplo
          model = createExampleCube();
        }
      } else {
        // Crear cubo de ejemplo
        model = createExampleCube();
      }

      modelRef.current = model;

      // Centrar y escalar modelo
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 2 / maxDim;

      model.position.sub(center);
      model.scale.setScalar(scale);

      sceneRef.current.add(model);
      setModelLoaded(true);

      // Ajustar cámara al modelo
      if (cameraRef.current && controlsRef.current) {
        const distance = maxDim * 2;
        cameraRef.current.position.set(distance, distance, distance);
        controlsRef.current.target.copy(center);
        controlsRef.current.update();
      }
    } catch (err) {
      console.error("Error in loadModel:", err);
      setError("Error al cargar el modelo 3D");
    } finally {
      setIsLoading(false);
    }
  }, [modelUrl]);

  // Crear hotspots 3D
  const createHotspots = useCallback(() => {
    if (!sceneRef.current) return;

    // Limpiar hotspots anteriores
    hotspotsRef.current.forEach(hotspot => {
      sceneRef.current?.remove(hotspot.mesh);
    });
    hotspotsRef.current = [];

    // Crear nuevos hotspots
    hotspots.forEach(hotspot => {
      const geometry = new THREE.SphereGeometry(0.1, 16, 16);
      const material = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.8,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        hotspot.position.x,
        hotspot.position.y,
        hotspot.position.z || 0
      );

      // Agregar outline
      const outlineGeometry = new THREE.SphereGeometry(0.12, 16, 16);
      const outlineMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.3,
        side: THREE.BackSide,
      });
      const outline = new THREE.Mesh(outlineGeometry, outlineMaterial);
      mesh.add(outline);

      sceneRef.current?.add(mesh);
      hotspotsRef.current.push({
        id: hotspot.id,
        mesh,
        position: mesh.position.clone(),
        content: hotspot.content,
      });
    });
  }, [hotspots]);

  // Inicializar Three.js al montar
  useEffect(() => {
    const container = containerRef.current;
    const cleanup = initThreeJS();
    return () => {
      if (cleanup) cleanup();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (rendererRef.current && container) {
        container.removeChild(rendererRef.current.domElement);
      }
    };
  }, [initThreeJS]);

  // Cargar modelo cuando cambie la URL
  useEffect(() => {
    if (modelUrl) {
      loadModel();
    }
  }, [modelUrl, loadModel]);

  // Actualizar hotspots cuando cambien
  useEffect(() => {
    createHotspots();
  }, [createHotspots]);

  // Controles
  const handleReset = () => {
    if (controlsRef.current && cameraRef.current) {
      cameraRef.current.position.set(0, 0, 5);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleZoomIn = () => {
    if (controlsRef.current && cameraRef.current) {
      const distance = cameraRef.current.position.distanceTo(
        controlsRef.current.target
      );
      const newDistance = Math.max(1, distance * 0.8);
      cameraRef.current.position.lerp(
        controlsRef.current.target,
        1 - newDistance / distance
      );
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current && cameraRef.current) {
      const distance = cameraRef.current.position.distanceTo(
        controlsRef.current.target
      );
      const newDistance = Math.min(50, distance * 1.2);
      cameraRef.current.position.lerp(
        controlsRef.current.target,
        1 - newDistance / distance
      );
      controlsRef.current.update();
    }
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full bg-gray-900"
      data-test={TID.VIEWER_3D}
    >
      {/* Overlay de carga */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <div className="text-center text-white">
            <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin" />
            <p>Cargando modelo 3D...</p>
          </div>
        </div>
      )}

      {/* Overlay de error */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-900 bg-opacity-50 z-10">
          <div className="text-center text-white">
            <Box className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Controles */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <Button
          data-test={TID.ZOOM_IN}
          variant="secondary"
          size="sm"
          onClick={handleZoomIn}
          className="w-10 h-10 p-0"
          aria-label="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button
          data-test={TID.ZOOM_OUT}
          variant="secondary"
          size="sm"
          onClick={handleZoomOut}
          className="w-10 h-10 p-0"
          aria-label="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          data-test={TID.RESET_VIEW}
          variant="secondary"
          size="sm"
          onClick={handleReset}
          className="w-10 h-10 p-0"
          aria-label="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button
          data-test={TID.FULLSCREEN}
          variant="secondary"
          size="sm"
          onClick={handleFullscreen}
          className="w-10 h-10 p-0"
          aria-label="Fullscreen"
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4" />
          ) : (
            <Maximize className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Información del estado */}
      <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded text-sm z-10">
        <div>Modelo 3D</div>
        {modelLoaded && <div>Modelo cargado</div>}
        <div>Hotspots: {hotspots.length}</div>
      </div>

      {/* Indicador de tipo de vista */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded text-sm z-10">
        Vista 3D (Three.js)
      </div>
    </div>
  );
});
