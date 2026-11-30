import { z } from "zod";

export const MODELS = ["Abadá Regata com Viés", "Abadá Regata sem Viés", "Abadá com Manga"] as const;
export const EXTRA_PRODUCTS = ["Caneca de Alumínio com Tirante", "Capa de Gradil", "Faixa de Cabeça", "Bandeira de Carnaval com Franja", "Estandarte"] as const;

const quoteItemSchema = z.object({
  model: z.enum([...MODELS, ...EXTRA_PRODUCTS], { errorMap: () => ({ message: "Escolha um produto" }) }),
  quantity: z.coerce.number({ invalid_type_error: "Informe a quantidade" }).int("Use um número inteiro").min(1, "Informe a quantidade").max(100000, "Máximo 100.000 unidades"),
});

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  phone: z.string().trim().regex(/^[\d\s()+-]{8,20}$/, "Informe um WhatsApp válido"),
  items: z
    .array(quoteItemSchema)
    .min(1, "Escolha pelo menos um produto")
    .refine((items) => new Set(items.map((i) => i.model)).size === items.length, "Produto repetido"),
});

export type QuoteItem = z.infer<typeof quoteItemSchema>;

export const quoteMessage = (name: string, items: QuoteItem[]) =>
  items.length === 1
    ? `Olá! Sou ${name} e quero um orçamento de ${items[0].quantity} unidades do produto ${items[0].model}.`
    : `Olá! Sou ${name} e quero um orçamento dos seguintes produtos:\n${items
        .map((i) => `• ${i.quantity} unidades - ${i.model}`)
        .join("\n")}`;
