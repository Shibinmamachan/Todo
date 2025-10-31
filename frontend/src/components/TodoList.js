import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const fetchTodos = async () => {
    const res = await axios.get('http://localhost:5000/api/todos');
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!text.trim()) return;
    await axios.post('http://localhost:5000/api/todos', { text });
    setText('');
    fetchTodos();
  };

  const toggleComplete = async (id, completed) => {
    await axios.put(`http://localhost:5000/api/todos/${id}`, { completed: !completed });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`);
    fetchTodos();
  };

  const startEditing = (id, currentText) => {
    setEditingId(id);
    setEditingText(currentText);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText('');
  };

  const saveEditing = async (id) => {
    if (!editingText.trim()) return;
    await axios.put(`http://localhost:5000/api/todos/${id}`, { text: editingText });
    setEditingId(null);
    setEditingText('');
    fetchTodos();
  };

  // 🔹 Styles
  const styles = {
    container: {
      padding: '40px',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
    },
    heading: {
      textAlign: 'center',
      marginBottom: '20px',
    },
    inputWrapper: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px',
    },
    input: {
      flex: 1,
      padding: '10px',
      fontSize: '16px',
    },
    button: {
      padding: '10px 15px',
      fontSize: '16px',
      cursor: 'pointer',
      border: 'none',
      backgroundColor: '#28a745',
      color: '#fff',
      borderRadius: '4px',
    },
    list: {
      listStyle: 'none',
      padding: 0,
    },
    listItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px',
      backgroundColor: '#f9f9f9',
      border: '1px solid #ddd',
      borderRadius: '4px',
      marginBottom: '10px',
    },
    text: (completed) => ({
      textDecoration: completed ? 'line-through' : 'none',
      color: completed ? '#999' : '#333',
      cursor: 'pointer',
      flex: 1,
    }),
    iconButton: {
      marginLeft: '10px',
      cursor: 'pointer',
      backgroundColor: '#eee',
      border: 'none',
      borderRadius: '4px',
      padding: '6px 10px',
    },
    editingInput: {
      flex: 1,
      padding: '8px',
      fontSize: '16px',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📝 Todo App</h2>
      <div style={styles.inputWrapper}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New todo"
        />
        <button style={styles.button} onClick={addTodo}>Add</button>
      </div>

      <ul style={styles.list}>
        {todos.map(todo => (
          <li key={todo._id} style={styles.listItem}>
            {editingId === todo._id ? (
              <>
                <input
                  style={styles.editingInput}
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button style={styles.iconButton} onClick={() => saveEditing(todo._id)}>💾</button>
                <button style={styles.iconButton} onClick={cancelEditing}>❌</button>
              </>
            ) : (
              <>
                <span
                  onClick={() => toggleComplete(todo._id, todo.completed)}
                  style={styles.text(todo.completed)}
                >
                  {todo.text}
                </span>
                <button style={styles.iconButton} onClick={() => startEditing(todo._id, todo.text)}>✏️</button>
                <button style={styles.iconButton} onClick={() => deleteTodo(todo._id)}>🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
