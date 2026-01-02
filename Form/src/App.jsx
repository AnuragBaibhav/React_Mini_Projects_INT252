import React , {use, useState} from 'react'
import Form from './Component/Form'
import MyContext from './Component/MyContext';


//reducer function
function reducer(state,action){
  switch(action.type){
    case "ADD":
      return [...state,action.payload];
    case "DELETE":
      return state.filter((_,index)=>index!==action.payload);
    default:
      return state;
  }
}


/////////////Context API /////////////
// const App = () => {
//   let [data,setData]=useState([])
//   function handleAdd(e){
//     setData(()=>[...data,e]);
//     console.log(data);
//   }
//   const handleDelete=(index)=>{
//     let newData=data.filter((_,i)=>i!==index);
//     setData(newData);
//   }

//   return (
//     <div>
//       <MyContext.Provider value={{handleAdd,handleDelete,data}}>
//         <Form/>  
//       </MyContext.Provider>
//     </div>
//   )
// }

const App = () => {
  const [data,dispatch]=React.useReducer(reducer,[]);  

  function handleAdd(item){
    dispatch({type:"ADD",payload:item});
  }
  const handleDelete=(index)=>{
    dispatch({type:"DELETE",payload:index});
  }

  return (
    <div>
      <MyContext.Provider value={{handleAdd,handleDelete,data}}>
        <Form/>  
      </MyContext.Provider>
    </div>
  )
}

export default App
