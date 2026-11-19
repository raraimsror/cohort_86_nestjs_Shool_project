// Service - файл, в котором мы изолируем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';
import { CarsRepository } from './cars.repository.js';
import { Car } from './cars.entity.js';
import { User } from '../users/users.entity.js';
import { UsersService } from './../users/users.service.js';
import { UserDto } from '../users/dto/responses/users.dto.js';
import { CarsMapper } from './dto/cars.mappers.js';
import { CarsSaveDto } from './dto/requests/cars.save.js';
import { CarsDto } from './dto/responses/cars.dto.js';
import { CarsUpdateDto } from './dto/requests/cars.update-dto.js';

@Injectable()
class CarsService {
  // usersService нужен для назначения владельца, repository - для БД, mapper - для DTO
  constructor(
    private readonly usersService: UsersService,
    private readonly repository: CarsRepository,
    private readonly mapper: CarsMapper,
  ) {}

  // Создание машины: DTO -> entity, active = true, сохранить и вернуть DTO
  async createCar(saveDto: CarsSaveDto): Promise<CarsDto> {
    const entity: Car = this.mapper.mapDtoToEntity(saveDto);
    entity.active = true;
    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity);
  }
  // Все активные машины в виде списка DTO
  async getAllActiveCars(): Promise<CarsDto[]> {
    const cars: Car[] = await this.repository.findAllActive();
    return this.mapper.mapEntityListToDtoList(cars);
  }
  // Возвращает entity только если машина существует и active = true
  async getActiveEntityById(id: number): Promise<Car | null> {
    const car: Car | null = await this.repository.findById(id);
    if (!car || !car.active) {
      return null;
    }
    return car;
  }
  // То же самое, но наружу отдаём DTO
  async getActiveCarById(id: number): Promise<CarsDto | null> {
    const car: Car | null = await this.getActiveEntityById(id);
    if (!car || !car.active) {
      return null;
    }
    return this.mapper.mapEntityToDto(car);
  }

  // Обновление машины: меняем только цвет из CarsUpdateDto
  async updateCar(id: number, carUpdateDto: CarsUpdateDto): Promise<void> {
    const foundedCar: Car | null = await this.repository.findById(id); // Получаем машину из БД по id

    if (foundedCar) {
      foundedCar.color = carUpdateDto.newColor; // Обновляем цвет
      await this.repository.save(foundedCar); // Сохраняем изменения в БД
    }
  }

  // Мягкое удаление: просто выставляем active = false
  async deleteById(id: number): Promise<void> {
    const carForDelete: Car | null = await this.repository.findById(id); // Получаем машину из БД по id

    if (carForDelete) {
      carForDelete.active = false; // Помечаем как неактивную
      await this.repository.save(carForDelete); // Сохраняем изменения в БД
    }
  }

  // Восстановление: active = true, только если машина была неактивна
  async restoreById(id: number): Promise<void> {
    const carForRestore: Car | null = await this.repository.findById(id);

    if (carForRestore && !carForRestore?.active) {
      carForRestore.active = true; // Снова делаем активной
      await this.repository.save(carForRestore); // Сохраняем изменения в БД
    }
  }

  // Назначить активного владельца активной машине
  async setActiveOvnerToActiveCar(
    carId: number,
    ownerId: number,
  ): Promise<void> {
    const car: Car | null = await this.getActiveEntityById(carId);
    const newOwner: User | null =
      await this.usersService.getActiveEntityById(ownerId);

    if (car && newOwner) {
      car.owner = newOwner; // Устанавливаем владельца
      await this.repository.save(car); // Сохраняем изменения в БД
    }
  }
}
export { CarsService };
