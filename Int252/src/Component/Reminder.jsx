import React, { useRef, useState } from 'react'

const Reminder = () => {
  const inputData = useRef()
  const [data, setData] = useState([])

  function handleClick() {
    const value = inputData.current.value.trim()
    if (value) {
      setData(prev => [...prev, value])
      inputData.current.value = ""
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          ref={inputData}
          className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter a reminder..."
        />
        <button
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((reminder, idx) => (
          <div key={idx} className="bg-white rounded shadow p-4 text-gray-800 flex items-center justify-between">
            <span>{reminder}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reminder
