import { useState } from 'react';
import { User, UserFormData } from '@/types/user';
import { useUsers } from '@/contexts/UserContext';

export function useUserManagement() {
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

  const handleFormSubmit = (data: UserFormData, onSuccess?: () => void) => {
    if (editingUser) {
      updateUser({
        ...editingUser,
        ...data,
      });
    } else {
      addUser(data);
      onSuccess?.(); // Вызываем callback для перехода на 1 страницу
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };

  return {
    users,
    isFormOpen,
    editingUser,
    handleAddClick,
    handleEdit,
    handleDelete,
    handleFormSubmit,
    handleFormClose,
  };
}

