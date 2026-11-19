import {Module} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users.entity.js';
import { UserRepository } from './users.repository.js';
import { UsersService } from './users.service.js';
import { UsersMapper } from './dto/users.mapper.js';


// Модуль пользователей: регистрирует entity User в TypeORM,
// собирает все провайдеры модуля и экспортирует service/mapper
// для использования в других модулях (например, CarsModule)
@Module({
    imports:[TypeOrmModule.forFeature([User])], // даёт доступ к таблице users
    providers: [UserRepository,UsersService,UsersMapper], // создаются Nest-контейнером
    exports: [UsersService,UsersMapper] // доступны после импорта UsersModule
})


export class UsersModule {}


