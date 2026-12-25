import { UpdateProfileRequest } from '../types/UpdateProfileRequest';
import { store } from '@/app/store';
import { updateUser } from '@/features/auth/model/authSlice';

export default async function handleUpdateProfile(data: UpdateProfileRequest) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: 'include',
      },
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('UNAUTHORIZED');
      }
      if (response.status >= 500) {
        throw new Error(`Сервер недоступен (${response.status})`);
      }
      if (response.status >= 400) {
        throw new Error(`Ошибка запроса (${response.status})`);
      }
      throw new Error('Неизвестная ошибка');
    }

    const result = await response.json();

    if (result?.user) {
      store.dispatch(updateUser(result.user));
    }

    return result;
  } catch (err) {
    if (err instanceof Error) throw err;
    throw new Error(String(err));
  }
}