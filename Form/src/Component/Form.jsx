import React from 'react'
import FormInput from './FormInput'
import FormOutput from './FormOutput'



// const Form = ({handleAdd, data, handleDelete}) => {
//   return (
//     <div>
//       <FormInput handleAdd={handleAdd}/>
//       <FormOutput data={data} handleDelete={handleDelete}/>
//     </div>
//   )
// }
/////////////////////////////////////////////////////////////////////////////////////////////////
//Context API
const Form = () => {
  return (
    <div>
      <FormInput />
      <FormOutput />
    </div>
  )
}

export default Form
