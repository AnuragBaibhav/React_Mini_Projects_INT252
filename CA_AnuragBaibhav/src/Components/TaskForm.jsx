import React, { useState } from 'react'

const TaskForm = ({ onAddTask, onDeleteTask, tasks }) => {
  const [formData, setFormData] = useState({
    empImage: '',
    empName: '',
    taskTitle: '',
    deadline: '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const handleRegister = () => {
    if (!formData.empImage || !formData.empName || !formData.taskTitle || !formData.deadline) {
      alert('Please fill in all fields')
      return
    }
    onAddTask(formData)
    setFormData({
      empImage: '',
      empName: '',
      taskTitle: '',
      deadline: '',
    })
  }

  const handleDelete = (id) => {
    onDeleteTask(id)
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Create New Task</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-blue-600 font-semibold mb-2">Employee Image URL</label>
            <input
            required
              type="text"
              name="empImage"
              value={formData.empImage}
              onChange={handleInputChange}
              placeholder="Enter image URL"
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
            />
            {formData.empImage && (
              <img
              required
                src={formData.empImage}
                alt="Employee"
                className="mt-3 h-20 w-20 rounded-full object-cover"
              />
            )}
          </div>
          <div>
            <label className="block text-blue-600 font-semibold mb-2">Employee Name</label>
            <input
            required
              type="text"
              name="empName"
              value={formData.empName}
              onChange={handleInputChange}
              placeholder="Enter employee name"
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-blue-600 font-semibold mb-2">Task Title</label>
            <input
            required
              type="text"
              name="taskTitle"
              value={formData.taskTitle}
              onChange={handleInputChange}
              placeholder="Enter task title"
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-blue-600 font-semibold mb-2">Deadline</label>
            <input
            required
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleInputChange}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>
        <button
          onClick={handleRegister}
          className="w-full bg-orange-400 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition duration-200"
        >
          Register Task
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">Registered Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks registered yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task, idx) => (
              <div key={idx} className="bg-gradient from-orange-50 to-indigo-50 rounded-lg shadow p-6 border-2 border-orange-200">
                {task.empImage && (
                  <img
                    src={task.empImage}
                    alt={task.empName}
                    className="h-20 w-20 rounded-full mx-auto object-cover mb-4"
                  />
                )}
                <h3 className="text-lg font-bold text-center text-blue-600 mb-2">{task.empName}</h3>
                <p className="text-blue-600 font-semibold mb-2">
                  <span className="text-orange-400">Task:</span> {task.taskTitle}
                </p>
                <p className="text-gray-400 mb-4">
                  <span className="text-orange-400 font-semibold">Deadline:</span> {new Date(task.deadline).toLocaleDateString()}
                </p>
                <button
                  onClick={() => handleDelete(idx)}
                  className="w-full bg-orange-500 text-white font-semibold py-2 rounded-lg hover:bg-orange-400 transition duration-200"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskForm
