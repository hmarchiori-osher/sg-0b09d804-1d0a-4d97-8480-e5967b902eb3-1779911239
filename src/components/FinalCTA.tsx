import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent("Olá! Quero parar de escrever validade à mão. Vamos conversar sobre o K-LABEL?");
  
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
            Quer parar de escrever validade à mão?
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90">
            Fale com a OSHER e descubra o melhor pacote de etiquetas + K-LABEL para sua operação.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-bold h-14 px-10"
          >
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="h-6 w-6" />
              Chamar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}