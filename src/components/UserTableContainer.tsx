import { memo } from 'react';
import { Button, Pagination } from '@/components/ui';
import { UserTable } from '@/components/UserTable';
import { User } from '@/types/user';

interface UserTableContainerProps {
  users: User[];
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  onAddClick: () => void;
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  onPageChange: (page: number) => void;
}


export const UserTableContainer = memo(({
  users,
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  onAddClick,
  onEdit,
  onDelete,
  onPageChange,
}: UserTableContainerProps) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-900">Пользователи</h2>
          <Button onClick={onAddClick}>Добавить пользователя</Button>
        </div>
      </div>
      <div className="p-6">
        <UserTable users={users} onEdit={onEdit} onDelete={onDelete} />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
      />
    </div>
  );
});

UserTableContainer.displayName = 'UserTableContainer';