
// backend/src/middleware/authorizeAdmin.js

/**
 * Middleware para autorizar apenas usuários com a role 'ADMIN'.
 * Este middleware deve ser executado APÓS o middleware authenticateToken.
 */
export function authorizeAdmin(req, res, next) {
  // Verifica se o objeto 'user' foi anexado à requisição e se a role é 'ADMIN'
  if (req.user && req.user.role === 'ADMIN') {
    // Se for um admin, permite que a requisição continue
    next();
  } else {
    // Se não for um admin, retorna um erro 403 (Proibido)
    res.status(403).json({ error: 'Acesso negado. Requer permissão de administrador.' });
  }
}
