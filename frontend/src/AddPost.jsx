import React from 'react'
import { useState } from "react";
const API_URL = "http://127.0.0.1:8000/api/";

function AddPost() {
    const [title, setTitle] = useState("");
    const [task, setTask] = useState("");
    const [body, setBody] = useState([]);

    // const fetchTodos = async () => {
    //     const res = await fetch(API_URL);
    //     const data = await res.json();
    //     setTodos(Object.entries(data));
    // };

    // useEffect(() => {
    //     fetchTodos();
    // }, []);

    const addTodo = async () => {
        if (!task.trim()) return;

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: title,
                body: body,
            }),
        });
    }

    //     setTitle("");
    //     setBody("");
    //     fetchTodos();
    // };

 



    return (
        <div style={{position:'relative'}} className="min-h-screen z-10 bg-gray-100 flex justify-center items-center p-4">
            <div className="text-center max-w-md bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-bold text-center mb-6">
                    Todo App
                </h1>

                <div className=" mb-4">
                    <input
                        type="text"
                        placeholder="Enter a task..."
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className=" border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <br />
                    {/* <br /> */}
                    <textarea
                        type="text"
                        placeholder="Enter a task..."
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className="w-full border mt-4 border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                    <br />

                    <button
                        onClick={addTodo}
                        className="m-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Add
                    </button>
                </div>

                {/* <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border"
            >
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`cursor-pointer flex-1 ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {/* {todo.text} */}
                {/* </span> */}

                {/* <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button> */}
                {/* </li> */}
                {/* )) */}
                {/* } */}
                {/* </ul > */}

                {/* {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            No tasks available
          </p>
        )} */}
            </div >
        </div >
    );
    
}

export default AddPost

