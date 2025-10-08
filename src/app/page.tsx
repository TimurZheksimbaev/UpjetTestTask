'use client';

import { useState } from 'react';
import UserTable from '@/components/UserTable';
import UserForm from '@/components/UserForm';
import { Button } from '@/components/ui';
import { User, UserFormData } from '@/types/user';
import { useUsers } from '@/contexts/UserContext';

export default function Home() {
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAddClick = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      deleteUser(id);
    }
  };

  const handleFormSubmit = (data: UserFormData) => {
    if (editingUser) {
      updateUser({
        ...editingUser,
        ...data
      });
    } else {
      addUser(data);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingUser(null);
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
              <Button onClick={handleAddClick}>
                Добавить пользователя
              </Button>
            </div>
          </div>
          <div className="p-6">
            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>

      <UserForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        user={editingUser}
      />
    </div>
  );
}
