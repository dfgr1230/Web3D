"use client";

import { useState, useCallback, memo } from "react";
import { useAppStore } from "@/store";
import { ExportService, ExportOptions } from "@/services/export-service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AnimatedButton } from "@/components/animations/animated-button";
import { TransitionWrapper } from "@/components/animations/transition-wrapper";
import {
  Download,
  FileText,
  Code,
  Package,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface ExportPanelProps {
  onClose?: () => void;
}

const exportFormats = [
  {
    value: "glb",
    label: "GLB (3D Model)",
    icon: Package,
    description: "Modelo 3D con texturas",
  },
  {
    value: "html",
    label: "HTML Standalone",
    icon: Code,
    description: "Página web independiente",
  },
  {
    value: "json",
    label: "JSON (Datos)",
    icon: FileText,
    description: "Datos del proyecto",
  },
];

const qualityOptions = [
  { value: "low", label: "Baja", description: "Archivo más pequeño" },
  { value: "medium", label: "Media", description: "Balance calidad/tamaño" },
  { value: "high", label: "Alta", description: "Máxima calidad" },
];

export const ExportPanel = memo(function ExportPanel({
  onClose,
}: ExportPanelProps) {
  const { currentProject } = useAppStore();
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<{
    success: boolean;
    message: string;
    filename?: string;
  } | null>(null);

  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "html",
    includeHotspots: true,
    compress: true,
    quality: "medium",
  });

  const handleFormatChange = useCallback((format: string) => {
    setExportOptions(prev => ({
      ...prev,
      format: format as ExportOptions["format"],
    }));
  }, []);

  const handleQualityChange = useCallback((quality: string) => {
    setExportOptions(prev => ({
      ...prev,
      quality: quality as ExportOptions["quality"],
    }));
  }, []);

  const handleOptionChange = useCallback(
    (key: keyof ExportOptions, value: boolean) => {
      setExportOptions(prev => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleExport = useCallback(async () => {
    if (!currentProject) {
      setExportResult({
        success: false,
        message: "No hay proyecto cargado para exportar",
      });
      return;
    }

    setIsExporting(true);
    setExportResult(null);

    try {
      const result = await ExportService.exportProject(
        currentProject,
        exportOptions
      );

      if (result.success && result.data instanceof Blob && result.filename) {
        ExportService.downloadFile(result.data, result.filename);
        setExportResult({
          success: true,
          message: `Proyecto exportado exitosamente como ${result.filename}`,
          filename: result.filename,
        });
      } else {
        setExportResult({
          success: false,
          message: result.error || "Error desconocido al exportar",
        });
      }
    } catch (error) {
      setExportResult({
        success: false,
        message: `Error al exportar: ${error instanceof Error ? error.message : "Error desconocido"}`,
      });
    } finally {
      setIsExporting(false);
    }
  }, [currentProject, exportOptions]);

  const selectedFormat = exportFormats.find(
    f => f.value === exportOptions.format
  );

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No hay proyecto cargado
      </div>
    );
  }

  return (
    <TransitionWrapper animation="slideLeft" duration={0.3}>
      <div className="h-full flex flex-col bg-white border-l border-gray-200">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {onClose && (
                <AnimatedButton
                  variant="ghost"
                  size="sm"
                  animation="slide"
                  onClick={onClose}
                  className="mr-2"
                >
                  ← Volver
                </AnimatedButton>
              )}
              <h2 className="text-lg font-semibold text-gray-900">
                Exportar Proyecto
              </h2>
            </div>
            <Badge variant="secondary" className="text-xs">
              {currentProject.type}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Project Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Información del Proyecto
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <Label className="text-sm font-medium">Título</Label>
                <p className="text-sm text-gray-600">
                  {currentProject.title || "Sin título"}
                </p>
              </div>
              <div>
                <Label className="text-sm font-medium">Descripción</Label>
                <p className="text-sm text-gray-600">
                  {currentProject.description || "Sin descripción"}
                </p>
              </div>
              <div>
                <Label className="text-sm font-medium">Hotspots</Label>
                <p className="text-sm text-gray-600">
                  {currentProject.hotspots?.length || 0} hotspots creados
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Format Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Formato de Exportación
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select
                value={exportOptions.format}
                onValueChange={handleFormatChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar formato" />
                </SelectTrigger>
                <SelectContent>
                  {exportFormats.map(format => {
                    const Icon = format.icon;
                    return (
                      <SelectItem key={format.value} value={format.value}>
                        <div className="flex items-center space-x-2">
                          <Icon className="w-4 h-4" />
                          <div>
                            <div className="font-medium">{format.label}</div>
                            <div className="text-xs text-gray-500">
                              {format.description}
                            </div>
                          </div>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              {selectedFormat && (
                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-md">
                  <selectedFormat.icon className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-medium text-sm">
                      {selectedFormat.label}
                    </div>
                    <div className="text-xs text-gray-500">
                      {selectedFormat.description}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quality Settings */}
          {exportOptions.format === "glb" && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Calidad de Exportación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Select
                  value={exportOptions.quality}
                  onValueChange={handleQualityChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar calidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {qualityOptions.map(quality => (
                      <SelectItem key={quality.value} value={quality.value}>
                        <div>
                          <div className="font-medium">{quality.label}</div>
                          <div className="text-xs text-gray-500">
                            {quality.description}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {/* Export Options */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Opciones de Exportación
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">
                    Incluir Hotspots
                  </Label>
                  <p className="text-xs text-gray-500">
                    Exportar hotspots con el proyecto
                  </p>
                </div>
                <Switch
                  checked={exportOptions.includeHotspots}
                  onCheckedChange={checked =>
                    handleOptionChange("includeHotspots", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Comprimir</Label>
                  <p className="text-xs text-gray-500">
                    Reducir tamaño del archivo
                  </p>
                </div>
                <Switch
                  checked={exportOptions.compress}
                  onCheckedChange={checked =>
                    handleOptionChange("compress", checked)
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Export Result */}
          {exportResult && (
            <TransitionWrapper animation="fade" duration={0.3}>
              <Card
                className={
                  exportResult.success
                    ? "border-green-200 bg-green-50"
                    : "border-red-200 bg-red-50"
                }
              >
                <CardContent className="pt-4">
                  <div className="flex items-center space-x-2">
                    {exportResult.success ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    )}
                    <div>
                      <p
                        className={`text-sm font-medium ${exportResult.success ? "text-green-800" : "text-red-800"}`}
                      >
                        {exportResult.message}
                      </p>
                      {exportResult.filename && (
                        <p className="text-xs text-green-600 mt-1">
                          Archivo: {exportResult.filename}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TransitionWrapper>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <AnimatedButton
            onClick={handleExport}
            disabled={isExporting}
            className="w-full"
            animation="scale"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Exportando...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Exportar Proyecto
              </>
            )}
          </AnimatedButton>
        </div>
      </div>
    </TransitionWrapper>
  );
});
