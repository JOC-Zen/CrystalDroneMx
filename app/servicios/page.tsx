"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Building2, Eye, Sun, Check } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            icon: Droplets,
            title: "Limpieza de Vidrios",
            desc: "Agua purificada y sistemas de ósmosis inversa para un acabado impecable sin manchas.",
            features: ["Hasta 150m de altura", "Sin residuos químicos", "Acabado brillante"]
        },
        {
            icon: Building2,
            title: "Lavado de Fachadas",
            desc: "Limpieza profunda para todo tipo de superficies: piedra, concreto, alucobond y metal.",
            features: ["Soft-wash de baja presión", "Eliminación de moho", "Protección de materiales"]
        },
        {
            icon: Eye,
            title: "Inspección Técnica",
            desc: "Evaluación detallada del estado de la estructura mediante cámaras de alta resolución.",
            features: ["Reportes fotográficos", "Detección de grietas", "Video 4K"]
        },
        {
            icon: Sun,
            title: "Paneles Solares",
            desc: "Mantenimiento especializado para maximizar la eficiencia energética de tus paneles.",
            features: ["Aumento de eficiencia", "Agua desionizada", "Cuidado delicado"]
        }
    ];

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestros Servicios</h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Soluciones integrales de limpieza y mantenimiento vertical con la tecnología más avanzada del mercado.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full hover:border-primary/50 transition-colors duration-300">
                                <CardHeader>
                                    <service.icon className="h-12 w-12 text-primary mb-4" />
                                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                                    <CardDescription className="text-base mt-2">{service.desc}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-sm text-muted-foreground">
                                                <Check className="h-4 w-4 text-accent mr-3" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
