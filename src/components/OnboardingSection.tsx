import { Video, Settings, GraduationCap, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Video,
    title: "Onboarding remoto por Zoom",
    description: "Sessão ao vivo de até 1 hora"
  },
  {
    icon: Settings,
    title: "Configuração inicial",
    description: "Setup completo do sistema e cadastros"
  },
  {
    icon: CheckCircle2,
    title: "Instalação remota",
    description: "Configuração da impressora à distância"
  },
  {
    icon: GraduationCap,
    title: "Treinamento geral",
    description: "Orientação de uso para sua equipe"
  }
];

export function OnboardingSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Precisa de ajuda para começar?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Oferecemos suporte completo para você começar a usar o K-LABEL rapidamente
          </p>
          <div className="inline-block">
            <div className="bg-primary/10 border-2 border-primary/20 rounded-lg px-8 py-4">
              <p className="text-sm text-muted-foreground font-medium mb-1">
                Onboarding completo
              </p>
              <p className="text-4xl font-bold text-primary font-heading">
                R$ 270,00
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center border-2">
                <CardHeader>
                  <div className="mx-auto mb-3 rounded-full bg-secondary/10 p-3 w-fit">
                    <Icon className="h-8 w-8 text-secondary" />
                  </div>
                  <CardTitle className="font-heading text-lg">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Instalação e treinamento presencial podem ser avaliados caso a caso
          </p>
        </div>
      </div>
    </section>
  );
}