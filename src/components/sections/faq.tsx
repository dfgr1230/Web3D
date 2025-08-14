"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "¿Qué tipos de archivos puedo subir?",
    answer:
      "Soportamos imágenes panorámicas (JPG, PNG, WebP), múltiples fotos para fotogrametría, y modelos 3D (GLB, GLTF). El tamaño máximo por archivo es de 100MB.",
    category: "Técnico",
  },
  {
    question: "¿Cómo funciona la detección automática de hotspots?",
    answer:
      "Nuestra IA analiza tu imagen y identifica automáticamente puntos de interés como objetos, texturas, o áreas de contraste. Puedes aceptar, modificar o rechazar las sugerencias.",
    category: "IA",
  },
  {
    question: "¿Puedo integrar las experiencias en mi LMS?",
    answer:
      "Sí, ofrecemos integración LTI completa con Moodle, Canvas, Blackboard y otros sistemas LMS. También proporcionamos código iframe para cualquier plataforma web.",
    category: "Integración",
  },
  {
    question: "¿Qué analíticas obtengo?",
    answer:
      "Acceso a vistas, tiempo de permanencia, mapa de clics, rutas de navegación, y métricas de engagement. Puedes exportar los datos en CSV o integrarlos con Google Analytics.",
    category: "Analíticas",
  },
  {
    question: "¿Es compatible con dispositivos móviles?",
    answer:
      "Sí, todas las experiencias son completamente responsivas y optimizadas para móviles. Incluye soporte para gestos táctiles y navegación por giroscopio.",
    category: "Móvil",
  },
  {
    question: "¿Qué idiomas soportan?",
    answer:
      "Actualmente soportamos español e inglés, con traducción automática de contenido. Estamos trabajando en soporte para más idiomas.",
    category: "Idiomas",
  },
  {
    question: "¿Puedo usar mis propios dominios?",
    answer:
      "Sí, en los planes Team y Enterprise puedes usar tu propio dominio personalizado. También ofrecemos subdominios personalizados.",
    category: "Dominios",
  },
  {
    question: "¿Hay límites en el número de proyectos?",
    answer:
      "El plan gratuito incluye 3 proyectos. Los planes pagos incluyen proyectos ilimitados con diferentes límites de almacenamiento.",
    category: "Planes",
  },
  {
    question: "¿Ofrecen soporte técnico?",
    answer:
      "Sí, ofrecemos soporte por email, chat en vivo y documentación completa. Los planes Enterprise incluyen soporte telefónico prioritario.",
    category: "Soporte",
  },
  {
    question: "¿Puedo exportar mis proyectos?",
    answer:
      "Sí, puedes exportar tus proyectos en varios formatos incluyendo HTML, iframe embebido, o como archivos independientes para uso offline.",
    category: "Exportación",
  },
];

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            FAQ
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Preguntas frecuentes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Resolvemos las dudas más comunes sobre nuestra plataforma
          </p>
        </div>

        {/* FAQ grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
            >
              <CardHeader
                className="pb-4 cursor-pointer"
                onClick={() => toggleItem(index)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {faq.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {faq.question}
                    </CardTitle>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    {openItems.includes(index) ? (
                      <ChevronUp className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    )}
                  </div>
                </div>
              </CardHeader>

              {openItems.includes(index) && (
                <CardContent className="pt-0">
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </CardDescription>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿No encuentras tu respuesta?
            </h3>
            <p className="text-gray-600 mb-6">
              Nuestro equipo de soporte está aquí para ayudarte con cualquier
              pregunta específica
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Contactar soporte
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Ver documentación completa
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
