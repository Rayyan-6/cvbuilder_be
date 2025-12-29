import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { CV } from 'src/cv/entities/cv.entity';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {

   constructor(
    private usersService: UsersService,
    private jwtService: JwtService,


  ) {}

 
  async register(email: string, password: string){
    const existingUser = await this.usersService.findByEmail(email)
    if(existingUser){
      throw new ConflictException("Email already exists")
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const cv = new CV()
    cv.isPublished = false;
    const user = this.usersService.create({
      email,
      password: hashedPassword,
      cv
    })

    const token = this.jwtService.sign({sub: (await user).id})

    return {userId: (await user).id, token}
  }

   async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
  

  async comparePasswords(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }

  
}
