function validateEmail(email) {
  if (email === null || email === undefined) {
    return { valid: false, error: "O e-mail é obrigatório." };
  }
 
  if (typeof email !== "string") {
    return { valid: false, error: "O e-mail deve ser uma string." };
  }
 
  const trimmed = email.trim();
 
  if (trimmed.length === 0) {
    return { valid: false, error: "O e-mail não pode ser vazio." };
  }
 
  if (trimmed.length > 254) {
    return { valid: false, error: "O e-mail não pode ter mais de 254 caracteres." };
  }
 
  if (/\s/.test(trimmed)) {
    return { valid: false, error: "O e-mail não pode conter espaços." };
  }
 
  const atCount = (trimmed.match(/@/g) || []).length;
  if (atCount === 0) {
    return { valid: false, error: 'O e-mail deve conter o caractere "@".' };
  }
  if (atCount > 1) {
    return { valid: false, error: 'O e-mail deve conter apenas um "@".' };
  }
 
  const [local, domain] = trimmed.split("@");
 
  if (local.length === 0 || local.length > 64) {
    return { valid: false, error: "A parte local deve ter entre 1 e 64 caracteres." };
  }
 
  if (/\.\./.test(trimmed)) {
    return { valid: false, error: "O e-mail não pode conter pontos consecutivos." };
  }
 
  if (!domain.includes(".")) {
    return { valid: false, error: "O domínio deve conter pelo menos um ponto." };
  }
 
  const domainLabels = domain.split(".");
  for (const label of domainLabels) {
    if (label.length === 0) {
      return { valid: false, error: "O domínio não pode ter labels vazias." };
    }
    if (label.startsWith("-") || label.endsWith("-")) {
      return { valid: false, error: "Labels do domínio não podem começar ou terminar com hífen." };
    }
  }
 
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: "Formato de e-mail inválido." };
  }
 
  return { valid: true };
}
 
module.exports = { validateEmail };
