import Header from './components/Header'
import TaskArea from './components/TaskArea'
import TodoForm from './components/TodoForm'
import './App.css'

function App() {
  return (
    <main className="max-w-2xl w-full h-full py-8 flex flex-col gap-8">
      <Header />
      <TodoForm />
      <TaskArea />
    </main>
  )
}

export default App
