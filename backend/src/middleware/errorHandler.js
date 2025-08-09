/**
 * Middleware de tratamento de erros centralizado.
 * Captura erros da aplicação, formata e envia uma resposta JSON padronizada.
 */
export const errorHandler = (err, req, res, next) => {
  console.error("Erro não tratado:", err); // Log do erro para depuração

  // Erro de e-mail duplicado do Prisma
  if (err.code === 'P2002' && err.meta?.target?.includes('email')) {
    return res.status(409).json({ errors: ['Este email já está em uso.'] });
  }

  // Se o erro tiver um statusCode definido, use-o. Caso contrário, padrão para 500.
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Ocorreu um erro interno no servidor.';

  res.status(statusCode).json({
    errors: [message],
  });
};