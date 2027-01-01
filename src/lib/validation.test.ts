
import { describe, expect, it } from "vitest";
import { validateExcuse } from "./validation";

describe("validateExcuse", () => {
  it("accepte une excuse valide", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "PROD",
      auteur: "Pierre",
    });

    expect(result.ok).toBe(true);
  });

  it("refuse un texte trop court", () => {
    const result = validateExcuse({
      texte: "Bug",
      categorie: "PROD",
    });

    expect(result).toMatchObject({ ok: false });
  });

  it("refuse un texte trop long", () => {
    const result = validateExcuse({
      texte: "a".repeat(201),
      categorie: "PROD",
    });

    expect(result).toMatchObject({ ok: false });
  });

  it("refuse un texte trop court après suppression des espaces", () => {
    const result = validateExcuse({
      texte: "   aaaaaaaa   ",
      categorie: "PROD",
    });

    expect(result).toMatchObject({ ok: false });
  });

  it("refuse une catégorie inconnue", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "INCONNUE",
    });

    expect(result).toMatchObject({ ok: false });
  });

  it("refuse un pseudo trop long", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "PROD",
      auteur: "a".repeat(31),
    });

    expect(result).toMatchObject({ ok: false });
  });

  it("transforme un auteur vide en null", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "PROD",
      auteur: "",
    });

    expect(result).toMatchObject({
      ok: true,
      value: { auteur: null },
    });
  });

  it("transforme un auteur composé d'espaces en null", () => {
    const result = validateExcuse({
      texte: "Ça marchait sur ma machine",
      categorie: "PROD",
      auteur: "   ",
    });

    expect(result).toMatchObject({
      ok: true,
      value: { auteur: null },
    });
  });
});

