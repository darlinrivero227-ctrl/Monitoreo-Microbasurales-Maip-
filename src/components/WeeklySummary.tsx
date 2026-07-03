"use client";

import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "@/lib/firebase";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TrendingDown, TrendingUp } from "lucide-react";

export function WeeklySummary() {
  const [promedio, setPromedio] = useState(0);
  const [picoMaximo, setPicoMaximo] = useState(0);

  const [data, setData] = useState([
    { name: "Aire limpio", value: 0, color: "hsl(var(--chart-1))" },
    { name: "Moderado", value: 0, color: "hsl(var(--chart-2))" },
    { name: "Deteriorado", value: 0, color: "hsl(var(--chart-3))" },
    { name: "Alta presencia de gases", value: 0, color: "hsl(var(--chart-4))" },
  ]);

  useEffect(() => {
    const historialRef = ref(db, "lecturas/historial");

    onValue(historialRef, (snapshot) => {
      const datos = snapshot.val();

      if (!datos) return;

      const ahora = Math.floor(Date.now() / 1000);
      const sieteDias = 7 * 24 * 60 * 60;
      const limite = ahora - sieteDias;

      const lecturas = Object.values(datos)
        .map((item: any) => ({
          mq135: item.mq135,
          timestamp: item.timestamp,
        }))
        .filter(
          (item) =>
            typeof item.mq135 === "number" &&
            typeof item.timestamp === "number" &&
            item.timestamp >= limite
        );

      if (lecturas.length === 0) return;

      const valores = lecturas.map((item) => item.mq135);

      const suma = valores.reduce((acc, valor) => acc + valor, 0);
      const promedioCalculado = Math.round(suma / valores.length);
      const maximoCalculado = Math.max(...valores);

      setPromedio(promedioCalculado);
      setPicoMaximo(maximoCalculado);

      let limpio = 0;
      let moderado = 0;
      let deteriorado = 0;
      let alto = 0;

      valores.forEach((valor) => {
        if (valor < 800) limpio++;
        else if (valor < 1400) moderado++;
        else if (valor < 2000) deteriorado++;
        else alto++;
      });

      const total = valores.length;

      setData([
        { name: "Aire limpio", value: Math.round((limpio / total) * 100), color: "hsl(var(--chart-1))" },
        { name: "Moderado", value: Math.round((moderado / total) * 100), color: "hsl(var(--chart-2))" },
        { name: "Deteriorado", value: Math.round((deteriorado / total) * 100), color: "hsl(var(--chart-3))" },
        { name: "Alta presencia de gases", value: Math.round((alto / total) * 100), color: "hsl(var(--chart-4))" },
      ]);
    });
  }, []);

  return (
    <Card className="border-none shadow-xl shadow-primary/5 card-fade-in [animation-delay:200ms] mb-6">
      <CardHeader>
        <CardTitle className="font-headline text-lg font-bold">Resumen Semanal</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[200px] w-full mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
              <div className="flex flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-semibold leading-none">
                  {item.name}
                </span>
                <span className="text-sm font-headline font-bold">
                  {item.value}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <Separator className="mb-6 opacity-50" />

        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingDown className="h-3 w-3 text-primary" /> Promedio semanal
            </span>
            <span className="font-headline text-2xl font-bold">{promedio}</span>
          </div>

          <div className="flex flex-col gap-1 items-end">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              Pico máximo <TrendingUp className="h-3 w-3 text-destructive" />
            </span>
            <span className="font-headline text-2xl font-bold">{picoMaximo}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

