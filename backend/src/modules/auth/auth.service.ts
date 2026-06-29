import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthenticatedUser } from './strategies/jwt.strategy';

export interface TokenResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    nom: string;
    prenom: string;
    role: UserRole;
  };
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<TokenResponse> {
    const user = await this.userRepository.findOne({
      where: { email: loginDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.mot_de_passe,
      user.mot_de_passe,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    if (!user.actif) {
      throw new UnauthorizedException('Compte desactive');
    }

    const payload = {
      sub: user.id_user,
      email: user.email,
      role: user.role,
    };

    await this.userRepository.update(user.id_user, {
      derniere_connexion: new Date(),
    });

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id_user,
        email: user.email,
        nom: user.nom || '',
        prenom: user.prenom || '',
        role: user.role,
      },
    };
  }

  async register(registerDto: RegisterDto): Promise<TokenResponse> {
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Cet email est deja utilise');
    }

    const hashedPassword = await bcrypt.hash(registerDto.mot_de_passe, 12);

    const user = this.userRepository.create({
      ...registerDto,
      mot_de_passe: hashedPassword,
      role: registerDto.role || UserRole.ETUDIANT,
    });

    await this.userRepository.save(user);

    const payload = {
      sub: user.id_user,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id_user,
        email: user.email,
        nom: user.nom || '',
        prenom: user.prenom || '',
        role: user.role,
      },
    };
  }

  async getProfile(userId: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id_user: userId },
      select: ['id_user', 'email', 'nom', 'prenom', 'role', 'telephone', 'actif', 'date_creation'],
    });

    if (!user) {
      throw new UnauthorizedException('Utilisateur non trouve');
    }

    return user;
  }
}
