import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './database/typeorm.config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CvModule } from './cv/cv.module';
import { SectionsModule } from './sections/sections.module';
import { ExperienceModule } from './experience/experience.module';
import { SelfInfoModule } from './self-info/self-info.module';
import { ResumeModule } from './resume/resume.module';
import { Resume } from './resume/entities/resume.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: typeOrmConfig
    }),
    
    AuthModule,
    UsersModule,
    CvModule,
    SectionsModule,
    ExperienceModule,
    SelfInfoModule,
    ResumeModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
