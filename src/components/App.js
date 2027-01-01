import React  from 'react'
import Todo from './Todo';
import Expensive from './Expensive';

const App = () => {
    return (
        <div>
            <h1>React.useMemo</h1>
            <Todo/>
            <Expensive/>
        </div>
    )
}

export default App
