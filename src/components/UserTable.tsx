'use client';

import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { User, UserRole } from '@/types/user';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge,
  Button,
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
            <TableCell className="font-medium max-w-[200px] truncate" title={user.name}>
              {user.name}
            </TableCell>
            <TableCell className="max-w-[250px] truncate" title={user.email}>
              {user.email}
            </TableCell>
            <TableCell className="whitespace-nowrap">{user.phone}</TableCell>
            <TableCell>
              <Badge variant={getRoleBadgeVariant(user.role)}>
                {user.role}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Button
                  onClick={() => onEdit(user)}
                  variant="primary"
                  iconOnly
                  title="Редактировать"
                  aria-label="Редактировать пользователя"
                >
                  <Pencil size={18} />
                </Button>
                <Button
                  onClick={() => onDelete(user.id)}
                  variant="danger"
                  iconOnly
                  title="Удалить"
                  aria-label="Удалить пользователя"
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
