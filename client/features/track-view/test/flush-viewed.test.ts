import { store } from "@/app/store";
import { restoreQueue, clearQueue, fetchProductHistory } from "../model/viewed-slice";
import { flushViewed, scheduleFlush } from "../model/flush-viewed";

jest.mock(
    "@/app/store",
    () => ({
        store: {
            getState: jest.fn(),
            dispatch: jest.fn(),
        },
    }),
    { virtual: true },
);

jest.mock("../model/viewed-slice", () => ({
    restoreQueue: jest.fn((ids: number[]) => ({
        type: "viewed/restoreQueue",
        payload: ids,
    })),
    clearQueue: jest.fn(() => ({ type: "viewed/clearQueue" })),
    fetchProductHistory: jest.fn(() => ({ type: "viewed/fetchProductHistory" })),
}));

const mockStore = store as unknown as {
    getState: jest.Mock;
    dispatch: jest.Mock;
};
const mockRestoreQueue = restoreQueue as unknown as jest.Mock;
const mockClearQueue = clearQueue as unknown as jest.Mock;
const mockFetchProductHistory = fetchProductHistory as unknown as jest.Mock;

const FLUSH_DELAY_MS = 5000;

describe("flushViewed", () => {
    let fetchMock: jest.Mock;

    beforeEach(() => {
        jest.useFakeTimers();
        fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200 });
        global.fetch = fetchMock;
        mockStore.getState.mockReturnValue({ viewed: { queue: [], lastSent: {} } });
        mockStore.dispatch.mockClear();
        mockRestoreQueue.mockClear();
        mockClearQueue.mockClear();
        mockFetchProductHistory.mockClear();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test("не делает запрос при пустой очереди", async () => {
        await flushViewed();
        expect(fetchMock).not.toHaveBeenCalled();
        expect(mockStore.dispatch).not.toHaveBeenCalled();
    });

    test("отправляет POST с productIds", async () => {
        mockStore.getState.mockReturnValue({ viewed: { queue: [1, 2, 3], lastSent: {} } });

        await flushViewed();

        expect(fetchMock).toHaveBeenCalledTimes(1);
        const [url, options] = fetchMock.mock.calls[0];
        expect(url).toBe(`${process.env.NEXT_PUBLIC_API_URL}/viewed/batch`);
        expect(options.method).toBe("POST");
        expect(options.credentials).toBe("include");
        expect(options.keepalive).toBe(true);
        expect(options.headers).toEqual({ "Content-Type": "application/json" });
        expect(JSON.parse(options.body)).toEqual({ productIds: [1, 2, 3] });
    });

    test("не диспатчит restoreQueue при успехе", async () => {
        mockStore.getState.mockReturnValue({ viewed: { queue: [1, 2], lastSent: {} } });

        await flushViewed();

        expect(mockRestoreQueue).not.toHaveBeenCalled();
        expect(mockStore.dispatch).not.toHaveBeenCalledWith(
            expect.objectContaining({ type: "viewed/restoreQueue" })
        );
    });

    test("диспатчит clearQueue и fetchProductHistory при успехе", async () => {
        mockStore.getState.mockReturnValue({ viewed: { queue: [1, 2], lastSent: {} } });

        await flushViewed();

        expect(mockStore.dispatch).toHaveBeenCalledWith({ type: "viewed/clearQueue" });
        expect(mockStore.dispatch).toHaveBeenCalledWith({ type: "viewed/fetchProductHistory" });
    });

    test("диспатчит restoreQueue при сетевой ошибке", async () => {
        mockStore.getState.mockReturnValue({ viewed: { queue: [4, 5], lastSent: {} } });
        fetchMock.mockRejectedValueOnce(new Error("Network error"));

        await flushViewed();

        expect(mockRestoreQueue).toHaveBeenCalledWith([4, 5]);
        expect(mockStore.dispatch).toHaveBeenCalledWith({
            type: "viewed/restoreQueue",
            payload: [4, 5],
        });
    });

    test("не диспатчит restoreQueue при HTTP 500", async () => {
        mockStore.getState.mockReturnValue({ viewed: { queue: [7], lastSent: {} } });
        fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });

        await flushViewed();

        expect(mockRestoreQueue).not.toHaveBeenCalled();
    });
});

describe("scheduleFlush", () => {
    let fetchMock: jest.Mock;

    beforeEach(() => {
        jest.useFakeTimers();
        fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200 });
        global.fetch = fetchMock;
        mockStore.getState.mockReturnValue({ viewed: { queue: [1], lastSent: {} } });
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test("вызывает flushViewed через FLUSH_DELAY_MS", async () => {
        scheduleFlush();

        expect(fetchMock).not.toHaveBeenCalled();

        jest.advanceTimersByTime(FLUSH_DELAY_MS - 1);
        expect(fetchMock).not.toHaveBeenCalled();

        jest.advanceTimersByTime(1);
        await Promise.resolve();

        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    test("не создаёт второй таймер при повторном вызове", async () => {
        scheduleFlush();
        scheduleFlush();
        scheduleFlush();

        jest.advanceTimersByTime(FLUSH_DELAY_MS);
        await Promise.resolve();

        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    test("позволяет запланировать новый flush после срабатывания", async () => {
        scheduleFlush();
        jest.advanceTimersByTime(FLUSH_DELAY_MS);
        await Promise.resolve();
        expect(fetchMock).toHaveBeenCalledTimes(1);

        scheduleFlush();
        jest.advanceTimersByTime(FLUSH_DELAY_MS);
        await Promise.resolve();

        expect(fetchMock).toHaveBeenCalledTimes(2);
    });
});