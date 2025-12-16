import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'; // Ajoutez cet import
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  // --- CONFIGURATION SWAGGER ---
 const doc = SwaggerModule.createDocument(app, new DocumentBuilder()
    .setTitle('Pizzapi API')
    .setDescription('Une Api de démonstrattion pour MyDigitalSchool')
    .setVersion('1.0')
    .addTag('pizzas')
    .build()
    );
  SwaggerModule.setup('docs', app, doc); // La doc sera sur http://localhost:3000/docs

  await app.listen(3000);
}
bootstrap();