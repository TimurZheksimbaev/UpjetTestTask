import { useState, useCallback } from 'react';
import { User, UserFormData } from '@/types/user';
import { useUsers } from '@/contexts/UserContext';

export function useUserManagement() {
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAddClick = useCallback(() => {
    setEditingUser(null);
    setIsFormOpen(true);
  }, []);

  const handleEdit = useCallback((user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  }, []);

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      deleteUser(id);
    }
  }, [deleteUser]);

  const handleFormSubmit = useCallback((data: UserFormData, onSuccess?: () => void) => {
    if (editingUser) {
      updateUser({
        ...editingUser,
        ...data,
      });
    } else {
      addUser(data);
      onSuccess?.();
    }
  }, [editingUser, addUser, updateUser]);

  const handleFormClose = useCallback(() => {
    setIsFormOpen(false);
    setEditingUser(null);
  }, []);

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

