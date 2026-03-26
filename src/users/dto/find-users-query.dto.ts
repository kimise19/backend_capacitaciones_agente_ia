import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindUsersQueryDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Numero de pagina',
  })
  page?: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Cantidad de registros por pagina',
  })
  limit?: string;

  @ApiPropertyOptional({
    example: 'Juan',
    description: 'Filtro por nombre de usuario',
  })
  name?: string;
}
