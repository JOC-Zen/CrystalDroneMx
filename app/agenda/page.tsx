import { QuoteForm } from "@/components/quote-form";

export default function AgendaPage() {
    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Cotiza tu Servicio
                </h1>
                <p className="text-xl text-muted-foreground">
                    Obtén un estimado en segundos para la limpieza de tu edificio.
                </p>
            </div>

            <QuoteForm />
        </div>
    );
}
