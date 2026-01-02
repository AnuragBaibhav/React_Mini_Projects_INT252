import { useState } from 'react'
import Navbar from './Components/Navbar'
import TaskForm from './Components/TaskForm'
import Footer from './Components/Footer'

function App() {
  const [tasks, setTasks] = useState([])

  const handleAdd = (task) => {
    setTasks([...tasks, task])
  }

  const handleDelete = (id) => {
    setTasks(tasks.filter((_, idx) => idx !== id))
  }

  return (
    <>
      <Navbar />
      <TaskForm
        onAddTask={handleAdd}
        onDeleteTask={handleDelete}
        tasks={tasks}
      />
      <Footer></Footer>
    </>
  )
}

export default App
