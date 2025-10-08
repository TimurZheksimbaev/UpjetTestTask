import { User } from "@/types/user";
import { generateTestUsers } from "./randomTestData";

const STORAGE_KEY = "users";

export const localStorageUtils = {
  // Получить всех пользователей из localStorage
  getUsers(): User[] {
    if (typeof window === "undefined") return [];

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return [];
    }
  },

  // Сохранить пользователей в localStorage
  saveUsers(users: User[]): void {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  },

  // Добавить пользователя (в начало списка)
  addUser(user: User): User[] {
    const users = this.getUsers();
    const newUsers = [user, ...users];
    this.saveUsers(newUsers);
    return newUsers;
  },

  // Обновить пользователя
  updateUser(updatedUser: User): User[] {
    const users = this.getUsers();
    const newUsers = users.map((user) =>
      user.id === updatedUser.id ? updatedUser : user
    );
    this.saveUsers(newUsers);
    return newUsers;
  },

  // Удалить пользователя
  deleteUser(id: string): User[] {
    const users = this.getUsers();
    const newUsers = users.filter((user) => user.id !== id);
    this.saveUsers(newUsers);
    return newUsers;
  },

  // Инициализировать с тестовыми данными
  initializeIfEmpty(): User[] {
    const existingUsers = this.getUsers();
    if (existingUsers.length === 0) {
      const testUsers = generateTestUsers();
      this.saveUsers(testUsers);
      return testUsers;
    }
    return existingUsers;
  },

  // Очистить все данные
  clear(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEY);
  },
};
