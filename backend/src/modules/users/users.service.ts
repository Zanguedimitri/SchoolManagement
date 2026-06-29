import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find({
      select: ['id_user', 'email', 'nom', 'prenom', 'role', 'actif', 'date_creation'],
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id_user: id },
      select: ['id_user', 'email', 'nom', 'prenom', 'role', 'telephone', 'actif', 'date_creation'],
    });
    if (!user) throw new NotFoundException('Utilisateur non trouve');
    return user;
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(createUserDto.mot_de_passe, 12);
    const user = this.userRepository.create({
      ...createUserDto,
      mot_de_passe: hashedPassword,
    });
    return this.userRepository.save(user);
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    await this.userRepository.update(id, updateUserDto);
    return this.findOne(id);
  }

  async updateRole(id: number, role: UserRole): Promise<User> {
    await this.userRepository.update(id, { role });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.userRepository.update(id, { actif: false });
  }
}
