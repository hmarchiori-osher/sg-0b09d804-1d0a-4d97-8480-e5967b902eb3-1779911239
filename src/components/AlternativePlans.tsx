import { MessageCircle, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

const plans = [
  {
    name: "K-LABEL Basic",
    price: "R$ 99,00",
    period: "/mês",
    features: [
      "Impressão de etiquetas padronizadas",
      "Cálculo automático de validade",
      "QR Code de rastreabilidade",
      "Controle básico de produtos"
    ]
  },
  {
    name: "K-LABEL PRO",
    price: "R$ 199,00",
    period: "/mês",
    features: [
      "Todos os recursos do Basic",
      "Dashboard de vencimentos",
      "Relatórios completos",
      "Histórico de impressões",
      "Suporte prioritário"
    ]
  }
];

export function AlternativePlans() {
  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de contratar apenas o K-LABEL, sem comprar etiquetas OSHER.");
  
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            Quer usar o K-LABEL{" "}
            <span className="text-muted-foreground">sem comprar etiquetas OSHER?</span>
          </h2>
        </div>
        
        <Alert className="max-w-3xl mx-auto mb-12 border-accent/50 bg-accent/5">
          <Info className="h-5 w-5 text-accent" />
          <AlertDescription className="text-base">
            A melhor condição é para clientes que utilizam etiquetas OSHER, mas também é possível contratar apenas o software.
          </AlertDescription>
        </Alert>
        
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-4xl font-bold text-primary mt-4">
                  {plan.price}
                  <span className="text-lg text-muted-foreground font-normal">
                    {plan.period}
                  </span>
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <span className="text-secondary">•</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  asChild
                  variant="outline"
                  className="w-full font-bold"
                >
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Contratar software
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            <strong>Desconto de 20%</strong> para pagamento anual antecipado
          </p>
        </div>
      </div>
    </section>
  );
}