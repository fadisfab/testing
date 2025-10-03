import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppController } from "./app.controller";
import { TerminusModule } from "@nestjs/terminus";
import { DatabaseConfig } from "@config/database.config";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { CommonModule } from "./modules/common/common.module";
import { configValidationSchema } from "@config/config.schema";
import { UtilsModule } from "@modules/utils/utils.module";
import { SuperAdminModule } from "@modules/super-admin/super-admin.module";
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { AwsConfigModule } from "@config/aws/config.module";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { LoggingInterceptor } from "@common/interceptors/logging.interceptor";
import { LogHistory } from "@entities/log-history.entity";
import { PlayerModule } from "@modules/player/player.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useClass: DatabaseConfig,
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([LogHistory]),
    CommonModule,
    TerminusModule,
    UtilsModule,
    SuperAdminModule,
    PlayerModule,
    MiddlewareS3Module,
    AwsConfigModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
