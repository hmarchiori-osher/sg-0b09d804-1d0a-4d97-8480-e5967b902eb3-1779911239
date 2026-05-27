import { Printer, ShoppingCart, HandCoins, Gift } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const options = [
  {
    icon: ShoppingCart,
    title: "Impressora própria",
    description: "Compre uma impressora homologada por conta própria no Mercado Livre ou fornecedor terceiro",
    note: "Neste caso, a OSHER não presta suporte técnico para a impressora"
  },
  {
    icon: HandCoins,
    title: "Comodato OSHER",
    price: "R$ 79,00/mês",
    description: "Contrate o comodato OSHER com suporte técnico incluído e impressora de reposição em caso de falha",
    note: "Manutenção e suporte completo por nossa equipe"
  },
  {
    icon: Gift,
    title: "Brinde no plano anual",
    description: "Nos contratos anuais antecipados (Start ou PRO), a impressora portátil é entregue como brinde",
    note: "Impressora backup opcional disponível por R$ 49,00/mês"
  }
];

export function PrinterOptions() {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Printer className="h-8 w-8 text-primary" />
          </div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4">
            Use impressora própria ou{" "}
            <span className="text-primary">conte com a OSHER</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Você escolhe a melhor opção para sua operação
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {options.map((option, index) => {
            const Icon = option.icon;
            return (
              <Card key={index} className="border-2">
                <CardHeader>
                  <div className="mb-4 rounded-full bg-primary/10 p-3 w-fit">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-heading text-xl">
                    {option.title}
                  </CardTitle>
                  {option.price && (
                    <CardDescription className="text-2xl font-bold text-primary mt-2">
                      {option.price}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    {option.description}
                  </p>
                  <p className="text-sm text-muted-foreground/80 italic">
                    {option.note}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}