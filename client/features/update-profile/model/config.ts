import { FormConfig } from "../types/FormConfig";
export type SettingsRole = 'password' | 'name' | 'email' | 'delete';

export const FORM_CONFIG: Record<SettingsRole, FormConfig> = {
  password: {
    title: 'Изменить пароль',
    description: 'Введите текущий пароль и придумайте новый',
    fields: [
      { name: 'currentPassword', label: 'Текущий пароль', type: 'password', placeholder: 'Введите текущий пароль' },
      { name: 'password', label: 'Новый пароль', type: 'password', placeholder: 'Придумайте новый пароль' },
      { name: 'confirmPassword', label: 'Подтверждение пароля', type: 'password', placeholder: 'Повторите новый пароль' },
    ],
    submitText: 'Изменить пароль',
  },
  name: {
    title: 'Изменить имя',
    description: 'Новое имя будет отображаться в профиле',
    fields: [
      { name: 'name', label: 'Новое имя', type: 'text', placeholder: 'Введите имя' },
    ],
    submitText: 'Сохранить имя',
  },
  email: {
    title: 'Изменить почту',
    description: 'На новую почту придёт подтверждение',
    fields: [
      { name: 'currentPassword', label: 'Текущий пароль', type: 'password', placeholder: 'Введите пароль для подтверждения' },
      { name: 'email', label: 'Новая почта', type: 'email', placeholder: 'new@mail.com' },
    ],
    submitText: 'Изменить почту',
  },
  delete: {
    title: 'Удалить аккаунт',
    description: 'Действие необратимо. Все данные будут удалены.',
    fields: [
      { name: 'currentPassword', label: 'Подтвердите пароль', type: 'password', placeholder: 'Введите пароль' },
    ],
    submitText: 'Удалить аккаунт',
    danger: true,
  },
};