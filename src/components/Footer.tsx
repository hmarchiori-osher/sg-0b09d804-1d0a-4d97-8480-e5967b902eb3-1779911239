import { MessageCircle, Mail, MapPin } from "lucide-react";

export function Footer() {
  const whatsappNumber = "5511999999999";
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">OSHER K-LABEL</h3>
            <p className="text-background/80 text-sm">
              Etiquetas de validade com sistema de impressão incluso. 
              Simplifique sua operação e profissionalize sua cozinha.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a 
                href="mailto:contato@osher.com.br"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
              >
                <Mail className="h-4 w-4" />
                contato@osher.com.br
              </a>
              <div className="flex items-start gap-2 text-background/80">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>São Paulo, Brasil</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Produtos</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Etiquetas OSHER</li>
              <li>Software K-LABEL</li>
              <li>Impressoras e Comodato</li>
              <li>Onboarding e Treinamento</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/60">
          <p>© {currentYear} OSHER. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}