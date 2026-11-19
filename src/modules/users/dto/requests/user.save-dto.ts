// DTO запроса на создание пользователя (приходит от клиента)
export class UserSaveDto{
    name: string;     // Имя пользователя
    email: string;    // Email (в БД должен быть уникальным)
    password: string; // Пароль
}