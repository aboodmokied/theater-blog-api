import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { NestExpressApplication } from "@nestjs/platform-express";
import { join } from "path";
import { mkdirSync } from "fs";
import * as dotenv from "dotenv";

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const uploadDir = process.env.UPLOAD_DIR || "uploads";
  mkdirSync(join(process.cwd(), uploadDir), { recursive: true });

  app.setGlobalPrefix("api");
  // app.enableCors({
  //   origin: ["http://localhost:3000", "http://localhost:3002"],
  //   credentials: true,
  // });

  app.enableCors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });
  app.useStaticAssets(join(process.cwd(), uploadDir), { prefix: "/uploads" });
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  await app.listen(3005);
}
bootstrap();
