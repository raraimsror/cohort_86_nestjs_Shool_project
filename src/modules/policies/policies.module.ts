import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import PoliciesService from './policies.service.js';
import { PoliciesRepository } from './policies.repository.js';
import { CarsModule } from '../cars/cars.module.js';
import { Policy } from './policies.entity.js';
import { PoliciesMapper } from './dto/policies.mapper.js';
import {UsersModule} from '../users/users.module.js'
// Модуль полисов: подключает таблицу policies и CarsModule,
// т.к. сервису нужен CarsService для работы со списком машин в полисе
@Module({
  imports: [TypeOrmModule.forFeature([Policy]), CarsModule, UsersModule],
  providers: [PoliciesService, PoliciesRepository, PoliciesMapper],
})
class PoliciesModule {}
export { PoliciesModule };