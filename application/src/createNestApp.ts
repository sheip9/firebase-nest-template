import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { ExpressAdapter } from '@nestjs/platform-express';
import express, { Express } from 'express';

import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/**
 * 创建可复用的 NestJS Express 应用实例，供本地启动和 Firebase Functions 托管入口共用。
 *
 * @returns 已完成初始化的 Express 应用实例。
 */
export const createNestApp = async (): Promise<Express> => {
  const server = express();
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));

  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );

  const config = new DocumentBuilder().build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory, {
    jsonDocumentUrl: 'swagger/json',
  });

  await app.init();
  return server;
};
