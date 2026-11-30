import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, ChevronDown, Send, X } from "lucide-react";
import { EXTRA_PRODUCTS, MODELS, quoteMessage, quoteSchema } from "@/lib/quote-schema";

const productButton = (selected: boolean) =>
  `h-auto whitespace-normal rounded-2xl border-2 px-4 py-4 font-semibold transition-all hover:bg-accent/10 hover:text-foreground ${
    selected ? "border-accent bg-accent/10 text-foreground" : "border-border text-muted-foreground hover:border-accent/50"
  }`;

const QuoteForm = () => {
  const [form, setForm] = useState({ name: "", phone: "" });
  // Produtos selecionados, na ordem em que foram escolhidos, com a quantidade de cada um
  const [items, setItems] = useState<{ model: string; quantity: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const isSelected = (model: string) => items.some((i) => i.model === model);
  const toggle = (model: string) =>
    setItems((prev) => (prev.some((i) => i.model === model) ? prev.filter((i) => i.model !== model) : [...prev, { model, quantity: "" }]));
  const setQuantity = (model: string, quantity: string) =>
    setItems((prev) => prev.map((i) => (i.model === model ? { ...i, quantity } : i)));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = quoteSchema.safeParse({ ...form, items });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        const key = i.path[0] === "items" && typeof i.path[1] === "number" ? `quantity:${items[i.path[1]].model}` : (i.path[0] as string);
        errs[key] ??= i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    const d = parsed.data;
    const { error } = await supabase
      .from("quote_requests")
      .insert(d.items.map((i) => ({ name: d.name, phone: d.phone, model: i.model, quantity: i.quantity })));
    setLoading(false);
    if (error) {
      setErrors({ form: "Não foi possível enviar. Tente novamente." });
      return;
    }
    setDone(true);
    window.open(`https://wa.me/5511958339942?text=${encodeURIComponent(quoteMessage(d.name, d.items))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="orcamento" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto rounded-3xl border-2 border-primary/20 bg-card shadow-2xl p-6 md:p-10"
        >
          <h2 className="text-3xl md:text-5xl font-black text-center text-foreground mb-3">
            Peça seu orçamento
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-8">
            Escolha os produtos e a quantidade de cada um. Respondemos rapidinho!
          </p>

          {done ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-2xl font-bold text-foreground mb-2">Pedido recebido!</p>
              <p className="text-muted-foreground">Em breve entraremos em contato pelo WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6" noValidate>
              <div>
                <Label className="text-base font-semibold mb-1 block">Quais produtos você precisa?</Label>
                <p className="text-sm text-muted-foreground mb-3">Você pode escolher mais de um.</p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {MODELS.map((m) => (
                    <Button variant="outline" type="button" key={m} onClick={() => toggle(m)}
                      aria-pressed={isSelected(m)} className={productButton(isSelected(m))}>
                      {m}
                    </Button>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-expanded={showMore}
                  aria-controls="mais-produtos-orcamento"
                  onClick={() => setShowMore(!showMore)}
                  className="mt-3 text-accent hover:bg-accent/10 hover:text-accent"
                >
                  Ver mais produtos
                  <ChevronDown className={`h-4 w-4 transition-transform ${showMore ? "rotate-180" : ""}`} />
                </Button>
                {showMore && (
                  <div id="mais-produtos-orcamento" className="mt-3 grid sm:grid-cols-2 gap-3">
                    {EXTRA_PRODUCTS.map((m) => (
                      <Button variant="outline" type="button" key={m} onClick={() => toggle(m)}
                        aria-pressed={isSelected(m)} className={productButton(isSelected(m))}>
                        {m}
                      </Button>
                    ))}
                  </div>
                )}
                {errors.items && <p className="text-destructive text-sm mt-2">{errors.items}</p>}
              </div>

              {items.length > 0 && (
                <div>
                  <p className="text-base font-semibold mb-3">Quantidade de cada produto</p>
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item.model} className="rounded-2xl border-2 border-border p-3">
                        <div className="flex items-center gap-3">
                          <Label htmlFor={`qty-${item.model}`} className="flex-1 text-sm font-semibold leading-snug">
                            {item.model}
                          </Label>
                          <Input id={`qty-${item.model}`} type="number" min={1} inputMode="numeric" placeholder="Qtd."
                            className="h-12 w-24 shrink-0 text-center text-lg" value={item.quantity}
                            onChange={(e) => setQuantity(item.model, e.target.value)} />
                          <Button type="button" variant="ghost" size="icon" onClick={() => toggle(item.model)}
                            aria-label={`Remover ${item.model}`} className="shrink-0 text-muted-foreground">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        {errors[`quantity:${item.model}`] && (
                          <p className="text-destructive text-sm mt-2">{errors[`quantity:${item.model}`]}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-base font-semibold">Seu nome</Label>
                  <Input id="name" maxLength={100} className="mt-2 h-14 text-lg" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {errors.name && <p className="text-destructive text-sm mt-2">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="phone" className="text-base font-semibold">WhatsApp</Label>
                  <Input id="phone" type="tel" maxLength={20} placeholder="(11) 99999-9999" className="mt-2 h-14 text-lg"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  {errors.phone && <p className="text-destructive text-sm mt-2">{errors.phone}</p>}
                </div>
              </div>

              {errors.form && <p className="text-destructive text-center">{errors.form}</p>}

              <Button type="submit" variant="cta" size="lg" disabled={loading}
                className="w-full text-lg font-bold py-7">
                {loading ? "Enviando..." : "Quero meu orçamento"}
                <Send className="w-5 h-5 ml-2" />
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteForm;
