import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Car } from "./cars.entity.js";
import { CarsRepository } from "./cars.repository.js";
import  CarsService  from "./cars.service.js";
import { UsersModule } from "../users/users.module.js";
import { CarsMapper } from "./dto/cars.mappers.js";
import  CarsController  from "./cars.controller.js";


// Модуль машин: подключает таблицу cars, UsersModule (нужен UsersService/CarsMapper)
// и экспортирует CarsService/CarsMapper для других модулей (например, PoliciesModule)
@Module({
  controllers: [CarsController],
  imports: [TypeOrmModule.forFeature([Car]),UsersModule],
  providers: [CarsRepository, CarsService, CarsMapper],
  exports: [CarsService, CarsMapper],
})
export class CarsModule {}
