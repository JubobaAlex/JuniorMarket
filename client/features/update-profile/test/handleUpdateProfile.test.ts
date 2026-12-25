import handleUpdateProfile from '../model/hadleUpdateProfile';
import { updateUser } from '@/features/auth/model/authSlice';
import { store } from '@/app/store';
import { UpdateProfileRequest } from '../types/UpdateProfileRequest';
import { authData } from '@/features/auth/types/authData';

jest.mock('@/app/store', () => ({
  store: {
    dispatch: jest.fn(),
  },
}));

const mockRequest: UpdateProfileRequest = {
  name: 'Новое имя',
  email: 'new@mail.ru',
};

const mockUser: authData = {
  id: 1,
  email: 'new@mail.ru',
  password: 'test',
  role: 'BUYER',
  name: 'Новое имя',
  sub: 123,
};

describe('handleUpdateProfile', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    process.env.NEXT_PUBLIC_API_URL = 'http://localhost:3000';
    (store.dispatch as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('должен вернуть данные при успешном обновлении профиля', async () => {
    const mockResponse = { message: 'Профиль обновлён', user: mockUser };

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await handleUpdateProfile(mockRequest);

    expect(result).toEqual(mockResponse);
    expect(result.user).toEqual(mockUser);
  });

  test('должен диспатчить updateUser при успешном обновлении', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ user: mockUser }),
    });

    await handleUpdateProfile(mockRequest);

    expect(store.dispatch).toHaveBeenCalledTimes(1);
    expect(store.dispatch).toHaveBeenCalledWith(updateUser(mockUser));
  });

  test('не должен диспатчить updateUser, если в ответе нет user', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ message: 'Профиль обновлён' }),
    });

    const result = await handleUpdateProfile(mockRequest);

    expect(result).toEqual({ message: 'Профиль обновлён' });
    expect(store.dispatch).not.toHaveBeenCalled();
  });

  test('должен выбросить UNAUTHORIZED при статусе 401', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({ message: 'Не авторизован' }),
    });

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'UNAUTHORIZED',
    );
  });

  test('должен выбросить ошибку сервера при статусе >= 500', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    });

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'Сервер недоступен (500)',
    );
  });

  test('должен выбросить ошибку запроса при статусе >= 400', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({}),
    });

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'Ошибка запроса (400)',
    );
  });

  test('должен выбросить неизвестную ошибку при прочих статусах', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 302,
      json: async () => ({}),
    });

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'Неизвестная ошибка',
    );
  });

  test('не должен диспатчить updateUser при ошибке', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 401,
      json: async () => ({}),
    });

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'UNAUTHORIZED',
    );

    expect(store.dispatch).not.toHaveBeenCalled();
  });

  test('должен пробросить ошибку, если fetch упал с Error', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(
      new Error('Network error'),
    );

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'Network error',
    );
  });

  test('должен обернуть не-Error исключение в Error', async () => {
    (global.fetch as jest.Mock).mockRejectedValue('строковая ошибка');

    await expect(handleUpdateProfile(mockRequest)).rejects.toThrow(
      'строковая ошибка',
    );
  });

  test('должен вызвать fetch с правильными параметрами', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ user: mockUser }),
    });

    await handleUpdateProfile(mockRequest);

    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/auth/me',
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(mockRequest),
        credentials: 'include',
      },
    );
  });
});