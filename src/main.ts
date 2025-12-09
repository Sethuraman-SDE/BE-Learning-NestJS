import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  // app.enableCors(); //CORS enabled

  // Swagger Config
  const SwaggerConfig = new DocumentBuilder()
    .setTitle('Backend Learning API')
    .setDescription('Backend API for learning purposes')
    .setVersion('1.0')
    // .addBearerAuth() // Optional: enables JWT Auth in docs
    .build();

  const document = SwaggerModule.createDocument(app, SwaggerConfig);
  SwaggerModule.setup('swagger/api', app, document);
  await app.listen(process.env.PORT ?? 8000);

  Logger.log(
    `App is running on port 🚀 http://localhost:${process.env.PORT ?? 8000}/swagger/api`,
  );
}
bootstrap();
