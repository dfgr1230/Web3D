"use client";

import { useEffect, useRef, useState, useCallback } from "react";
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
  Image as ImageIcon,
} from "lucide-react";
import { ThreeViewer } from "./three-viewer";

interface ViewerProps {
  imageUrl?: string;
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

export function Viewer({ imageUrl, hotspots = [] }: ViewerProps) {
  const { currentProject, zoom, rotation, setZoom, setRotation, isFullscreen } =
    useAppStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(
    null
  );

  const is360View = currentProject?.type === "IMAGE_360";
  const is3DView = currentProject?.type === "MODEL_3D";

  // Cargar imagen real
  useEffect(() => {
    if (!imageUrl || !is360View) {
      setImageLoaded(false);
      setImageError(null);
      setImageElement(null);
      return;
    }

    setIsLoading(true);
    setImageError(null);

    const img = new Image();
    img.crossOrigin = "anonymous"; // Permitir CORS para imágenes externas

    img.onload = () => {
      setImageElement(img);
      setImageLoaded(true);
      setIsLoading(false);
      setImageError(null);
    };

    img.onerror = () => {
      setImageError("Error al cargar la imagen");
      setIsLoading(false);
      setImageLoaded(false);
    };

    img.src = imageUrl;
  }, [imageUrl, is360View]);

  // Renderizado 360° con imagen real
  const render360View = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      if (!imageElement || !imageLoaded) {
        // Fallback si no hay imagen cargada
        const gradient = ctx.createRadialGradient(
          width / 2,
          height / 2,
          0,
          width / 2,
          height / 2,
          Math.min(width, height) / 2
        );
        gradient.addColorStop(0, "#3b82f6");
        gradient.addColorStop(1, "#1e40af");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Texto de placeholder
        ctx.fillStyle = "white";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Cargando imagen 360°...", width / 2, height / 2);
        return;
      }

      // Limpiar canvas
      ctx.clearRect(0, 0, width, height);

      // Calcular dimensiones para mantener aspect ratio
      const imgAspect = imageElement.width / imageElement.height;
      const canvasAspect = width / height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgAspect > canvasAspect) {
        // Imagen más ancha que el canvas
        drawHeight = height;
        drawWidth = height * imgAspect;
        offsetX = (width - drawWidth) / 2;
        offsetY = 0;
      } else {
        // Imagen más alta que el canvas
        drawWidth = width;
        drawHeight = width / imgAspect;
        offsetX = 0;
        offsetY = (height - drawHeight) / 2;
      }

      // Aplicar transformaciones
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(zoom, zoom);
      ctx.rotate((rotation.y * Math.PI) / 180);
      ctx.translate(-width / 2, -height / 2);

      // Dibujar imagen
      ctx.drawImage(imageElement, offsetX, offsetY, drawWidth, drawHeight);

      // Restaurar transformaciones
      ctx.restore();

      // Renderizar hotspots
      hotspots.forEach(hotspot => {
        const x = (hotspot.position.x / 360) * width;
        const y = (hotspot.position.y / 180) * height;

        // Círculo del hotspot
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(59, 130, 246, 0.8)";
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Efecto de pulso
        const pulseSize = 8 + Math.sin(Date.now() * 0.005) * 4;
        ctx.beginPath();
        ctx.arc(x, y, pulseSize, 0, 2 * Math.PI);
        ctx.strokeStyle = "rgba(59, 130, 246, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    },
    [imageElement, imageLoaded, zoom, rotation, hotspots]
  );

  // Renderizado 3D mejorado
  const render3DView = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      // Fondo degradado
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#1e293b");
      gradient.addColorStop(1, "#0f172a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Grid 3D
      ctx.strokeStyle = "rgba(59, 130, 246, 0.3)";
      ctx.lineWidth = 1;
      const gridSize = 50 * zoom;
      const offsetX = rotation.x % gridSize;
      const offsetY = rotation.y % gridSize;

      // Líneas verticales
      for (let x = offsetX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Líneas horizontales
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Hotspots 3D
      hotspots.forEach(hotspot => {
        const x = width / 2 + hotspot.position.x * zoom;
        const y = height / 2 + hotspot.position.y * zoom;
        const z = hotspot.position.z || 0;

        // Sombra
        ctx.beginPath();
        ctx.arc(x + 2, y + 2, 8, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.fill();

        // Hotspot
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fillStyle = `hsl(${z * 30}, 70%, 60%)`;
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Indicador de profundidad
        if (z !== 0) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y - z * 10);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Información del modelo
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.font = "12px Arial";
      ctx.textAlign = "left";
      ctx.fillText(`Zoom: ${zoom.toFixed(2)}x`, 10, 20);
      ctx.fillText(
        `Rotación: ${rotation.x.toFixed(1)}°, ${rotation.y.toFixed(1)}°`,
        10,
        35
      );
      ctx.fillText(`Hotspots: ${hotspots.length}`, 10, 50);
    },
    [zoom, rotation, hotspots]
  );

  // Vista por defecto mejorada
  const renderDefaultView = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      // Fondo con patrón
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, width, height);

      // Patrón de puntos
      ctx.fillStyle = "#e2e8f0";
      for (let x = 0; x < width; x += 20) {
        for (let y = 0; y < height; y += 20) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, 2 * Math.PI);
          ctx.fill();
        }
      }

      // Contenido central
      const centerX = width / 2;
      const centerY = height / 2;

      // Icono
      ctx.fillStyle = "#94a3b8";
      ctx.font = "48px Arial";
      ctx.textAlign = "center";
      ctx.fillText("🎥", centerX, centerY - 40);

      // Texto principal
      ctx.fillStyle = "#475569";
      ctx.font = "18px Arial";
      ctx.fillText("Editor de Experiencias Inmersivas", centerX, centerY + 10);

      // Texto secundario
      ctx.fillStyle = "#64748b";
      ctx.font = "14px Arial";
      ctx.fillText(
        "Sube una imagen 360° o modelo 3D para comenzar",
        centerX,
        centerY + 35
      );

      // Información del proyecto
      if (currentProject) {
        ctx.fillStyle = "#3b82f6";
        ctx.font = "12px Arial";
        ctx.fillText(
          `Proyecto: ${currentProject.title}`,
          centerX,
          centerY + 60
        );
        ctx.fillText(`Tipo: ${currentProject.type}`, centerX, centerY + 75);
      }
    },
    [currentProject]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (is360View) {
        render360View(ctx, canvas.width, canvas.height);
      } else if (is3DView) {
        render3DView(ctx, canvas.width, canvas.height);
      } else {
        renderDefaultView(ctx, canvas.width, canvas.height);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [
    currentProject,
    zoom,
    rotation,
    is360View,
    is3DView,
    imageUrl,
    hotspots,
    render360View,
    render3DView,
    renderDefaultView,
  ]);

  // Event handlers para interacción
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaX = e.clientX - lastMousePos.x;
      const deltaY = e.clientY - lastMousePos.y;

      if (is360View) {
        setRotation({ ...rotation, y: rotation.y + deltaX * 0.5 });
      } else if (is3DView) {
        setRotation({
          x: rotation.x + deltaY * 0.5,
          y: rotation.y + deltaX * 0.5,
          z: rotation.z,
        });
      }

      setLastMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const newZoom = Math.max(0.1, Math.min(5, zoom - e.deltaY * 0.001));
      setZoom(newZoom);
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("wheel", handleWheel);

    return () => {
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("wheel", handleWheel);
    };
  }, [
    isDragging,
    lastMousePos,
    is360View,
    is3DView,
    zoom,
    rotation,
    setZoom,
    setRotation,
  ]);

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

  const handleReset = () => {
    setZoom(1);
    setRotation({ x: 0, y: 0, z: 0 });
  };

  const handleZoomIn = () => {
    setZoom(Math.min(5, zoom + 0.1));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(0.1, zoom - 0.1));
  };

  // Si es un modelo 3D, usar el ThreeViewer
  if (is3DView && currentProject?.type === "MODEL_3D") {
    const modelAsset = currentProject.assets?.find(
      asset => asset.type === "GLB"
    );
    return <ThreeViewer modelUrl={modelAsset?.url} hotspots={hotspots} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full bg-gray-900"
      data-test={is360View ? TID.VIEWER_360 : TID.VIEWER_3D}
    >
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ imageRendering: "pixelated" }}
      />

      {/* Overlay de carga */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="text-center text-white">
            <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin" />
            <p>Cargando imagen...</p>
          </div>
        </div>
      )}

      {/* Overlay de error */}
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-900 bg-opacity-50">
          <div className="text-center text-white">
            <ImageIcon className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">{imageError}</p>
          </div>
        </div>
      )}

      {/* Controles */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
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
      <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded text-sm">
        <div>Zoom: {zoom.toFixed(2)}x</div>
        <div>
          Rotación: {rotation.x.toFixed(1)}°, {rotation.y.toFixed(1)}°
        </div>
        {is360View && imageLoaded && (
          <div>
            Imagen cargada: {imageElement?.width}×{imageElement?.height}
          </div>
        )}
        <div>Hotspots: {hotspots.length}</div>
      </div>

      {/* Indicador de tipo de vista */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded text-sm">
        {is360View ? "Vista 360°" : is3DView ? "Vista 3D" : "Vista por defecto"}
      </div>
    </div>
  );
}
