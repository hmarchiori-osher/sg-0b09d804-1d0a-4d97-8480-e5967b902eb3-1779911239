import { X, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const comparisons = [
  {
    feature: "Cálculo de validade",
    manual: false,
    system: true
  },
  {
    feature: "Padrão visual profissional",
    manual: false,
    system: true
  },
  {
    feature: "QR Code de rastreabilidade",
    manual: false,
    system: true
  },
  {
    feature: "Histórico de impressões",
    manual: false,
    system: true
  },
  {
    feature: "Controle de vencimentos",
    manual: false,
    system: true
  },
  {
    feature: "Agilidade na operação",
    manual: false,
    system: true
  },
  {
    feature: "Redução de erro humano",
    manual: false,
    system: true
  },
  {
    feature: "Profissionalização da operação",
    manual: false,
    system: true
  }
];

export function ComparisonSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Manual vs Sistema
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Veja a diferença entre escrever à mão e usar o K-LABEL
          </p>
        </div>
        
        <Card className="max-w-4xl mx-auto border-2 overflow-hidden">
          <CardHeader className="bg-muted/50">
            <div className="grid grid-cols-3 gap-4 items-center">
              <div></div>
              <CardTitle className="text-center font-heading text-lg">
                Etiqueta manual
              </CardTitle>
              <CardTitle className="text-center font-heading text-lg text-primary">
                K-LABEL OSHER
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {comparisons.map((comparison, index) => (
              <div 
                key={index} 
                className={`grid grid-cols-3 gap-4 items-center p-4 ${
                  index % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                }`}
              >
                <div className="font-medium text-foreground">
                  {comparison.feature}
                </div>
                <div className="flex justify-center">
                  {comparison.manual ? (
                    <Check className="h-6 w-6 text-secondary" />
                  ) : (
                    <X className="h-6 w-6 text-destructive" />
                  )}
                </div>
                <div className="flex justify-center">
                  {comparison.system ? (
                    <Check className="h-6 w-6 text-secondary" />
                  ) : (
                    <X className="h-6 w-6 text-destructive" />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}