import { useState } from "react"
import Button from "./Button"
import InputField from "./InputField"

const Form = ({fields,formData,setFormData,apiEndPoint,getData}) => {

  const handleChange = (e) => {
    setFormData ({
      ...formData,
      [e.target.name]:e.target.value
  })
  }

  const handleSave = async () => {


   if(
    formData.password_hash !== undefined &&
    formData.confirm_password !== undefined &&
    formData.password_hash !== formData.confirm_password
  ){
    alert("Passwords do not match")
    return
  }


  try {

    console.log(formData);

    let response;

    if(formData.id) {
     response = await fetch (
              `http://127.0.0.1:8000/${apiEndPoint}/${formData.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      }
    )

      
    } else{

     response = await fetch(
      `http://127.0.0.1:8000/${apiEndPoint}`,// this code send form data to backened .And backend insert form data to MySQL
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      }
    )
  }

const result = await response.json();

console.log(result);

await getData();

alert(
  formData.id
    ? "Data Updated Successfully"
    : "Data Saved Successfully"
);


  }

  catch(error) {

    console.log(error)

    alert("Error Saving Data")

  }

}

// clear input fields
const handleReset = () => {
    const emptyForm = {}

    fields.forEach((field) => {
    emptyForm[field.name] =     
    field.name === "status" ? "active" : ""
    })

    setFormData(emptyForm)
  }



const handleDeleteForm = async () => {
  if (!formData.id) {
    alert("Please select a record first")
    return
  }

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this?"
  )

  if (!confirmDelete) {
    setFormData({
      
    })
    return
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/${apiEndPoint}/${formData.id}`,
      {
        method: "DELETE"
      }
    )

    const result = await response.json()
    console.log(result)

    alert("Deleted Successfully")

    await getData()

    const emptyForm = {}  // we take here {} because our form's data is stored in object as key-value pair. 

    fields.forEach((field) => {
      emptyForm[field.name] =
        field.name === "status" ? "active" : ""
    })

    setFormData(emptyForm)

  } catch (error) {
    console.log(error)
    alert("Error Deleting Data")
  }
}  


  return (
        <div className="min-h-80  h-auto w-64 border rounded-sm border-gray-400 px-3 py-3">
          <h3 className="text-[12px] font-bold text-gray-800">Add / Edit Form</h3>
          
          <div className="flex flex-col mt-2">
            
               {fields.map((field, index) => (
                  <InputField
                   key={index}
                   label={field.label}
                   type={field.type}
                   height={field.height}
                   width={field.width}
                  placeholder={field.placeholder}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  options={field.options}

                />

              ))}
              
 
            </div>

            <div className="flex gap-2 mt-10">
                <Button text="Save" onClick={handleSave}/>
                <Button text="Reset" bgColor="bg-gray-500" onClick={handleReset}/>
                <Button text="Delete" bgColor="bg-red-500" disabled={!formData.id} onClick={handleDeleteForm}/>
            </div>


          </div>

  )
}

export default Form