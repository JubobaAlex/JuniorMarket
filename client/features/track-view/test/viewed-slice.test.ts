import {
    viewedReducer,
    pushViewed,
    clearQueue,
    restoreQueue,
    fetchProductHistory,
    ViewedState,
} from '../model/viewed-slice';

describe('viewedSlice', () => {
    let initialState: ViewedState;

    beforeEach(() => {
        initialState = {
            queue: [],
            lastSent: {},
            historyProduct: [],
            error: null,
            loading: false,
        };
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('initial state', () => {
        test('возвращает начальное состояние при @@INIT', () => {
            expect(viewedReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
        });

        test('возвращает начальное состояние при неизвестном экшене', () => {
            expect(viewedReducer(undefined, { type: 'unknown/action' })).toEqual(initialState);
        });
    });

    describe('pushViewed', () => {
        test('добавляет новый id в очередь', () => {
            const state = viewedReducer(initialState, pushViewed(1));
            expect(state.queue).toEqual([1]);
        });

        test('не добавляет дубликат id в очередь', () => {
            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, pushViewed(1));
            expect(state.queue).toEqual([1]);
        });

        test('сохраняет порядок добавления', () => {
            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, pushViewed(2));
            state = viewedReducer(state, pushViewed(3));
            expect(state.queue).toEqual([1, 2, 3]);
        });

        test('обновляет lastSent текущим timestamp', () => {
            jest.spyOn(Date, 'now').mockReturnValue(1234567890);
            const state = viewedReducer(initialState, pushViewed(42));
            expect(state.lastSent[42]).toBe(1234567890);
        });

        test('обновляет lastSent даже для дубликата id', () => {
            jest.spyOn(Date, 'now').mockReturnValue(1000);
            let state = viewedReducer(initialState, pushViewed(5));

            jest.spyOn(Date, 'now').mockReturnValue(2000);
            state = viewedReducer(state, pushViewed(5));

            expect(state.queue).toEqual([5]);
            expect(state.lastSent[5]).toBe(2000);
        });

        test('хранит lastSent для нескольких разных id', () => {
            jest.spyOn(Date, 'now').mockReturnValueOnce(100).mockReturnValueOnce(200);

            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, pushViewed(2));

            expect(state.lastSent[1]).toBe(100);
            expect(state.lastSent[2]).toBe(200);
        });

        test('не мутирует предыдущее состояние (иммутабельность)', () => {
            const prev = viewedReducer(initialState, pushViewed(1));
            const next = viewedReducer(prev, pushViewed(2));

            expect(prev.queue).toEqual([1]);
            expect(prev.lastSent).toEqual({ 1: expect.any(Number) });
            expect(next.queue).toEqual([1, 2]);
            expect(prev).not.toBe(next);
        });
    });

    describe('clearQueue', () => {
        test('очищает очередь', () => {
            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, pushViewed(2));
            state = viewedReducer(state, clearQueue());
            expect(state.queue).toEqual([]);
        });

        test('сохраняет lastSent', () => {
            jest.spyOn(Date, 'now').mockReturnValue(999);
            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, clearQueue());
            expect(state.lastSent[1]).toBe(999);
        });

        test('идемпотентна для пустой очереди', () => {
            const state = viewedReducer(initialState, clearQueue());
            expect(state.queue).toEqual([]);
        });

        test('не мутирует предыдущее состояние', () => {
            const prev = viewedReducer(initialState, pushViewed(1));
            const next = viewedReducer(prev, clearQueue());

            expect(prev.queue).toEqual([1]);
            expect(next.queue).toEqual([]);
        });
    });

    describe('restoreQueue', () => {
        test('восстанавливает id в пустую очередь', () => {
            const state = viewedReducer(initialState, restoreQueue([1, 2, 3]));
            expect(state.queue).toEqual([1, 2, 3]);
        });

        test('добавляет только отсутствующие id', () => {
            let state = viewedReducer(initialState, pushViewed(2));
            state = viewedReducer(state, restoreQueue([1, 2, 3]));
            expect(state.queue).toEqual([2, 1, 3]);
        });

        test('не добавляет дубликаты внутри payload', () => {
            const state = viewedReducer(initialState, restoreQueue([1, 1, 2, 2]));
            expect(state.queue).toEqual([1, 2]);
        });

        test('корректно обрабатывает пустой payload', () => {
            let state = viewedReducer(initialState, pushViewed(1));
            state = viewedReducer(state, restoreQueue([]));
            expect(state.queue).toEqual([1]);
        });

        test('сохраняет существующий порядок очереди', () => {
            let state = viewedReducer(initialState, pushViewed(3));
            state = viewedReducer(state, pushViewed(1));
            state = viewedReducer(state, restoreQueue([2, 3]));
            expect(state.queue).toEqual([3, 1, 2]);
        });

        test('не изменяет lastSent', () => {
            const state = viewedReducer(initialState, restoreQueue([1, 2]));
            expect(state.lastSent).toEqual({});
        });

        test('не мутирует предыдущее состояние', () => {
            const prev = viewedReducer(initialState, pushViewed(1));
            const next = viewedReducer(prev, restoreQueue([2, 3]));

            expect(prev.queue).toEqual([1]);
            expect(next.queue).toEqual([1, 2, 3]);
        });
    });

    describe('fetchProductHistory', () => {
        test('pending ставит loading=true и сбрасывает error', () => {
            const state = viewedReducer(
                initialState,
                fetchProductHistory.pending('req', undefined)
            );

            expect(state.loading).toBe(true);
            expect(state.error).toBeNull();
        });

        test('fulfilled сохраняет товары и выключает loading', () => {
            const products = [{ productId: 1 } as any];

            const state = viewedReducer(
                initialState,
                fetchProductHistory.fulfilled(products, 'req', undefined)
            );

            expect(state.historyProduct).toEqual(products);
            expect(state.loading).toBe(false);
        });

        test('rejected сохраняет ошибку и выключает loading', () => {
            const error = new Error('Ошибка');
            const payload = { message: 'Ошибка' };

            const state = viewedReducer(
                initialState,
                fetchProductHistory.rejected(error, 'req', undefined, payload)
            );

            expect(state.error).toEqual(payload);
            expect(state.loading).toBe(false);
        });

        test('rejected без payload подставляет fallback', () => {
            const error = new Error('Ошибка');

            const state = viewedReducer(
                initialState,
                fetchProductHistory.rejected(error, 'req', undefined, undefined)
            );

            expect(state.error).toEqual({ message: 'Ошибка' });
            expect(state.loading).toBe(false);
        });
    });
});