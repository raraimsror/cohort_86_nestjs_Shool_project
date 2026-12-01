import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import CarsService from './cars.service.js';
import { CarsSaveDto } from './dto/requests/cars.save-dto.js';
import { CarsDto } from './dto/responses/cars.dto.js';
import { CarsUpdateDto } from './dto/requests/cars.update-dto.js';

@Controller('cars') // http://localhost:3000/cars
export default class CarsController {
  constructor(private readonly service: CarsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createCarRequest(@Body() saveCarDto: CarsSaveDto): Promise<CarsDto> {
    return await this.service.createCar(saveCarDto);
  }

  @Get()
  async getAllActiveCarsRequest(): Promise<CarsDto[]> {
    return await this.service.getAllActiveCars();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getActiveCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CarsDto | null> {
    return await this.service.getActiveCarById(id);
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCarDto: CarsUpdateDto,
  ): Promise<void> {
    await this.service.updateCar(id, updateCarDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteById(id);
    id;
  }

  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restoreCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreById(id);
  }

  @Put(':carId/set-owner/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setOwnerToActiveCarRequest(
    @Param('carId', ParseIntPipe) carId: number,
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<void> {
    await this.service.setActiveOwnerToActiveCar(carId, userId);
  }
}
