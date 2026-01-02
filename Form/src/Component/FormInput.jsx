import React, { useContext } from "react";
import { useRef } from "react";
import MyContext from "./MyContext";

// const FormInput = ({ handleAdd }) => {
//   let nameRef = useRef();
//   let emailRef = useRef();
//   let passwordRef = useRef();


//   const AddTask = () => {
//       let studentData={
//     name: nameRef.current.value,
//     email: emailRef.current.value,
//     password: passwordRef.current.value

//   };
//     handleAdd(studentData);
//     console.log(studentData);``
//   };
//   return (
//     <div className="flex items-center justify-center mt-10 gap-4 ">
//       <input type="text" className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter Your Name" ref={nameRef} />
//       <input type="text" className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter email" ref={emailRef}/>
//       <input type="text" className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter password" ref={passwordRef}/>

//       <button
//         className="border-2 bg-blue-200 text-blue-500 px-4 py-2 rounded-md"
//         onClick={AddTask}
//       >
//         Click to Add
//       </button>
//     </div>
//   );
// };
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Context API
const FormInput = () => {
  let {handleAdd}= useContext(MyContext)
  let nameRef = useRef();
  let emailRef = useRef();
  let passwordRef = useRef();


function AddTask(e){
    e.preventDefault();
      let studentData={
    name: nameRef.current.value,
    email: emailRef.current.value,
    password: passwordRef.current.value

  };
    handleAdd(studentData);
    console.log(studentData);
     nameRef.current.value="";
     emailRef.current.value="";
     passwordRef.current.value="";
  }
  return (
    <div className="flex items-center justify-center mt-10 gap-4 ">
    <form onSubmit={AddTask} className="flex items-center justify-center mt-10 gap-4 ">
       <input type="text" className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter Your Name" ref={nameRef} />
      <input type="email" className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter email" ref={emailRef}/>
      <input type="password" min={6}  className="border px-4 py-2 rounded-md border-blue-500" placeholder="Enter password" ref={passwordRef}/>

      <button
        className="border-2 bg-blue-200 text-blue-500 px-4 py-2 rounded-md"
        type="submit"
      >
        Click to Add
      </button></form> 
    </div>
  );
};

export default FormInput;