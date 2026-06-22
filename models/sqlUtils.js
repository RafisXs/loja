const IDENTIFIER_PATTERN = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

const safeIdentifier = (value, fallback) => {
  const identifier = value || fallback;

  if (!IDENTIFIER_PATTERN.test(identifier)) {
    throw new Error(`Identificador SQL invalido: ${identifier}`);
  }

  return `\`${identifier}\``;
};

module.exports = {
  safeIdentifier
};
