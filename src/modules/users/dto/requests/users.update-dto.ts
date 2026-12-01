import {Matches, Length} from "class-validator";
// DTO запроса на обновление пользователя
export class UserUpdateDto {
  @Length(2, 30)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
    newName: string; // Новое имя пользователя
}