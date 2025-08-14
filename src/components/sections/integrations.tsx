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
  BookOpen,
  Shield,
  Cloud,
  Palette,
  Image,
  Zap,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const integrations = [
  {
    category: "LMS & Educación",
    items: [
      {
        name: "LTI",
        description:
          "Integración completa con sistemas LMS como Moodle, Canvas y Blackboard",
        icon: BookOpen,
        status: "Disponible",
        color: "bg-blue-100 text-blue-600",
      },
      {
        name: "SSO",
        description: "Single Sign-On para empresas y instituciones educativas",
        icon: Shield,
        status: "Disponible",
        color: "bg-green-100 text-green-600",
      },
    ],
  },
  {
    category: "Almacenamiento",
    items: [
      {
        name: "OneDrive",
        description:
          "Acceso directo a archivos almacenados en Microsoft OneDrive",
        icon: Cloud,
        status: "Disponible",
        color: "bg-blue-100 text-blue-600",
      },
      {
        name: "Google Drive",
        description:
          "Integración con Google Drive para importar y exportar archivos",
        icon: Cloud,
        status: "Disponible",
        color: "bg-green-100 text-green-600",
      },
    ],
  },
  {
    category: "Diseño & Contenido",
    items: [
      {
        name: "Canva",
        description:
          "Importa diseños y elementos visuales directamente desde Canva",
        icon: Palette,
        status: "Próximamente",
        color: "bg-purple-100 text-purple-600",
      },
      {
        name: "Unsplash",
        description:
          "Acceso a millones de imágenes de alta calidad para tus proyectos",
        icon: Image,
        status: "Disponible",
        color: "bg-pink-100 text-pink-600",
      },
    ],
  },
];

export function Integrations() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Integraciones
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Conecta con tus herramientas favoritas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Integra nuestra plataforma con tus sistemas existentes para un flujo
            de trabajo sin interrupciones
          </p>
        </div>

        {/* Integrations grid */}
        <div className="space-y-12">
          {integrations.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                {category.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <Card
                      key={itemIndex}
                      className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                            >
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <CardTitle className="text-lg font-semibold text-gray-900">
                                {item.name}
                              </CardTitle>
                              <div className="flex items-center space-x-2 mt-1">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span className="text-sm text-green-600 font-medium">
                                  {item.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </CardHeader>

                      <CardContent>
                        <CardDescription className="text-gray-600 leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* API section */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0 shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                API REST completa
              </CardTitle>
              <CardDescription className="text-lg text-gray-600 max-w-2xl mx-auto">
                Desarrolla integraciones personalizadas con nuestra API REST
                documentada. Accede a todas las funcionalidades
                programáticamente.
              </CardDescription>
            </CardHeader>

            <CardContent className="text-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Ver documentación
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Solicitar API key
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas una integración específica?
            </h3>
            <p className="text-gray-600 mb-6">
              Nuestro equipo puede desarrollar integraciones personalizadas para
              tu flujo de trabajo
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Contactar desarrollo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
