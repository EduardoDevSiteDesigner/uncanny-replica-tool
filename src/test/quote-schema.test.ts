import { describe, it, expect } from "vitest";
import { quoteMessage, quoteSchema } from "@/lib/quote-schema";

const request = { name: "Teste", phone: "11999999999" };

describe("quote product selection", () => {
  it.each(["Caneca de Alumínio com Tirante", "Capa de Gradil", "Faixa de Cabeça", "Bandeira de Carnaval com Franja", "Estandarte"])("accepts %s for a quote", (model) => {
    expect(quoteSchema.parse({ ...request, items: [{ model, quantity: "100" }] }).items[0].model).toBe(model);
  });
  it("rejects products outside the catalog", () => {
    expect(quoteSchema.safeParse({ ...request, items: [{ model: "Produto inexistente", quantity: "100" }] }).success).toBe(false);
  });
  it("keeps the estandarte quantity independent from other selected products", () => {
    const items = [{ model: "Estandarte", quantity: "3" }, { model: "Abadá com Manga", quantity: "100" }];
    expect(quoteSchema.parse({ ...request, items }).items).toEqual([
      { model: "Estandarte", quantity: 3 },
      { model: "Abadá com Manga", quantity: 100 },
    ]);
  });
  it("accepts several products, each with its own quantity", () => {
    const items = [{ model: "Abadá com Manga", quantity: "200" }, { model: "Capa de Gradil", quantity: "5" }];
    expect(quoteSchema.parse({ ...request, items }).items).toEqual([
      { model: "Abadá com Manga", quantity: 200 },
      { model: "Capa de Gradil", quantity: 5 },
    ]);
  });
  it("requires at least one product", () => {
    expect(quoteSchema.safeParse({ ...request, items: [] }).success).toBe(false);
  });
  it("requires a quantity for every selected product", () => {
    const items = [{ model: "Abadá com Manga", quantity: "200" }, { model: "Capa de Gradil", quantity: "" }];
    expect(quoteSchema.safeParse({ ...request, items }).success).toBe(false);
  });
  it("lists every product and quantity in the WhatsApp message", () => {
    const msg = quoteMessage("Ana", [{ model: "Abadá com Manga", quantity: 200 }, { model: "Capa de Gradil", quantity: 5 }]);
    expect(msg).toContain("200 unidades - Abadá com Manga");
    expect(msg).toContain("5 unidades - Capa de Gradil");
  });
});
