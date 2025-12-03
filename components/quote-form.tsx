"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ChevronRight, ChevronLeft, Loader2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    { id: "client", title: "Datos del Cliente" },
    { id: "building", title: "Detalles del Edificio" },
    { id: "service", title: "Servicio y Frecuencia" },
    { id: "quote", title: "Cotización Estimada" },
];

export function QuoteForm() {
    const [currentStep, setCurrentStep] = React.useState(0);
    const [isLoading, setIsLoading] = React.useState(false);
    const [formData, setFormData] = React.useState({
        name: "",
        company: "",
        phone: "",
        description: "",
        address: "",
        floors: "",
        sqMeters: "",
        buildingCount: "1",
        complexity: "low", // low, medium, high
        frequency: "6", // 1, 2, 3, 4, 6
        urgency: "normal", // normal, urgent
    });

    const [quoteDetails, setQuoteDetails] = React.useState<{
        baseRate: number;
        complexityAdj: number;
        urgencyAdj: number;
        frequencyAdj: number;
        totalArea: number;
        finalPrice: number;
        pricePerBuilding: number;
        estimatedTime: string;
    } | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const calculateQuote = () => {
        const sqMeters = parseFloat(formData.sqMeters) || 0;
        const buildings = parseInt(formData.buildingCount) || 1;
        const isMonthly = formData.frequency === "1";
        const isPremium = isMonthly && buildings >= 3;
        const complexity = formData.complexity;
        const urgency = formData.urgency;

        // 1. Determine Base Rate
        let baseRate = 100; // Default Standard

        if (isPremium) {
            baseRate = 70;
        } else {
            // Regular Client Logic
            if (complexity === "low" && buildings > 1) baseRate = 80;
            else if (complexity === "low") baseRate = 80; // Assuming 80 starts for low
            else if (complexity === "medium") baseRate = 100;
            else if (complexity === "high" || urgency === "urgent") baseRate = 120;
        }

        // 2. Complexity Adjustment
        let complexityAdj = 0;
        if (complexity === "medium") complexityAdj = 0.15;
        if (complexity === "high") complexityAdj = 0.30;

        // 3. Urgency Adjustment
        let urgencyAdj = 0;
        if (urgency === "urgent") urgencyAdj = 0.20;

        // 4. Frequency Adjustment
        let frequencyAdj = 0;
        if (formData.frequency === "1" && !isPremium) frequencyAdj = -0.10;
        else if (formData.frequency === "2") frequencyAdj = 0;
        else if (formData.frequency === "3") frequencyAdj = 0.10;
        else if (formData.frequency === "6") frequencyAdj = 0.15;
        // Assuming 4 months falls somewhere, maybe 10% or 15%, let's say 12% or stick to logic provided.
        // Logic provided: Mensual -10%, Bimestral 0%, Trimestral +10%, Semestral +15%. 
        // If 4 months is selected, let's treat it as Trimestral (+10%) for safety or interpolate. Let's use +12%.
        else if (formData.frequency === "4") frequencyAdj = 0.12;


        // 5. Total Surface
        const totalArea = sqMeters * buildings;

        // 6. Final Price Calculation
        const initialPrice = totalArea * baseRate;

        // Adjustments are additive percentages usually applied to the base or the total?
        // "Precio Final = Precio Inicial + ajustes..."
        // Let's calculate value of adjustments
        const valComplexity = initialPrice * complexityAdj;
        const valUrgency = initialPrice * urgencyAdj;
        const valFrequency = initialPrice * frequencyAdj;

        const finalPrice = initialPrice + valComplexity + valUrgency + valFrequency;

        // Estimated Time (Rough heuristic)
        // Assume 1 drone cleans ~500m2 per hour.
        const hours = totalArea / 500;
        const days = Math.ceil(hours / 8);
        const estimatedTime = days > 1 ? `${days} días` : `${Math.ceil(hours)} horas`;

        return {
            baseRate,
            complexityAdj,
            urgencyAdj,
            frequencyAdj,
            totalArea,
            finalPrice: Math.round(finalPrice),
            pricePerBuilding: Math.round(finalPrice / buildings),
            estimatedTime
        };
    };

    const handleNext = async () => {
        if (currentStep === steps.length - 2) {
            setIsLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            const details = calculateQuote();
            setQuoteDetails(details);
            setIsLoading(false);
            setCurrentStep((prev) => prev + 1);
        } else {
            setCurrentStep((prev) => prev + 1);
        }
    };

    const handleBack = () => {
        setCurrentStep((prev) => prev - 1);
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
                <div className="flex justify-between mb-2">
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className={cn(
                                "text-sm font-medium transition-colors duration-300 hidden sm:block",
                                index <= currentStep ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {step.title}
                        </div>
                    ))}
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-2xl">{steps[currentStep].title}</CardTitle>
                    <CardDescription>
                        {currentStep === 0 && "Cuéntanos un poco sobre ti para personalizar tu atención."}
                        {currentStep === 1 && "Necesitamos detalles técnicos para calcular la tarifa base."}
                        {currentStep === 2 && "Personaliza tu plan de servicio y urgencia."}
                        {currentStep === 3 && "Aquí tienes el desglose detallado de tu inversión."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            {currentStep === 0 && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nombre Completo</Label>
                                            <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Ej. Juan Pérez" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="company">Compañía</Label>
                                            <Input id="company" name="company" value={formData.company} onChange={handleInputChange} placeholder="Ej. Empresa S.A." />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Número de Contacto</Label>
                                        <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Ej. +52 55 1234 5678" />
                                    </div>
                                </div>
                            )}

                            {currentStep === 1 && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="description">Descripción del Edificio</Label>
                                        <Input id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Ej. Torre de cristal, fachada mixta..." />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address">Dirección Exacta</Label>
                                        <Input id="address" name="address" value={formData.address} onChange={handleInputChange} placeholder="Ej. Av. Reforma 123..." />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="floors">Pisos</Label>
                                            <Input id="floors" name="floors" type="number" value={formData.floors} onChange={handleInputChange} placeholder="10" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="sqMeters">Sup. Exterior (m²)</Label>
                                            <Input id="sqMeters" name="sqMeters" type="number" value={formData.sqMeters} onChange={handleInputChange} placeholder="500" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="buildingCount">Cant. Edificios</Label>
                                            <Input id="buildingCount" name="buildingCount" type="number" value={formData.buildingCount} onChange={handleInputChange} placeholder="1" />
                                        </div>
                                    </div>
                                    <div className="space-y-3 pt-2">
                                        <Label>Complejidad de la Superficie</Label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { label: "Baja", value: "low", desc: "Vidrio plano, fácil acceso" },
                                                { label: "Media", value: "medium", desc: "Formas irregulares, mixto" },
                                                { label: "Alta", value: "high", desc: "Estructuras complejas, difícil acceso" },
                                            ].map((opt) => (
                                                <div
                                                    key={opt.value}
                                                    onClick={() => setFormData(prev => ({ ...prev, complexity: opt.value }))}
                                                    className={cn(
                                                        "cursor-pointer rounded-lg border p-3 text-center transition-all hover:border-primary",
                                                        formData.complexity === opt.value
                                                            ? "border-primary bg-primary/10 text-primary"
                                                            : "border-input bg-background"
                                                    )}
                                                >
                                                    <div className="font-bold">{opt.label}</div>
                                                    <div className="text-[10px] text-muted-foreground leading-tight mt-1">{opt.desc}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {currentStep === 2 && (
                                <div className="space-y-6">
                                    <div className="space-y-3">
                                        <Label>Frecuencia del Servicio</Label>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            {[
                                                { label: "Mensual", value: "1", sub: "Mejor precio" },
                                                { label: "Bimestral", value: "2", sub: "Estándar" },
                                                { label: "Trimestral", value: "3", sub: "+10%" },
                                                { label: "Cuatrimestral", value: "4", sub: "+12%" },
                                                { label: "Semestral", value: "6", sub: "+15%" },
                                            ].map((opt) => (
                                                <div
                                                    key={opt.value}
                                                    onClick={() => setFormData(prev => ({ ...prev, frequency: opt.value }))}
                                                    className={cn(
                                                        "cursor-pointer rounded-lg border p-3 text-center transition-all hover:border-primary",
                                                        formData.frequency === opt.value
                                                            ? "border-primary bg-primary/10 text-primary"
                                                            : "border-input bg-background"
                                                    )}
                                                >
                                                    <div className="font-bold">{opt.label}</div>
                                                    <div className="text-xs text-muted-foreground">{opt.sub}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <Label>Nivel de Urgencia</Label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div
                                                onClick={() => setFormData(prev => ({ ...prev, urgency: "normal" }))}
                                                className={cn(
                                                    "cursor-pointer rounded-lg border p-4 text-center transition-all hover:border-primary",
                                                    formData.urgency === "normal"
                                                        ? "border-primary bg-primary/10 text-primary"
                                                        : "border-input bg-background"
                                                )}
                                            >
                                                <div className="font-bold">Normal</div>
                                                <div className="text-xs text-muted-foreground">Programación estándar</div>
                                            </div>
                                            <div
                                                onClick={() => setFormData(prev => ({ ...prev, urgency: "urgent" }))}
                                                className={cn(
                                                    "cursor-pointer rounded-lg border p-4 text-center transition-all hover:border-primary",
                                                    formData.urgency === "urgent"
                                                        ? "border-primary bg-primary/10 text-primary"
                                                        : "border-input bg-background"
                                                )}
                                            >
                                                <div className="font-bold">Urgente</div>
                                                <div className="text-xs text-muted-foreground">Prioridad inmediata (+20%)</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {currentStep === 3 && quoteDetails && (
                                <div className="space-y-6">
                                    <div className="bg-secondary/30 rounded-lg p-6 border border-white/5">
                                        <div className="flex items-center justify-between mb-6">
                                            <div>
                                                <h3 className="text-lg font-bold text-primary">Resumen de Cotización</h3>
                                                <p className="text-sm text-muted-foreground">{formData.company} - {formData.name}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-3xl font-bold text-white">${quoteDetails.finalPrice.toLocaleString()}</div>
                                                <div className="text-xs text-muted-foreground">MXN + IVA</div>
                                            </div>
                                        </div>

                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between py-2 border-b border-white/5">
                                                <span className="text-muted-foreground">Superficie Total ({formData.buildingCount} edif.)</span>
                                                <span>{quoteDetails.totalArea.toLocaleString()} m²</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-white/5">
                                                <span className="text-muted-foreground">Tarifa Base Aplicada</span>
                                                <span>${quoteDetails.baseRate} MXN/m²</span>
                                            </div>

                                            {quoteDetails.complexityAdj > 0 && (
                                                <div className="flex justify-between py-2 border-b border-white/5 text-yellow-500">
                                                    <span>Ajuste Complejidad ({formData.complexity === 'medium' ? 'Media' : 'Alta'})</span>
                                                    <span>+{quoteDetails.complexityAdj * 100}%</span>
                                                </div>
                                            )}

                                            {quoteDetails.urgencyAdj > 0 && (
                                                <div className="flex justify-between py-2 border-b border-white/5 text-orange-500">
                                                    <span>Cargo por Urgencia</span>
                                                    <span>+{quoteDetails.urgencyAdj * 100}%</span>
                                                </div>
                                            )}

                                            {quoteDetails.frequencyAdj !== 0 && (
                                                <div className={cn("flex justify-between py-2 border-b border-white/5", quoteDetails.frequencyAdj < 0 ? "text-green-500" : "text-yellow-500")}>
                                                    <span>Ajuste Frecuencia</span>
                                                    <span>{quoteDetails.frequencyAdj > 0 ? '+' : ''}{quoteDetails.frequencyAdj * 100}%</span>
                                                </div>
                                            )}

                                            <div className="flex justify-between py-2 pt-4 font-medium">
                                                <span>Tiempo Estimado de Servicio</span>
                                                <span className="text-primary">{quoteDetails.estimatedTime}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                                        <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <p className="text-sm text-muted-foreground">
                                            <div className="text-sm text-muted-foreground max-w-md mx-auto">
                                                *Esta es una estimación preliminar. Un especialista de CrystalDroneMX se pondrá en contacto contigo al número <strong>{formData.phone}</strong> para confirmar detalles y agendar una visita técnica.
                                            </div>
                                        </p>
                                    </div>

                                    <div className="flex gap-4">
                                        <Button className="flex-1" onClick={() => window.location.href = '/'}>
                                            Volver al Inicio
                                        </Button>
                                        <Button className="flex-1" variant="outline" onClick={() => window.print()}>
                                            Imprimir / Guardar
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </CardContent>
                <CardFooter className="flex justify-between">
                    {currentStep < 3 && (
                        <>
                            <Button
                                variant="outline"
                                onClick={handleBack}
                                disabled={currentStep === 0 || isLoading}
                            >
                                <ChevronLeft className="mr-2 h-4 w-4" /> Anterior
                            </Button>
                            <Button onClick={handleNext} disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Procesando...
                                    </>
                                ) : (
                                    <>
                                        Siguiente <ChevronRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
