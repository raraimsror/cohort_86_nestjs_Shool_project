// Service - файл, в котором мы изолируем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';
import { CarsRepository } from './cars.repository.js';
import { Car } from './cars.entity.js';
import { User } from '../users/users.entity.js';
import { UsersService } from './../users/users.service.js';
import { UserDto } from '../users/dto/responses/users.dto.js';


@Injectable()
class CarsService {
  constructor(
    private readonly usersService: UsersService,
    private readonly repository: CarsRepository,
) {}

  async createCar(car: Car): Promise<Car> {
    car.active = true; // Set default active status to true

    return await this.repository.save(car); // Save the car to the database
  }
 

  async getAllActiveCars(): Promise<Car[]> {
    return await this.repository.findAllActive(); // Retrieve all active cars from the database
  }

  async getActiveCarById(id: number): Promise<Car | null> {
    const car: Car | null = await this.repository.findById(id); // Retrieve a car by ID from the database
    
    if (!car || !car.active) {
      return null; // Return null if the car does not exist or is not active
    }
    return car; // Return the car if it exists and is active
  }

  async updateCar(id: number, car: Car): Promise<void> {
    const foundedCar: Car | null = await this.repository.findById(id);   // Retrieve a car by ID from the database
    
    if (foundedCar) {
      foundedCar.color  = car.color;   // Update the car's details
      await this.repository.save(foundedCar);   // Save the updated car to the database
    }
  }

  async deleteCarById(id: number): Promise<void> {
    const carForDelete: Car | null = await this.repository.findById(id);   // Retrieve a car by ID from the database
   
    if (carForDelete) {
      carForDelete.active = false;             // Set the car's active status to false
      await this.repository.save(carForDelete); // Save the updated car to the database
    }
  }

  async restoreCarById(id: number): Promise<void> {
    const carForRestore: Car | null = await this.getActiveCarById(id);
    
    if (carForRestore && !carForRestore?.active) {
      carForRestore.active = true; // Set the car's active status to true
      await this.repository.save(carForRestore); // Save the updated car to the database
    }
  }

  async setActiveOvnerToActiveCar(carId: number, ownerId: number): Promise<void> {
    const car: Car | null = await this.getActiveCarById(carId);
    const newOwner: UserDto | null = await this.usersService.getActiveUserById(ownerId);

    if (car && newOwner) {
      car.owner = newOwner; // Set the owner of the car
      await this.repository.save(car); // Save the updated car to the database
    }

}
}
export { CarsService };



