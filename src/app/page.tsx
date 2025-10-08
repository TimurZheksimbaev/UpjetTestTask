'use client';

import UserTable from '@/components/UserTable';
import { Button } from '@/components/ui';
import { User } from '@/types/user';

// Тестовые данные пользователей
const testUsers: User[] = [
  {
    id: '1',
    name: 'Иван Петров',
    email: 'ivan.petrov@example.com',
    phone: '+7 (999) 123-45-67',
    role: 'Admin'
  },
  {
    id: '2',
    name: 'Мария Сидорова',
    email: 'maria.sidorova@example.com',
    phone: '+7 (999) 234-56-78',
    role: 'Manager'
  },
  {
    id: '3',
    name: 'Алексей Козлов',
    email: 'alexey.kozlov@example.com',
    phone: '+7 (999) 345-67-89',
    role: 'User'
  },
  {
    id: '4',
    name: 'Елена Волкова',
    email: 'elena.volkova@example.com',
    phone: '+7 (999) 456-78-90',
    role: 'User'
  },
  {
    id: '5',
    name: 'Дмитрий Морозов',
    email: 'dmitry.morozov@example.com',
    phone: '+7 (999) 567-89-01',
    role: 'Manager'
  }
];

export default function Home() {
  const handleEdit = (user: User) => {
    console.log('Edit user:', user);
  };

  const handleDelete = (id: string) => {
    console.log('Delete user:', id);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Управление пользователями</h1>
          <p className="mt-2 text-gray-600">
            Список всех пользователей системы
          </p>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Пользователи</h2>
              <Button>
                Добавить пользователя
              </Button>
            </div>
          </div>
          <div className="p-6">
            <UserTable
              users={testUsers}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
