import handleGetViewed from "../model/handleGetViewed";

describe('handleGetViewed', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.clearAllMocks();
  });

  test('возвращает данные при 200', async () => {
    const items = [
      {
        id: 1,
        userId: 1,
        productId: 42,
        viewedAt: '2025-12-03T10:00:00.000Z',
        product: { id: 42, title: 'Кроссовки', price: '4999', imageUrl: null },
      },
    ];

    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue(items),
    });

    const result = await handleGetViewed();

    expect(result).toEqual(items);
  });

  test('подставляет limit в query-параметр', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    });

    await handleGetViewed('6');

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/viewed?limit=6'),
      expect.objectContaining({ credentials: 'include' }),
    );
  });

  test('использует дефолтный limit=20', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    });

    await handleGetViewed();

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/viewed?limit=20'),
      expect.any(Object),
    );
  });

  test('бросает UNAUTHORIZED при 401', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 401,
      json: jest.fn(),
    });

    await expect(handleGetViewed()).rejects.toThrow('UNAUTHORIZED');
  });

  test('бросает ошибку сервера при 500', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 500,
      json: jest.fn(),
    });

    await expect(handleGetViewed()).rejects.toThrow('Сервер недоступен (500)');
  });

  test('бросает ошибку клиента при 400', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 400,
      json: jest.fn(),
    });

    await expect(handleGetViewed()).rejects.toThrow('Ошибка запроса (400)');
  });

  test('бросает «Неизвестная ошибка» при 3xx (недостижимо, но проверяем)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 302,
      json: jest.fn(),
    });

    await expect(handleGetViewed()).rejects.toThrow('Неизвестная ошибка');
  });

  test('пробрасывает сетевую ошибку от fetch', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(handleGetViewed()).rejects.toThrow('Failed to fetch');
  });

  test('пробрасывает Error как есть (не оборачивает дважды)', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 401,
      json: jest.fn(),
    });

    await expect(handleGetViewed()).rejects.toThrow(
      expect.objectContaining({ message: 'UNAUTHORIZED' }),
    );
  });
});