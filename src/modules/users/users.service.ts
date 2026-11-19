
// Service - файл, в котором мы изолируем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';
import { UserRepository } from './users.repository.js';
import { User } from './users.entity.js';
import { ROLE } from '../users/enums/role.enum.js';
import { UserDto } from './dto/responses/users.dto.js';
import { UserSaveDto } from './dto/requests/user.save-dto.js';
import { UserUpdateDto } from './dto/requests/users.update-dto.js';
import { UsersMapper } from './dto/users.mapper.js';

@Injectable()
class UsersService {
  // Mapper отвечает за DTO <-> entity, repository - за работу с БД
  constructor(
    private readonly mapper: UsersMapper,
    private readonly repository: UserRepository,
  ) {}

  // Создание пользователя: DTO -> entity, роль CLIENT и active = true по умолчанию
  async createUser(UserSaveDto: UserSaveDto): Promise<UserDto> {
    const entity = this.mapper.mapDtoToEntity(UserSaveDto); // Map the DTO to an entity
    entity.role = ROLE.CLIENT; // Set default role to CLIENT
    entity.active = true; // Set default active status to true
    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity); // Save the user to the database
  }

  // Все активные пользователи в виде списка DTO
  async getAllActiveUsers(): Promise<UserDto[]> {
    const users: User[] = await this.repository.findAllActive();
    return this.mapper.mapEntityListToDtoList(users);
  }

    // Возвращает entity только если пользователь существует и active = true
    async getActiveEntityById(id: number): Promise<User | null> {
    const user = await this.repository.findById(id);
    if (!user || !user.active) {
      return null;
    }
    return user;
  }
  // То же самое, но наружу отдаём DTO (без пароля)
  async getActiveUserById(id: number): Promise<UserDto | null> {
    const user: User | null = await this.getActiveEntityById(id);
    if (!user || !user.active) {
      return null;
    }
    return this.mapper.mapEntityToDto(user);
  }

  // Обновление пользователя: берём новое имя из UserUpdateDto
  async updateUser(id: number, user: UserUpdateDto): Promise<void> {
    const foundedUser: User | null = await this.repository.findById(id); // Получаем пользователя из БД по id

    if (foundedUser) {
      foundedUser.name = user.newName; // Меняем имя
      await this.repository.save(foundedUser); // Сохраняем изменения в БД
    }
  }

  // Мягкое удаление: просто выставляем active = false
  async deleteUserById(id: number): Promise<void> {
    const userForDelete: User | null = await this.repository.findById(id); // Получаем пользователя из БД по id
    if (userForDelete) {
      userForDelete.active = false; // Помечаем как неактивного
      await this.repository.save(userForDelete); // Сохраняем изменения в БД
    }
  }

  // Восстановление: active = true, только если пользователь был неактивен
  async restoreUserById(id: number): Promise<void> {
    const userForRestore: User | null = await this.repository.findById(id);
    if (userForRestore && !userForRestore?.active) {
      userForRestore.active = true; // Снова делаем активным
      await this.repository.save(userForRestore); // Сохраняем изменения в БД
    }
  }

  // Установка роли пользователя (роль приходит уже провалидированной enum-ом)
  async setRole(id: number, role: ROLE): Promise<void> {
    const user: User | null = await this.repository.findById(id);

    if (user) {
      user.role = role;
      await this.repository.save(user);
    }
  }
}
export { UsersService };
