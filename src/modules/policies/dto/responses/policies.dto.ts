import { CarsDto } from '../../../cars/dto/responses/cars.dto.js';
import { UserDto } from '../../../users/dto/responses/users.dto.js';
import { INSURANCE_TYPES } from '../../enums/insurance.enum.js';

// DTO ответа с данными полиса (отдаётся клиенту)
// holder/agent/cars передаются уже как вложенные DTO, а не entity
export class PoliciesDto {
  id: number;               // Идентификатор полиса
  type: INSURANCE_TYPES;    // Вид страхования
  holder: UserDto;          // Страхователь
  agent: UserDto;           // Агент
  cars: CarsDto[];          // Машины, включённые в полис
  coverage: number;         // Страховая сумма
  issuedAt: Date;           // Дата выдачи
  expiresAt: Date;          // Дата окончания
}