import { z } from "zod";
import {
  parsePhoneNumber,
  isValidPhoneNumber,
  AsYouType,
} from "libphonenumber-js";

// Схема валидации формы пользователя
export const userFormSchema = z.object({
  name: z
    .string()
    .min(1, "Имя обязательно для заполнения")
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(100, "Имя не должно превышать 100 символов"),

  email: z
    .string({ message: "Email обязателен для заполнения" })
    .email("Введите корректный email адрес"),

  phone: z
    .string()
    .min(1, "Телефон обязателен для заполнения")
    .refine(
      (val) => isValidPhoneNumber(val, "RU"),
      "Введите корректный российский номер телефона"
    ),

  role: z.enum(["Admin", "Manager", "User"], {
    message: "Роль обязательна для выбора",
  }),
});

export type UserFormSchema = z.infer<typeof userFormSchema>;

// Форматирование телефона при вводе с автоматическим добавлением +7
export function formatPhone(value: string): string {
  if (!value || value.length === 0) return "+7 ";

  const digitsOnly = value.replace(/\D/g, "");

  if (digitsOnly.length > 11) {
    const limited = digitsOnly.slice(0, 11);
    const formatter = new AsYouType("RU");
    return formatter.input("+" + limited);
  }

  const formatter = new AsYouType("RU");
  const formatted = formatter.input(value);

  if (formatted.length < 2) return "+7 ";

  return formatted;
}
