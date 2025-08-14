"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  Headphones,
  Type,
  Keyboard,
  CheckCircle,
  Accessibility as AccessibilityIcon,
} from "lucide-react";

const accessibilityFeatures = [
  {
    icon: Eye,
    title: "Lector inmersivo",
    description:
      "Navegación por voz y descripción automática de elementos visuales para usuarios con discapacidad visual.",
    features: [
      "Navegación por voz",
      "Descripción automática",
      "Contraste alto",
    ],
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Headphones,
    title: "Transcripción automática",
    description:
      "Subtítulos y transcripciones automáticas para todo el contenido multimedia y audio.",
    features: [
      "Subtítulos automáticos",
      "Transcripciones",
      "Múltiples idiomas",
    ],
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Type,
    title: "Subtítulos inteligentes",
    description:
      "Sistema avanzado de subtítulos que se adapta al contenido y contexto de cada experiencia.",
    features: [
      "Subtítulos contextuales",
      "Sincronización perfecta",
      "Personalización",
    ],
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Keyboard,
    title: "Navegación por teclado",
    description:
      "Acceso completo mediante teclado con atajos personalizables y navegación lógica.",
    features: ["Atajos de teclado", "Navegación lógica", "Indicadores de foco"],
    color: "bg-orange-100 text-orange-600",
  },
];

const complianceFeatures = [
  "WCAG 2.2 AA compliance",
  "Section 508 compatible",
  "EN 301 549 V3.2.1",
  "Soporte para lectores de pantalla",
  "Navegación por voz",
  "Contraste de color optimizado",
  "Texto alternativo automático",
  "Estructura semántica correcta",
];

export function Accessibility() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Accesibilidad
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Experiencias inclusivas para todos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestra plataforma está diseñada para ser accesible desde el primer
            momento, cumpliendo con los más altos estándares de accesibilidad
            web
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {accessibilityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </CardDescription>

                  {/* Features list */}
                  <div className="space-y-2">
                    {feature.features.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Compliance section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <AccessibilityIcon className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Cumplimiento de estándares
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nuestra plataforma cumple con los estándares internacionales de
              accesibilidad para garantizar que todos los usuarios puedan
              disfrutar de nuestras experiencias
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {complianceFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg"
              >
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span className="text-sm text-gray-700 font-medium">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas características de accesibilidad específicas?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nuestro equipo puede implementar características de accesibilidad
              personalizadas para cumplir con los requisitos específicos de tu
              organización
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Solicitar auditoría de accesibilidad
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Ver certificaciones
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
