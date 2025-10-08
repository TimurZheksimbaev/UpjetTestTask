'use client';

import { lazy, Suspense } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { UserTableContainer } from '@/components/UserTableContainer';
import { useUserManagement } from '@/hooks/useUserOperations';
import { usePagination } from '@/hooks/usePagination';
import { Spinner } from '@/components/ui';

const UserForm = lazy(() => import('@/components/UserForm'));

export default function Home() {
  const {
    users,
    isFormOpen,
    editingUser,
    handleAddClick,
    handleEdit,
    handleDelete,
    handleFormSubmit,
    handleFormClose,
  } = useUserManagement();

  const {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    itemsPerPage,
    totalItems,
  } = usePagination({ data: users, itemsPerPage: 10 });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Управление пользователями"
          description="Список всех пользователей системы"
        />

        <UserTableContainer
          users={paginatedData}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onAddClick={handleAddClick}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPageChange={goToPage}
        />

        {/* Lazy loading с fallback спиннером */}
        {isFormOpen && (
          <Suspense fallback={<Spinner />}>
            <UserForm
              isOpen={isFormOpen}
              onClose={handleFormClose}
              onSubmit={(data) => handleFormSubmit(data, () => goToPage(1))}
              user={editingUser}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}