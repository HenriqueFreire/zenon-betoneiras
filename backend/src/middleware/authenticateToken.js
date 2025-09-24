
// backend/src/middleware/authenticateToken.js

import jwt from 'jsonwebtoken';

/**
 * Middleware para autenticar um token JWT.
 * Verifica o cabeçalho de autorização, valida o token e anexa o payload do usuário
 * ao objeto de requisição (req.user).
 */
export function authenticateToken(req, res, next) {
  // Pega o token do cabeçalho 'Authorization', que geralmente vem como "Bearer TOKEN"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // Se não houver token, retorna um erro 401 (Não Autorizado)
  if (token == null) {
    return res.status(401).json({ error: 'Acesso negado. Nenhum token fornecido.' });
  }

  // Verifica a validade do token
  jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkey', (err, user) => {
    // Se o token for inválido (expirado, malformado, etc.), retorna um erro 403 (Proibido)
    if (err) {
      return res.status(403).json({ error: 'Token inválido ou expirado.' });
    }

    // Se o token for válido, anexa o payload do usuário (que contém id, role, etc.)
    // ao objeto da requisição para que as próximas rotas possam usá-lo.
    req.user = user;

    // Passa para o próximo middleware ou para a lógica da rota.
    next();
  });
}
