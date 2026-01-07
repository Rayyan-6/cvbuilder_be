import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SelfInfo } from './entities/self-info.entity';
import { SelfInfoService } from './self-info.service';
import { SelfInfoController } from './self-info.controller';
import { CV } from 'src/cv/entities/cv.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SelfInfo, CV])],
  providers: [SelfInfoService],
  controllers: [SelfInfoController],
})
export class SelfInfoModule {}