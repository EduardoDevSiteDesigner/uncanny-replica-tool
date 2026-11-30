import { describe, it, expect } from "vitest";
import { quoteSchema } from "@/lib/quote-schema";

const request = { name: "Teste", phone: "11999999999", quantity: "100" };

describe("quote product selection", () => {
  it.each(["Caneca de Alumínio com Tirante", "Capa de Gradil", "Faixa de Cabeça", "Bandeira de Carnaval com Franja"])("accepts %s for a quote", (model) => {
    expect(quoteSchema.parse({ ...request, model }).model).toBe(model);
  });
  it("rejects products outside the catalog", () => {
    expect(quoteSchema.safeParse({ ...request, model: "Produto inexistente" }).success).toBe(false);
  });
});