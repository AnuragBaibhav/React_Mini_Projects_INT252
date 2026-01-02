import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="grid grid-cols-3 gap-4 items-center max-w-xs mx-auto bg-white rounded-lg shadow p-4">
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white rounded px-4 py-2 text-xl hover:bg-blue-600 transition"
      >
        +
      </button>
      <div className="text-2xl font-bold text-center">{count}</div>
      <button
        onClick={() => setCount(count - 1)}
        className="bg-red-500 text-white rounded px-4 py-2 text-xl hover:bg-red-600 transition"
      >
        -
      </button>
    </div>
  )
}

export default Counter
