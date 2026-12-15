import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
// https://drive.google.com/drive/folders/1K3yw9rC3eWrYBzXBQkXtGKCcJgyJfoGE?usp=sharing