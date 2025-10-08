export type UserRole = 'Admin' | 'User' | 'Manager';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface CreateUserData {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface UpdateUserData extends Partial<CreateUserData> {
  id: string;
}

export interface UserFormData {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface UserFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
}
