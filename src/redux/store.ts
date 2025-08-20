import { createStore } from "redux";
import { calcReducer } from "./calcReducer";

export const store = createStore(calcReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;