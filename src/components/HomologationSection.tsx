import { Wrench, CheckCircle2, Clock, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

const steps = [
  {
    icon: Package,
    title: "Envie sua impressora",
    description: "Cliente envia a impressora para análise técnica"
  },
  {
    icon: Wrench,
    title: "Análise e testes",
    description: "Nossa equipe avalia a compatibilidade"
  },
  {
    icon: CheckCircle2,
    title: "Homologação",
    description: "Se viável, concluímos a homologação"
  },
  {
    icon: Clock,
    title: "Retorno rápido",
    description: "Prazo estimado: até 7 dias úteis"
  }
];

export function HomologationSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Tem outro modelo de impressora?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Podemos homologar sua impressora para uso com o K-LABEL
          </p>
          <div className="inline-block">
            <div className="bg-secondary/10 border-2 border-secondary/20 rounded-lg px-8 py-4">
              <p className="text-sm text-muted-foreground font-medium mb-1">
                Homologação técnica
              </p>
              <p className="text-4xl font-bold text-secondary font-heading">
                R$ 299,00
              </p>
            </div>
          </div>
        </div>
        
        <Alert className="max-w-3xl mx-auto mb-12 border-secondary/50 bg-secondary/5">
          <CheckCircle2 className="h-5 w-5 text-secondary" />
          <AlertDescription className="text-base">
            Valor cobrado apenas se a homologação for possível e concluída com sucesso. 
            Se não for viável, nada será cobrado.
          </AlertDescription>
        </Alert>
        
        <div className="grid gap-6 md:grid-cols-4 max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="text-center border-2">
                <CardHeader>
                  <div className="mx-auto mb-3 rounded-full bg-primary/10 p-3 w-fit">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-heading text-lg">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Frete de ida e retorno por conta do cliente
          </p>
        </div>
      </div>
    </section>
  );
}