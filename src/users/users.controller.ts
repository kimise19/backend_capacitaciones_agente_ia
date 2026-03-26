import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FindUsersQueryDto } from './dto/find-users-query.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  @Get()
  @ApiOperation({
    summary: 'Obtener usuarios con paginación y filtro por nombre',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuarios paginada',
  })
  findAll(@Query() query: FindUsersQueryDto) {
    // 👉 valores por defecto + conversión
    const pageNumber = Number.parseInt(query.page ?? '1', 10) || 1;
    const limitNumber = Number.parseInt(query.limit ?? '10', 10) || 10;

    // 👇 datos quemados
    const users = [
      { id: 1, name: 'Juan Pérez', email: 'juan@example.com', active: true },
      { id: 2, name: 'María Gómez', email: 'maria@example.com', active: false },
      {
        id: 3,
        name: 'Carlos López',
        email: 'carlos@example.com',
        active: true,
      },
      {
        id: 4,
        name: 'Juan López',
        email: 'juan.lopez@example.com',
        active: true,
      },
    ];

    // 🔍 filtro por nombre
    let filteredUsers = users;
    if (query.name) {
      const nameFilter = query.name.toLowerCase();
      filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(nameFilter),
      );
    }

    // 📄 paginación
    const start = (pageNumber - 1) * limitNumber;
    const end = start + limitNumber;
    const paginatedUsers = filteredUsers.slice(start, end);

    return {
      data: paginatedUsers,
      meta: {
        total: filteredUsers.length,
        page: pageNumber,
        limit: limitNumber,
        lastPage: Math.ceil(filteredUsers.length / limitNumber),
      },
    };
  }
}
