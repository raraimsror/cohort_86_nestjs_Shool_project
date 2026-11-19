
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
  constructor(
    private readonly mapper: UsersMapper,
    private readonly repository: UserRepository,
  ) {}

  async createUser(UserSaveDto: User): Promise<UserDto> {
    const entity = this.mapper.mapDtoToEntity(UserSaveDto); // Map the DTO to an entity
    entity.role = ROLE.CLIENT; // Set default role to CLIENT
    entity.active = true; // Set default active status to true
    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity); // Save the user to the database
  }

  async getAllActiveUsers(): Promise<UserDto[]> {
    const users: User[] = await this.repository.findAllActive();
    return this.mapper.mapEntityListToDtoList(users);
  }

    async getActiveEntityById(id: number): Promise<User | null> {
    const user = await this.repository.findById(id);
    if (!user || !user.active) {
      return null;
    }
    return user;
  }
  async getActiveUserById(id: number): Promise<UserDto | null> {
    const user: User | null = await this.getActiveEntityById(id);
    if (!user || !user.active) {
      return null;
    }
    return this.mapper.mapEntityToDto(user);
  }

  async updateUser(id: number, user: User): Promise<void> {
    const foundedUser: User | null = await this.repository.findById(id); // Retrieve a user by ID from the database

    if (foundedUser) {
      foundedUser.name = user.name; // Update the user's name
      await this.repository.save(foundedUser); // Save the updated user to the database
    }
  }

  async deleteUserById(id: number): Promise<void> {
    const userForDelete: User | null = await this.repository.findById(id); // Retrieve a user by ID from the database
    if (userForDelete) {
      userForDelete.active = false; // Set the user's active status to false
      await this.repository.save(userForDelete); // Save the updated user to the database
    }
  }

  async restoreUserById(id: number): Promise<void> {
    const userForRestore: User | null = await this.repository.findById(id);
    if (userForRestore && !userForRestore?.active) {
      userForRestore.active = true; // Set the user's active status to true
      await this.repository.save(userForRestore); // Save the updated user to the database
    }
  }

  async setRole(id: number, role: ROLE): Promise<void> {
    const user: User | null = await this.repository.findById(id);

    if (user) {
      user.role = role;
      await this.repository.save(user);
    }
  }
}
export { UsersService };
