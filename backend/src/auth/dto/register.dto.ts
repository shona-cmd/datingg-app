import { IsEmail, IsString, MinLength, IsDateString, IsEnum, IsOptional, IsArray, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
  PREFER_NOT_TO_SAY = 'PREFER_NOT_TO_SAY',
}

export enum LookingFor {
  DATING = 'DATING',
  LONG_TERM_RELATIONSHIP = 'LONG_TERM_RELATIONSHIP',
  MARRIAGE = 'MARRIAGE',
  FRIENDSHIP = 'FRIENDSHIP',
  CASUAL = 'CASUAL',
}

export class RegisterDto {
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'John' })
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: '1990-01-15' })
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty({ enum: Gender, example: Gender.MALE })
  @IsEnum(Gender)
  gender: Gender;

  @ApiProperty({ enum: LookingFor, isArray: true, example: [LookingFor.LONG_TERM_RELATIONSHIP, LookingFor.MARRIAGE] })
  @IsArray()
  @IsEnum(LookingFor, { each: true })
  lookingFor: LookingFor[];

  @ApiPropertyOptional({ example: '+256701234567' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiPropertyOptional({ example: 'Software Engineer' })
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiPropertyOptional({ example: 'I love coffee and exploring Kampala' })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional({ example: 170 })
  @IsOptional()
  @IsNumber()
  height?: number;

  @ApiPropertyOptional({ example: 'Muganda' })
  @IsOptional()
  @IsString()
  tribe?: string;

  @ApiPropertyOptional({ example: ['English', 'Luganda'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  languages?: string[];

  @ApiPropertyOptional({ example: 'Christian' })
  @IsOptional()
  @IsString()
  religion?: string;

  @ApiPropertyOptional({ example: 'Kampala' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: 'Kampala' })
  @IsOptional()
  @IsString()
  district?: string;
}


