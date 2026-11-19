import {ROLE} from '../../enums/role.enum.js';

// DTO ответа с данными пользователя (отдаётся клиенту)
// Пароль сюда намеренно не попадает - он не должен уходить в ответе
export class UserDto{
    id: number;    // Идентификатор пользователя
    name: string;  // Имя
    email: string; // Email
    role: ROLE;    // Роль в системе
}