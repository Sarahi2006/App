import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';
import './App.css';

function App() {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState('');

    // GET - Obtener tareas
    const fetchTodos = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, 'todos'));
            const todosArray = [];
            querySnapshot.forEach((doc) => {
                todosArray.push({ id: doc.id, ...doc.data() });
            });
            setTodos(todosArray);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    };

    // POST - Agregar nueva tarea
    const addTodo = async (e) => {
        e.preventDefault();
        if (newTodo.trim() === '') return;

        try {
            await addDoc(collection(db, 'todos'), {
                text: newTodo,
                completed: false,
                createdAt: new Date()
            });
            setNewTodo('');
            fetchTodos(); // Actualizar lista
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    };

    // UPDATE - Marcar como completada
    const toggleComplete = async (id, completed) => {
        try {
            await updateDoc(doc(db, 'todos', id), {
                completed: !completed
            });
            fetchTodos(); // Actualizar lista
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <div className="App">
            <header className="App-header">
                <h1>📝 TODO List con Firebase</h1>

                {/* Formulario para agregar tareas */}
                <form onSubmit={addTodo} className="todo-form">
                    <input
                        type="text"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        placeholder="Agregar nueva tarea..."
                        className="todo-input"
                    />
                    <button type="submit" className="add-button">
                        Agregar
                    </button>
                </form>

                {/* Lista de tareas */}
                <div className="todos-container">
                    {todos.map((todo) => (
                        <div
                            key={todo.id}
                            className={`todo-card ${todo.completed ? 'completed' : ''}`}
                        >
                            <span className="todo-text">{todo.text}</span>
                            <button
                                onClick={() => toggleComplete(todo.id, todo.completed)}
                                className="toggle-button"
                            >
                                {todo.completed ? '✅ Completada' : '⏳ Pendiente'}
                            </button>
                        </div>
                    ))}
                </div>

                {todos.length === 0 && (
                    <p className="empty-message">No hay tareas. ¡Agrega una!</p>
                )}
            </header>
        </div>
    );
}

export default App;