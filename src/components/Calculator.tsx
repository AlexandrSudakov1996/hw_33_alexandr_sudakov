import React from "react";
import { useAppDispatch } from "../redux/hooks";
import {addDigit, chooseOperator, clearAll, deleteDigit, evaluate,
} from "../redux/calcActions";
import Display from "./Display";

const Calculator: React.FC = () => {
    const dispatch = useAppDispatch();

    return (
        <div className="calculator-container">
            <Display />

            <div className="calculator-grid">
                <button className="function" onClick={() => dispatch(clearAll())}>AC</button>
                <button className="function" onClick={() => dispatch(deleteDigit())}>DEL</button>
                <button className="operator" onClick={() => dispatch(chooseOperator("/"))}>÷</button>
                <button className="operator" onClick={() => dispatch(chooseOperator("*"))}>×</button>

                <button onClick={() => dispatch(addDigit("7"))}>7</button>
                <button onClick={() => dispatch(addDigit("8"))}>8</button>
                <button onClick={() => dispatch(addDigit("9"))}>9</button>
                <button className="operator" onClick={() => dispatch(chooseOperator("-"))}>−</button>

                <button onClick={() => dispatch(addDigit("4"))}>4</button>
                <button onClick={() => dispatch(addDigit("5"))}>5</button>
                <button onClick={() => dispatch(addDigit("6"))}>6</button>
                <button className="operator" onClick={() => dispatch(chooseOperator("+"))}>+</button>

                <button onClick={() => dispatch(addDigit("1"))}>1</button>
                <button onClick={() => dispatch(addDigit("2"))}>2</button>
                <button onClick={() => dispatch(addDigit("3"))}>3</button>
                <button className="equal" onClick={() => dispatch(evaluate())}>=</button>

                <button onClick={() => dispatch(addDigit("."))}>.</button>
                <button onClick={() => dispatch(addDigit("0"))}>0</button>
            </div>
        </div>
    );
};

export default Calculator;