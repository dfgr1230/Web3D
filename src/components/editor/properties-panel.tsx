"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/store";
import { TID } from "@/test-ids";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Settings,
  Image,
  MapPin,
  Eye,
  Save,
  RotateCcw,
  Lock,
  Edit,
  Info,
  CheckCircle,
} from "lucide-react";

interface ProjectSettings {
  title: string;
  description: string;
  visibility: "public" | "private" | "unlisted";
  allowEmbedding: boolean;
  allowDownload: boolean;
  autoPlay: boolean;
  showControls: boolean;
  backgroundColor: string;
  theme: "light" | "dark" | "auto";
}

interface AssetSettings {
  name: string;
  alt: string;
  quality: number;
  format: "original" | "webp" | "jpeg" | "png";
  compression: number;
  maxWidth?: number;
  maxHeight?: number;
}

interface ExtendedProjectSettings {
  visibility?: "public" | "private" | "unlisted";
  allowEmbedding?: boolean;
  allowDownload?: boolean;
  autoPlay?: boolean;
  showControls?: boolean;
  backgroundColor?: string;
  theme?: "light" | "dark" | "auto";
}

export function PropertiesPanel() {
  const { currentProject, selectedHotspot, setCurrentProject } = useAppStore();
  const [activeTab, setActiveTab] = useState<"project" | "asset" | "hotspot">(
    "project"
  );
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Estados para las propiedades
  const [projectSettings, setProjectSettings] = useState<ProjectSettings>({
    title: "",
    description: "",
    visibility: "private",
    allowEmbedding: false,
    allowDownload: false,
    autoPlay: false,
    showControls: true,
    backgroundColor: "#ffffff",
    theme: "light",
  });

  const [assetSettings, setAssetSettings] = useState<AssetSettings>({
    name: "",
    alt: "",
    quality: 85,
    format: "original",
    compression: 0,
  });

  const [hotspotSettings, setHotspotSettings] = useState({
    title: "",
    description: "",
    position: { x: 0, y: 0, z: 0 },
    visible: true,
    interactive: true,
    size: 1,
    color: "#3b82f6",
    animation: "none" as "none" | "pulse" | "bounce" | "fade",
  });

  // Cargar datos iniciales
  useEffect(() => {
    if (currentProject) {
      setProjectSettings(prev => ({
        ...prev,
        title: currentProject.title || "",
        description: currentProject.description || "",
        visibility:
          (currentProject.settings as ExtendedProjectSettings)?.visibility ||
          "private",
        allowEmbedding:
          (currentProject.settings as ExtendedProjectSettings)
            ?.allowEmbedding || false,
        allowDownload:
          (currentProject.settings as ExtendedProjectSettings)?.allowDownload ||
          false,
        autoPlay:
          (currentProject.settings as ExtendedProjectSettings)?.autoPlay ||
          false,
        showControls:
          (currentProject.settings as ExtendedProjectSettings)?.showControls ??
          true,
        backgroundColor:
          (currentProject.settings as ExtendedProjectSettings)
            ?.backgroundColor || "#ffffff",
        theme:
          (currentProject.settings as ExtendedProjectSettings)?.theme ||
          "light",
      }));
    }
  }, [currentProject]);

  useEffect(() => {
    if (selectedHotspot) {
      setHotspotSettings({
        title: selectedHotspot.content.title || "",
        description: selectedHotspot.content.description || "",
        position: {
          x: selectedHotspot.position.x,
          y: selectedHotspot.position.y,
          z: selectedHotspot.position.z || 0,
        },
        visible: selectedHotspot.settings?.visible ?? true,
        interactive: selectedHotspot.settings?.interactive ?? true,
        size: 1,
        color: "#3b82f6",
        animation: "none",
      });
      setActiveTab("hotspot");
    }
  }, [selectedHotspot]);

  const handleProjectSave = async () => {
    if (!currentProject) return;

    const updatedProject = {
      ...currentProject,
      title: projectSettings.title,
      description: projectSettings.description,
      settings: {
        ...currentProject.settings,
        visibility: projectSettings.visibility,
        allowEmbedding: projectSettings.allowEmbedding,
        allowDownload: projectSettings.allowDownload,
        autoPlay: projectSettings.autoPlay,
        showControls: projectSettings.showControls,
        backgroundColor: projectSettings.backgroundColor,
        theme: {
          primaryColor: "#3b82f6",
          backgroundColor: projectSettings.backgroundColor,
          textColor: projectSettings.theme === "dark" ? "#ffffff" : "#000000",
        },
      },
      updatedAt: new Date(),
    };

    setCurrentProject(updatedProject);
    setIsEditing(false);
    setHasChanges(false);
  };

  const handleHotspotSave = () => {
    if (!selectedHotspot) return;

    // Aquí se actualizaría en el store
    setIsEditing(false);
    setHasChanges(false);
  };

  const handleReset = () => {
    if (currentProject) {
      setProjectSettings({
        title: currentProject.title || "",
        description: currentProject.description || "",
        visibility: "private",
        allowEmbedding: false,
        allowDownload: false,
        autoPlay: false,
        showControls: true,
        backgroundColor: "#ffffff",
        theme: "light",
      });
    }
    setIsEditing(false);
    setHasChanges(false);
  };

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <Settings className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No hay proyecto cargado</p>
          <p className="text-sm">
            Selecciona un proyecto para ver sus propiedades
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-test={TID.PROPERTIES_PANEL}
      className="h-full flex flex-col bg-white"
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Propiedades</h2>
          <div className="flex items-center space-x-2">
            {hasChanges && (
              <Badge variant="secondary" className="text-xs">
                Cambios sin guardar
              </Badge>
            )}
            {isEditing ? (
              <>
                <Button onClick={handleReset} variant="outline" size="sm">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={handleProjectSave} size="sm">
                  <Save className="w-4 h-4 mr-2" />
                  Guardar
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)} size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </Button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1">
          {[
            {
              id: "project",
              label: "Proyecto",
              icon: Settings,
              testId: TID.PROJECT_TAB,
            },
            { id: "asset", label: "Asset", icon: Image },
            {
              id: "hotspot",
              label: "Hotspot",
              icon: MapPin,
              testId: TID.HOTSPOT_TAB,
            },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                data-test={tab.testId}
                onClick={() =>
                  setActiveTab(tab.id as "project" | "asset" | "hotspot")
                }
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "project" && (
          <div className="space-y-6">
            {/* Información básica */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <Info className="w-4 h-4" />
                  <span>Información básica</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="projectTitle">Título del proyecto</Label>
                  <Input
                    id="projectTitle"
                    data-test={TID.PROJECT_TITLE}
                    value={projectSettings.title}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setProjectSettings(prev => ({
                        ...prev,
                        title: e.target.value,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                    placeholder="Nombre del proyecto"
                  />
                </div>

                <div>
                  <Label htmlFor="projectDescription">Descripción</Label>
                  <Textarea
                    id="projectDescription"
                    value={projectSettings.description}
                    onChange={e => {
                      setProjectSettings(prev => ({
                        ...prev,
                        description: e.target.value,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                    placeholder="Descripción del proyecto"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="projectVisibility">Visibilidad</Label>
                  <select
                    id="projectVisibility"
                    value={projectSettings.visibility}
                    onChange={e => {
                      setProjectSettings(prev => ({
                        ...prev,
                        visibility: e.target.value as
                          | "public"
                          | "private"
                          | "unlisted",
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="private">Privado</option>
                    <option value="unlisted">No listado</option>
                    <option value="public">Público</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Configuración de visualización */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>Configuración de visualización</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoPlay">Reproducción automática</Label>
                    <p className="text-sm text-gray-500">
                      Reproducir automáticamente al cargar
                    </p>
                  </div>
                  <Switch
                    id="autoPlay"
                    checked={projectSettings.autoPlay}
                    onCheckedChange={(checked: boolean) => {
                      setProjectSettings(prev => ({
                        ...prev,
                        autoPlay: checked,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="showControls">Mostrar controles</Label>
                    <p className="text-sm text-gray-500">
                      Mostrar controles de navegación
                    </p>
                  </div>
                  <Switch
                    id="showControls"
                    checked={projectSettings.showControls}
                    onCheckedChange={(checked: boolean) => {
                      setProjectSettings(prev => ({
                        ...prev,
                        showControls: checked,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                  />
                </div>

                <div>
                  <Label htmlFor="backgroundColor">Color de fondo</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={projectSettings.backgroundColor}
                      onChange={e => {
                        setProjectSettings(prev => ({
                          ...prev,
                          backgroundColor: e.target.value,
                        }));
                        setHasChanges(true);
                      }}
                      disabled={!isEditing}
                      className="w-10 h-10 rounded border"
                    />
                    <Input
                      value={projectSettings.backgroundColor}
                      onChange={e => {
                        setProjectSettings(prev => ({
                          ...prev,
                          backgroundColor: e.target.value,
                        }));
                        setHasChanges(true);
                      }}
                      disabled={!isEditing}
                      placeholder="#ffffff"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="theme">Tema</Label>
                  <select
                    id="theme"
                    value={projectSettings.theme}
                    onChange={e => {
                      setProjectSettings(prev => ({
                        ...prev,
                        theme: e.target.value as "light" | "dark" | "auto",
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="light">Claro</option>
                    <option value="dark">Oscuro</option>
                    <option value="auto">Automático</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Configuración de acceso */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Configuración de acceso</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="allowEmbedding">Permitir embebido</Label>
                    <p className="text-sm text-gray-500">
                      Permitir que otros sitios embeban este proyecto
                    </p>
                  </div>
                  <Switch
                    id="allowEmbedding"
                    checked={projectSettings.allowEmbedding}
                    onCheckedChange={(checked: boolean) => {
                      setProjectSettings(prev => ({
                        ...prev,
                        allowEmbedding: checked,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="allowDownload">Permitir descarga</Label>
                    <p className="text-sm text-gray-500">
                      Permitir descarga de assets
                    </p>
                  </div>
                  <Switch
                    id="allowDownload"
                    checked={projectSettings.allowDownload}
                    onCheckedChange={(checked: boolean) => {
                      setProjectSettings(prev => ({
                        ...prev,
                        allowDownload: checked,
                      }));
                      setHasChanges(true);
                    }}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Estadísticas del proyecto */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Estadísticas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Tipo</p>
                    <p className="font-medium">{currentProject.type}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Estado</p>
                    <Badge
                      variant={
                        currentProject.status === "PUBLISHED"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {currentProject.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-gray-500">Creado</p>
                    <p className="font-medium">
                      {currentProject.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Actualizado</p>
                    <p className="font-medium">
                      {currentProject.updatedAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "asset" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  {/* eslint-disable-next-line jsx-a11y/alt-text */}
                  <Image className="w-4 h-4" />
                  <span>Configuración del asset</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="assetName">Nombre del archivo</Label>
                  <Input
                    id="assetName"
                    value={assetSettings.name}
                    onChange={e =>
                      setAssetSettings(prev => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Nombre del archivo"
                  />
                </div>

                <div>
                  <Label htmlFor="assetAlt">Texto alternativo</Label>
                  <Input
                    id="assetAlt"
                    value={assetSettings.alt}
                    onChange={e =>
                      setAssetSettings(prev => ({
                        ...prev,
                        alt: e.target.value,
                      }))
                    }
                    placeholder="Descripción para accesibilidad"
                  />
                </div>

                <div>
                  <Label htmlFor="assetQuality">Calidad</Label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={assetSettings.quality}
                      onChange={e =>
                        setAssetSettings(prev => ({
                          ...prev,
                          quality: parseInt(e.target.value),
                        }))
                      }
                      className="flex-1"
                    />
                    <span className="text-sm text-gray-500 w-12">
                      {assetSettings.quality}%
                    </span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="assetFormat">Formato</Label>
                  <select
                    id="assetFormat"
                    value={assetSettings.format}
                    onChange={e =>
                      setAssetSettings(prev => ({
                        ...prev,
                        format: e.target.value as
                          | "original"
                          | "webp"
                          | "jpeg"
                          | "png",
                      }))
                    }
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="original">Original</option>
                    <option value="webp">WebP</option>
                    <option value="jpeg">JPEG</option>
                    <option value="png">PNG</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "hotspot" && selectedHotspot && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Propiedades del hotspot</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="hotspotTitle">Título</Label>
                  <Input
                    id="hotspotTitle"
                    value={hotspotSettings.title}
                    onChange={e => {
                      setHotspotSettings(prev => ({
                        ...prev,
                        title: e.target.value,
                      }));
                      setHasChanges(true);
                    }}
                    placeholder="Título del hotspot"
                  />
                </div>

                <div>
                  <Label htmlFor="hotspotDescription">Descripción</Label>
                  <Textarea
                    id="hotspotDescription"
                    value={hotspotSettings.description}
                    onChange={e => {
                      setHotspotSettings(prev => ({
                        ...prev,
                        description: e.target.value,
                      }));
                      setHasChanges(true);
                    }}
                    placeholder="Descripción del hotspot"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <Label htmlFor="hotspotX">Posición X</Label>
                    <Input
                      id="hotspotX"
                      type="number"
                      value={hotspotSettings.position.x}
                      onChange={e => {
                        setHotspotSettings(prev => ({
                          ...prev,
                          position: {
                            ...prev.position,
                            x: parseFloat(e.target.value) || 0,
                          },
                        }));
                        setHasChanges(true);
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hotspotY">Posición Y</Label>
                    <Input
                      id="hotspotY"
                      type="number"
                      value={hotspotSettings.position.y}
                      onChange={e => {
                        setHotspotSettings(prev => ({
                          ...prev,
                          position: {
                            ...prev.position,
                            y: parseFloat(e.target.value) || 0,
                          },
                        }));
                        setHasChanges(true);
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hotspotZ">Posición Z</Label>
                    <Input
                      id="hotspotZ"
                      type="number"
                      value={hotspotSettings.position.z || 0}
                      onChange={e => {
                        setHotspotSettings(prev => ({
                          ...prev,
                          position: {
                            ...prev.position,
                            z: parseFloat(e.target.value) || 0,
                          },
                        }));
                        setHasChanges(true);
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="hotspotVisible">Visible</Label>
                    <p className="text-sm text-gray-500">Mostrar el hotspot</p>
                  </div>
                  <Switch
                    id="hotspotVisible"
                    checked={hotspotSettings.visible}
                    onCheckedChange={checked => {
                      setHotspotSettings(prev => ({
                        ...prev,
                        visible: checked,
                      }));
                      setHasChanges(true);
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="hotspotInteractive">Interactivo</Label>
                    <p className="text-sm text-gray-500">
                      Permitir interacción
                    </p>
                  </div>
                  <Switch
                    id="hotspotInteractive"
                    checked={hotspotSettings.interactive}
                    onCheckedChange={checked => {
                      setHotspotSettings(prev => ({
                        ...prev,
                        interactive: checked,
                      }));
                      setHasChanges(true);
                    }}
                  />
                </div>

                <div>
                  <Label htmlFor="hotspotColor">Color</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <input
                      type="color"
                      value={hotspotSettings.color}
                      onChange={e => {
                        setHotspotSettings(prev => ({
                          ...prev,
                          color: e.target.value,
                        }));
                        setHasChanges(true);
                      }}
                      className="w-10 h-10 rounded border"
                    />
                    <Input
                      value={hotspotSettings.color}
                      onChange={e => {
                        setHotspotSettings(prev => ({
                          ...prev,
                          color: e.target.value,
                        }));
                        setHasChanges(true);
                      }}
                      placeholder="#3b82f6"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="hotspotAnimation">Animación</Label>
                  <select
                    id="hotspotAnimation"
                    value={hotspotSettings.animation}
                    onChange={e => {
                      setHotspotSettings(prev => ({
                        ...prev,
                        animation: e.target.value as
                          | "none"
                          | "pulse"
                          | "bounce"
                          | "fade",
                      }));
                      setHasChanges(true);
                    }}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="none">Sin animación</option>
                    <option value="pulse">Pulso</option>
                    <option value="bounce">Rebote</option>
                    <option value="fade">Desvanecimiento</option>
                  </select>
                </div>

                {hasChanges && (
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleHotspotSave} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar cambios
                    </Button>
                    <Button onClick={handleReset} variant="outline">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "hotspot" && !selectedHotspot && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No hay hotspot seleccionado</p>
              <p className="text-sm">
                Selecciona un hotspot para ver sus propiedades
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
