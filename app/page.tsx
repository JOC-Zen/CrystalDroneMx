"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Shield, Zap, Leaf, ArrowRight, CheckCircle2, Drone } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.jpg"
            alt="Drone cleaning skyscraper"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Limpieza de Altura, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Tecnología del Futuro
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Revolucionamos el mantenimiento de edificios con drones autónomos.
              Más seguro, más rápido y más eficiente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-[0_0_30px_-5px_var(--color-primary)]">
                <Link href="/agenda">
                  Cotizar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 border-white/20 hover:bg-white/10">
                <Link href="/servicios">
                  Ver Servicios
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por qué CrystalDroneMX?</h2>
            <p className="text-muted-foreground text-lg">La evolución de la limpieza industrial</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Seguridad Total",
                desc: "Eliminamos el riesgo humano. Sin andamios, sin cuerdas, sin peligros.",
                color: "text-blue-500"
              },
              {
                icon: Zap,
                title: "Máxima Eficiencia",
                desc: "Hasta 5 veces más rápido que los métodos tradicionales de limpieza.",
                color: "text-yellow-500"
              },
              {
                icon: Leaf,
                title: "Eco-Friendly",
                desc: "Utilizamos sistemas de agua purificada y reducimos el desperdicio.",
                color: "text-green-500"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors duration-300"
              >
                <feature.icon className={`h-12 w-12 ${feature.color} mb-6`} />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Resultados que se ven, <br />
                <span className="text-primary">Calidad que perdura</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "Inspección detallada con cámaras 4K",
                  "Limpieza de vidrios y fachadas",
                  "Reportes de mantenimiento digitalizados",
                  "Personal certificado y asegurado"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8" variant="secondary">
                <Link href="/contacto">Contáctanos</Link>
              </Button>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Placeholder for another image or just a gradient box for now if no image available */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                <Drone className="h-32 w-32 text-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
