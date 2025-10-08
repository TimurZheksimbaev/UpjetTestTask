'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User } from '@/types/user';
import { Button, Input, Select, Modal } from '@/components/ui';
import { userFormSchema, UserFormSchema, formatPhone } from '@/lib/validationSchema';

interface UserFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UserFormSchema) => void;
  user?: User | null;
}

const roleOptions = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Manager', label: 'Manager' },
  { value: 'User', label: 'User' }
];

export default function UserForm({ isOpen, onClose, onSubmit, user }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm<UserFormSchema>({
    resolver: zodResolver(userFormSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      phone: '+7 ',
      role: 'User'
    }
  });

  const phoneValue = watch('phone');

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      });
    } else {
      reset({
        name: '',
        email: '',
        phone: '+7 ',
        role: 'User'
      });
    }
  }, [user, isOpen, reset]);

  // Форматирование телефона при вводе
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setValue('phone', formatted, { shouldValidate: true });
  };

  // Обработка отправки формы
  const onSubmitForm = (data: UserFormSchema) => {
    onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={user ? 'Редактировать пользователя' : 'Добавить пользователя'}
    >
      <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
        <Input
          label="Имя"
          {...register('name')}
          error={errors.name?.message}
          placeholder="Введите имя"
          required
        />

        <Input
          label="Email"
          type="email"
          {...register('email')}
          error={errors.email?.message}
          placeholder="example@email.com"
          required
        />

        <Input
          label="Телефон"
          type="tel"
          value={phoneValue}
          onChange={handlePhoneChange}
          error={errors.phone?.message}
          placeholder="+7 (999) 123-45-67"
          required
        />

        <Select
          label="Роль"
          {...register('role')}
          error={errors.role?.message}
          options={roleOptions}
          required
        />

        <div className="flex justify-end gap-3 mt-6">
          <Button type="button" variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button type="submit" variant="primary">
            {user ? 'Сохранить' : 'Добавить'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
