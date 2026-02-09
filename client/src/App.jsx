import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState("");

  const onSubmitForm = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/todos", {
        description,
        completed: false,
      });
      setDescription("");
      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  const getTodos = async () => {
    try {
      const response = await axios.get("http://localhost:5000/todos");
      setTodos(response.data);
      console.log(response.data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

const saveEdit = async (e, id) => {
  e.preventDefault(); 

  try {
    await axios.put(`http://localhost:5000/todos/${id}`, {
      description: editText,
    });
    setEditingTodo(null);
    setEditText("");
    getTodos();
      console.log("fuck");
  } catch (err) {
    console.error(err.message);
  }
};

  return (
    <div className="min-h-screen bg-gray-800 flex justify-center items-center text-white p-4">
      <div className="bg-gray-50 p-8 rounded-lg shadow-lg w-full max-w-lg text-black">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Todo App PERN</h1>
        <form
          onSubmit={onSubmitForm}
          className="flex items-center gap-2 shadow-sm border p-2 rounded-lg mb-6"
        >
          <input
            className="flex-1 outline-none px-3 py-2 text-gray-700 placeholder-gray-400"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What need to be done?"
            required
          />
          <button className=" bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg cursor-pointer">
            Add Task
          </button>
        </form>
        <div>
          {todos.length === 0 ? (
            <p className="text-gray-500">No tasks available. Add a new task!</p>
          ) : null}
          <div className="flex flex-col gap-y-4">
            {todos.map((todo) => (
              <div key={todo.todo_id} className="pb-4">
                {editingTodo === todo.todo_id ? (
                  <div className="flex items-center gap-x-3">
                    <input
                      className="flex-1 p-3 border rounded-lg border-gray-200 outline-none focus:right-2
                       focus:ring-blue-300 text-gray-700 shadow-inner"
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                     type="button" 
                      className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg ml-2"
                      onClick={(e) => saveEdit(e, todo.todo_id)}
                    >
                      <MdOutlineDone size={20} />
                      
                    </button>

                    <button
                     type="button" 
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg ml-2"
                      onClick={() => setEditingTodo(null)}
                    >
                      <IoClose size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-x-4">
                    <button
                      className={`h-6 w-6 border-2 rounded-full flex items-center justify-center
                ${todo.completed ? "bg-green-500 text-white" : "border-gray-300 hover:border-blue-400 "} `}
                    >
                      {todo.completed && <MdOutlineDone size={16} />}
                    </button>
                    <span className="ml-2">{todo.description}</span>
                    <div className="ml-auto flex items-center gap-x-2">
                      <button
                        onClick={() => {
                          setEditingTodo(todo.todo_id);
                          setEditText(todo.description);
                        }}
                        className="ml-2 text-blue-500 hover:text-blue-700"
                      >
                        <MdModeEditOutline size={16} />
                      </button>
                      <button className="ml-2 text-red-500 hover:text-red-700">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
