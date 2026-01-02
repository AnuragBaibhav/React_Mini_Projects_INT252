import React, { useContext } from "react";
import MyContext from "./MyContext";

// const FormOutput = ({ data, handleDelete }) => {
//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Form Output</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {data.map((item, i) => (
//           <div
//             className="bg-white rounded-lg shadow p-4 flex items-center gap-4 border-l-4 border-blue-500"
//             key={i}
//           >
//             <div className="shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-lg">
//               {i + 1}
//             </div>
//             <div className="flex-1">
//               <p className="text-gray-800 text-base wrap-break-word">Name={item.name}<br></br>Email={item.Email}<br></br>Password={item.Password}</p>
//             </div>
//             <button className="text-3xl" onClick={()=>handleDelete(i)}>☠</button>
//           </div>
//         ))}
//       </div>
      
//     </div>
//   );
// };


/////////////////////////////////////////////////////////////////////////////////////////////////////////
//Context API
const FormOutput = () => {
  let {handleDelete,data}=useContext(MyContext)
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Form Output</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((item, i) => (
          <div
            className="bg-white rounded-lg shadow p-4 flex items-center gap-4 border-l-4 border-blue-500"
            key={i}
          >
            <div className="shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-lg">
              {i + 1}
            </div>
            <div className="flex-1">
              <p className="text-gray-800 text-base wrap-break-word">Name={item.name}<br></br>Email={item.email}<br></br>Password={item.password}</p>
            </div>
            <button className="text-3xl" onClick={()=>handleDelete(i)}>☠</button>
          </div>
        ))}
      </div>
      
    </div>
  );
};
export default FormOutput;