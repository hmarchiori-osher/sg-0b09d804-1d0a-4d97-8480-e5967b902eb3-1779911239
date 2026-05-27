import { MessageCircle, Check, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const offers = [
  {
    title: "Comece com 1.000 etiquetas",
    badge: "Pequenos estabelecimentos",
    price: "R$ 199,20",
    subtitle: "8 rolos com 125 etiquetas",
    features: [
      "R$ 24,90 por rolo",
      "K-LABEL Basic gratuito por 60 dias",
      "Novo pedido renova o acesso por mais 60 dias",
      "Ideal para testes e operações menores"
    ],
    highlighted: false
  },
  {
    title: "Operação recorrente",
    badge: "Mais popular",
    price: "R$ 597,60/mês",
    subtitle: "A partir de 3.000 etiquetas/mês",
    features: [
      "24 rolos com 125 etiquetas",
      "R$ 24,90 por rolo",
      "K-LABEL PRO gratuito",
      "Novo pedido renova o acesso por mais 60 dias",
      "Ideal para restaurantes e cozinhas profissionais"
    ],
    highlighted: true
  },
  {
    title: "Anual Start",
    badge: "12 meses",
    price: "R$ 2.490,00/ano",
    subtitle: "100 rolos por ano (12.500 etiquetas)",
    features: [
      "Pagamento anual antecipado",
      "Parcele em até 6x no cartão (R$ 415,00)",
      "K-LABEL Basic por 12 meses",
      "1 impressora portátil como brinde"
    ],
    highlighted: false
  },
  {
    title: "Anual PRO",
    badge: "Melhor custo-benefício",
    price: "R$ 5.976,00/ano",
    subtitle: "240 rolos por ano (30.000 etiquetas)",
    features: [
      "Até 4 entregas no ano",
      "Parcele em até 6x no cartão (R$ 996,00)",
      "K-LABEL PRO por 12 meses",
      "1 impressora portátil como brinde",
      "Impressora backup opcional: R$ 49,00/mês"
    ],
    highlighted: false
  }
];

export function OffersSection() {
  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de saber mais sobre os planos de etiquetas OSHER + K-LABEL.");
  
  return (
    <section id="ofertas" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Escolha suas etiquetas.{" "}
            <span className="text-accent">O K-LABEL vai junto.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Todos os planos incluem acesso ao K-LABEL sem mensalidade adicional
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {offers.map((offer, index) => (
            <Card 
              key={index} 
              className={`relative flex flex-col ${offer.highlighted ? 'border-accent border-2 shadow-xl' : 'border-2'}`}
            >
              {offer.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-accent hover:bg-accent text-accent-foreground px-4 py-1 text-sm font-bold">
                    <Sparkles className="h-3 w-3 mr-1" />
                    {offer.badge}
                  </Badge>
                </div>
              )}
              
              {!offer.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="secondary" className="px-3 py-1 text-xs font-semibold">
                    {offer.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pb-4 pt-8">
                <CardTitle className="font-heading text-2xl text-center">
                  {offer.title}
                </CardTitle>
                <CardDescription className="text-center text-base">
                  {offer.subtitle}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1">
                <div className="mb-6 text-center">
                  <div className="font-heading text-4xl font-bold text-primary">
                    {offer.price}
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {offer.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter className="pt-4">
                <Button 
                  asChild
                  className={`w-full font-bold ${offer.highlighted ? 'bg-accent hover:bg-accent/90' : ''}`}
                  variant={offer.highlighted ? 'default' : 'outline'}
                >
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar proposta
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
            <strong>Observação:</strong> A impressora portátil é recomendada para operações de até aproximadamente 5.000 etiquetas por mês. 
            Para volumes maiores, recomendamos impressoras desktop homologadas, como Elgin L42, Zebra ZD220 ou modelos equivalentes.
          </p>
        </div>
      </div>
    </section>
  );
}