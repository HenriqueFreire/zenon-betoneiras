
// Middleware para validar uma requisição contra um esquema Zod.
export const validate = (schema) => async (req, res, next) => {
  try {
    // Tenta validar o corpo, os parâmetros e a query da requisição
    await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    // Se a validação for bem-sucedida, passa para o próximo middleware
    return next();
  } catch (error) {
    // Se a validação falhar, extrai os erros e os envia como resposta 400
    const errorMessages = error.errors.map((err) => err.message);
    return res.status(400).json({ errors: errorMessages });
  }
};
