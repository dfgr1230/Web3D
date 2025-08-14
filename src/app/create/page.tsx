import { Metadata } from "next";
import { CreateEditor } from "@/components/editor/create-editor";

export const metadata: Metadata = {
  title: "Crear Experiencia - Plataforma 3D Inmersiva",
  description:
    "Crea experiencias interactivas inmersivas en 2D, 3D y 360°. Editor unificado con IA asistida.",
};

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <CreateEditor />
    </div>
  );
}
