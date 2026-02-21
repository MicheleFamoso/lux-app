import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() CreateTaskDto: CreateTaskDto) {
    return this.tasksService.create(CreateTaskDto);
  }

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }
  @Patch(':id/complete')
  complete(@Param('id') id: string) {
    return this.tasksService.completeTask(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
