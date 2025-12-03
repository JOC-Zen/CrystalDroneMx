"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal } from "lucide-react";

export default function CRMPage() {
    const clients = [
        { id: 1, name: "Juan Pérez", company: "Torre Mayor", status: "Nuevo", date: "2023-10-25", amount: "$15,000" },
        { id: 2, name: "Ana López", company: "Corporativo Santa Fe", status: "Contactado", date: "2023-10-24", amount: "$22,500" },
        { id: 3, name: "Carlos Ruiz", company: "Hotel W", status: "Agendado", date: "2023-10-23", amount: "$8,000" },
        { id: 4, name: "Sofía Díaz", company: "Plaza Carso", status: "Completado", date: "2023-10-20", amount: "$45,000" },
        { id: 5, name: "Miguel Ángel", company: "Torre Virreyes", status: "Nuevo", date: "2023-10-26", amount: "$30,000" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">CRM Clientes</h1>
                    <p className="text-muted-foreground">Gestiona tus prospectos y servicios</p>
                </div>
                <Button>Exportar CSV</Button>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Listado de Cotizaciones</CardTitle>
                        <div className="flex items-center space-x-2">
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Buscar cliente..." className="pl-8 w-[250px]" />
                            </div>
                            <Button variant="outline" size="icon">
                                <Filter className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-white/10 overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-secondary/50 text-muted-foreground uppercase">
                                <tr>
                                    <th className="px-6 py-3">Cliente</th>
                                    <th className="px-6 py-3">Compañía</th>
                                    <th className="px-6 py-3">Estado</th>
                                    <th className="px-6 py-3">Fecha</th>
                                    <th className="px-6 py-3">Monto Est.</th>
                                    <th className="px-6 py-3">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clients.map((client) => (
                                    <tr key={client.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-medium">{client.name}</td>
                                        <td className="px-6 py-4">{client.company}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${client.status === "Nuevo" ? "bg-blue-500/20 text-blue-400" :
                                                    client.status === "Contactado" ? "bg-yellow-500/20 text-yellow-400" :
                                                        client.status === "Agendado" ? "bg-purple-500/20 text-purple-400" :
                                                            "bg-green-500/20 text-green-400"
                                                }`}>
                                                {client.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">{client.date}</td>
                                        <td className="px-6 py-4 font-bold">{client.amount}</td>
                                        <td className="px-6 py-4">
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
