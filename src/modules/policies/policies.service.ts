import { Injectable } from '@nestjs/common';
import { PoliciesRepository } from './policies.repository.js';
import { Policy } from './policies.entity.js';
import { CarsService } from '../cars/cars.service.js';
import { Car } from '../cars/cars.entity.js';

@Injectable()
class PoliciesService {
  // repository - доступ к БД, carsService - получение активной машины
  constructor(
    private readonly repository: PoliciesRepository,
    private readonly carsService: CarsService,
  ) {}
  // Создание полиса: новый полис всегда активен
  async createPolicy(policy: Policy): Promise<Policy> {
    policy.active = true;
    return await this.repository.save(policy);
  }
  // Все активные полисы (вместе с машинами - см. relations в repository)
  async getAllActivePolicies(): Promise<Policy[]> {
    return await this.repository.findAllActive();
  }
  // Получить активный полис по id, иначе null
  async getActivePolicyById(id: number): Promise<Policy | null> {
    const policy: Policy | null = await this.repository.findById(id);
    if (!policy || !policy.active) {
      return null;
    }
    return policy;
  }

  // Мягкое удаление: active = false
  async deleteById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findById(id);
    if (policy) {
      policy.active = false;
      await this.repository.save(policy);
    }
  }
  // Восстановление мягко удалённого полиса
  async restoreById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findById(id);
    if (policy && !policy.active) {
      policy.active = true;
      await this.repository.save(policy);
    }
  }
  // Добавить активную машину в активный полис (связь many-to-many)
  async addActiveCarToActivePolicy(
    policyId: number,
    carId: number,
  ): Promise<void> {
    const policy: Policy | null = await this.getActivePolicyById(policyId);
    const car: Car | null = await this.carsService.getActiveEntityById(carId);

    if (policy && car) {
      policy.cars.push(car); // Добавляем машину в список машин полиса
      await this.repository.save(policy); // Сохраняем полис вместе со связями
    }
  }
}

export default PoliciesService;
