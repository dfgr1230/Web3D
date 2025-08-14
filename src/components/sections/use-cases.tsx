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
  GraduationCap,
  Building2,
  Building,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const useCases = [
  {
    icon: GraduationCap,
    title: "Educación",
    description:
      "Tours virtuales de museos, clases inmersivas y experiencias de aprendizaje interactivas.",
    features: [
      "Tours virtuales",
      "Clases inmersivas",
      "Evaluaciones interactivas",
    ],
    color: "bg-blue-100 text-blue-600",
    iconColor: "text-blue-600",
    href: "/soluciones/educacion",
  },
  {
    icon: Building2,
    title: "Formación corporativa",
    description:
      "Entrenamientos inmersivos, onboarding virtual y simulaciones de trabajo.",
    features: ["Entrenamientos", "Onboarding", "Simulaciones"],
    color: "bg-green-100 text-green-600",
    iconColor: "text-green-600",
    href: "/soluciones/corporativo",
  },
  {
    icon: Building,
    title: "Museos",
    description:
      "Exposiciones interactivas, tours guiados y experiencias culturales inmersivas.",
    features: ["Exposiciones", "Tours guiados", "Experiencias culturales"],
    color: "bg-purple-100 text-purple-600",
    iconColor: "text-purple-600",
    href: "/soluciones/museos",
  },
  {
    icon: ShoppingCart,
    title: "Marketing",
    description:
      "Productos 360°, catálogos interactivos y experiencias de marca inmersivas.",
    features: ["Productos 360°", "Catálogos", "Experiencias de marca"],
    color: "bg-orange-100 text-orange-600",
    iconColor: "text-orange-600",
    href: "/soluciones/marketing",
  },
];

export function UseCases() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Casos de uso
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Soluciones para cada sector
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre cómo diferentes industrias están utilizando nuestra
            plataforma para crear experiencias inmersivas únicas
          </p>
        </div>

        {/* Use cases grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 rounded-lg ${useCase.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-6 h-6 ${useCase.iconColor}`} />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold text-gray-900">
                          {useCase.title}
                        </CardTitle>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-gray-600 mb-6 leading-relaxed">
                    {useCase.description}
                  </CardDescription>

                  {/* Features */}
                  <div className="space-y-2">
                    {useCase.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <span className="text-sm text-gray-700 font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-6">
                    <Link
                      href={useCase.href}
                      className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      Saber más
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿No ves tu sector?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nuestra plataforma es flexible y se adapta a cualquier necesidad.
              Contáctanos para crear una solución personalizada para tu
              industria.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Contactar ventas
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Solicitar demo personalizado
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
