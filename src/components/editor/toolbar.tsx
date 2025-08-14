"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TID } from "@/test-ids";
import {
  Save,
  Eye,
  EyeOff,
  Maximize,
  Minimize,
  Undo,
  Redo,
  Settings,
  Share,
  Download,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/store";

export function Toolbar() {
  const {
    currentProject,
    isEditing,
    isFullscreen,
    setIsEditing,
    setIsFullscreen,
  } = useAppStore();

  if (!currentProject) return null;

  return (
    <div
      data-test={TID.EDITOR_TOOLBAR}
      className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4"
    >
      {/* Lado izquierdo - Información del proyecto */}
      <div className="flex items-center space-x-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            {currentProject.title}
          </h1>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {currentProject.type.toUpperCase()}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {currentProject.status}
            </Badge>
          </div>
        </div>
      </div>

      {/* Centro - Herramientas de edición */}
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsEditing(!isEditing)}
          className={isEditing ? "bg-blue-50 border-blue-200" : ""}
        >
          {isEditing ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
          <span className="ml-2">{isEditing ? "Vista" : "Editar"}</span>
        </Button>

        <Button variant="outline" size="sm">
          <Sparkles className="w-4 h-4" />
          <span className="ml-2">IA</span>
        </Button>

        <div className="w-px h-6 bg-gray-300 mx-2" />

        <Button variant="outline" size="sm">
          <Undo className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Redo className="w-4 h-4" />
        </Button>
      </div>

      {/* Lado derecho - Acciones */}
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4" />
        </Button>

        <Button variant="outline" size="sm">
          <Share className="w-4 h-4" />
        </Button>

        <Button variant="outline" size="sm">
          <Download className="w-4 h-4" />
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsFullscreen(!isFullscreen)}
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4" />
          ) : (
            <Maximize className="w-4 h-4" />
          )}
        </Button>

        <Button size="sm">
          <Save className="w-4 h-4" />
          <span className="ml-2">Guardar</span>
        </Button>
      </div>
    </div>
  );
}
