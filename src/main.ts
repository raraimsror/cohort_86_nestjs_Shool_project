import { NestFactory } from '@nestjs/core';
import {SwaggerModule} from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

import { createSwaggerDocument } from './utils/swager.js';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Убираем лишние поля из запроса
    forbidNonWhitelisted: true, // Запрещаем лишние поля в запросе
    transform: true, // Преобразуем типы данных в DTO
  }));
  
  const swaggerDocument = createSwaggerDocument(app);
  SwaggerModule.setup('swagger', app, swaggerDocument);
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
