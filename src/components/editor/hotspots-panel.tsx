"use client";

import { useState, useCallback, useMemo, memo, useEffect } from "react";
import { useAppStore } from "@/store";
import { TID } from "@/test-ids";
import { Hotspot } from "@/types";

interface HotspotsPanelProps {
  onExport?: () => void;
}
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { HotspotEditor } from "./hotspot-editor";
import { TransitionWrapper } from "@/components/animations/transition-wrapper";
import {
  AnimatedList,
  AnimatedListItem,
} from "@/components/animations/animated-list";
import { AnimatedButton } from "@/components/animations/animated-button";
import { AnimatedPanel } from "@/components/animations/animated-panel";
import { useListAnimation } from "@/hooks/use-animations";
import {
  Plus,
  Edit,
  Trash2,
  MapPin,
  Image,
  Video,
  FileText,
  Link,
  Settings,
  Search,
  Download,
} from "lucide-react";

interface HotspotFormData {
  title: string;
  description: string;
  type: "text" | "image" | "video" | "audio" | "link" | "quiz";
  position: { x: number; y: number; z?: number };
  content: {
    url?: string;
    alt?: string;
    target?: "_blank" | "_self";
    question?: string;
    options?: string[];
    correctAnswer?: number;
    feedback?: string;
  };
}

export const HotspotsPanel = memo(function HotspotsPanel({
  onExport,
}: HotspotsPanelProps) {
  const { currentProject, selectedHotspot, setSelectedHotspot, updateProject } =
    useAppStore();
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showVisualEditor, setShowVisualEditor] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [formData, setFormData] = useState<HotspotFormData>({
    title: "",
    description: "",
    type: "text",
    position: { x: 0, y: 0, z: 0 },
    content: {},
  });

  // Hotspots del proyecto actual
  const hotspots = useMemo(
    () => currentProject?.hotspots || [],
    [currentProject?.hotspots]
  );

  // Hotspots filtrados
  const filteredHotspots = useMemo(() => {
    let filtered = hotspots;

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(
        h =>
          h.content.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          h.content.description
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por tipo
    if (filterType !== "all") {
      filtered = filtered.filter(h => h.content.type === filterType);
    }

    return filtered;
  }, [hotspots, searchTerm, filterType]);

  // Hook para animaciones de lista
  const { visibleItems, animateItems, resetAnimation } = useListAnimation(
    filteredHotspots.length
  );

  // Animar lista cuando cambie
  useEffect(() => {
    if (filteredHotspots.length > 0) {
      animateItems(150);
    } else {
      resetAnimation();
    }
  }, [filteredHotspots.length, animateItems, resetAnimation]);

  const handleCreateHotspot = useCallback(() => {
    setIsCreating(true);
    setIsEditing(false);
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      content: {},
    });
  }, []);

  const handleEditHotspot = useCallback(
    (hotspot: Hotspot) => {
      setIsEditing(true);
      setIsCreating(false);
      setSelectedHotspot(hotspot);
      setFormData({
        title: hotspot.content.title || "",
        description: hotspot.content.description || "",
        type: hotspot.content.type,
        position: hotspot.position,
        content: hotspot.content.media || hotspot.content.link || {},
      });
    },
    [setSelectedHotspot]
  );

  const handleDeleteHotspot = useCallback(
    (id: string) => {
      if (!currentProject) return;

      const updatedHotspots = hotspots.filter(h => h.id !== id);
      updateProject(currentProject.id, { hotspots: updatedHotspots });

      if (selectedHotspot?.id === id) {
        setSelectedHotspot(null);
      }
    },
    [
      currentProject,
      hotspots,
      updateProject,
      selectedHotspot,
      setSelectedHotspot,
    ]
  );

  // Handlers para el editor visual
  const handleVisualEditorCreate = useCallback(
    (hotspotData: {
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
    }) => {
      if (!currentProject) return;

      const newHotspot: Hotspot = {
        id: `hotspot-${Date.now()}`,
        projectId: currentProject.id,
        position: hotspotData.position,
        content: {
          type: hotspotData.content.type as
            | "text"
            | "image"
            | "video"
            | "audio"
            | "link"
            | "quiz",
          title: hotspotData.content.title,
          description: hotspotData.content.description,
        },
        settings: hotspotData.settings,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedHotspots = [...hotspots, newHotspot];
      updateProject(currentProject.id, { hotspots: updatedHotspots });
    },
    [currentProject, hotspots, updateProject]
  );

  const handleVisualEditorUpdate = useCallback(
    (
      id: string,
      hotspotData: {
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
    ) => {
      if (!currentProject) return;

      const updatedHotspots = hotspots.map(h =>
        h.id === id
          ? {
              ...h,
              position: hotspotData.position,
              content: {
                ...h.content,
                title: hotspotData.content.title,
                description: hotspotData.content.description,
                type: hotspotData.content.type as
                  | "text"
                  | "image"
                  | "video"
                  | "audio"
                  | "link"
                  | "quiz",
              },
              settings: hotspotData.settings,
              updatedAt: new Date(),
            }
          : h
      );

      updateProject(currentProject.id, { hotspots: updatedHotspots });
    },
    [currentProject, hotspots, updateProject]
  );

  const handleVisualEditorDelete = useCallback(
    (id: string) => {
      handleDeleteHotspot(id);
    },
    [handleDeleteHotspot]
  );

  const handleSaveHotspot = () => {
    if (!formData.title.trim()) return;

    const newHotspot: Hotspot = {
      id: isEditing
        ? selectedHotspot?.id || Date.now().toString()
        : Date.now().toString(),
      projectId: currentProject?.id || "project-1",
      position: formData.position,
      content: {
        type: formData.type,
        title: formData.title,
        description: formData.description,
        ...(formData.type === "image" && {
          media: {
            url: formData.content.url || "",
            type: "image" as const,
            alt: formData.content.alt || "",
          },
        }),
        ...(formData.type === "link" && {
          link: {
            url: formData.content.url || "",
            target: formData.content.target || "_blank",
          },
        }),
      },
      settings: { visible: true, interactive: true },
      createdAt: isEditing
        ? selectedHotspot?.createdAt || new Date()
        : new Date(),
      updatedAt: new Date(),
    };

    if (!currentProject) return;

    if (isEditing) {
      const updatedHotspots = hotspots.map(h =>
        h.id === newHotspot.id ? newHotspot : h
      );
      updateProject(currentProject.id, { hotspots: updatedHotspots });
      setSelectedHotspot(newHotspot);
    } else {
      const updatedHotspots = [...hotspots, newHotspot];
      updateProject(currentProject.id, { hotspots: updatedHotspots });
      setSelectedHotspot(newHotspot);
    }

    setIsCreating(false);
    setIsEditing(false);
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      content: {},
    });
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setFormData({
      title: "",
      description: "",
      type: "text",
      position: { x: 0, y: 0, z: 0 },
      content: {},
    });
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case "text":
        // eslint-disable-next-line jsx-a11y/alt-text
        return <FileText className="w-4 h-4" />;
      case "image":
        // eslint-disable-next-line jsx-a11y/alt-text
        return <Image className="w-4 h-4" />;
      case "video":
        // eslint-disable-next-line jsx-a11y/alt-text
        return <Video className="w-4 h-4" />;
      case "link":
        // eslint-disable-next-line jsx-a11y/alt-text
        return <Link className="w-4 h-4" />;
      default:
        // eslint-disable-next-line jsx-a11y/alt-text
        return <MapPin className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "text":
        return "bg-blue-100 text-blue-800";
      case "image":
        return "bg-green-100 text-green-800";
      case "video":
        return "bg-purple-100 text-purple-800";
      case "link":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No hay proyecto cargado
      </div>
    );
  }

  // Si el editor visual está activo, mostrar el HotspotEditor
  if (showVisualEditor) {
    return (
      <AnimatedPanel animation="slideLeft" duration={0.4}>
        <HotspotEditor
          onHotspotCreate={handleVisualEditorCreate}
          onHotspotUpdate={handleVisualEditorUpdate}
          onHotspotDelete={handleVisualEditorDelete}
          onBack={() => setShowVisualEditor(false)}
        />
      </AnimatedPanel>
    );
  }

  return (
    <AnimatedPanel animation="fade" duration={0.3}>
      <div
        data-test={TID.HOTSPOTS_PANEL}
        className="h-full flex flex-col bg-white"
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Hotspots</h2>
            <div className="flex items-center space-x-2">
              <AnimatedButton
                variant="outline"
                size="sm"
                animation="bounce"
                onClick={() => setShowVisualEditor(true)}
                aria-label="Editor visual"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Editor Visual
              </AnimatedButton>
              <AnimatedButton
                data-test={TID.CREATE_HOTSPOT}
                animation="scale"
                onClick={handleCreateHotspot}
                size="sm"
                aria-label="Crear nuevo hotspot"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear
              </AnimatedButton>
              {onExport && (
                <AnimatedButton
                  variant="outline"
                  size="sm"
                  animation="bounce"
                  onClick={onExport}
                  aria-label="Exportar proyecto"
                  data-test={TID.EXPORT_BUTTON}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportar
                </AnimatedButton>
              )}
            </div>
          </div>

          {/* Search and Filter */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar hotspots..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
                aria-label="Buscar hotspots"
              />
            </div>
            <div className="flex gap-1">
              {["all", "text", "image", "video", "link"].map(type => (
                <Button
                  key={type}
                  variant={filterType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType(type)}
                  className="text-xs"
                >
                  {type === "all"
                    ? "Todos"
                    : type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isCreating || isEditing ? (
            /* Form de creación/edición */
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-md font-medium">
                  {isEditing ? "Editar Hotspot" : "Crear Hotspot"}
                </h3>
                <Button variant="ghost" size="sm" onClick={handleCancel}>
                  Cancelar
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Título</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={e =>
                      setFormData(prev => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Título del hotspot"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Descripción</Label>
                  <Input
                    id="description"
                    value={formData.description}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Descripción del hotspot"
                  />
                </div>

                <div>
                  <Label htmlFor="type">Tipo de contenido</Label>
                  <select
                    id="type"
                    value={formData.type}
                    onChange={e =>
                      setFormData(prev => ({
                        ...prev,
                        type: e.target.value as
                          | "text"
                          | "image"
                          | "video"
                          | "audio"
                          | "link"
                          | "quiz",
                        content: {},
                      }))
                    }
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="text">Texto</option>
                    <option value="image">Imagen</option>
                    <option value="video">Video</option>
                    <option value="audio">Audio</option>
                    <option value="link">Enlace</option>
                    <option value="quiz">Quiz</option>
                  </select>
                </div>

                {/* Campos específicos según el tipo */}
                {formData.type === "image" && (
                  <div className="space-y-2">
                    <div>
                      <Label htmlFor="imageUrl">URL de la imagen</Label>
                      <Input
                        id="imageUrl"
                        value={formData.content.url || ""}
                        onChange={e =>
                          setFormData(prev => ({
                            ...prev,
                            content: { ...prev.content, url: e.target.value },
                          }))
                        }
                        placeholder="https://ejemplo.com/imagen.jpg"
                      />
                    </div>
                    <div>
                      <Label htmlFor="imageAlt">Texto alternativo</Label>
                      <Input
                        id="imageAlt"
                        value={formData.content.alt || ""}
                        onChange={e =>
                          setFormData(prev => ({
                            ...prev,
                            content: { ...prev.content, alt: e.target.value },
                          }))
                        }
                        placeholder="Descripción de la imagen"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "link" && (
                  <div className="space-y-2">
                    <div>
                      <Label htmlFor="linkUrl">URL del enlace</Label>
                      <Input
                        id="linkUrl"
                        value={formData.content.url || ""}
                        onChange={e =>
                          setFormData(prev => ({
                            ...prev,
                            content: { ...prev.content, url: e.target.value },
                          }))
                        }
                        placeholder="https://ejemplo.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="linkTarget">Abrir en</Label>
                      <select
                        id="linkTarget"
                        value={formData.content.target || "_blank"}
                        onChange={e =>
                          setFormData(prev => ({
                            ...prev,
                            content: {
                              ...prev.content,
                              target: e.target.value as "_blank" | "_self",
                            },
                          }))
                        }
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="_blank">Nueva pestaña</option>
                        <option value="_self">Misma pestaña</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  <Button
                    data-test={TID.SAVE_HOTSPOT}
                    onClick={handleSaveHotspot}
                    className="flex-1"
                  >
                    {isEditing ? "Actualizar" : "Crear"}
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            /* Lista de hotspots */
            <div className="p-4 space-y-3">
              {filteredHotspots.length === 0 ? (
                <TransitionWrapper animation="fade" duration={0.5}>
                  <div className="text-center py-8 text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No hay hotspots creados</p>
                    <p className="text-sm">
                      Crea tu primer hotspot para empezar
                    </p>
                  </div>
                </TransitionWrapper>
              ) : (
                <AnimatedList animation="fadeIn" staggerDelay={0.1}>
                  {filteredHotspots
                    .slice(0, visibleItems)
                    .map((hotspot, index) => (
                      <AnimatedListItem
                        key={hotspot.id}
                        index={index}
                        animation="slideIn"
                        staggerDelay={0.1}
                      >
                        <Card
                          className={`cursor-pointer transition-all duration-200 ${
                            selectedHotspot?.id === hotspot.id
                              ? "ring-2 ring-blue-500 bg-blue-50"
                              : "hover:shadow-md"
                          }`}
                          onClick={() => setSelectedHotspot(hotspot)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-2 mb-2">
                                  {getContentIcon(hotspot.content.type)}
                                  <h4
                                    data-test={`hotspot-${hotspot.id}`}
                                    className="font-medium text-gray-900 truncate"
                                  >
                                    {hotspot.content.title}
                                  </h4>
                                  <Badge
                                    className={getTypeColor(
                                      hotspot.content.type
                                    )}
                                  >
                                    {hotspot.content.type}
                                  </Badge>
                                </div>

                                {hotspot.content.description && (
                                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                    {hotspot.content.description}
                                  </p>
                                )}

                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                  <span>X: {hotspot.position.x}</span>
                                  <span>Y: {hotspot.position.y}</span>
                                  {hotspot.position.z && (
                                    <span>Z: {hotspot.position.z}</span>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center space-x-1 ml-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={e => {
                                    e.stopPropagation();
                                    handleEditHotspot(hotspot);
                                  }}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={e => {
                                    e.stopPropagation();
                                    handleDeleteHotspot(hotspot.id);
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </AnimatedListItem>
                    ))}
                </AnimatedList>
              )}
            </div>
          )}
        </div>

        {/* Footer con estadísticas */}
        {!isCreating && !isEditing && (
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>{filteredHotspots.length} hotspots</span>
              <div className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Configuración</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </AnimatedPanel>
  );
});
