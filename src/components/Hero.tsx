import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de solicitar uma proposta de etiquetas OSHER + K-LABEL.");
  
  const scrollToOffers = () => {
    const offersSection = document.getElementById("ofertas");
    if (offersSection) {
      offersSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/30 to-background py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Etiquetas de validade com{" "}
            <span className="text-primary">sistema de impressão</span> incluso
          </h1>
          
          <p className="mt-6 text-lg text-muted-foreground md:text-xl lg:text-2xl max-w-3xl mx-auto">
            Compre etiquetas OSHER e use o K-LABEL para imprimir etiquetas padronizadas, 
            com QR Code, controle de vencimento e muito menos erro manual na sua operação.
          </p>
          
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-lg font-bold h-14 px-8"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Solicitar proposta pelo WhatsApp
              </a>
            </Button>
            
            <Button 
              onClick={scrollToOffers}
              variant="outline"
              size="lg"
              className="text-lg font-semibold h-14 px-8 border-2"
            >
              Ver planos com etiquetas inclusas
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <div className="mt-16 rounded-xl border border-border bg-card p-2 shadow-2xl">
            <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏷️</div>
                <p className="text-muted-foreground font-medium">
                  Imagem: Etiquetas impressas com K-LABEL
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}