import React from 'react'
import { useState,useMemo} from 'react';

const Expensive = () => {
    const [count, setCount] = useState(0);


    function expensiveCalculation(num) {
        console.log("Calculating...");

        let x = 1;
        for (let i = 0; i < 100; i++) x *= num;

        return x;
    }

    const cal = useMemo(() => {
        return expensiveCalculation(5);
    }, []);
    return (
        <div>
            <h2>Expensive Calculation</h2>
            <p>Count: {count}</p>
            <p>Expensive Res: {cal}</p>
            <button type='button' onClick={() => setCount(prev => prev + 1)}>Increment</button>
        </div>
    )
}

export default Expensive
