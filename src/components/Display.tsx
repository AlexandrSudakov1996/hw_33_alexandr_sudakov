import React from "react";
import { useAppSelector } from "../redux/hooks";

const Display: React.FC = () => {
    const { currentValue, previousValue, operator } = useAppSelector((state) => state);

    return (
        <div className="display">
            <div className="previous">
                {previousValue} {operator}
            </div>
            <div className="current">{currentValue}</div>
        </div>
    );
};

export default Display;