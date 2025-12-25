import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import Stats from './components/Stats';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo-pro-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todo-pro-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, dueDate) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      dueDate,
      completed: false
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = id => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = id => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getFilteredTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    switch (filter) {
      case 'today':
        return tasks.filter(t => t.dueDate === today);
      case 'tomorrow':
        return tasks.filter(t => t.dueDate === tomorrowStr);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="container">
      <h1>Todo Pro</h1>

      <TaskForm onAdd={addTask} />
      <Filters current={filter} onChange={setFilter} />
      <Stats tasks={tasks} />

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;