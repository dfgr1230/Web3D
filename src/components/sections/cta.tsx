"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Zap, Globe } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-blue-800/20"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-white/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 text-sm font-medium bg-white/20 text-white border-white/30"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            ¡Comienza gratis hoy mismo!
          </Badge>

          {/* Main heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            ¿Listo para crear experiencias inmersivas extraordinarias?
          </h2>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Únete a miles de creadores que ya están transformando sus imágenes
            en experiencias interactivas únicas
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Zap className="h-5 w-5 text-yellow-300" />
              <span className="text-sm font-medium">Sin configuración</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Globe className="h-5 w-5 text-green-300" />
              <span className="text-sm font-medium">Acceso inmediato</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <Sparkles className="h-5 w-5 text-pink-300" />
              <span className="text-sm font-medium">IA incluida</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/create">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-4 h-auto bg-white text-blue-600 hover:bg-gray-100"
              >
                Comenzar gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Link href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 h-auto border-white/30 text-white hover:bg-white/10"
              >
                Ver demo en vivo
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">0€</div>
              <div className="text-sm text-blue-100">Plan gratuito</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">3</div>
              <div className="text-sm text-blue-100">Proyectos gratis</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">5min</div>
              <div className="text-sm text-blue-100">Configuración</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-blue-100">Soporte</div>
            </div>
          </div>

          {/* Bottom text */}
          <div className="mt-12 text-center">
            <p className="text-blue-100 text-sm">
              No se requiere tarjeta de crédito • Cancelación en cualquier
              momento •
              <Link href="/privacy" className="underline hover:text-white ml-1">
                Política de privacidad
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
