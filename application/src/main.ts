import { createNestApp } from './createNestApp';

async function bootstrap() {
  const app = await createNestApp();
  app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
