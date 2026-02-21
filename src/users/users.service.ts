import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const nuovoUser = this.userRepository.create(createUserDto);
    return await this.userRepository.save(nuovoUser);
  }

  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: number) {
    // Usiamo 'findOne' (più potente) invece di 'findOneBy'
    const user = await this.userRepository.findOne({
      where: { id }, // Cerchiamo l'utente con questo ID
      relations: ['tasks'], // MAGIA: "Portami dietro anche i suoi task!"
    });

    // Gestione metodica dell'errore
    if (!user) {
      throw new NotFoundException(`L'utente con ID ${id} non esiste`);
    }

    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.findOneBy({ id });
    // 2. Se non esiste, lanciamo un errore chiaro
    if (!user) {
      throw new NotFoundException(`Utente con ID ${id} non trovato`);
    }

    // 3. Fondiamo i vecchi dati con i nuovi del DTO
    // Object.assign è un modo rapido per dire: "Prendi user e aggiornalo con i pezzi in updateUserDto"
    Object.assign(user, updateUserDto);

    // 4. Salviamo e restituiamo l'utente aggiornato
    return await this.userRepository.save(user);
  }

  async remove(id: number) {
    const userDelete = await this.userRepository.delete(id);
    if (userDelete.affected === 0) {
      throw new NotFoundException('impossibile cancellare ' + id);
    }
    return { delete: true };
  }
}
