import { useState,useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHeader from '../components/PageHeader'
import Form from '../components/Form'
import Table from '../components/Table'

const PermissionMatrixMaster = () => {

  const[data,setData] = useState([]);
  const[formData,setFormData] = useState({
    role : "",
    module_permission :"",
    notes : ""
  })
  

//     const getPermissions = async () => {

//     const response = await fetch(
//       "http://127.0.0.1:8000/permissions"
//     )

//     const result = await response.json()

//     setData(result)
//   }

//   useEffect(() => {
//   getPermissions()
// }, [])

  return (
    <MainLayout title="Permission Matrix Master">
        <PageHeader
            title="Permission Matrix Master"
            subtitle="Assign module level permission to each role"
        />

        <div className="flex gap-4 px-5 py-4">


        <Form
            formData={formData}
            setFormData={setFormData}
            apiEndPoint = "permissions"
            fields={[
                     {
                        label: "Role",
                        name: "role",
                      },
                      {
                       label: "Module Permissions",
                       name: "module_permission",
                       },
                      {
                      label: "Notes",
                      name:"notes",
                      height: "h-14"
                      }
                      ]}
                      
           />




       </div>               

    </MainLayout>
  )
}

export default PermissionMatrixMaster