"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Directora de Educación Digital",
    company: "Universidad Complutense",
    avatar: "/avatars/maria.jpg",
    content:
      "La plataforma ha revolucionado la forma en que enseñamos historia del arte. Los estudiantes pueden explorar museos virtuales con hotspots interactivos que hacen el aprendizaje mucho más inmersivo y memorable.",
    rating: 5,
    initials: "MG",
  },
  {
    name: "Carlos Rodríguez",
    role: "Jefe de Formación",
    company: "TechCorp",
    avatar: "/avatars/carlos.jpg",
    content:
      "Implementamos la plataforma para nuestro programa de onboarding y los resultados han sido excepcionales. Los nuevos empleados se sienten más preparados y comprometidos desde el primer día.",
    rating: 5,
    initials: "CR",
  },
  {
    name: "Ana Martínez",
    role: "Conservadora",
    company: "Museo del Prado",
    avatar: "/avatars/ana.jpg",
    content:
      "Las experiencias 360° que hemos creado permiten a visitantes de todo el mundo explorar nuestras exposiciones. La calidad visual y la interactividad son impresionantes.",
    rating: 5,
    initials: "AM",
  },
  {
    name: "David López",
    role: "Director de Marketing",
    company: "FashionBrand",
    avatar: "/avatars/david.jpg",
    content:
      "Los catálogos interactivos 360° han aumentado nuestras conversiones un 40%. Los clientes pueden ver los productos desde todos los ángulos antes de comprar.",
    rating: 5,
    initials: "DL",
  },
  {
    name: "Laura Sánchez",
    role: "Profesora de Arquitectura",
    company: "Universidad Politécnica",
    avatar: "/avatars/laura.jpg",
    content:
      "La función de fotogrametría es increíble. Mis estudiantes pueden crear modelos 3D detallados de edificios históricos y añadir información contextual con hotspots.",
    rating: 5,
    initials: "LS",
  },
  {
    name: "Roberto Fernández",
    role: "CEO",
    company: "StartupVR",
    avatar: "/avatars/roberto.jpg",
    content:
      "Como startup, necesitábamos una solución asequible pero potente. Esta plataforma nos permite crear experiencias VR de alta calidad sin una inversión masiva en desarrollo.",
    rating: 5,
    initials: "RF",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Testimonios
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre cómo organizaciones de todo el mundo están transformando
            sus experiencias con nuestra plataforma
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.name}
                      />
                      <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}
                      </p>
                      <p className="text-sm text-gray-500">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-gray-300 group-hover:text-blue-400 transition-colors" />
                </div>
              </CardHeader>

              <CardContent>
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Content */}
                <CardDescription className="text-gray-600 leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600">Valoración promedio</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">Clientes satisfechos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
            <div className="text-sm text-gray-600">Organizaciones</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
            <div className="text-sm text-gray-600">Experiencias creadas</div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Únete a nuestros clientes satisfechos
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza a crear experiencias inmersivas hoy mismo y descubre por
              qué miles de organizaciones confían en nuestra plataforma
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Comenzar gratis
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Ver más casos de éxito
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
