import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DECEMBER_OFFERS } from "@/lib/promotion-rules";
import abada from "@/assets/abada-regata-com-vies-v2.png.asset.json";
import headband from "@/assets/faixa-de-cabeca.png.asset.json";
import estandarte from "@/assets/estandarte.png.asset.json";

const whatsapp = (message: string) => `https://wa.me/5511958339942?text=${encodeURIComponent(message)}`;

const Promotions = () => {
  const reducedMotion = useReducedMotion();
  const entrance = {
    initial: reducedMotion ? false as const : { opacity: 0, y: 35, rotate: -1 },
    whileInView: { opacity: 1, y: 0, rotate: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55 },
  };

  return (
    <section id="promocoes" className="december-promotions relative overflow-hidden bg-background py-16 md:py-24 scroll-mt-24">
      <div aria-hidden="true" className="promo-confetti absolute inset-x-0 top-0 h-40 pointer-events-none" />
      <div className="container relative mx-auto px-4">
        <motion.div {...entrance} className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-bold text-primary">
            <CalendarDays className="h-4 w-4" /> DEZEMBRO • CARNAVAL 2027
          </div>
          <h2 className="text-4xl font-extrabold leading-tight tracking-normal md:text-6xl">
            ANTECIPE SUA<br className="hidden sm:block" /> PERSONALIZAÇÃO
            <span className="mt-3 block text-2xl text-primary md:text-4xl">E GARANTA OFERTAS IMPERDÍVEIS</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Seu bloco começa a festa antes. Faça seu pedido em dezembro e aproveite os brindes e descontos para o Carnaval!
          </p>
          <Button asChild variant="cta" size="lg" className="mt-7 h-auto min-h-12 whitespace-normal px-6 py-3 text-base shadow-none hover:shadow-none">
            <a href="#orcamento">Antecipar meu pedido <ArrowDown /></a>
          </Button>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-2">
          <motion.article {...entrance} className="promo-ticket promo-ticket-teal group relative overflow-hidden rounded-lg p-6 md:p-8">
            <div className="relative z-10 flex items-center gap-2 text-sm font-bold uppercase"><Gift className="h-5 w-5" /> O bloco cresce. A conta não.</div>
            <div className="relative z-10 mt-6 grid grid-cols-[1fr_38%] items-center gap-2">
              <div>
                <p className="text-7xl font-extrabold leading-none md:text-8xl">+{DECEMBER_OFFERS.freeAbadas.bonusQuantity}</p>
                <h3 className="mt-2 text-2xl leading-tight md:text-3xl">ABADÁS GRÁTIS</h3>
                <p className="mt-4 text-base md:text-lg">Comprando <strong>mais de {DECEMBER_OFFERS.freeAbadas.minimumAbadas - 1} abadás</strong>, você leva 10 a mais totalmente de graça.</p>
              </div>
              <img src={abada.url} alt="Abadá Regata com Viés personalizado para o Carnaval 2027" loading="lazy" className="w-full rounded-md object-contain transition-transform duration-500 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105" />
            </div>
            <div className="promo-ticket-divider my-6" />
            <Button asChild variant="cta" className="h-auto min-h-12 w-full whitespace-normal py-3 text-base shadow-none hover:shadow-none">
              <a href={whatsapp("Olá! Quero antecipar meu pedido em dezembro para o Carnaval 2027 e aproveitar os 10 abadás grátis na compra de mais de 70 abadás.")} target="_blank" rel="noopener noreferrer">Quero meus abadás grátis <ArrowUpRight /></a>
            </Button>
          </motion.article>

          <motion.article {...entrance} transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.12 }} className="promo-ticket promo-ticket-yellow group relative overflow-hidden rounded-lg p-6 md:p-8">
            <div className="flex items-center gap-2 text-sm font-bold uppercase"><Sparkles className="h-5 w-5" /> Preço pra entrar no ritmo</div>
            <div className="mt-6 grid grid-cols-[1fr_38%] items-center gap-2">
              <div>
                <p className="font-extrabold leading-none"><span className="text-2xl">R$</span><span className="text-7xl md:text-8xl">{DECEMBER_OFFERS.headbands.unitPrice}</span><span className="text-3xl">,00</span></p>
                <h3 className="mt-2 text-2xl leading-tight md:text-3xl">FAIXA DE CABEÇA</h3>
                <p className="mt-4 text-base md:text-lg">Por unidade, a partir de <strong>{DECEMBER_OFFERS.headbands.minimumQuantity} unidades</strong>. Personalize para o seu bloco!</p>
              </div>
              <img src={headband.url} alt="Faixas de cabeça personalizadas" loading="lazy" className="w-full rounded-md object-contain transition-transform duration-500 motion-safe:group-hover:rotate-3 motion-safe:group-hover:scale-105" />
            </div>
            <div className="promo-ticket-divider my-6" />
            <Button asChild variant="cta" className="h-auto min-h-12 w-full whitespace-normal py-3 text-base shadow-none hover:shadow-none">
              <a href={whatsapp("Olá! Quero antecipar meu pedido em dezembro e aproveitar as faixas de cabeça a R$5,00 por unidade, a partir de 10 unidades, para o Carnaval 2027.")} target="_blank" rel="noopener noreferrer">Quero faixas por R$5,00 <ArrowUpRight /></a>
            </Button>
          </motion.article>
        </div>

        <motion.div {...entrance} className="mb-7 mt-14 text-center">
          <h3 className="text-3xl tracking-normal md:text-4xl">Mais abadás. Mais vantagens.</h3>
          <p className="mt-3 text-lg text-muted-foreground">Descontos em qualquer outro produto da Arte Arena.</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {DECEMBER_OFFERS.discounts.map((offer, index) => (
            <motion.article key={offer.minimumAbadas} {...entrance} transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.08 }} className={`promo-discount relative flex flex-col rounded-lg border bg-card p-6 ${offer.freeEstandarte ? "promo-discount-special border-primary" : "border-border"}`}>
              <span className={`mb-5 w-fit rounded-full px-3 py-1 text-xs font-bold ${offer.freeEstandarte ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {offer.freeEstandarte ? "DESCONTO + BRINDE" : offer.percent === DECEMBER_OFFERS.maximumDiscount ? "DESCONTO MÁXIMO" : `OFERTA ${String(index + 1).padStart(2, "0")}`}
              </span>
              <p className="text-6xl font-extrabold leading-none text-primary">{offer.percent}<span className="text-3xl">%</span></p>
              <h4 className="mt-2 text-xl font-bold tracking-normal">DE DESCONTO</h4>
              <p className="mt-5 text-lg">Comprando <strong>mais de {(offer.minimumAbadas - 1).toLocaleString("pt-BR")} abadás</strong></p>
              <p className="mt-3 text-base text-muted-foreground">Em qualquer outro produto da Arte Arena.</p>
              {offer.freeEstandarte ? (
                <div className="my-5 flex items-center gap-3 border-t border-primary/20 pt-4">
                  <img src={estandarte.url} alt="Estandarte personalizado de brinde" loading="lazy" className="h-20 w-20 shrink-0 rounded object-contain" />
                  <p className="text-sm font-semibold text-primary">+ 1 estandarte personalizado grátis para seu evento!</p>
                </div>
              ) : (
                <p className="my-5 flex items-center gap-2 text-sm text-secondary"><Check className="h-4 w-4 shrink-0" />{offer.percent === DECEMBER_OFFERS.maximumDiscount ? "O maior desconto da campanha" : "Seu pedido rende mais"}</p>
              )}
              <Button asChild variant="cta" className="mt-auto h-auto min-h-11 w-full whitespace-normal px-3 py-3 shadow-none hover:shadow-none">
                <a href={whatsapp(`Olá! Quero antecipar meu pedido em dezembro para o Carnaval 2027. Tenho interesse na oferta de mais de ${offer.minimumAbadas - 1} abadás com ${offer.percent}% de desconto em qualquer outro produto da Arte Arena${offer.freeEstandarte ? " e um estandarte personalizado de brinde" : ""}.`)} target="_blank" rel="noopener noreferrer">
                  {offer.freeEstandarte ? "Garantir desconto e brinde" : `Quero ${offer.percent}% de desconto`}<ArrowUpRight />
                </a>
              </Button>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">Ofertas da campanha de antecipação de dezembro para o Carnaval 2027. Desconto máximo de 25% em outros produtos.</p>
      </div>
    </section>
  );
};

export default Promotions;
