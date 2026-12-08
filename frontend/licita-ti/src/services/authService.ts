// src/services/authService.ts

const TOKEN_KEY = '@LicitaSmart:token';
const USER_KEY = '@LicitaSmart:user';

export interface AuthUser {
  name: string;
  email: string;
  avatarInitials: string;
}

export const authService = {
  // MOCK: No próximo plantão, isso se torna um fetch para /api/auth/login
  login: async (email: string, password: string): Promise<AuthUser> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@licitasmart.com' && password === 'admin') {
          const user = { name: 'Admin Licita', email, avatarInitials: 'LL' };
          localStorage.setItem(TOKEN_KEY, 'mock-jwt-token-123456');
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Credenciais inválidas. Use admin@licitasmart.com / admin para testar.'));
        }
      }, 1000); // Simula o tempo de rede
    });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  getUser: (): AuthUser | null => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  }
};
