import { CV } from "src/cv/entities/cv.entity";
import { PersonalInfo } from "./personalinfo.entity";
import { PersonalInfoService } from "./personalinfo.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import {Module} from "@nestjs/common";
import { PersonalInfoController } from "./personalinfo.controller";


@Module({
  imports: [TypeOrmModule.forFeature([PersonalInfo, CV])],
  controllers: [PersonalInfoController],
  providers: [PersonalInfoService],
})
export class PersonalInfoModule {}
