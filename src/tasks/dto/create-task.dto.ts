/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, MinLength, IsNotEmpty } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'Il titolo non può essere vuoto' })
  @IsString({ message: 'Il titolo deve essere un testo' })
  @MinLength(3, { message: 'Il titolo deve essere lungo almeno 3 caratteri' })
  titolo: string;
  @IsNotEmpty()
  userId: number;
}
