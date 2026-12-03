import {Length, Matches} from 'class-validator';

// DTO запроса на обновление машины
export class CarsUpdateDto {

  
  @Length(3, 20, { message: 'Color should be between 2 and 20 characters' })
    @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  newColor: string; // Новый цвет машины
}