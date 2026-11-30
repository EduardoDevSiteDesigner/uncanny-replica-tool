import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, Send } from "lucide-react";

const MODELS = ["Abadá Regata com Viés", "Abadá Regata sem Viés", "Abadá com Manga"] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  phone: z.string().trim().regex(/^[\d\s()+-]{8,20}$/, "Informe um WhatsApp válido"),
  model: z.enum(MODELS, { errorMap: () => ({ message: "Escolha um modelo" }) }),
  quantity: z.coerce.number().int("Use um número inteiro").min(1, "Mínimo 1 unidade").max(100000),
});

const QuoteForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", model: "", quantity: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    const d = parsed.data;
    const { error } = await supabase.from("quote_requests").insert({
      name: d.name, phone: d.phone, model: d.model, quantity: d.quantity,
    });
    setLoading(false);
    if (error) {
      setErrors({ form: "Não foi possível enviar. Tente novamente." });
      return;
    }
    setDone(true);
    const msg = `Olá! Sou ${d.name} e quero um orçamento de ${d.quantity} unidades do ${d.model}.`;
    window.open(`https://wa.me/5511958339942?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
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
            Escolha o modelo e a quantidade. Respondemos rapidinho!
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
                <Label className="text-base font-semibold mb-3 block">Qual modelo você precisa?</Label>
                <div className="grid sm:grid-cols-3 gap-3">
                  {MODELS.map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setForm({ ...form, model: m })}
                      aria-pressed={form.model === m}
                      className={`rounded-2xl border-2 px-4 py-4 font-semibold transition-all ${
                        form.model === m
                          ? "border-accent bg-accent/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-accent/50"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                {errors.model && <p className="text-destructive text-sm mt-2">{errors.model}</p>}
              </div>

              <div>
                <Label htmlFor="quantity" className="text-base font-semibold">Quantidade</Label>
                <Input id="quantity" type="number" min={1} inputMode="numeric" placeholder="Ex: 100"
                  className="mt-2 h-14 text-lg" value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
                {errors.quantity && <p className="text-destructive text-sm mt-2">{errors.quantity}</p>}
              </div>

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
