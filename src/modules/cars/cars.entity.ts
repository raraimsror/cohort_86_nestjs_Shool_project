import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { User } from '../users/users.entity.js';
// Entity машины: каждый объект = одна строка в таблице cars
@Entity()
class Car {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number; // Первичный ключ
  @Column({ name: 'brand', nullable: false, unique: false })
  brand: string; // Марка
  @Column({ name: 'model', nullable: false, unique: false })
  model: string; // Модель
  @Column({ name: 'year', nullable: false, unique: false })
  year: number; // Год выпуска
  @Column({ name: 'vin', nullable: false, unique: true })
  vin: string; // VIN - уникальный номер машины
  @Column({ name: 'color', nullable: false, unique: false })
  color: string; // Цвет
  //____________________________________________________
  // Многие машины могут принадлежать одному пользователю (owner)
  @ManyToOne((): typeof User => User, { nullable: false })
  owner: User;
//____________________________________________________

  @Column({ name: 'active', nullable: false, unique: false })
  active: boolean; // Флаг мягкого удаления
}
export { Car };