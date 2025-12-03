"use client";

import Link from "next/link";
import { Drone, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary/30 border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <Drone className="h-8 w-8 text-primary" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                CrystalDroneMX
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm">
                            Líderes en limpieza de altura con tecnología de drones. Seguridad, eficiencia y resultados impecables.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Enlaces Rápidos</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/" className="hover:text-primary transition-colors">Inicio</Link></li>
                            <li><Link href="/servicios" className="hover:text-primary transition-colors">Servicios</Link></li>
                            <li><Link href="/agenda" className="hover:text-primary transition-colors">Cotizar</Link></li>
                            <li><Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Servicios</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Limpieza de Vidrios</li>
                            <li>Lavado de Fachadas</li>
                            <li>Inspección Técnica</li>
                            <li>Paneles Solares</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Contacto</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Av. Reforma 222, CDMX</li>
                            <li>+52 (55) 1234-5678</li>
                            <li>contacto@crystaldronemx.com</li>
                        </ul>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} CrystalDroneMX. Todos los derechos reservados.
                    </p>
                    <div className="flex space-x-6 text-sm text-muted-foreground">
                        <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
                        <a href="#" className="hover:text-primary transition-colors">Términos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
