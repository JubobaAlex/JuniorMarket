import { SettingsRole } from "@/features/update-profile/model/config"

export interface SettingsMenuItem {
  role:SettingsRole,
  label:string,
  danger?:boolean
}
export const settingsMenuItems:SettingsMenuItem[] = [
  { role: 'password', label: 'Изменить пароль' },
  { role: 'name', label: 'Изменить имя' },
  { role: 'email', label: 'Изменить почту' },
  { role: 'delete', label: 'Удалить аккаунт', danger: true },
]