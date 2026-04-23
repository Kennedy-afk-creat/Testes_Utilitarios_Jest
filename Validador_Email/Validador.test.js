const { validateEmail } = require("./Validador");

// ─────────────────────────────────────────────────────────────
//  E-mails válidos
// ─────────────────────────────────────────────────────────────
describe("E-mails válidos", () => {
  test("e-mail simples e válido", () => {
    expect(validateEmail("usuario@exemplo.com")).toEqual({ valid: true });
  });

  test("e-mail com subdomínio", () => {
    expect(validateEmail("usuario@mail.exemplo.com")).toEqual({ valid: true });
  });

  test("e-mail com símbolo de + na parte local", () => {
    expect(validateEmail("usuario+tag@exemplo.com")).toEqual({ valid: true });
  });

  test("e-mail com ponto na parte local", () => {
    expect(validateEmail("primeiro.ultimo@exemplo.com")).toEqual({ valid: true });
  });

  test("e-mail com números", () => {
    expect(validateEmail("usuario123@dominio456.org")).toEqual({ valid: true });
  });

  test("e-mail com hífen no domínio", () => {
    expect(validateEmail("usuario@meu-dominio.com")).toEqual({ valid: true });
  });

  test("e-mail com letras maiúsculas", () => {
    expect(validateEmail("Usuario@Exemplo.COM")).toEqual({ valid: true });
  });

  test("e-mail com espaços nas bordas deve ser aceito (trim)", () => {
    expect(validateEmail("  usuario@exemplo.com  ")).toEqual({ valid: true });
  });
});

// ─────────────────────────────────────────────────────────────
//  Nulo, undefined e tipo incorreto
// ─────────────────────────────────────────────────────────────
describe("Nulo, undefined e tipo incorreto", () => {
  test("null retorna inválido com mensagem de obrigatório", () => {
    const result = validateEmail(null);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail é obrigatório.");
  });

  test("undefined retorna inválido com mensagem de obrigatório", () => {
    const result = validateEmail(undefined);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail é obrigatório.");
  });

  test("número retorna inválido com mensagem de string", () => {
    const result = validateEmail(12345);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail deve ser uma string.");
  });

  test("array retorna inválido com mensagem de string", () => {
    const result = validateEmail(["usuario@exemplo.com"]);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail deve ser uma string.");
  });

  test("objeto retorna inválido com mensagem de string", () => {
    const result = validateEmail({ email: "usuario@exemplo.com" });
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail deve ser uma string.");
  });
});

// ─────────────────────────────────────────────────────────────
//  Vazio / apenas espaços
// ─────────────────────────────────────────────────────────────
describe("Vazio e espaços em branco", () => {
  test("string vazia retorna inválido", () => {
    const result = validateEmail("");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode ser vazio.");
  });

  test("string com apenas espaços retorna inválido", () => {
    const result = validateEmail("     ");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode ser vazio.");
  });
});

// ─────────────────────────────────────────────────────────────
//  Caractere "@"
// ─────────────────────────────────────────────────────────────
describe('Presença e quantidade do "@"', () => {
  test("sem @ retorna inválido", () => {
    const result = validateEmail("usuarioexemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe('O e-mail deve conter o caractere "@".');
  });

  test("dois @ retorna inválido", () => {
    const result = validateEmail("usuario@@exemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe('O e-mail deve conter apenas um "@".');
  });

  test("múltiplos @ retorna inválido", () => {
    const result = validateEmail("a@b@c.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe('O e-mail deve conter apenas um "@".');
  });
});

// ─────────────────────────────────────────────────────────────
//  Parte local
// ─────────────────────────────────────────────────────────────
describe("Parte local (antes do @)", () => {
  test("parte local vazia retorna inválido", () => {
    const result = validateEmail("@exemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("A parte local deve ter entre 1 e 64 caracteres.");
  });

  test("parte local com mais de 64 caracteres retorna inválido", () => {
    const localLongo = "a".repeat(65);
    const result = validateEmail(`${localLongo}@exemplo.com`);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("A parte local deve ter entre 1 e 64 caracteres.");
  });

  test("parte local com exatamente 64 caracteres é válida", () => {
    const local64 = "a".repeat(64);
    expect(validateEmail(`${local64}@exemplo.com`)).toEqual({ valid: true });
  });
});

// ─────────────────────────────────────────────────────────────
//  Domínio
// ─────────────────────────────────────────────────────────────
describe("Domínio (após o @)", () => {
  test("domínio sem ponto retorna inválido", () => {
    const result = validateEmail("usuario@exemplocom");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O domínio deve conter pelo menos um ponto.");
  });

  test("domínio com hífen no início retorna inválido", () => {
    const result = validateEmail("usuario@-exemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Labels do domínio não podem começar ou terminar com hífen.");
  });

  test("domínio com hífen no fim da label retorna inválido", () => {
    const result = validateEmail("usuario@exemplo-.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Labels do domínio não podem começar ou terminar com hífen.");
  });

  test("domínio com label vazia (ponto duplo) retorna inválido", () => {
    const result = validateEmail("usuario@exemplo..com");
    expect(result.valid).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────
//  Pontos consecutivos
// ─────────────────────────────────────────────────────────────
describe("Pontos consecutivos", () => {
  test("dois pontos seguidos na parte local retorna inválido", () => {
    const result = validateEmail("usuario..nome@exemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode conter pontos consecutivos.");
  });

  test("dois pontos seguidos no domínio retorna inválido", () => {
    const result = validateEmail("usuario@exemplo..com");
    expect(result.valid).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────
//  Espaços internos
// ─────────────────────────────────────────────────────────────
describe("Espaços internos", () => {
  test("espaço no meio do e-mail retorna inválido", () => {
    const result = validateEmail("usu ario@exemplo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode conter espaços.");
  });

  test("espaço no domínio retorna inválido", () => {
    const result = validateEmail("usuario@exem plo.com");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode conter espaços.");
  });
});

// ─────────────────────────────────────────────────────────────
//  Limite de comprimento
// ─────────────────────────────────────────────────────────────
describe("Limite de comprimento (254 caracteres)", () => {
  test("e-mail com 254 caracteres é válido", () => {
    // 64 (local) + 1 (@) + 185 (domínio) + 4 (.com) — ajustamos para bater em 254
    const local = "a".repeat(50);
    const domain = "b".repeat(199) + ".com"; // 203 chars → total = 50 + 1 + 203 = 254
    expect(validateEmail(`${local}@${domain}`)).toEqual({ valid: true });
  });

  test("e-mail com 255 caracteres retorna inválido", () => {
    const local = "a".repeat(50);
    const domain = "b".repeat(200) + ".com"; // 204 chars → total = 255
    const result = validateEmail(`${local}@${domain}`);
    expect(result.valid).toBe(false);
    expect(result.error).toBe("O e-mail não pode ter mais de 254 caracteres.");
  });
});