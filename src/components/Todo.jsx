import React, { useEffect } from 'react'
import { useState } from 'react';

const Component = () => {
    const [todo, setTodo] = useState([]);
    const [curr, setCurr] = useState("");
    function handleClick() {

        if (curr.trim() === "" || curr.trim().length <= 5) {
            alert("Input Charater should be greater than 5");
            return;
        }
        setTodo(prev => [...prev, curr.trim()]);
        setCurr("");
    }

    useEffect(()=>{
        console.log("todo added")
    },[todo])
    return (
        <div>
            <h2>My Todo</h2>
            <label htmlFor="task">New Todo </label>
            <input type='text' name="task" id="task" value={curr} onChange={(e) => setCurr(e.target.value)} />
            <button type='button' onClick={handleClick}>New todo</button>
            <ul>
                {
                    todo.map((ele, index) => (
                        <li key={index}>
                            {ele}
                        </li>
                    ))
                }
            </ul>

        </div>
    )
}

const Todo=React.memo(Component)

export default Todo
