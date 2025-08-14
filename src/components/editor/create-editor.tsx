"use client";

import { useState } from "react";
import { TID } from "@/test-ids";
import { Toolbar } from "./toolbar";
import { Viewer } from "./viewer";
import { PropertiesPanel } from "./properties-panel";
import { HotspotsPanel } from "./hotspots-panel";
import { UploadZone } from "./upload-zone";
import { ExportPanel } from "./export-panel";
import { useAppStore } from "@/store";

export function CreateEditor() {
  const { currentProject } = useAppStore();
  const [isUploading, setIsUploading] = useState(false);
  const [showExportPanel, setShowExportPanel] = useState(false);

  const handleUploadStart = () => {
    setIsUploading(true);
  };

  const handleUploadComplete = () => {
    setIsUploading(false);
  };

  // Si no hay proyecto cargado, mostrar zona de upload
  if (!currentProject) {
    return (
      <div
        data-test={TID.EDITOR_ROOT}
        className="h-screen flex items-center justify-center"
      >
        <UploadZone
          onUploadStart={handleUploadStart}
          onUploadComplete={handleUploadComplete}
        />
      </div>
    );
  }

  return (
    <div data-test={TID.EDITOR_ROOT} className="h-screen flex flex-col">
      {/* Toolbar superior */}
      <Toolbar />

      {/* Contenido principal - 3 paneles */}
      <div className="flex-1 flex overflow-hidden">
        {/* Panel izquierdo - Herramientas y propiedades */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <PropertiesPanel />
        </div>

        {/* Panel central - Viewer 360°/3D */}
        <div className="flex-1 bg-gray-900 relative">
          <Viewer
            imageUrl={currentProject?.settings?.imageUrl}
            hotspots={currentProject?.hotspots || []}
          />
        </div>

        {/* Panel derecho - Hotspots, exportación y contenido */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          {showExportPanel ? (
            <ExportPanel onClose={() => setShowExportPanel(false)} />
          ) : (
            <HotspotsPanel onExport={() => setShowExportPanel(true)} />
          )}
        </div>
      </div>

      {/* Overlay de carga */}
      {isUploading && (
        <div
          data-test={TID.PROCESSING}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Procesando archivo...</p>
          </div>
        </div>
      )}
    </div>
  );
}
