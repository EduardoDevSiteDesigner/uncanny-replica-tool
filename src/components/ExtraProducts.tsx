import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import mug from "@/assets/caneca-com-tirante.png.asset.json";
import mugDetails from "@/assets/caneca-com-tirante-detalhes.png.asset.json";
import barrier from "@/assets/capa-de-gradil.png.asset.json";
import barrierDetails from "@/assets/capa-de-gradil-detalhes.png.asset.json";
import headband from "@/assets/faixa-de-cabeca.png.asset.json";
import headbandDetails from "@/assets/faixa-de-cabeca-detalhes.png.asset.json";
import flag from "@/assets/bandeira-com-franja.png.asset.json";
import flagDetails from "@/assets/bandeira-com-franja-detalhes.png.asset.json";
import standard from "@/assets/estandarte.png.asset.json";
import standardDetails from "@/assets/estandarte-detalhes.png.asset.json";

const products = [
  {
    id: "estandarte",
    name: "Estandarte",
    image: standard.url,
    detail: standardDetails.url,
    description: "Em tactel, com haste de metal inclusa",
    features: ["Haste fina e simples", "Arte personalizada", "Ponta com franja"],
  },
  {
    id: "bandeira",
    name: "Bandeira de Carnaval com Franja",
    image: flag.url,
    detail: flagDetails.url,
    description: "Em tactel, com franja dupla face",
    features: ["Franja dupla face", "Arte personalizada", "Borda para mastro"],
  },
  {
    id: "caneca",
    name: "Caneca de Alumínio com Tirante",
    image: mug.url,
    detail: mugDetails.url,
    description: "Personalizada com a arte do seu bloco",
    features: ["Tirante personalizado", "Arte personalizada", "Alça mosquetão"],
  },
  {
    id: "gradil",
    name: "Capa de Gradil",
    image: barrier.url,
    detail: barrierDetails.url,
    description: "A identidade do seu bloco em grande formato",
    features: ["Impressão em grande formato", "Acabamento arredondado", "Encaixe no gradil"],
  },
  {
    id: "faixa",
    name: "Faixa de Cabeça",
    image: headband.url,
    detail: headbandDetails.url,
    description: "Em tactel, com estampa total",
    features: ["Amarração com nó", "Estampa total", "Pontas soltas"],
  },
];

const ExtraProducts = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mb-12 mt-16">
      <h2 className="font-carnival leading-tight tracking-normal mb-8 text-center text-3xl font-normal text-primary-foreground md:text-4xl">
        Mais produtos para seu Carnaval
      </h2>
      <div className="space-y-6">
        {products.map((product) => {
          const expanded = selectedId === product.id;
          return (
            <motion.div
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              className={`overflow-hidden rounded-3xl border-2 transition-colors ${
                expanded
                  ? "border-primary-foreground/50 bg-primary-foreground/20"
                  : "border-primary-foreground/10 bg-primary-foreground/5"
              }`}
            >
              <Button
                variant="ghost"
                type="button"
                aria-expanded={expanded}
                aria-controls={`detalhes-${product.id}`}
                onClick={() => setSelectedId(expanded ? null : product.id)}
                className="h-auto w-full flex-col gap-5 whitespace-normal rounded-none p-5 text-left text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:flex-row sm:gap-6 sm:p-6"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="aspect-square w-full max-w-64 shrink-0 rounded-2xl bg-primary-foreground object-contain sm:w-56"
                />
                <span className="flex w-full min-w-0 items-center gap-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-bold md:text-2xl">{product.name}</span>
                    <span className="mt-2 block text-base font-normal text-primary-foreground/70 md:text-lg">
                      {product.description}
                    </span>
                  </span>
                  <ChevronRight className={`!h-8 !w-8 shrink-0 text-primary-foreground/60 transition-transform ${expanded ? "rotate-90" : ""}`} />
                </span>
              </Button>
              {expanded && (
                <div id={`detalhes-${product.id}`} className="mx-5 border-t border-primary-foreground/20 py-6 sm:mx-6">
                  <img
                    src={product.detail}
                    alt={`Detalhes da ${product.name}`}
                    className="mb-6 h-auto w-full rounded-2xl bg-primary-foreground"
                  />
                  <ul className="flex flex-wrap gap-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm text-primary-foreground">
                        <Check className="h-4 w-4 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ExtraProducts;