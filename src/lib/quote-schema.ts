import { z } from "zod";

export const MODELS = ["Abadá Regata com Viés", "Abadá Regata sem Viés", "Abadá com Manga"] as const;
export const EXTRA_PRODUCTS = ["Caneca de Alumínio com Tirante", "Capa de Gradil", "Faixa de Cabeça", "Bandeira de Carnaval com Franja"] as const;

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  phone: z.string().trim().regex(/^[\d\s()+-]{8,20}$/, "Informe um WhatsApp válido"),
  model: z.enum([...MODELS, ...EXTRA_PRODUCTS], { errorMap: () => ({ message: "Escolha um modelo" }) }),
  quantity: z.coerce.number().int("Use um número inteiro").min(1, "Mínimo 1 unidade").max(100000),
});