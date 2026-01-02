import React from 'react'
import FormInput from './FormInput'
import FormOutput from './FormOutput'

const Form = ({handleAdd,data}) => {
  return (
    <div>
      <FormInput handleAdd={handleAdd}/>
        <FormOutput data={data}/>
    </div>
  )
}

export default Form
