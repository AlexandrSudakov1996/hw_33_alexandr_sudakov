export type CalcState = {
    currentValue: string;
    previousValue: string | null;
    operator: string | null;
    overwrite: boolean;
};

export type CalcAction = {
    type: string;
    payload?: string;
};

const initialState: CalcState = {
    currentValue: "0",
    previousValue: null,
    operator: null,
    overwrite: false,
};

export const calcReducer = (state: CalcState = initialState, action: CalcAction): CalcState => {
    switch (action.type) {
        case "ADD_DIGIT": {
            const digit = action.payload!;
            if (state.overwrite) return {...state, currentValue: digit, overwrite: false};
            if (digit === "0" && state.currentValue === "0") return state;
            if (digit === "." && state.currentValue.includes(".")) return state;
            return {
                ...state,
                currentValue: state.currentValue === "0" ? digit : state.currentValue + digit,
            };
        }

        case "CHOOSE_OPERATOR": {
            const operator = action.payload!;
            if (state.previousValue == null) {
                return {
                    ...state,
                    operator,
                    previousValue: state.currentValue,
                    currentValue: "",
                };
            }
            if (state.currentValue === "") {
                return {...state, operator};
            }
            return {
                ...state,
                operator,
                previousValue: compute(state),
                currentValue: "",
            };
        }

        case "CLEAR":
            return initialState;

        case "DELETE_DIGIT": {
            if (state.overwrite) return {...state, overwrite: false, currentValue: "0"};
            if (state.currentValue.length === 1) return {...state, currentValue: "0"};
            return {...state, currentValue: state.currentValue.slice(0, -1)};
        }

        case "EVALUATE": {
            if (!state.operator || !state.previousValue || state.currentValue === "") return state;
            return {
                ...state,
                currentValue: compute(state),
                previousValue: null,
                operator: null,
                overwrite: true,
            };
        }

        default:
            return state;
    }
};

function compute({currentValue, previousValue, operator}: CalcState): string {
    const prev = parseFloat(previousValue!);
    const curr = parseFloat(currentValue);
    const result =
        operator === "+" ? prev + curr :
            operator === "-" ? prev - curr :
                operator === "*" ? prev * curr :
                    operator === "/" ? prev / curr :
                        curr;
    return result.toString();
}