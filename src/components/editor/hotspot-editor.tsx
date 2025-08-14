"use client";

import { useState, useCallback, useRef, useEffect, memo } from "react";
import { useAppStore } from "@/store";
import { TID } from "@/test-ids";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { AnimatedButton } from "@/components/animations/animated-button";
import { MapPin, Plus, Trash2, Save, X, Target } from "lucide-react";

interface HotspotEditorProps {
  onHotspotCreate?: (hotspot: {
    position: { x: number; y: number; z: number };
    content: {
      type: string;
      title: string;
      description: string;
    };
    settings: {
      visible: boolean;
      interactive: boolean;
    };
  }) => void;
  onHotspotUpdate?: (
    id: string,
    hotspot: {
      position: { x: number; y: number; z: number };
      content: {
        type: string;
        title: string;
        description: string;
      };
      settings: {
        visible: boolean;
        interactive: boolean;
      };
    }
  ) => void;
  onHotspotDelete?: (id: string) => void;
  onBack?: () => void;
}

interface HotspotFormData {
  title: string;
  description: string;
  type: "text" | "image" | "video" | "audio" | "link" | "quiz";
  position: { x: number; y: number; z: number };
  visible: boolean;
  interactive: boolean;
}

export const HotspotEditor = memo(function HotspotEditor({
  onHotspotCreate,
  onHotspotUpdate,
  onHotspotDelete,
  onBack,
}: HotspotEditorProps) {
  const { selectedHotspot, setSelectedHotspot } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [dragMode, setDragMode] = useState(false);
  const [formData, setFormData] = useState<HotspotFormData>({
    title: "",
    description: "",
    type: "text",
    position: { x: 0, y: 0, z: 0 },
    visible: true,
    interactive: true,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  // Referencia para el contenedor del canvas

  // Inicializar formulario cuando se selecciona un hotspot
  useEffect(() => {
    if (selectedHotspot) {
      setFormData({
        title: selectedHotspot.content.title || "",
        description: selectedHotspot.content.description || "",
        type: selectedHotspot.content.type as
          | "text"
          | "image"
          | "video"
          | "audio"
          | "link"
          | "quiz",
        position: {
          x: selectedHotspot.position.x,
          y: selectedHotspot.position.y,
          z: selectedHotspot.position.z || 0,
        },
        visible: selectedHotspot.settings?.visible ?? true,
        interactive: selectedHotspot.settings?.interactive ?? true,
      });
      setIsEditing(true);
    } else {
      setIsEditing(false);
    }
  }, [selectedHotspot]);

  // Manejar modo de arrastre
  const handleDragModeToggle = useCallback(() => {
    setDragMode(!dragMode);
    if (!dragMode) {
      // Entrar en modo arrastre
      document.body.style.cursor = "crosshair";
    } else {
      // Salir del modo arrastre
      document.body.style.cursor = "default";
    }
  }, [dragMode]);

  // Manejar clic en el canvas para posicionar hotspot
  const handleCanvasClick = useCallback(
    (event: React.MouseEvent) => {
      if (!dragMode || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1; // Normalizar a [-1, 1]
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1; // Normalizar a [-1, 1]

      setFormData(prev => ({
        ...prev,
        position: { x: x * 5, y: y * 5, z: 0 }, // Escalar a coordenadas del mundo 3D
      }));

      // Salir del modo arrastre
      setDragMode(false);
      document.body.style.cursor = "default";
    },
    [dragMode]
  );

  // Manejar cambios en el formulario
  const handleFormChange = useCallback(
    (
      field: keyof HotspotFormData,
      value: string | boolean | { x: number; y: number; z: number }
    ) => {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
    },
    []
  );

  // Crear nuevo hotspot
  const handleCreateHotspot = useCallback(() => {
    if (!formData.title.trim()) return;

    const newHotspot = {
      position: formData.position,
      content: {
        type: formData.type,
        title: formData.title,
        description: formData.description,
      },
      settings: {
        visible: formData.visible,
        interactive: formData.interactive,
      },
    };

    onHotspotCreate?.(newHotspot);

    // Limpiar formulario
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      visible: true,
      interactive: true,
    });
    setIsCreating(false);
  }, [formData, onHotspotCreate]);

  // Actualizar hotspot existente
  const handleUpdateHotspot = useCallback(() => {
    if (!selectedHotspot || !formData.title.trim()) return;

    const updatedHotspot = {
      ...selectedHotspot,
      content: {
        ...selectedHotspot.content,
        title: formData.title,
        description: formData.description,
        type: formData.type,
      },
      position: formData.position,
      settings: {
        visible: formData.visible,
        interactive: formData.interactive,
      },
    };

    onHotspotUpdate?.(selectedHotspot.id, updatedHotspot);
    setIsEditing(false);
    setSelectedHotspot(null);
  }, [selectedHotspot, formData, onHotspotUpdate, setSelectedHotspot]);

  // Eliminar hotspot
  const handleDeleteHotspot = useCallback(() => {
    if (!selectedHotspot) return;

    onHotspotDelete?.(selectedHotspot.id);
    setIsEditing(false);
    setSelectedHotspot(null);
  }, [selectedHotspot, onHotspotDelete, setSelectedHotspot]);

  // Cancelar edición
  const handleCancel = useCallback(() => {
    setIsEditing(false);
    setIsCreating(false);
    setSelectedHotspot(null);
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      visible: true,
      interactive: true,
    });
  }, [setSelectedHotspot]);

  // Iniciar creación de hotspot
  const handleStartCreate = useCallback(() => {
    setIsCreating(true);
    setIsEditing(false);
    setSelectedHotspot(null);
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      visible: true,
      interactive: true,
    });
  }, [setSelectedHotspot]);

  return (
    <div
      className="h-full flex flex-col bg-white border-l border-gray-200"
      data-test={TID.HOTSPOT_EDITOR}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {onBack && (
              <AnimatedButton
                variant="ghost"
                size="sm"
                animation="slide"
                onClick={onBack}
                className="mr-2"
              >
                ← Volver
              </AnimatedButton>
            )}
            <h2 className="text-lg font-semibold text-gray-900">
              Editor de Hotspots
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            {dragMode && (
              <Badge variant="secondary" className="text-xs">
                Modo Posicionamiento
              </Badge>
            )}
            <AnimatedButton
              variant={dragMode ? "default" : "outline"}
              size="sm"
              animation="bounce"
              onClick={handleDragModeToggle}
              className="flex items-center space-x-2"
              data-test={TID.HOTSPOT_POSITION_MODE}
            >
              <Target className="w-4 h-4" />
              <span>{dragMode ? "Cancelar" : "Posicionar"}</span>
            </AnimatedButton>
          </div>
        </div>
      </div>

      {/* Canvas de posicionamiento */}
      <div
        ref={containerRef}
        className={`flex-1 relative bg-gray-50 border-b border-gray-200 ${
          dragMode ? "cursor-crosshair" : "cursor-default"
        }`}
        onClick={handleCanvasClick}
        data-test={TID.HOTSPOT_CANVAS}
      >
        {dragMode && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-50 bg-opacity-50">
            <div className="text-center text-blue-600">
              <Target className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm font-medium">
                Haz clic para posicionar el hotspot
              </p>
            </div>
          </div>
        )}

        {/* Indicador de posición actual */}
        {!dragMode && (isCreating || isEditing) && (
          <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md border">
            <div className="text-xs text-gray-500 mb-1">Posición actual:</div>
            <div className="text-sm font-mono">
              X: {formData.position.x.toFixed(2)}
            </div>
            <div className="text-sm font-mono">
              Y: {formData.position.y.toFixed(2)}
            </div>
            <div className="text-sm font-mono">
              Z: {formData.position.z.toFixed(2)}
            </div>
          </div>
        )}

        {/* Controles de posición manual */}
        {!dragMode && (isCreating || isEditing) && (
          <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md border">
            <div className="text-xs text-gray-500 mb-2">Posición manual:</div>
            <div className="space-y-2">
              <div>
                <Label htmlFor="posX" className="text-xs">
                  X
                </Label>
                <Input
                  id="posX"
                  type="number"
                  step="0.1"
                  value={formData.position.x}
                  onChange={e =>
                    handleFormChange("position", {
                      ...formData.position,
                      x: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-16 h-6 text-xs"
                />
              </div>
              <div>
                <Label htmlFor="posY" className="text-xs">
                  Y
                </Label>
                <Input
                  id="posY"
                  type="number"
                  step="0.1"
                  value={formData.position.y}
                  onChange={e =>
                    handleFormChange("position", {
                      ...formData.position,
                      y: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-16 h-6 text-xs"
                />
              </div>
              <div>
                <Label htmlFor="posZ" className="text-xs">
                  Z
                </Label>
                <Input
                  id="posZ"
                  type="number"
                  step="0.1"
                  value={formData.position.z}
                  onChange={e =>
                    handleFormChange("position", {
                      ...formData.position,
                      z: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-16 h-6 text-xs"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Formulario */}
      <div className="flex-1 overflow-y-auto p-4">
        {!isEditing && !isCreating && (
          <div className="space-y-4">
            <AnimatedButton
              onClick={handleStartCreate}
              className="w-full"
              animation="scale"
              data-test={TID.CREATE_HOTSPOT}
            >
              <Plus className="w-4 h-4 mr-2" />
              Crear Nuevo Hotspot
            </AnimatedButton>

            <div className="text-center text-gray-500 py-8">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No hay hotspot seleccionado</p>
              <p className="text-sm">
                Selecciona un hotspot existente o crea uno nuevo
              </p>
            </div>
          </div>
        )}

        {(isEditing || isCreating) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{isCreating ? "Crear Hotspot" : "Editar Hotspot"}</span>
                </span>
                <AnimatedButton
                  variant="ghost"
                  size="sm"
                  animation="bounce"
                  onClick={handleCancel}
                  className="h-6 w-6 p-0"
                >
                  <X className="w-4 h-4" />
                </AnimatedButton>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Tipo de hotspot */}
              <div>
                <Label htmlFor="hotspotType">Tipo</Label>
                <select
                  id="hotspotType"
                  value={formData.type}
                  onChange={e => handleFormChange("type", e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md mt-1"
                >
                  <option value="text">Texto</option>
                  <option value="image">Imagen</option>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                  <option value="link">Enlace</option>
                  <option value="quiz">Quiz</option>
                </select>
              </div>

              {/* Título */}
              <div>
                <Label htmlFor="hotspotTitle">Título</Label>
                <Input
                  id="hotspotTitle"
                  value={formData.title}
                  onChange={e => handleFormChange("title", e.target.value)}
                  placeholder="Título del hotspot"
                  className="mt-1"
                />
              </div>

              {/* Descripción */}
              <div>
                <Label htmlFor="hotspotDescription">Descripción</Label>
                <Textarea
                  id="hotspotDescription"
                  value={formData.description}
                  onChange={e =>
                    handleFormChange("description", e.target.value)
                  }
                  placeholder="Descripción del hotspot"
                  rows={3}
                  className="mt-1"
                />
              </div>

              {/* Configuración */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="hotspotVisible">Visible</Label>
                    <p className="text-sm text-gray-500">
                      Mostrar el hotspot en la escena
                    </p>
                  </div>
                  <Switch
                    id="hotspotVisible"
                    checked={formData.visible}
                    onCheckedChange={checked =>
                      handleFormChange("visible", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="hotspotInteractive">Interactivo</Label>
                    <p className="text-sm text-gray-500">
                      Permitir interacción con el hotspot
                    </p>
                  </div>
                  <Switch
                    id="hotspotInteractive"
                    checked={formData.interactive}
                    onCheckedChange={checked =>
                      handleFormChange("interactive", checked)
                    }
                  />
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-2 pt-4">
                {isCreating ? (
                  <AnimatedButton
                    onClick={handleCreateHotspot}
                    className="flex-1"
                    animation="scale"
                    disabled={!formData.title.trim()}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Crear Hotspot
                  </AnimatedButton>
                ) : (
                  <>
                    <AnimatedButton
                      onClick={handleUpdateHotspot}
                      className="flex-1"
                      animation="scale"
                      disabled={!formData.title.trim()}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Guardar Cambios
                    </AnimatedButton>
                    <AnimatedButton
                      onClick={handleDeleteHotspot}
                      variant="destructive"
                      size="sm"
                      animation="bounce"
                    >
                      <Trash2 className="w-4 h-4" />
                    </AnimatedButton>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
});
