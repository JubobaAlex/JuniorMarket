import authReducer, {
  setUser,
  setAuthLoading,
  clearUser,
  updateUser,
} from "../model/authSlice";
import { authData } from "../types/authData";

const mockUser: authData = {
  id: 1,
  email: "test@mail.ru",
  password: "test",
  role: "BUYER",
  name: "Пользователь",
  sub: 123,
};

describe("тестируем setUser", () => {
  test("вернет правильный экшен с пользователем в payload", () => {
    const action = setUser(mockUser);
    expect(action).toEqual({
      type: "auth/setUser",
      payload: mockUser,
    });
  });

  test("должен установить пользователя в состояние", () => {
    const initialState = {
      user: null,
      isLoading: true,
    };
    const action = setUser(mockUser);
    const newState = authReducer(initialState, action);

    expect(newState.user).toEqual(mockUser);
    expect(newState.isLoading).toBe(true);
  });

  test("должен перезаписать существующего пользователя", () => {
    const anotherUser: authData = {
      ...mockUser,
      id: 2,
      email: "other@mail.ru",
    };
    const initialState = {
      user: mockUser,
      isLoading: false,
    };
    const newState = authReducer(initialState, setUser(anotherUser));

    expect(newState.user).toEqual(anotherUser);
    expect(newState.isLoading).toBe(false);
  });
});

describe("тестируем updateUser", () => {
  test("вернет правильный экшен с частичным payload", () => {
    const action = updateUser({ email: "new@mail.ru" });
    expect(action).toEqual({
      type: "auth/updateUser",
      payload: { email: "new@mail.ru" },
    });
  });

  test("должен обновить поля существующего пользователя", () => {
    const initialState = {
      user: mockUser,
      isLoading: false,
    };
    const action = updateUser({ email: "new@mail.ru", sub: 456 });
    const newState = authReducer(initialState, action);

    expect(newState.user).toEqual({
      ...mockUser,
      email: "new@mail.ru",
      sub: 456,
    });
    expect(newState.isLoading).toBe(false);
  });

  test("не должен менять состояние, если пользователя нет", () => {
    const initialState = {
      user: null,
      isLoading: true,
    };
    const action = updateUser({ email: "new@mail.ru" });
    const newState = authReducer(initialState, action);

    expect(newState.user).toBeNull();
    expect(newState.isLoading).toBe(true);
  });

  test("не должен затрагивать поля, не переданные в payload", () => {
    const initialState = {
      user: mockUser,
      isLoading: false,
    };
    const action = updateUser({ role: "SELLER" });
    const newState = authReducer(initialState, action);

    expect(newState.user).toEqual({
      ...mockUser,
      role: "SELLER",
    });
    
    expect(newState.user?.name).toBe("Пользователь");
    expect(newState.user?.email).toBe(mockUser.email);
    expect(newState.user?.password).toBe(mockUser.password);
    expect(newState.user?.id).toBe(mockUser.id);
  });
});

describe("тестируем clearUser", () => {
  test("вернет правильный экшен без payload", () => {
    const action = clearUser();

    expect(action).toEqual({
      type: "auth/clearUser",
    });
    expect(action.payload).toBeUndefined();
  });

  test("должен очистить пользователя из состояния", () => {
    const initialState = {
      user: mockUser,
      isLoading: false,
    };
    const action = clearUser();
    const newState = authReducer(initialState, action);

    expect(newState.user).toBeNull();
    expect(newState.isLoading).toBe(false);
  });

  test("должен работать даже если пользователя нет", () => {
    const initialState = {
      user: null,
      isLoading: true,
    };

    const action = clearUser();
    const newState = authReducer(initialState, action);

    expect(newState.user).toBeNull();
    expect(newState.isLoading).toBe(true);
  });
});

describe("тестируем setAuthLoading", () => {
  test("вернет правильный экшен с булевым значением", () => {
    const action = setAuthLoading(false);

    expect(action).toEqual({
      type: "auth/setAuthLoading",
      payload: false,
    });
  });

  test("должен установить isLoading в false", () => {
    const initialState = {
      user: null,
      isLoading: true,
    };

    const action = setAuthLoading(false);
    const newState = authReducer(initialState, action);

    expect(newState.isLoading).toBe(false);
    expect(newState.user).toBeNull();
  });

  test("должен установить isLoading в true", () => {
    const initialState = {
      user: mockUser,
      isLoading: false,
    };

    const action = setAuthLoading(true);
    const newState = authReducer(initialState, action);

    expect(newState.isLoading).toBe(true);
    expect(newState.user).toEqual(mockUser);
  });
});

describe("тестируем все экшены вместе", () => {
  test("полный цикл работы с пользователем", () => {
    let state = authReducer(undefined, { type: "unknown" });
    expect(state).toEqual({
      user: null,
      isLoading: true,
    });

    state = authReducer(state, setUser(mockUser));
    expect(state.user).toEqual(mockUser);
    expect(state.isLoading).toBe(true);

    state = authReducer(state, setAuthLoading(false));
    expect(state.isLoading).toBe(false);
    expect(state.user).toEqual(mockUser);

    state = authReducer(state, updateUser({ email: "updated@mail.ru" }));
    expect(state.user?.email).toBe("updated@mail.ru");
    expect(state.user?.name).toBe("Пользователь");
    expect(state.isLoading).toBe(false);

    state = authReducer(state, clearUser());
    expect(state.user).toBeNull();
    expect(state.isLoading).toBe(false);

    state = authReducer(state, setAuthLoading(true));
    expect(state.isLoading).toBe(true);
    expect(state.user).toBeNull();
  });

  test("updateUser не ломает цепочку при отсутствии пользователя", () => {
    let state = authReducer(undefined, { type: "unknown" });
    expect(state.user).toBeNull();

    state = authReducer(state, updateUser({ email: "anon@mail.ru" }));
    expect(state.user).toBeNull();
    expect(state.isLoading).toBe(true);
  });
});