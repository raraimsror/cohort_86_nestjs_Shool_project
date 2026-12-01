import { Length, Matches, Validate } from 'class-validator';
// DTO запроса на создание машины (приходит от клиента)
class CarsSaveDto {
  @Length(2, 30)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  brand: string; // Марка

  model: string; // Модель

  year: number; // Год выпуска

  vin: string; // VIN (уникальный)

  color: string; // Цвет
}
export { CarsSaveDto };
