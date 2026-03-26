import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  // 👇 usuario quemado
  private users = [
    {
      id: 1,
      email: 'admin@example.com',
      password: '123456',
      name: 'Admin',
    },
  ];

  login(email: string, password: string) {
    const user = this.users.find((u) => u.email === email);

    if (!user || user.password !== password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // ⚠️ simulando token
    return {
      message: 'Login exitoso',
      access_token: 'fake-jwt-token',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}
