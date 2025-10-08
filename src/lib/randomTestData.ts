import { User } from '@/types/user';
import { nanoid } from 'nanoid';

export const generateTestUsers = (): User[] => {
  const firstNames = [
    'Иван', 'Мария', 'Алексей', 'Елена', 'Дмитрий', 'Анна', 'Сергей', 'Ольга',
    'Павел', 'Татьяна', 'Андрей', 'Наталья', 'Максим', 'Екатерина', 'Артём',
    'Виктория', 'Николай', 'Светлана', 'Владимир', 'Юлия', 'Кирилл', 'Дарья',
    'Роман', 'Вера', 'Игорь'
  ];
  
  const lastNames = [
    'Петров', 'Сидорова', 'Козлов', 'Волкова', 'Морозов', 'Соколова', 'Лебедев',
    'Новикова', 'Федоров', 'Медведева', 'Смирнов', 'Кузнецова', 'Попов', 'Белова',
    'Васильев', 'Романова', 'Жуков', 'Егорова', 'Захаров', 'Борисова', 'Михайлов',
    'Орлова', 'Савельев', 'Григорьева', 'Никитин'
  ];

  const emails = [
    'admin@gmail.com',
    'manager@gmail.com',
    'user@gmail.com',
    'test@gmail.com',
    'test2@gmail.com',
    'test3@gmail.com',
    'test4@gmail.com',
    'test5@gmail.com',
    'test6@gmail.com',
  ];
  
  const roles: ('Admin' | 'Manager' | 'User')[] = ['Admin', 'Manager', 'User'];
  
  return Array.from({ length: 25 }, (_, i) => {
    const firstName = firstNames[i];
    const lastName = lastNames[i];
    const roleIndex = i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2;
    const role = roles[roleIndex];
    
    const phoneNum = String(i + 1).padStart(3, '0');
    
    return {
      id: nanoid(10),
      name: `${firstName} ${lastName}`,
      email: emails[i % 9],
      phone: `+7 999 ${phoneNum} ${phoneNum.slice(0, 2)} ${phoneNum.slice(1, 3)}`,
      role,
    };
  });
};
