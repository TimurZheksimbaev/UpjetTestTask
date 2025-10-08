'use client';

import React from 'react';
import { User, UserRole } from '@/types/user';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell,
  Badge,
  TextButton,
  Spinner
} from '@/components/ui';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}

export default function UserTable({ users, onEdit, onDelete, loading }: UserTableProps) {
  const getRoleBadgeVariant = (role: UserRole): 'admin' | 'manager' | 'user' => {
    return role.toLowerCase() as 'admin' | 'manager' | 'user';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Spinner />
        <span className="ml-2 text-gray-600">Загрузка...</span>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Пользователи не найдены
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow hover={false}>
          <TableHead>ID</TableHead>
          <TableHead>Имя</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Телефон</TableHead>
          <TableHead>Роль</TableHead>
          <TableHead>Действия</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.id}</TableCell>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.phone}</TableCell>
            <TableCell>
              <Badge variant={getRoleBadgeVariant(user.role)}>
                {user.role}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex space-x-2">
                <TextButton onClick={() => onEdit(user)} variant="primary">
                  Редактировать
                </TextButton>
                <TextButton onClick={() => onDelete(user.id)} variant="danger">
                  Удалить
                </TextButton>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
