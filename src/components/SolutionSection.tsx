import { CheckCircle2, Zap, QrCode, BarChart3, FileCheck, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Zap,
    title: "Cálculo automático de validade",
    description: "Sistema calcula prazo baseado no produto e data de preparo"
  },
  {
    icon: Clock,
    title: "Impressão em segundos",
    description: "Seleciona produto, informa data e imprime — simples assim"
  },
  {
    icon: QrCode,
    title: "QR Code de rastreabilidade",
    description: "Cada etiqueta tem código único para identificação rápida"
  },
  {
    icon: BarChart3,
    title: "Controle de produtos vencendo",
    description: "Dashboard mostra o que está próximo do vencimento"
  },
  {
    icon: FileCheck,
    title: "Relatórios e histórico completo",
    description: "Registros de tudo que foi impresso para auditoria"
  },
  {
    icon: CheckCircle2,
    title: "Reduz erro operacional",
    description: "Elimina falhas humanas na escrita manual de datas"
  }
];

export function SolutionSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Como funciona o{" "}
            <span className="text-primary">K-LABEL</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            O operador seleciona o produto, informa a data de preparo e imprime a etiqueta pronta, 
            com validade calculada, QR Code e dados padronizados
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="border-2 hover:border-secondary/50 transition-colors bg-card">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 rounded-full bg-secondary/10 p-3">
                      <Icon className="h-8 w-8 text-secondary" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}