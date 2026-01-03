// src/auth/dto/create-auth.dto.ts
import { IsEmail, IsString, MinLength, IsNotEmpty } from 'class-validator';

export class CreateAuthDto {
  @IsEmail({}, { message: 'Geçerli bir email adresi giriniz.' }) // Email formatında mı?
  email: String;

  @IsString()
  @MinLength(6, { message: 'Şifre en az 6 karakter olmalıdır.' }) // Şifre çok kısa mı?
  password: String;

  @IsString()
  @IsNotEmpty({ message: 'İsim alanı boş bırakılamaz.' }) // İsim var mı?
  fullName: String;
}
