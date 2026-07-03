"use client";

import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "@/lib/firebase";

import { AlertTriangle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AirQualityHero() {
  const [valorMQ135, setValorMQ135] = useState(0);
  const [fechaHora, setFechaHora] = useState("Cargando...");

  useEffect(() => {
    const lecturaRef = ref(db, "lecturas/actual");

    onValue(lecturaRef, (snapshot) => {
      const datos = snapshot.val();

      if (datos) {
        setValorMQ135(datos.mq135 || 0);
        setFechaHora(datos.fechaHora || "Sin fecha");
      }
    });
  }, []);

  return (
    <Card className="overflow-hidden border-none shadow-xl shadow-primary/5 card-fade-in mb-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest font-headline">
          Estado Actual
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col items-center text-center pt-2">
        <div className="relative mb-4">
          <span className="font-headline text-8xl font-bold tracking-tighter text-foreground">
            {valorMQ135}
          </span>

          <div className="absolute -right-6 top-2">
            <AlertTriangle className="text-destructive h-10 w-10 animate-pulse" />
          </div>
        </div>

        <Badge variant="destructive" className="px-4 py-1 text-base font-semibold mb-4 rounded-full">
          Alta presencia de gases
        </Badge>

        <p className="text-muted-foreground text-sm leading-relaxed max-w-[280px]">
          Valor recibido directamente desde el sensor MQ135.
        </p>

        <div className="mt-6 flex items-center gap-1 text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
          <Info className="h-3 w-3" />
          Última medición: {fechaHora}
        </div>
      </CardContent>
    </Card>
  );
}
