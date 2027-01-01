import React, { useState } from 'react';
import Todo from './Todo';
import Expensive from './Expensive';

const App = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>React Memo</h1>

            <h2>Parent Counter: {count}</h2>

            <button onClick={() => setCount(prev => prev + 1)}>
                Increment Parent Counter
            </button>

            <Todo />
            <Expensive />
        </div>
    );
};

export default App;