'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { nanoid } from 'nanoid';
import { User, CreateUserData } from '@/types/user';
import { localStorageUtils } from '@/lib/localStorage';

interface UserContextType {
  users: User[];
  addUser: (userData: CreateUserData) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(localStorageUtils.getUsers());
  const [isInitialized, setIsInitialized] = useState(false);

  // Инициализация данных из localStorage при монтировании
  useEffect(() => {
    
    // Здесь инициализирую тестовые данные для проверки пагинации
    const loadedUsers = localStorageUtils.initializeIfEmpty();
    setUsers(loadedUsers);
    setIsInitialized(true);
  }, []);

  // Добавить пользователя
  const addUser = (userData: CreateUserData) => {
    const newUser: User = {
      id: nanoid(10), // Генерируем ID
      ...userData,
    };

    const updatedUsers = localStorageUtils.addUser(newUser);
    setUsers(updatedUsers);
  };

  // Обновить пользователя
  const updateUser = (user: User) => {
    const updatedUsers = localStorageUtils.updateUser(user);
    setUsers(updatedUsers);
  };

  // Удалить пользователя
  const deleteUser = (id: string) => {
    const updatedUsers = localStorageUtils.deleteUser(id);
    setUsers(updatedUsers);
  };

  const value: UserContextType = {
    users,
    addUser,
    updateUser,
    deleteUser,
  };

  if (!isInitialized) {
    return null;
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUsers() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
