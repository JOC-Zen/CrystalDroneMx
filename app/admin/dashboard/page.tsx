import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Activity, TrendingUp } from "lucide-react";

export default function DashboardPage() {
    const stats = [
        {
            title: "Ingresos Estimados",
            value: "$124,500",
            change: "+12% vs mes anterior",
            icon: DollarSign,
            color: "text-green-500"
        },
        {
            title: "Cotizaciones Nuevas",
            value: "45",
            change: "+5 hoy",
            icon: Activity,
            color: "text-blue-500"
        },
        {
            title: "Clientes Activos",
            value: "12",
            change: "+2 esta semana",
            icon: Users,
            color: "text-purple-500"
        },
        {
            title: "Tasa de Conversión",
            value: "24%",
            change: "+1.5%",
            icon: TrendingUp,
            color: "text-orange-500"
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Resumen de actividad de CrystalDroneMX</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.change}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center">
                                    <div className="w-2 h-2 bg-primary rounded-full mr-4" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Nueva cotización recibida</p>
                                        <p className="text-xs text-muted-foreground">Hace {i * 10} minutos</p>
                                    </div>
                                    <div className="text-sm font-bold text-primary">+$2,500</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Próximos Servicios</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0">
                                    <div>
                                        <p className="font-medium">Torre Reforma {i}</p>
                                        <p className="text-xs text-muted-foreground">Limpieza de Fachada</p>
                                    </div>
                                    <div className="text-sm bg-secondary px-2 py-1 rounded">
                                        Mañana, 9:00 AM
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
