"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Brain, MousePointer, Share2 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Sube tu imagen",
    description:
      "Panorámica única o múltiples fotos para fotogrametría. Soporta formatos JPG, PNG, WebP y GLB.",
    badge: "1",
    color: "bg-blue-100 text-blue-600",
    iconColor: "text-blue-600",
  },
  {
    icon: Brain,
    title: "IA detecta puntos automáticamente",
    description:
      "Nuestra IA analiza tu imagen y sugiere hotspots en puntos de interés relevantes.",
    badge: "2",
    color: "bg-purple-100 text-purple-600",
    iconColor: "text-purple-600",
  },
  {
    icon: MousePointer,
    title: "Añade hotspots interactivos",
    description:
      "Personaliza contenido multimedia, enlaces, quizzes y más en cada punto de interés.",
    badge: "3",
    color: "bg-green-100 text-green-600",
    iconColor: "text-green-600",
  },
  {
    icon: Share2,
    title: "Publica y comparte",
    description:
      "Obtén un enlace directo, código iframe o integra en tu LMS. Analíticas en tiempo real.",
    badge: "4",
    color: "bg-orange-100 text-orange-600",
    iconColor: "text-orange-600",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Proceso simple
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Cómo funciona?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            En solo 4 pasos simples, transforma tus imágenes en experiencias
            interactivas inmersivas
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="relative group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
              >
                <CardHeader className="text-center pb-4">
                  {/* Badge */}
                  <div className="flex justify-center mb-4">
                    <Badge
                      className={`${step.color} text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center p-0`}
                    >
                      {step.badge}
                    </Badge>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div
                      className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-8 h-8 ${step.iconColor}`} />
                    </div>
                  </div>

                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {step.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>

                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-200 transform -translate-y-1/2">
                    <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-300"></div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Listo para empezar?
            </h3>
            <p className="text-gray-600 mb-6">
              Únete a miles de creadores que ya están transformando sus imágenes
              en experiencias inmersivas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Crear mi primer proyecto
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Ver ejemplos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
