import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { Task } from './tasks/entities/task.entity';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'michele', // Metti il tuo username MySQL
      password: '050795', // Metti la tua password MySQL
      database: 'luxportfolio', // Crea un database vuoto chiamato test_db
      entities: [Task, User],
      synchronize: true, // MAGIA: Crea le tabelle da solo leggendo il codice!
    }),
    TasksModule,
    UsersModule,
  ],
})
export class AppModule {}
