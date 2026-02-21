import { User } from 'src/users/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  titolo: string;
  @Column({ default: false })
  completo: boolean;
  @ManyToOne(() => User, (user) => user.tasks)
  user: User;
}
