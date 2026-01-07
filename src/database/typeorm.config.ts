import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { PersonalInfo } from 'src/personal Info/personalinfo.entity';
import { CV } from 'src/cv/entities/cv.entity';
import { User } from 'src/users/entities/user.entity';
import { Resume } from 'src/resume/entities/resume.entity';

export const typeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get('DB_HOST'),
  port: +configService.get('DB_PORT'),
  username: configService.get('DB_USERNAME'),
  password: configService.get('DB_PASSWORD'),
  database: configService.get('DB_NAME'),
  // entities:[__dirname + '/**/*.entity{.ts,.js}',
  //   PersonalInfo, 
  //   CV,
  //   User,
  //   Resume
  // ],
  entities:[ PersonalInfo, 
    CV,
    User,
    Resume
  ],
  autoLoadEntities: true,
  synchronize: true, 
  logging: true,
});
