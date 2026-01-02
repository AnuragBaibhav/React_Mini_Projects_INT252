import {useRef} from 'react'



const FormInput = ({handleAdd}) => {
        let titleRef=useRef();
        let descRef=useRef();
        let urlRef=useRef();

    const handleSubmit = (e) => {
        e.preventDefault()
        // console.log("Form Submitted")
        // console.log("Title:", titleRef.current.value)
        // console.log("Description:", descRef.current.value)
        // console.log("URL:", urlRef.current.value)
        let obj={
            title:titleRef.current.value,
            description:descRef.current.value,
            url:urlRef.current.value
        }
        handleAdd(obj)
        titleRef.current.value=""
        descRef.current.value=""
        urlRef.current.value=""

    }

  return (
    <div>
    <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Title' ref={titleRef}/>
      <input type="text" placeholder='Enter description' ref={descRef}/>
      <input type="text" placeholder='Enter URL' ref={urlRef}/>
      <button>Submit</button>
    </form>
    
    </div>
  )
}

export default FormInput
