import { UserDto } from '../../../users/dto/responses/users.dto.js';
// DTO ответа с данными машины (отдаётся клиенту)
// Флаг active наружу не отдаём - клиент видит только активные машины
export class CarsDto {
  id: number;      // Идентификатор машины
  brand: string;   // Марка
  model: string;   // Модель
  year: number;    // Год выпуска
  vin: string;     // VIN
  color: string;   // Цвет
  owner: UserDto;  // Владелец машины в виде DTO
}