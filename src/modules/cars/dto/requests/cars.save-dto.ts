import { Length, Matches, Validate } from 'class-validator';
import { CarYearValidation } from '../../validation/car-year.validation.js';

// DTO запроса на создание машины (приходит от клиента)
class CarsSaveDto {
    @Length(2, 20, { message: 'Brand should be between 2 and 20 characters' })
    @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  brand: string; // Марка

    @Length(2, 20, { message: 'Brand should be between 2 and 20 characters' })
    @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  model: string; // Модель

    @Validate(CarYearValidation, {
    message: 'Year should be between 1990 and current year',
  })
  year: number; // Год выпуска

  @Matches(/^[A-Z\d]{17}$/, {
    message:
      'VIN should be 17 characters long and contain only capital letters and digits',
  })
  vin: string; // VIN (уникальный)

  @Length(3, 20, { message: 'Color should be between 2 and 20 characters' })
    @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  color: string; // Цвет
}
export { CarsSaveDto };
