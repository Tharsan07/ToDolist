import React, { useState } from 'react';
import './ToDolist.css';
function ToDolist() {
    const [task, setTask] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInput(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTask(t => [...t, newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = task.filter((_, i) => i !== index);
        setTask(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTask(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < task.length - 1) {
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTask(updatedTasks);
        }
    }

    return (
        <>
            <div>
                <h2>To-Do List</h2>
                <input
                    type='text'
                    placeholder="Enter a task..."
                    onChange={handleInput}
                    value={newTask}
                />
                <button onClick={addTask}>Add</button>
            </div>

            <ol>
                {task.map((item, index) => (
                    <li key={index}>
                        <span>{item}</span>
                        <button onClick={() => deleteTask(index)}>Delete</button>
                        <button onClick={() => moveTaskUp(index)}>Up</button>
                        <button onClick={() => moveTaskDown(index)}>Down</button>
                    </li>
                ))}
            </ol>
        </>
    );
}

export default ToDolist;
