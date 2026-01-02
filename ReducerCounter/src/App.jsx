import React, { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="text-xl">
      <h1 className="ml-10">Count: {state.count}</h1>
      <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={() => dispatch({ type: "increment" })}>+</button>
      <button className="bg-red-600 text-white px-4 py-2 rounded" onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button className="bg-black text-white px-4 py-2 rounded" onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default Counter;