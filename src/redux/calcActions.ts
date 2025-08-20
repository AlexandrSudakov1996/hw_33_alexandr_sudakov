import type { CalcAction } from "./calcReducer";

export const addDigit = (digit: string): CalcAction => ({
    type: "ADD_DIGIT",
    payload: digit,
});

export const chooseOperator = (operator: string): CalcAction => ({
    type: "CHOOSE_OPERATOR",
    payload: operator,
});

export const clearAll = (): CalcAction => ({ type: "CLEAR" });

export const deleteDigit = (): CalcAction => ({ type: "DELETE_DIGIT" });

export const evaluate = (): CalcAction => ({ type: "EVALUATE" });