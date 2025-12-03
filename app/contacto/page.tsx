"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Contáctanos</h1>
                    <p className="text-xl text-muted-foreground">
                        Estamos listos para elevar el estándar de limpieza de tu edificio.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Envíanos un mensaje</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Nombre</Label>
                                        <Input id="name" placeholder="Tu nombre" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" placeholder="correo@ejemplo.com" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="subject">Asunto</Label>
                                    <Input id="subject" placeholder="Información general" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Mensaje</Label>
                                    <textarea
                                        id="message"
                                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="¿En qué podemos ayudarte?"
                                    />
                                </div>
                                <Button className="w-full">
                                    <Send className="mr-2 h-4 w-4" /> Enviar Mensaje
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Info */}
                    <div className="space-y-8">
                        <div className="grid gap-6">
                            <Card className="bg-secondary/20 border-none">
                                <CardContent className="flex items-center p-6 space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-full">
                                        <Phone className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">Teléfono</h3>
                                        <p className="text-muted-foreground">+52 (55) 1234-5678</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-secondary/20 border-none">
                                <CardContent className="flex items-center p-6 space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-full">
                                        <Mail className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">Email</h3>
                                        <p className="text-muted-foreground">contacto@crystaldronemx.com</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-secondary/20 border-none">
                                <CardContent className="flex items-center p-6 space-x-4">
                                    <div className="p-3 bg-primary/10 rounded-full">
                                        <MapPin className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">Oficina</h3>
                                        <p className="text-muted-foreground">Av. Reforma 222, CDMX</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-[300px] rounded-xl bg-secondary/30 flex items-center justify-center border border-white/10">
                            <span className="text-muted-foreground">Mapa de Ubicación</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
