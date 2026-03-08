import { useState, useEffect } from 'react'
import './App.css'

interface Todo {
  id: string
  text: string
  completed: boolean
}

const getSampleTodos = (): Todo[] => [
  { id: '1', text: 'Họp với nhóm phát triển sản phẩm', completed: true },
  { id: '2', text: 'Review code từ các thành viên', completed: false },
  { id: '3', text: 'Cập nhật tài liệu dự án', completed: false }
]

const initializeTodos = (): Todo[] => {
  const savedTodos = localStorage.getItem('zen-todos')
  if (savedTodos) {
    try {
      return JSON.parse(savedTodos)
    } catch {
      return getSampleTodos()
    }
  }
  return getSampleTodos()
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(initializeTodos)
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('zen-todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: input.trim(),
        completed: false,
      }
      setTodos([newTodo, ...todos])
      setInput('')
    }
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const remainingTodos = todos.filter(t => !t.completed).length;

  return (
    <div className="zen-container">
      <div className="zen-card">
        <h1 className="zen-title">công việc</h1>

        <input
          type="text"
          className="zen-input"
          placeholder="Thêm công việc và nhấn Enter..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={addTodo}
        />

        <div className="zen-list">
          {todos.length === 0 ? (
            <p className="zen-empty">Tất cả đã hoàn thành. Nghỉ ngơi thôi! ✨</p>
          ) : (
            todos.map(todo => (
              <div key={todo.id} className={`zen-item ${todo.completed ? 'completed' : ''}`}>
                <label className="zen-checkbox-container">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="zen-checkmark"></span>
                </label>
                <span className="zen-text">{todo.text}</span>
                <button onClick={() => deleteTodo(todo.id)} className="zen-delete" aria-label="Xóa">×</button>
              </div>
            ))
          )}
        </div>

        {todos.length > 0 && (
          <div className="zen-footer">
            Còn {remainingTodos} công việc chưa hoàn thành
          </div>
        )}
      </div>
    </div>
  )
}

export default App
