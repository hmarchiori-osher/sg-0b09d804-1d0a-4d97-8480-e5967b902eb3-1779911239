import { AlertCircle, Clock, TrendingDown, FileX, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    icon: AlertCircle,
    title: "Etiquetas escritas à mão",
    description: "Geram erro de interpretação e retrabalho constante na operação"
  },
  {
    icon: FileX,
    title: "Falta de padronização",
    description: "Dificulta auditorias e controle de qualidade sanitária"
  },
  {
    icon: Clock,
    title: "Controle manual consome tempo",
    description: "Equipe perde tempo verificando validades manualmente"
  },
  {
    icon: AlertTriangle,
    title: "Risco de esquecimento",
    description: "Produtos podem vencer sem que ninguém perceba a tempo"
  },
  {
    icon: TrendingDown,
    title: "Sem rastreabilidade",
    description: "Impossível saber quando e quem preparou cada item"
  }
];

export function ProblemSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Sua equipe ainda escreve{" "}
            <span className="text-destructive">validade à mão</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Veja os problemas que estabelecimentos enfrentam todos os dias
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 rounded-full bg-destructive/10 p-3">
                      <Icon className="h-8 w-8 text-destructive" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {problem.description}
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