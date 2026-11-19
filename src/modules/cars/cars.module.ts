import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Car } from "./cars.entity.js";
import { CarsRepository } from "./cars.repository.js";
import { CarsService } from "./cars.service.js";
import { UsersModule } from "../users/users.module.js";
@Module({
  imports: [TypeOrmModule.forFeature([Car]),UsersModule],
  providers: [CarsRepository, CarsService],
  exports: [CarsService],
})
export class CarsModule {}
