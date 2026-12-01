import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoArteArena from "@/assets/logo-arte-arena-branco.png";

const DEFAULT_MESSAGE = "Olá! Acabei de enviar um pedido de orçamento pelo site.";

const Obrigado = () => {
  const { state } = useLocation();
  const message = typeof state?.message === "string" ? state.message : DEFAULT_MESSAGE;

  return (
    <main className="min-h-screen bg-primary text-primary-foreground flex flex-col items-center justify-center px-4 py-16 text-center">
      <img src={logoArteArena} alt="Arte Arena" className="h-12 w-auto mb-10" />
      <CheckCircle2 className="w-20 h-20 text-accent mb-6" />
      <h1 className="font-carnival leading-tight tracking-normal text-4xl md:text-6xl font-normal mb-4">
        Pedido recebido!
      </h1>
      <p className="text-lg md:text-xl text-primary-foreground/90 max-w-xl mb-10">
        Obrigado! Em breve entraremos em contato pelo WhatsApp. Se a conversa não abriu sozinha, toque no botão abaixo.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="cta" size="lg" className="text-lg font-bold py-7" asChild>
          <a href={`https://wa.me/5511958339942?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5 mr-2" />
            Abrir WhatsApp
          </a>
        </Button>
        <Button variant="outline" size="lg" className="text-lg font-bold py-7 bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
          <Link to="/">Voltar ao site</Link>
        </Button>
      </div>
    </main>
  );
};

export default Obrigado;
