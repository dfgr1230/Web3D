"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useAppStore } from "@/store";
import NextImage from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TID } from "@/test-ids";
import {
  Upload,
  Image,
  Box,
  GitBranch,
  CheckCircle,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";

interface UploadZoneProps {
  onUploadStart?: () => void;
  onUploadComplete?: () => void;
}

export function UploadZone({
  onUploadStart,
  onUploadComplete,
}: UploadZoneProps) {
  const { createProject, setCurrentProject } = useAppStore();
  const [selectedType, setSelectedType] = useState<
    "IMAGE_360" | "MODEL_3D" | "SCENARIO"
  >("IMAGE_360");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Validar tipo de archivo
      const validImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];
      const valid3DTypes = [
        "model/gltf-binary",
        "model/gltf+json",
        "application/octet-stream",
      ];

      if (
        selectedType === "IMAGE_360" &&
        !validImageTypes.includes(file.type)
      ) {
        setError("Por favor selecciona una imagen válida (JPEG, PNG, WebP)");
        return;
      }

      if (
        selectedType === "MODEL_3D" &&
        !valid3DTypes.includes(file.type) &&
        !file.name.endsWith(".glb") &&
        !file.name.endsWith(".gltf")
      ) {
        setError("Por favor selecciona un modelo 3D válido (GLB, GLTF)");
        return;
      }

      // Validar tamaño (máximo 50MB)
      if (file.size > 50 * 1024 * 1024) {
        setError("El archivo es demasiado grande. Máximo 50MB permitido.");
        return;
      }

      setError(null);
      setUploadedFile(file);

      // Crear preview para imágenes
      if (selectedType === "IMAGE_360") {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      }
    },
    [selectedType]
  );

  // Función para manejar archivos inválidos
  const handleInvalidFile = useCallback(() => {
    if (selectedType === "IMAGE_360") {
      setError("Por favor selecciona una imagen válida (JPEG, PNG, WebP)");
    } else if (selectedType === "MODEL_3D") {
      setError("Por favor selecciona un modelo 3D válido (GLB, GLTF)");
    } else {
      setError("Tipo de archivo no soportado");
    }
    setUploadedFile(null);
    setPreviewUrl(null);
  }, [selectedType]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected: () => {
      handleInvalidFile();
    },
    accept:
      selectedType === "IMAGE_360"
        ? { "image/*": [".jpeg", ".jpg", ".png", ".webp"] }
        : { "model/*": [".glb", ".gltf"] },
    multiple: false,
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  const handleCreateProject = async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    onUploadStart?.();

    try {
      // Simular procesamiento de archivo
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Crear proyecto en el store
      const project = await createProject({
        title: uploadedFile.name.replace(/\.[^/.]+$/, ""),
        type: selectedType,
        description: `Proyecto ${selectedType === "IMAGE_360" ? "360°" : selectedType === "MODEL_3D" ? "3D" : "Escenario"} creado desde ${uploadedFile.name}`,
        userId: "user-123", // TODO: Obtener del auth
        settings: {
          quality: "high",
          compression: "auto",
          aiEnabled: true,
          hotspots: [],
          initialView: {
            zoom: 1,
            rotation: { x: 0, y: 0, z: 0 },
            position: { x: 0, y: 0, z: 0 },
          },
          // URL de la imagen para el viewer
          imageUrl: selectedType === "IMAGE_360" ? previewUrl : undefined,
        },
      });

      // Establecer como proyecto actual
      setCurrentProject(project);
    } catch (err) {
      setError("Error al crear el proyecto. Intenta nuevamente.");
      console.error("Error creating project:", err);
    } finally {
      setIsProcessing(false);
      // Ocultar el overlay después de completar
      onUploadComplete?.();
    }
  };

  const handleTypeChange = (type: "IMAGE_360" | "MODEL_3D" | "SCENARIO") => {
    setSelectedType(type);
    setUploadedFile(null);
    setPreviewUrl(null);
    setError(null);
  };

  const projectTypes = [
    {
      id: "IMAGE_360" as const,
      title: "Vista 360°",
      description: "Imagen panorámica interactiva",
      icon: Image,
      features: ["Hotspots esféricos", "Navegación suave", "Compatible con VR"],
    },
    {
      id: "MODEL_3D" as const,
      title: "Modelo 3D",
      description: "Modelo tridimensional interactivo",
      icon: Box,
      features: ["Hotspots 3D", "Controles de cámara", "Zoom y rotación"],
    },
    {
      id: "SCENARIO" as const,
      title: "Escenario",
      description: "Experiencia ramificada con quizzes",
      icon: GitBranch,
      features: ["Nodos ramificados", "Quizzes integrados", "Métricas xAPI"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Crea tu experiencia inmersiva
          </h1>
          <p className="text-lg text-gray-600">
            Sube una imagen panorámica, modelo 3D o crea un escenario
            interactivo
          </p>
        </div>

        {/* Tipo de proyecto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projectTypes.map(type => {
            const testId =
              type.id === "IMAGE_360"
                ? TID.SELECT_360
                : type.id === "MODEL_3D"
                  ? TID.SELECT_3D
                  : TID.SELECT_SCENARIO;
            return (
              <Card
                key={type.id}
                data-test={testId}
                role="button"
                tabIndex={0}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedType === type.id
                    ? "ring-2 ring-blue-500 bg-blue-50"
                    : "hover:shadow-md"
                }`}
                onClick={() => handleTypeChange(type.id)}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleTypeChange(type.id);
                  }
                }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <type.icon className="w-6 h-6 text-blue-600" />
                    <div>
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                      <p className="text-sm text-gray-600">
                        {type.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {type.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Zona de upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Subir archivo</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Dropzone */}
            <div
              {...getRootProps()}
              data-test={TID.UPLOAD_ZONE}
              role="button"
              tabIndex={0}
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                isDragActive
                  ? "border-blue-500 bg-blue-50"
                  : uploadedFile
                    ? "border-green-500 bg-green-50"
                    : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <input {...getInputProps()} />

              {uploadedFile ? (
                <div className="space-y-4">
                  <div
                    data-test={TID.FILE_UPLOADED}
                    className="flex items-center justify-center space-x-2 text-green-600"
                  >
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-medium">Archivo cargado</span>
                  </div>

                  <div className="text-sm text-gray-600">
                    <p>
                      <strong>Nombre:</strong> {uploadedFile.name}
                    </p>
                    <p>
                      <strong>Tamaño:</strong>{" "}
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <p>
                      <strong>Tipo:</strong>{" "}
                      {uploadedFile.type || "Desconocido"}
                    </p>
                  </div>

                  {/* Preview para imágenes */}
                  {selectedType === "IMAGE_360" && previewUrl && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          Vista previa:
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={e => {
                            e.stopPropagation();
                            setShowPreview(!showPreview);
                          }}
                        >
                          {showPreview ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                          {showPreview ? "Ocultar" : "Mostrar"}
                        </Button>
                      </div>

                      {showPreview && (
                        <div className="relative w-full h-64 rounded-lg overflow-hidden border">
                          <NextImage
                            src={previewUrl}
                            alt="Vista previa de imagen 360°"
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <div className="bg-white/90 rounded-lg px-3 py-1 text-sm font-medium">
                              Vista previa 360°
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <Button
                    data-test={TID.CREATE_PROJECT}
                    onClick={e => {
                      e.stopPropagation();
                      handleCreateProject();
                    }}
                    disabled={isProcessing}
                    className="w-full"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        <span data-test={TID.PROCESSING}>Procesando...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Crear proyecto
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 mx-auto text-gray-400" />
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      {isDragActive
                        ? "Suelta el archivo aquí"
                        : "Arrastra y suelta tu archivo"}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      o haz clic para seleccionar
                    </p>
                  </div>

                  <div className="text-xs text-gray-500">
                    {selectedType === "IMAGE_360" && (
                      <span data-test={TID.FORMATS_360}>
                        Formatos soportados: JPEG, PNG, WebP (máx. 50MB)
                      </span>
                    )}
                    {selectedType === "MODEL_3D" && (
                      <span data-test={TID.FORMATS_3D}>
                        Formatos soportados: GLB, GLTF (máx. 50MB)
                      </span>
                    )}
                    {selectedType === "SCENARIO" && (
                      <span data-test={TID.FORMATS_SCENARIO}>
                        Crea un escenario desde cero
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div
                data-test={TID.ERROR_MESSAGE}
                className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg"
              >
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            {/* Información adicional */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">
                ¿Qué puedes hacer?
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>
                  • Agregar hotspots interactivos con contenido multimedia
                </li>
                <li>• Configurar rutas de navegación personalizadas</li>
                <li>
                  • Integrar con IA para detección automática de puntos de
                  interés
                </li>
                <li>• Exportar y compartir tu experiencia</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
